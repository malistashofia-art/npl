/**
 * Google Apps Script — EPS-TOPIK Study Hub (Sync Google Sheets + Proxy Aman Gemini API untuk Jemah)
 * Versi: v31 (Zero Exposed API Key, CORS-Safe text/plain, Bebas Lock Timeout, Thinking-Part & Diagnostic Safe)
 *
 * Cara pasang & konfigurasi Script Properties:
 * 1. Buka Google Sheets -> Ekstensi (Extensions) -> Apps Script
 * 2. Tempel seluruh kode ini ke Code.gs lalu simpan (Ctrl+S)
 * 3. Buka Pengaturan Proyek (Project Settings) -> Properti Skrip (Script Properties) -> Tambah:
 *    - GEMINI_API_KEY : <API Key dari Google AI Studio> (WAJIB)
 *    - GEMINI_MODEL   : gemini-2.5-flash (OPSIONAL, default gemini-2.5-flash)
 *    - APP_SECRET     : <kata sandi singkat pilihan Anda> (OPSIONAL, untuk proteksi tambahan)
 * 4. Klik Terapkan (Deploy) -> Kelola deployment (Manage deployments) -> Edit -> Versi baru (New version) -> Terapkan.
 *    (Atau Deployment baru -> Aplikasi web -> Jalankan sebagai: Saya | Akses: Siapa saja)
 */

const SHEET_SYNC = "_SyncData";
const SHEET_DASH = "Ringkasan_Progres";
const SHEET_LOG  = "Log_Harian";
const SHEET_UBT  = "Riwayat_TryOut_UBT";
const SHEET_SCHED = "Jadwal_Progres";
const CHUNK_SIZE = 40000; // Aman di bawah batas 50.000 karakter/sel Google Sheets

const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-lite";
const MAX_JEMAH_INPUT_LEN = 300;

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "load";
    if (action === "ping") {
      const props = PropertiesService.getScriptProperties();
      const hasGeminiKey = Boolean(String(props.getProperty("GEMINI_API_KEY") || "").trim());
      const hasAppSecret = Boolean(String(props.getProperty("APP_SECRET") || "").trim());
      const model = String(props.getProperty("GEMINI_MODEL") || DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL;
      return jsonOut({
        ok: true,
        version: "v31",
        message: "Koneksi Google Sheets & Proxy Jemah aktif!",
        sheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
        geminiConfigured: hasGeminiKey,
        hasAppSecret: hasAppSecret,
        geminiModel: model,
        serverTime: new Date().toISOString()
      });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_SYNC);
    if (!sheet || sheet.getLastRow() < 2) {
      return jsonOut({ ok: true, hasData: false, updatedAt: 0, data: null });
    }

    const lastRow = sheet.getLastRow();
    const chunks = sheet.getRange(2, 1, lastRow - 1, 1).getValues()
      .map(r => r[0])
      .filter(v => v !== "" && v !== null && v !== undefined);

    if (chunks.length === 0) {
      return jsonOut({ ok: true, hasData: false, updatedAt: 0, data: null });
    }

    const rawJson = chunks.join("");
    const parsed = JSON.parse(rawJson);
    const updatedAt = Number(sheet.getRange(2, 2).getValue()) || Number(parsed.updatedAt) || 0;

    return jsonOut({
      ok: true,
      hasData: true,
      updatedAt: updatedAt,
      data: parsed
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

/**
 * CORS-safe doPost:
 * Menerima Content-Type: text/plain;charset=utf-8 (tanpa preflight OPTIONS) dan mem-parsing JSON.
 * PENTING: Route "jemah_translate" dijalankan DI LUAR LockService agar UrlFetchApp tidak memblokir sync Sheets.
 */
function doPost(e) {
  try {
    const rawBody = (e && e.postData && e.postData.contents) ? String(e.postData.contents) : "";
    if (!rawBody) {
      return jsonOut({ ok: false, code: "EMPTY_BODY", error: "Payload kosong." });
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch (parseErr) {
      return jsonOut({ ok: false, code: "INVALID_JSON", error: "Format JSON tidak valid." });
    }

    const action = String(body.action || "").trim();

    // Route 1: Proxy Gemini API untuk Jemah (BEBAS LockService)
    if (action === "jemah_translate") {
      return handleJemahTranslate_(body);
    }

    // Route 2: Sinkronisasi Google Sheets eksisting (dengan LockService)
    if (action === "save") {
      return handleSheetsSave_(body);
    }

    return jsonOut({ ok: false, code: "UNKNOWN_ACTION", error: "Action tidak dikenali." });
  } catch (err) {
    return jsonOut({ ok: false, code: "SERVER_ERROR", error: String(err) });
  }
}

/**
 * Handler Proxy Gemini API (Free Tier) — Bebas LockService & Zero Hardcoded API Key
 */
function handleJemahTranslate_(body) {
  const props = PropertiesService.getScriptProperties();

  // 1. Proteksi ringan opsional via APP_SECRET
  const expectedSecret = String(props.getProperty("APP_SECRET") || "").trim();
  if (expectedSecret) {
    const providedSecret = String(body.secret || "").trim();
    if (providedSecret !== expectedSecret) {
      return jsonOut({ ok: false, code: "UNAUTHORIZED", error: "Token APP_SECRET tidak cocok." });
    }
  }

  // 2. Baca API Key & Model dari Script Properties (DILARANG hardcode)
  const apiKey = String(props.getProperty("GEMINI_API_KEY") || "").trim();
  if (!apiKey) {
    return jsonOut({
      ok: false,
      code: "NO_API_KEY",
      error: "GEMINI_API_KEY belum diatur di Script Properties Google Apps Script."
    });
  }
  const model = String(props.getProperty("GEMINI_MODEL") || DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL;

  // 3. Validasi panjang & parameter input
  const rawText = String(body.text || "").trim();
  if (!rawText) {
    return jsonOut({ ok: false, code: "EMPTY_TEXT", error: "Teks input tidak boleh kosong." });
  }
  if (rawText.length > MAX_JEMAH_INPUT_LEN) {
    return jsonOut({
      ok: false,
      code: "INPUT_TOO_LONG",
      error: "Panjang teks melebihi batas maksimal " + MAX_JEMAH_INPUT_LEN + " karakter."
    });
  }

  const direction = body.direction === "kr2id" ? "kr2id" : "id2kr";
  const politeness = body.politeness === "hapsyo" ? "hapsyo" : "haeyo";
  const politeDesc = politeness === "hapsyo"
    ? "formal sopan -습니다/-ㅂ니다 (하십시오체)"
    : "sopan sehari-hari standar EPS-TOPIK -아요/어요/해요 (해요체)";

  const systemPrompt = [
    "Anda adalah asisten linguistik EPS-TOPIK (Bahasa Indonesia <-> Bahasa Korea) yang sangat akurat dan disiplin.",
    "ATURAN WAJIB:",
    "1. TYPO RINGAN & ANTI-SISIPAN (ZERO HALLUCINATION): Pahami typo ringan input Indonesia secara wajar (contoh: 'saya minuk di kursi' -> pahami sebagai 'saya minum di kursi', isi correctedInput='saya minum di kursi', terjemahkan '저는 의자에서 마셔요'). DILARANG KERAS mengarang atau menyisipkan objek tambahan yang tidak diminta (misalnya JANGAN menyisipkan '술/alkohol' jika user hanya menulis minum/minuk).",
    "2. KOLOKASI KOREA ALAMI: Gunakan pasangan verba-objek alami Korea (contoh: 'tidur memakai bantal dan selimut' -> '베개를 베고 담요를 덮고 자요', BUKAN '베개와 담요를 덮고 자요'). Jika ada penyesuaian kolokasi atau koreksi typo, tulis ringkas di collocationNote.",
    "3. TINGKAT KESOPANAN: Untuk terjemahan ke Korea, gunakan subjek '저' (bukan '나') dan akhiran " + politeDesc + ". Untuk terjemahan ke Indonesia dari subjek '저', selalu gunakan 'saya' (bukan 'aku').",
    "4. ZERO SILENT DROP: Setiap kata konten Korea wajib memiliki padanan di array translations melalui groupId yang sama.",
    "5. TOKENS & DETOKENISASI: Pecah morfem di array tokens (text, groupId, isNeutral, lemma, meaning, role) agar tetap bisa diklik per partikel, tetapi pastikan susunan teksnya menghasilkan kalimat Hangul yang utuh tanpa spasi yatim pada partikel/akhiran (tandai spasi antar-eojeol lewat spaceAfter: true/false).",
    "6. KOSAKATA BAKU (VOCAB): Isi array vocab dalam bentuk kamus (다 untuk verba/adjektiva) untuk SEMUA kata konten dengan meaning bahasa Indonesia yang jelas. DILARANG ada arti kosong.",
    "7. GRAMMAR: Isi array grammar dengan pola tata bahasa yang benar-benar ada di kalimat Hangul (pattern, formula, explanation singkat dalam bahasa Indonesia)."
  ].join("\n");

  const userPrompt = direction === "id2kr"
    ? ("Terjemahkan kalimat Bahasa Indonesia berikut ke Bahasa Korea (" + politeDesc + ") dan kembalikan JSON sesuai skema:\n" + rawText)
    : ("Terjemahkan kalimat Bahasa Korea berikut ke Bahasa Indonesia yang sopan & akurat tanpa menghilangkan kata konten, lalu kembalikan JSON sesuai skema:\n" + rawText);

  const responseSchema = {
    type: "OBJECT",
    required: ["hangul", "correctedInput", "tokens", "translations", "vocab", "grammar", "collocationNote"],
    properties: {
      hangul: { type: "STRING" },
      correctedInput: { type: "STRING", nullable: true },
      collocationNote: { type: "STRING", nullable: true },
      tokens: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          required: ["text", "groupId", "isNeutral", "lemma", "meaning", "role"],
          properties: {
            text: { type: "STRING" },
            groupId: { type: "INTEGER" },
            isNeutral: { type: "BOOLEAN" },
            lemma: { type: "STRING" },
            meaning: { type: "STRING" },
            role: { type: "STRING" },
            spaceAfter: { type: "BOOLEAN" }
          }
        }
      },
      translations: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          required: ["text", "groupId", "isNeutral"],
          properties: {
            text: { type: "STRING" },
            groupId: { type: "INTEGER" },
            isNeutral: { type: "BOOLEAN" }
          }
        }
      },
      vocab: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          required: ["lemma", "meaning", "note"],
          properties: {
            lemma: { type: "STRING" },
            meaning: { type: "STRING" },
            note: { type: "STRING" }
          }
        }
      },
      grammar: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          required: ["pattern", "formula", "explanation"],
          properties: {
            bab: { type: "INTEGER", nullable: true },
            pattern: { type: "STRING" },
            formula: { type: "STRING" },
            explanation: { type: "STRING" }
          }
        }
      }
    }
  };

  const geminiUrl = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent";
  const reqPayload = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: responseSchema
    }
  };

  let resp;
  try {
    resp = UrlFetchApp.fetch(geminiUrl, {
      method: "post",
      contentType: "application/json",
      headers: { "x-goog-api-key": apiKey },
      payload: JSON.stringify(reqPayload),
      muteHttpExceptions: true
    });
  } catch (netErr) {
    return jsonOut({ ok: false, code: "UPSTREAM_NETWORK", error: "Gagal menghubungi Gemini API: " + String(netErr) });
  }

  const statusCode = resp.getResponseCode();
  const respText = resp.getContentText() || "";

  if (statusCode === 429) {
    return jsonOut({ ok: false, code: "RATE_LIMIT", httpStatus: 429, error: "Batas kuota Gemini API (429) tercapai sementara." });
  }
  if (statusCode < 200 || statusCode >= 300) {
    let detail = "";
    try {
      const errObj = JSON.parse(respText);
      const errMsg = (errObj && errObj.error && (errObj.error.message || errObj.error.status)) ? String(errObj.error.message || errObj.error.status) : "";
      detail = errMsg.replace(/\s+/g, " ").trim().slice(0, 180);
    } catch (e) {}
    return jsonOut({
      ok: false,
      code: "UPSTREAM_ERROR",
      httpStatus: statusCode,
      error: "Gemini API HTTP " + statusCode + (detail ? (": " + detail) : "")
    });
  }

  let parsedEnvelope;
  try {
    parsedEnvelope = JSON.parse(respText);
  } catch (e) {
    return jsonOut({ ok: false, code: "BAD_UPSTREAM_JSON", error: "Respons Gemini bukan JSON valid." });
  }

  const parts = (
    parsedEnvelope &&
    parsedEnvelope.candidates &&
    parsedEnvelope.candidates[0] &&
    parsedEnvelope.candidates[0].content &&
    Array.isArray(parsedEnvelope.candidates[0].content.parts)
  ) ? parsedEnvelope.candidates[0].content.parts : [];
  const rawCandidateText = parts
    .filter(p => p && !p.thought && typeof p.text === "string" && p.text.trim())
    .map(p => p.text)
    .join("")
    .trim();
  const candidateText = rawCandidateText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!candidateText) {
    return jsonOut({ ok: false, code: "EMPTY_CANDIDATE", error: "Gemini tidak mengembalikan isi terjemahan." });
  }

  let structured;
  try {
    structured = JSON.parse(candidateText);
  } catch (e) {
    return jsonOut({ ok: false, code: "BAD_SCHEMA_JSON", error: "JSON terstruktur dari Gemini gagal di-parse." });
  }

  if (!structured || typeof structured.hangul !== "string" || !structured.hangul.trim()) {
    return jsonOut({ ok: false, code: "INVALID_SCHEMA", error: "Field hangul kosong pada respons Gemini." });
  }

  return jsonOut({
    ok: true,
    model: model,
    data: structured
  });
}

/**
 * Handler Sinkronisasi Google Sheets Eksisting (Dilindungi LockService)
 */
function handleSheetsSave_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    if (!body.data) {
      return jsonOut({ ok: false, error: "Data sync kosong." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const payload = body.data;
    const stats = body.stats || {};
    const chapters = body.chapters || [];
    const updatedAt = Number(payload.updatedAt) || Date.now();
    const nowWib = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");

    // 1. Cek konflik berbasis updatedAt sebelum menimpa sheet _SyncData
    let syncSheet = ss.getSheetByName(SHEET_SYNC);
    if (!syncSheet) syncSheet = ss.insertSheet(SHEET_SYNC);
    const existingLastRow = syncSheet.getLastRow();
    if (!body.force && existingLastRow >= 2) {
      const cloudUpdatedAt = Number(syncSheet.getRange(2, 2).getValue()) || 0;
      const cloudWib = String(syncSheet.getRange(2, 3).getDisplayValue() || "");
      if (cloudUpdatedAt > updatedAt) {
        const existingChunks = syncSheet.getRange(2, 1, existingLastRow - 1, 1).getValues().map(r => r[0] || "").join("");
        let existingData = null;
        try { existingData = JSON.parse(existingChunks); } catch (e) {}
        return jsonOut({
          ok: false,
          conflict: true,
          cloudUpdatedAt: cloudUpdatedAt,
          cloudWib: cloudWib,
          data: existingData,
          error: "Data di Google Sheets lebih baru daripada data lokal perangkat."
        });
      }
    }
    syncSheet.clearContents();
    syncSheet.getRange(1, 1, 1, 5).setValues([[
      "JSON_Chunk", "Updated_At_Ms", "Waktu_Sync_WIB", "Total_Hafal", "Streak_Hari"
    ]]);

    const serialized = JSON.stringify(payload);
    const chunkRows = [];
    for (let i = 0; i < serialized.length; i += CHUNK_SIZE) {
      chunkRows.push([serialized.slice(i, i + CHUNK_SIZE)]);
    }
    syncSheet.getRange(2, 1, chunkRows.length, 1).setValues(chunkRows);
    syncSheet.getRange(2, 2, 1, 4).setValues([[
      updatedAt,
      nowWib,
      stats.known || 0,
      (payload.streak && payload.streak.count) ? payload.streak.count : 0
    ]]);

    // 2. Perbarui Dashboard Ringkasan_Progres
    let dashSheet = ss.getSheetByName(SHEET_DASH);
    if (!dashSheet) {
      dashSheet = ss.insertSheet(SHEET_DASH, 0);
    }
    dashSheet.clear();

    const totalWords = stats.total || 2005;
    const knownCnt = stats.known || 0;
    const pctTotal = totalWords > 0 ? Math.round((knownCnt / totalWords) * 1000) / 10 : 0;
    const streakCnt = (payload.streak && payload.streak.count) ? payload.streak.count : 0;
    const dailyCnt = (payload.daily && payload.daily.count) ? payload.daily.count : 0;
    const dailyGoal = payload.dailyGoal || 30;
    const examsPassedObj = payload.examsPassed || {};
    const passedExamCnt = Object.keys(examsPassedObj).filter(k => examsPassedObj[k] && examsPassedObj[k].passed).length;
    const ubtHist = Array.isArray(payload.ubtHistory) ? payload.ubtHistory : [];

    const summaryRows = [
      ["EPS-TOPIK STUDY HUB — RINGKASAN PROGRES BAB 1–60 JILID 1 & 2 (EDISI 2024)", "", "", "", "", "", "", "", "", ""],
      ["Terakhir Sinkron (WIB)", nowWib, "Total Hafal", knownCnt + " / " + totalWords + " (" + pctTotal + "%)", "Streak Harian", streakCnt + " hari", "Ujian Bab Lulus", passedExamCnt + " / 60", "Try Out UBT", ubtHist.length + "x"],
      ["Ragu-ragu", stats.hard || 0, "Belum Hafal", stats.again || 0, "Ditandai Sulit", stats.starred || 0, "SRS Jatuh Tempo", stats.srsDue || 0, "Latihan Hari Ini", dailyCnt + " / " + dailyGoal],
      ["", "", "", "", "", "", "", "", "", ""],
      ["Jilid", "Bab", "Topik Bab", "Total", "Hafal", "Ragu", "Belum", "Baru", "% Hafal", "Ujian Bab"]
    ];

    chapters.forEach(c => {
      const pct = c.total > 0 ? Math.round((c.known / c.total) * 100) + "%" : "0%";
      const exTxt = c.examPassed ? ("Lulus (" + (c.examBest || 0) + "%)") : (c.examBest ? ("Belum (" + c.examBest + "%)") : "Belum");
      summaryRows.push([
        "Jilid " + (c.vol || (c.bab <= 30 ? 1 : 2)),
        "Bab " + c.bab,
        c.title,
        c.total,
        c.known,
        c.hard,
        c.again,
        c.unseen,
        pct,
        exTxt
      ]);
    });

    dashSheet.getRange(1, 1, summaryRows.length, 10).setValues(summaryRows);
    dashSheet.getRange(1, 1, 1, 10).merge()
      .setBackground("#1B365D").setFontColor("#FFFFFF").setFontWeight("bold").setFontSize(12);
    dashSheet.getRange(2, 1, 2, 10).setBackground("#F1F5F9");
    [1, 3, 5, 7, 9].forEach(col => {
      dashSheet.getRange(2, col).setFontWeight("bold");
      dashSheet.getRange(3, col).setFontWeight("bold");
    });
    dashSheet.getRange(5, 1, 1, 10)
      .setBackground("#1E568F").setFontColor("#FFFFFF").setFontWeight("bold");
    dashSheet.setFrozenRows(5);
    dashSheet.autoResizeColumns(1, 10);

    // 3. Catat Riwayat Harian di Log_Harian
    let logSheet = ss.getSheetByName(SHEET_LOG);
    if (!logSheet) {
      logSheet = ss.insertSheet(SHEET_LOG);
      logSheet.getRange(1, 1, 1, 6).setValues([[
        "Tanggal", "Latihan_Hari_Ini", "Target_Harian", "Total_Hafal_Kumulatif", "Persen_Total", "Streak_Hari"
      ]]);
      logSheet.getRange(1, 1, 1, 6).setBackground("#1B365D").setFontColor("#FFFFFF").setFontWeight("bold");
      logSheet.setFrozenRows(1);
    }
    const todayDate = (payload.daily && payload.daily.date)
      ? payload.daily.date
      : Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");

    const logLastRow = logSheet.getLastRow();
    let targetRow = logLastRow + 1;
    if (logLastRow >= 2) {
      const dates = logSheet.getRange(2, 1, logLastRow - 1, 1).getDisplayValues();
      for (let r = dates.length - 1; r >= 0; r--) {
        if (dates[r][0] === todayDate) {
          targetRow = r + 2;
          break;
        }
      }
    }
    logSheet.getRange(targetRow, 1, 1, 6).setValues([[
      todayDate, dailyCnt, dailyGoal, knownCnt, pctTotal + "%", streakCnt
    ]]);

    // 4. Catat Riwayat Try Out UBT di Riwayat_TryOut_UBT
    let ubtSheet = ss.getSheetByName(SHEET_UBT);
    if (!ubtSheet) {
      ubtSheet = ss.insertSheet(SHEET_UBT);
    }
    ubtSheet.clear();
    const ubtRows = [[
      "Percobaan", "Tanggal", "Cakupan", "Sektor", "Durasi", "Detik", "Evaluasi_Waktu", "Skor_100", "Reading_20", "Listening_20", "Status_2026"
    ]];
    ubtHist.forEach(u => {
      const sec = Number(u.durationSec) || 0;
      const hh = Math.floor(sec / 3600);
      const mm = Math.floor((sec % 3600) / 60);
      const ssRem = sec % 60;
      const durStr = hh > 0 ? (hh + " jam " + mm + " mnt " + ssRem + " dtk") : (mm + " mnt " + ssRem + " dtk");
      const timeEval = sec <= 3000 ? "Paling Bagus (<=50m)" : (sec <= 3900 ? "Mendekati (50-65m)" : "Perlu Percepatan (>65m)");
      ubtRows.push([
        "Percobaan #" + (u.attemptNo || ""),
        u.date || "",
        u.scope || "all",
        u.sector === "other" ? "Sektor Lain (>=45)" : "Manufaktur (>=60)",
        durStr,
        sec,
        timeEval,
        Number(u.score || 0),
        Number(u.readingCorrect || 0),
        Number(u.listeningCorrect || 0),
        u.passed ? "LULUS" : "BELUM LULUS"
      ]);
    });
    ubtSheet.getRange(1, 1, ubtRows.length, 11).setValues(ubtRows);
    ubtSheet.getRange(1, 1, 1, 11).setBackground("#1B365D").setFontColor("#FFFFFF").setFontWeight("bold");
    ubtSheet.setFrozenRows(1);
    ubtSheet.autoResizeColumns(1, 11);

    // 5. Perbarui tab Jadwal_Progres dari dailyScheduleLog
    const schedLog = (payload && payload.dailyScheduleLog && typeof payload.dailyScheduleLog === "object") ? payload.dailyScheduleLog : null;
    if (schedLog) {
      let schedSheet = ss.getSheetByName(SHEET_SCHED);
      if (!schedSheet) schedSheet = ss.insertSheet(SHEET_SCHED);
      schedSheet.clear();
      const sRows = [["Tanggal", "Bab_Dikerjakan", "Kata_Baru", "Target_Harian", "Persentase", "Total_Review", "Ujian_Diselesaikan", "Streak", "Catatan"]];
      Object.keys(schedLog).sort().reverse().forEach(k => {
        const e = schedLog[k] || {};
        const tgt = Number(e.target) || 15;
        const cnt = Array.isArray(e.newWordsIds) ? e.newWordsIds.length : (Number(e.newWordsCount) || 0);
        const rev = Number(e.reviewCount) || (Array.isArray(e.reviewIds) ? e.reviewIds.length : 0);
        const pct = Math.round((cnt / tgt) * 100) + "%";
        const babsArr = Array.isArray(e.chaptersTouched) ? e.chaptersTouched : (Array.isArray(e.babs) ? e.babs : []);
        const babs = babsArr.map(b => "Bab " + b).join(", ");
        const exArr = Array.isArray(e.examsCompleted) ? e.examsCompleted : (Array.isArray(e.exams) ? e.exams : []);
        const exams = exArr.map(ex => ex.kind === "ubt"
          ? ("UBT #" + (ex.attemptNo || 1) + " (" + ex.score + " " + (ex.passed ? "LULUS" : "BELUM") + ")")
          : ("Ujian Bab " + ex.bab + " (" + ex.score + "% " + (ex.passed ? "LULUS" : "BELUM") + ")")
        ).join("; ");
        sRows.push([e.date || k, babs, cnt, tgt, pct, rev, exams, (e.streak || 0) + " hari", e.note || ""]);
      });
      schedSheet.getRange(1, 1, sRows.length, 9).setValues(sRows);
      schedSheet.getRange(1, 1, 1, 9).setBackground("#1B365D").setFontColor("#FFFFFF").setFontWeight("bold");
      schedSheet.setFrozenRows(1);
      schedSheet.autoResizeColumns(1, 9);
    }

    return jsonOut({
      ok: true,
      updatedAt: updatedAt,
      syncedWib: nowWib,
      savedChunks: chunkRows.length
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
