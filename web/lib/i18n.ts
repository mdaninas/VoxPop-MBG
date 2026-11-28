import type {
  Locale,
  LocalizedString,
  RiskLevel,
  SentimentLabel,
} from "./types";

export const LOCALES: Locale[] = ["en", "id"];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return value === "id" || value === "en";
}

export function localize(
  value: LocalizedString | string | undefined,
  locale: Locale,
): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[locale] ?? value.en ?? "";
}

const en = {
  nav: {
    brief: { label: "Brief", short: "Brief" },
    sentiment: { label: "Sentiment", short: "Sentiment" },
    issues: { label: "Issues", short: "Issues" },
    risk: { label: "Risk", short: "Risk" },
    analyzer: { label: "Analyzer", short: "Analyzer" },
  },
  shell: {
    updated: "Data updated {date}",
    skip: "Skip to main content",
    primaryNav: "Primary",
    language: "Language",
    loading: "Reading pipeline exports",
    loadingLabel: "Loading analysis",
  },
  common: {
    prev: "Prev",
    next: "Next",
    negative: "negative",
    severity: "severity",
    dominant: "dominant {label}",
    comments: "{count} comments",
    commentsOfSample: "{count} comments · {share} of sample",
    noTerm: "no term",
    total: "Total",
  },
  numberWords: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
  priority: { High: "High", Medium: "Medium", Low: "Low" },
  brief: {
    metaTitle: "Brief",
    period: "Comment period",
    verdict: "MBG discussion is mostly {mood}. Negativity peaks around {topics}.",
    verdictPlurality: "The most common tone in MBG discussion is {mood}.",
    verdictMood: "MBG discussion is mostly {mood}.",
    mood: {
      neutral: "neutral",
      positive: "supportive",
      negative: "critical",
      sarcastic_or_ambiguous: "sarcastic or ambiguous",
    },
    topic: {
      budget_transparency: "the budget",
      food_safety: "food safety",
      food_quality: "food quality",
      distribution_fairness: "fair distribution",
      regional_access: "regional access",
      political_framing: "politics",
      implementation_quality: "how the program runs",
      eligibility: "who qualifies",
      student_benefit: "what students get",
      question_or_information: "missing information",
    } as Record<string, string>,
    and: "and",
    lead: "A snapshot of TikTok comments about Indonesia’s Makan Bergizi Gratis program.",
    sampleLabel: "Comments analyzed",
    sampleNote: "TikTok comments included after cleaning and deduplication.",
    loudestLabel: "Most discussed issue",
    loudestNote: "{count} comments, {share} of the sample.",
    angriestLabel: "Highest negative share",
    angriestNote: "{share} of {count} comments on this issue are negative.",
    splitTitle: "Sentiment breakdown",
    avgConfidence: "Average model confidence",
    negativityTitle: "Where criticism concentrates",
    negativityDescription: "Bar length shows comment volume. The percentage shows negative sentiment within each issue.",
    allIssues: "Explore all issues",
    exploreSentiment: "Explore sentiment",
    viewActions: "Recommendations",
    actionsTitle: "What to do about it",
    actionsDescription:
      "{count} communication actions, ranked. Each one carries the evidence it came from.",
    statNegative: "of this issue reads negative",
    statShare: "of all comments",
  },
  sentimentPage: {
    metaTitle: "Sentiment",
    eyebrow: "Sentiment",
    title: "{share} of comments are {label}.",
    lead: "See how the sentiment mix changes week to week, then explore the comments behind the labels.",
    weeklyTitle: "Weekly volume by sentiment",
    weeklyDescription:
      "Bar heights use a square-root scale to keep quieter weeks visible. Select a week to see its exact counts.",
    weeklyTooltip: "{week} · {count} comments",
    weeklyAria:
      "Weekly comment volume by sentiment from {start} to {end}. Column height uses a square-root scale so smaller weeks stay visible.",
    confidenceTitle: "Confidence by class",
    confidenceDescription: "Average model confidence among comments in the explorer sample.",
    modelTitle: "Read the model honestly",
    modelMethod: "Method",
    modelLabelSource: "Label source",
    modelAccuracy: "Accuracy",
    modelBaseline: "Majority baseline ({label})",
    modelMacroF1: "Macro F1",
    modelPrecisionRecall: "Precision / Recall (macro)",
    modelCaveat:
      "These numbers measure agreement with lexicon-based weak labels under cross validation: a consistency check, not human-reviewed accuracy.",
    notEvaluated: "Not evaluated",
    explorerTitle: "Comment explorer",
    jumpToExplorer: "Browse comments",
    explorerCount: "{count} of {total} in sample",
    searchPlaceholder: "Search comments",
    filterLabel: "Filter by sentiment",
    filterAll: "All",
    filterSarcastic: "Sarcastic",
    confidenceDate: "{confidence} conf · {date}",
    emptyTitle: "No comments match those filters",
    emptyBody:
      "Clear the search or pick another sentiment. The sanitized sample holds {total} comments.",
    clearFilters: "Clear filters",
    showing: "Showing {from}–{to} of {total} comments",
  },
  issuesPage: {
    metaTitle: "Issues",
    eyebrow: "Issues",
    title: "{loudest} leads by volume. {angriest} has the highest negative share.",
    lead: "Compare comment volume, negative share, and severity. Open an issue to see its keywords, sentiment breakdown, and sample comments.",
    volumeTitle: "Volume against negativity",
    sortLabel: "Sort issues",
    sortVolume: "Volume",
    sortNegativity: "Negative share",
    sortSeverity: "Severity",
    rowMeta: "{count} · sev {severity}",
    legend: "navy = comment volume · red = share of that issue that reads negative",
    showing: "Showing {from}–{to} of {total} issues",
    openDetail: "Open detail",
    closeDetail: "Close detail",
    detailsTitle: "Issue details",
    jumpToDetails: "Browse issues",
    negativeDominant: "{share} negative · dominant {label}",
    topKeywords: "top keywords",
    sampleComments: "sample comments",
    recommendedAction: "recommended action",
    allTitle: "All {count} categories",
    allDescription:
      "Including the fallback buckets: general support, general rejection, and the {share} that stays uncategorized.",
    severityValue: "severity {value}",
  },
  riskPage: {
    metaTitle: "Risk",
    eyebrow: "Risk signals",
    title: "{count} comments flagged for review",
    lead: "That is {share} of the usable comments. Every flag shows the exact words that triggered it and the points each one added, so a reviewer can disagree with it in seconds.",
    statFlagged: "Flagged",
    statFlaggedSub: "{share} of usable comments",
    statHigh: "High risk",
    statHighSub: "Score {range}",
    statNeeds: "Needs verification",
    statNeedsSub: "Score {min}+",
    statNeedsNone: "Score {min}+ · none in this run",
    statAvg: "Avg flagged score",
    statAvgSub: "Across flagged comments",
    bandsTitle: "How a score becomes a bucket",
    bandsDescription:
      "Thresholds were calibrated against this dataset's distribution, not as universal cutoffs.",
    cuesTitle: "What each cue is worth",
    cuesDescription: "The scoring table is public on purpose: no hidden weights.",
    narrativesTitle: "Narratives behind the flags",
    narrativeAvg: "avg score {score}",
    noNarratives: "No risk narratives in this run.",
    queueTitle: "Review queue",
    jumpToQueue: "Open review queue",
    queueCount: "{open} matching · {handled} handled",
    progressNote: "{handled} of {total} flagged comments in this sample handled",
    queueFilterLabel: "Filter the queue",
    queueAll: "All flagged",
    queueHigh: "High and above",
    queueMedium: "Medium",
    cueCount: "{count} cues",
    cueCountOne: "1 cue",
    whyScore: "why this score",
    markReviewed: "Mark reviewed",
    notConcern: "Not a concern",
    clearedTitle: "Queue cleared",
    clearedBody:
      "You handled {count} comments. New flags appear here after the next pipeline run.",
    clearedBodyOne:
      "You handled 1 comment. New flags appear here after the next pipeline run.",
    emptyBucketTitle: "Nothing in this bucket",
    emptyBucketBody:
      "There are no unhandled comments in this risk band.",
    reopen: "Reopen the queue",
    undo: "Undo",
    reviewedNotice: "Comment marked as reviewed.",
    dismissedNotice: "Comment marked as not a concern.",
    showAll: "Show all flagged comments",
    showMore: "Show {count} more",
  },
  analyzerPage: {
    metaTitle: "Analyzer",
    eyebrow: "Analyzer",
    title: "Score one comment, see exactly why.",
    lead: "This runs the pipeline's own rules in your browser: the same cleaning, weak labelling, issue taxonomy and risk weights. Nothing is sent anywhere.",
    inputLabel: "Comment to analyze",
    placeholder: "Paste or type a comment in Indonesian…",
    analyze: "Analyze comment",
    clear: "Clear",
    rulesLoaded: "Runs in your browser",
    rulesMissing: "Scoring rules are unavailable",
    examplesLabel: "Example comments",
    exampleRumor: "Food safety claim",
    exampleSupport: "Supportive comment",
    exampleBudget: "Question about the budget",
    resultTitle: "Analysis result",
    sentiment: "sentiment",
    confidence: "confidence {value}",
    issue: "issue",
    issueNote: "keyword taxonomy",
    risk: "risk",
    riskNote: "0–100 additive cues",
    cueBreakdown: "cue breakdown",
    noCues:
      "No rumor, claim or accusation cues fired. This comment would sit in the low-risk bucket and never reach a reviewer.",
    normalized: "normalized text: {text}",
    aboutTitle: "About this project",
    aboutBody:
      "VoxPop MBG reads TikTok comments about Indonesia's Makan Bergizi Gratis program, groups them into issues, scores rumor and claim patterns, and hands communicators a short list of things to address first.",
    pipelineLabel: "pipeline",
    pipeline: [
      {
        title: "Clean",
        body: "Drop empty and duplicate comments, then mask URLs, mentions, emails and phone-like numbers.",
      },
      {
        title: "Label",
        body: "Lexicon weak labels train a TF-IDF + logistic regression model; its probability becomes the confidence score.",
      },
      {
        title: "Group",
        body: "A curated Indonesian keyword taxonomy maps every comment to one of {count} issue categories.",
      },
      {
        title: "Score risk",
        body: "Transparent lexical cues add up to 0–100, bucketed into low, medium, high and needs verification.",
      },
    ],
    limitationsLabel: "limitations",
    dataCredit:
      "Data: {link} by {author}. Usernames, nicknames and avatars are removed before export.",
  },
  cues: {
    rumor: "Rumor cue",
    universal: "Universal claim",
    food_safety: "Food safety claim",
    accusation: "Accusation cue",
    urgency: "Urgency / spread cue",
    question: "Claim-style question",
    lacks_source: "No cited source",
    neutral_question: "Plain question",
    supportive: "Supportive wording",
  } as Record<string, string>,
  responsibleNotice:
    "Risk signals are indicators for manual review. They do not determine whether a comment is true or false. Scores combine transparent lexical cues and should be read as a prompt to verify, not a verdict.",
  dataMissing: {
    title: "Analysis data not found",
    body: "The dashboard reads JSON files from web/public/data. Generate them by running the pipeline, or create placeholder data:",
  },
};

type Dictionary = typeof en;

const id: Dictionary = {
  nav: {
    brief: { label: "Ringkasan", short: "Ringkas" },
    sentiment: { label: "Sentimen", short: "Sentimen" },
    issues: { label: "Isu", short: "Isu" },
    risk: { label: "Risiko", short: "Risiko" },
    analyzer: { label: "Penganalisis", short: "Analisis" },
  },
  shell: {
    updated: "Data diperbarui {date}",
    skip: "Lewati ke konten utama",
    primaryNav: "Navigasi utama",
    language: "Bahasa",
    loading: "Membaca ekspor pipeline",
    loadingLabel: "Memuat analisis",
  },
  common: {
    prev: "Sebelumnya",
    next: "Berikutnya",
    negative: "negatif",
    severity: "keparahan",
    dominant: "dominan {label}",
    comments: "{count} komentar",
    commentsOfSample: "{count} komentar · {share} dari sampel",
    noTerm: "tanpa kata",
    total: "Total",
  },
  numberWords: ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh"],
  priority: { High: "Tinggi", Medium: "Sedang", Low: "Rendah" },
  brief: {
    metaTitle: "Ringkasan",
    period: "Periode komentar",
    verdict: "Percakapan MBG umumnya {mood}. Porsi negatif tertinggi terkait {topics}.",
    verdictPlurality: "Percakapan MBG paling sering {mood}.",
    verdictMood: "Percakapan MBG sebagian besar {mood}.",
    mood: {
      neutral: "netral",
      positive: "mendukung",
      negative: "bernada kritis",
      sarcastic_or_ambiguous: "bernada sarkastis atau ambigu",
    },
    topic: {
      budget_transparency: "anggaran",
      food_safety: "keamanan pangan",
      food_quality: "kualitas makanan",
      distribution_fairness: "pemerataan",
      regional_access: "akses daerah",
      political_framing: "politik",
      implementation_quality: "jalannya program",
      eligibility: "siapa yang berhak",
      student_benefit: "manfaat bagi siswa",
      question_or_information: "informasi yang kurang",
    },
    and: "dan",
    lead: "Potret komentar TikTok tentang program Makan Bergizi Gratis di Indonesia.",
    sampleLabel: "Komentar dianalisis",
    sampleNote: "Komentar TikTok yang lolos pembersihan dan penghapusan duplikat.",
    loudestLabel: "Isu paling banyak dibahas",
    loudestNote: "{count} komentar, {share} dari sampel.",
    angriestLabel: "Porsi negatif tertinggi",
    angriestNote: "{share} dari {count} komentar pada isu ini bernada negatif.",
    splitTitle: "Sebaran sentimen",
    avgConfidence: "Rata-rata keyakinan model",
    negativityTitle: "Isu yang paling dikritik",
    negativityDescription: "Panjang batang menunjukkan jumlah komentar. Persentase menunjukkan porsi sentimen negatif pada tiap isu.",
    allIssues: "Jelajahi semua isu",
    exploreSentiment: "Jelajahi sentimen",
    viewActions: "Rekomendasi",
    actionsTitle: "Apa yang perlu dilakukan",
    actionsDescription:
      "{count} aksi komunikasi, diurutkan. Masing-masing membawa bukti asalnya.",
    statNegative: "dari isu ini bernada negatif",
    statShare: "dari semua komentar",
  },
  sentimentPage: {
    metaTitle: "Sentimen",
    eyebrow: "Sentimen",
    title: "{share} komentar bernada {label}.",
    lead: "Lihat perubahan sentimen dari minggu ke minggu, lalu telusuri komentar di balik setiap label.",
    weeklyTitle: "Volume mingguan per sentimen",
    weeklyDescription:
      "Tinggi batang memakai skala akar kuadrat agar minggu yang sepi tetap terlihat. Pilih minggu untuk melihat jumlah komentarnya.",
    weeklyTooltip: "{week} · {count} komentar",
    weeklyAria:
      "Volume komentar mingguan per sentimen dari {start} sampai {end}. Tinggi kolom memakai skala akar kuadrat agar minggu yang sepi tetap terlihat.",
    confidenceTitle: "Keyakinan per kelas",
    confidenceDescription: "Rata-rata keyakinan model untuk komentar dalam sampel penjelajah.",
    modelTitle: "Membaca model dengan jujur",
    modelMethod: "Metode",
    modelLabelSource: "Sumber label",
    modelAccuracy: "Akurasi",
    modelBaseline: "Baseline kelas mayoritas ({label})",
    modelMacroF1: "Macro F1",
    modelPrecisionRecall: "Presisi / Recall (macro)",
    modelCaveat:
      "Angka ini mengukur kesesuaian dengan weak label berbasis leksikon lewat cross validation: sebuah uji konsistensi, bukan akurasi yang ditinjau manusia.",
    notEvaluated: "Belum dievaluasi",
    explorerTitle: "Penjelajah komentar",
    jumpToExplorer: "Telusuri komentar",
    explorerCount: "{count} dari {total} dalam sampel",
    searchPlaceholder: "Cari komentar",
    filterLabel: "Saring menurut sentimen",
    filterAll: "Semua",
    filterSarcastic: "Sarkas",
    confidenceDate: "keyakinan {confidence} · {date}",
    emptyTitle: "Tidak ada komentar yang cocok dengan filter itu",
    emptyBody:
      "Kosongkan pencarian atau pilih sentimen lain. Sampel yang sudah disanitasi berisi {total} komentar.",
    clearFilters: "Hapus filter",
    showing: "Menampilkan {from}–{to} dari {total} komentar",
  },
  issuesPage: {
    metaTitle: "Isu",
    eyebrow: "Isu",
    title: "{loudest} paling banyak dibahas. {angriest} punya porsi negatif tertinggi.",
    lead: "Bandingkan jumlah komentar, porsi negatif, dan tingkat keparahan. Buka detail isu untuk melihat kata kunci, sebaran sentimen, dan contoh komentar.",
    volumeTitle: "Volume dibanding negativitas",
    sortLabel: "Urutkan isu",
    sortVolume: "Volume",
    sortNegativity: "Porsi negatif",
    sortSeverity: "Keparahan",
    rowMeta: "{count} · keparahan {severity}",
    legend: "biru tua = volume komentar · merah = porsi isu yang bernada negatif",
    showing: "Menampilkan {from}–{to} dari {total} isu",
    openDetail: "Buka detail",
    closeDetail: "Tutup detail",
    detailsTitle: "Detail isu",
    jumpToDetails: "Telusuri isu",
    negativeDominant: "{share} negatif · dominan {label}",
    topKeywords: "kata kunci teratas",
    sampleComments: "contoh komentar",
    recommendedAction: "aksi yang disarankan",
    allTitle: "Semua {count} kategori",
    allDescription:
      "Termasuk kategori cadangan: dukungan umum, penolakan umum, dan {share} yang tetap tanpa kategori.",
    severityValue: "keparahan {value}",
  },
  riskPage: {
    metaTitle: "Risiko",
    eyebrow: "Sinyal risiko",
    title: "{count} komentar ditandai untuk ditinjau",
    lead: "Itu {share} dari komentar layak pakai. Setiap tanda menampilkan kata persis yang memicunya dan poin yang ditambahkan tiap kata, sehingga peninjau bisa membantahnya dalam hitungan detik.",
    statFlagged: "Ditandai",
    statFlaggedSub: "{share} dari komentar layak pakai",
    statHigh: "Risiko tinggi",
    statHighSub: "Skor {range}",
    statNeeds: "Perlu verifikasi",
    statNeedsSub: "Skor {min}+",
    statNeedsNone: "Skor {min}+ · tidak ada di run ini",
    statAvg: "Rata-rata skor ditandai",
    statAvgSub: "Di antara komentar yang ditandai",
    bandsTitle: "Bagaimana skor menjadi kelompok",
    bandsDescription:
      "Ambang batas dikalibrasi terhadap sebaran dataset ini, bukan batas universal.",
    cuesTitle: "Nilai tiap indikasi",
    cuesDescription: "Tabel skor sengaja dibuka: tidak ada bobot tersembunyi.",
    narrativesTitle: "Narasi di balik tanda",
    narrativeAvg: "rata-rata skor {score}",
    noNarratives: "Tidak ada narasi risiko pada run ini.",
    queueTitle: "Antrean tinjauan",
    jumpToQueue: "Buka antrean tinjauan",
    queueCount: "{open} sesuai filter · {handled} ditangani",
    progressNote: "{handled} dari {total} komentar ditandai dalam sampel ini sudah ditangani",
    queueFilterLabel: "Saring antrean",
    queueAll: "Semua yang ditandai",
    queueHigh: "Tinggi ke atas",
    queueMedium: "Sedang",
    cueCount: "{count} indikasi",
    cueCountOne: "1 indikasi",
    whyScore: "alasan skor ini",
    markReviewed: "Tandai sudah ditinjau",
    notConcern: "Bukan masalah",
    clearedTitle: "Antrean bersih",
    clearedBody:
      "Anda menangani {count} komentar. Tanda baru muncul di sini setelah pipeline dijalankan lagi.",
    clearedBodyOne:
      "Anda menangani 1 komentar. Tanda baru muncul di sini setelah pipeline dijalankan lagi.",
    emptyBucketTitle: "Tidak ada di kelompok ini",
    emptyBucketBody:
      "Tidak ada komentar yang menunggu tinjauan di kelompok risiko ini.",
    reopen: "Buka ulang antrean",
    undo: "Urungkan",
    reviewedNotice: "Komentar ditandai sudah ditinjau.",
    dismissedNotice: "Komentar ditandai bukan masalah.",
    showAll: "Lihat semua komentar yang ditandai",
    showMore: "Tampilkan {count} lagi",
  },
  analyzerPage: {
    metaTitle: "Penganalisis",
    eyebrow: "Penganalisis",
    title: "Nilai satu komentar, lihat persis alasannya.",
    lead: "Ini menjalankan aturan pipeline di peramban Anda: pembersihan, weak labeling, taksonomi isu, dan bobot risiko yang sama. Tidak ada yang dikirim ke mana pun.",
    inputLabel: "Komentar yang dianalisis",
    placeholder: "Tempel atau ketik komentar berbahasa Indonesia…",
    analyze: "Analisis komentar",
    clear: "Kosongkan",
    rulesLoaded: "Berjalan di peramban Anda",
    rulesMissing: "Aturan penilaian tidak tersedia",
    examplesLabel: "Contoh komentar",
    exampleRumor: "Klaim keamanan pangan",
    exampleSupport: "Komentar dukungan",
    exampleBudget: "Pertanyaan tentang anggaran",
    resultTitle: "Hasil analisis",
    sentiment: "sentimen",
    confidence: "keyakinan {value}",
    issue: "isu",
    issueNote: "taksonomi kata kunci",
    risk: "risiko",
    riskNote: "indikasi aditif 0–100",
    cueBreakdown: "rincian indikasi",
    noCues:
      "Tidak ada indikasi rumor, klaim, atau tuduhan yang terpicu. Komentar ini akan berada di kelompok risiko rendah dan tidak pernah sampai ke peninjau.",
    normalized: "teks ternormalisasi: {text}",
    aboutTitle: "Tentang proyek ini",
    aboutBody:
      "VoxPop MBG membaca komentar TikTok tentang program Makan Bergizi Gratis, mengelompokkannya ke dalam isu, menilai pola rumor dan klaim, lalu memberi para komunikator daftar singkat hal yang perlu ditangani lebih dulu.",
    pipelineLabel: "pipeline",
    pipeline: [
      {
        title: "Bersihkan",
        body: "Buang komentar kosong dan duplikat, lalu samarkan URL, mention, email, dan nomor mirip telepon.",
      },
      {
        title: "Beri label",
        body: "Weak label berbasis leksikon melatih model TF-IDF + regresi logistik; probabilitasnya menjadi skor keyakinan.",
      },
      {
        title: "Kelompokkan",
        body: "Taksonomi kata kunci bahasa Indonesia yang dikurasi memetakan setiap komentar ke salah satu dari {count} kategori isu.",
      },
      {
        title: "Nilai risiko",
        body: "Indikasi leksikal yang transparan dijumlahkan menjadi 0–100, lalu dikelompokkan menjadi rendah, sedang, tinggi, dan perlu verifikasi.",
      },
    ],
    limitationsLabel: "keterbatasan",
    dataCredit:
      "Data: {link} oleh {author}. Nama pengguna, nama panggilan, dan avatar dihapus sebelum ekspor.",
  },
  cues: {
    rumor: "Indikasi rumor",
    universal: "Klaim general",
    food_safety: "Klaim keamanan pangan",
    accusation: "Indikasi tuduhan",
    urgency: "Ajakan menyebarkan",
    question: "Pertanyaan bernada klaim",
    lacks_source: "Tanpa sumber",
    neutral_question: "Pertanyaan biasa",
    supportive: "Kata-kata dukungan",
  },
  responsibleNotice:
    "Sinyal risiko adalah indikator untuk peninjauan manual. Sinyal ini tidak menentukan benar atau salahnya sebuah komentar. Skor menggabungkan indikasi leksikal yang transparan dan harus dibaca sebagai ajakan memverifikasi, bukan vonis.",
  dataMissing: {
    title: "Data analisis tidak ditemukan",
    body: "Dasbor membaca berkas JSON dari web/public/data. Hasilkan dengan menjalankan pipeline, atau buat data placeholder:",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}

// Splits a template into literal text and {placeholder} names, so callers can
// render placeholders as styled elements.
export function templateParts(template: string): Array<{ text: string } | { key: string }> {
  return template
    .split(/(\{\w+\})/)
    .filter(Boolean)
    .map((part) => {
      const match = /^\{(\w+)\}$/.exec(part);
      return match ? { key: match[1] } : { text: part };
    });
}

export function numberWord(value: number, locale: Locale): string {
  return getDictionary(locale).numberWords[value] ?? String(value);
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// "Food Quality" -> "Food quality", for issue names used inside a sentence.
export function sentenceCase(value: string): string {
  return capitalize(value.toLowerCase());
}

export function cueLabel(type: string, locale: Locale): string {
  return getDictionary(locale).cues[type] ?? type;
}

const SENTIMENT_LABEL_I18N: Record<Locale, Record<SentimentLabel, string>> = {
  en: {
    positive: "Positive",
    negative: "Negative",
    neutral: "Neutral",
    sarcastic_or_ambiguous: "Sarcastic / Ambiguous",
  },
  id: {
    positive: "Positif",
    negative: "Negatif",
    neutral: "Netral",
    sarcastic_or_ambiguous: "Sarkas / Ambigu",
  },
};

const RISK_LABEL_I18N: Record<Locale, Record<RiskLevel, string>> = {
  en: {
    low: "Low Risk",
    medium: "Medium Risk",
    high: "High Risk",
    needs_verification: "Needs Verification",
  },
  id: {
    low: "Risiko Rendah",
    medium: "Risiko Sedang",
    high: "Risiko Tinggi",
    needs_verification: "Perlu Verifikasi",
  },
};

const NARRATIVE_I18N: Record<Locale, Record<string, string>> = {
  en: {
    food_safety: "Food safety and poisoning claims",
    corruption: "Budget and corruption accusations",
    rumor: "Unverified rumor claims",
    universal: "Sweeping generalizations",
    urgency: "Calls to spread information",
    question: "Claim-style questions",
  },
  id: {
    food_safety: "Klaim keamanan pangan dan keracunan",
    corruption: "Tuduhan anggaran dan korupsi",
    rumor: "Klaim rumor tak terverifikasi",
    universal: "Generalisasi berlebihan",
    urgency: "Ajakan menyebarkan informasi",
    question: "Pertanyaan bernada klaim",
  },
};

const ISSUE_NAME_I18N: Record<Locale, Record<string, string>> = {
  en: {
    food_safety: "Food Safety",
    food_quality: "Food Quality",
    budget_transparency: "Budget Transparency",
    distribution_fairness: "Distribution Fairness",
    regional_access: "Regional Access",
    political_framing: "Political Framing",
    implementation_quality: "Implementation Quality",
    eligibility: "Eligibility",
    student_benefit: "Student Benefit",
    question_or_information: "Question or Information",
    general_support: "General Support",
    general_rejection: "General Rejection",
    other: "Other",
  },
  id: {
    food_safety: "Keamanan Pangan",
    food_quality: "Kualitas Makanan",
    budget_transparency: "Transparansi Anggaran",
    distribution_fairness: "Pemerataan Distribusi",
    regional_access: "Akses Daerah",
    political_framing: "Framing Politik",
    implementation_quality: "Kualitas Pelaksanaan",
    eligibility: "Kelayakan Penerima",
    student_benefit: "Manfaat untuk Siswa",
    question_or_information: "Pertanyaan / Informasi",
    general_support: "Dukungan Umum",
    general_rejection: "Penolakan Umum",
    other: "Lainnya",
  },
};

export function sentimentLabel(label: SentimentLabel, locale: Locale): string {
  return SENTIMENT_LABEL_I18N[locale][label];
}

export function riskLabel(level: RiskLevel, locale: Locale): string {
  return RISK_LABEL_I18N[locale][level];
}

export function narrativeLabel(code: string, locale: Locale): string {
  return NARRATIVE_I18N[locale][code] ?? code;
}

export function issueName(
  issueId: string,
  locale: Locale,
  fallback?: string,
): string {
  return ISSUE_NAME_I18N[locale][issueId] ?? fallback ?? issueId;
}
