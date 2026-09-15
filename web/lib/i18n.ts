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
    sentiment: { label: "Sentiment", short: "Mood" },
    issues: { label: "Issues", short: "Issues" },
    risk: { label: "Risk", short: "Risk" },
    analyzer: { label: "Analyzer", short: "Try" },
  },
  shell: {
    updated: "Updated {date} · {count} comments",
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
    verdict: "Most MBG talk is {mood}. Where people get angry, it is about {topics}.",
    mood: {
      neutral: "neutral chatter",
      positive: "broadly supportive",
      negative: "openly critical",
      sarcastic_or_ambiguous: "sarcastic or ambiguous",
    },
    topic: {
      budget_transparency: "money",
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
    summaryTail: "Negativity is not spread evenly: two issues carry it.",
    moodLabel: "Overall mood",
    moodValue: "{share} {label}",
    moodNoteEven:
      "Positive {positive} and negative {negative} are almost even, and the conversation is mostly informational.",
    moodNoteSplit:
      "Positive {positive} and negative {negative} split the rest, and the conversation is mostly informational.",
    moodNoteOther: "Positive {positive}, negative {negative}, neutral {neutral}.",
    loudestLabel: "Loudest issue",
    loudestNote: "{count} comments, {share} of the sample. {keywords}.",
    angriestLabel: "Angriest issue",
    angriestValue: "{share} negative",
    angriestNote: "{issue}: {count} comments, and {fraction} of them negative.",
    fraction: {
      most: "most",
      overHalf: "more than half",
      nearlyHalf: "nearly half",
      third: "roughly a third",
    },
    splitTitle: "How the {count} comments split",
    avgConfidence: "avg confidence",
    negativityTitle: "Where the negativity sits",
    negativityDescription:
      "Each row is one issue: bar length is how many comments, the number on the right is how negative that issue is.",
    actionsTitle: "What to do about it",
    actionsDescription:
      "{count} communication actions, ranked. Each one carries the evidence it came from.",
    statNegative: "of this issue reads negative",
    statShare: "of all comments",
  },
  sentimentPage: {
    metaTitle: "Sentiment",
    eyebrow: "Sentiment",
    title: "{count} in ten comments simply report, not judge.",
    lead: "Neutral dominates, and positive and negative are nearly even. The interesting signal is when the balance tips week to week.",
    weeklyTitle: "Weekly volume by sentiment",
    weeklyDescription:
      "Two spikes drive the dataset: the program launch and the May 2026 safety news cycle.",
    weeklyTooltip: "{week} · {count} comments",
    weeklyAria:
      "Weekly comment volume by sentiment from {start} to {end}. Column height uses a square-root scale so smaller weeks stay visible.",
    confidenceTitle: "Confidence by class",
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
    title: "{loudest} is the loudest. {angriest} is the angriest.",
    lead: "Volume and anger are different questions, so the list can be sorted by either. Tap an issue to open its keywords, sentiment split and sample comments.",
    volumeTitle: "Volume against negativity",
    sortLabel: "Sort issues",
    sortVolume: "By volume",
    sortNegativity: "By negativity",
    sortSeverity: "By severity",
    rowMeta: "{count} · sev {severity}",
    legend: "navy = comment volume · red = share of that issue that reads negative",
    showing: "Showing {from}–{to} of {total} issues",
    openDetail: "Open detail",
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
    title: "{count} comments are worth a human look. None are verdicts.",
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
    queueCount: "{open} open · {handled} reviewed",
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
      "No comments in this sample fall in that risk band. Try “All flagged”.",
    reopen: "Reopen the queue",
    showMore: "Show {count} more",
  },
  analyzerPage: {
    metaTitle: "Analyzer",
    eyebrow: "Analyzer",
    title: "Score one comment, see exactly why.",
    lead: "This runs the pipeline's own rules in your browser: the same cleaning, weak labelling, issue taxonomy and risk weights. Nothing is sent anywhere.",
    inputLabel: "Comment to analyze",
    placeholder: "e.g. Katanya semua makanannya beracun, tolong sebarkan!",
    analyze: "Analyze comment",
    scoring: "Scoring",
    rulesLoaded: "rules loaded · 0 network calls",
    rulesMissing: "rules unavailable",
    examplesLabel: "Example comments",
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
    analyzer: { label: "Penganalisis", short: "Coba" },
  },
  shell: {
    updated: "Diperbarui {date} · {count} komentar",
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
    verdict: "Sebagian besar perbincangan MBG adalah {mood}. Saat orang marah, pemicunya soal {topics}.",
    mood: {
      neutral: "obrolan netral",
      positive: "dukungan",
      negative: "kritik",
      sarcastic_or_ambiguous: "sindiran atau ambigu",
    },
    topic: {
      budget_transparency: "uang",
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
    summaryTail: "Sentimen negatif tidak tersebar merata: dua isu memikulnya.",
    moodLabel: "Suasana umum",
    moodValue: "{share} {label}",
    moodNoteEven:
      "Positif {positive} dan negatif {negative} nyaris seimbang, dan percakapan sebagian besar bersifat informatif.",
    moodNoteSplit:
      "Positif {positive} dan negatif {negative} berbagi sisanya, dan percakapan sebagian besar bersifat informatif.",
    moodNoteOther: "Positif {positive}, negatif {negative}, netral {neutral}.",
    loudestLabel: "Isu paling ramai",
    loudestNote: "{count} komentar, {share} dari sampel. {keywords}.",
    angriestLabel: "Isu paling panas",
    angriestValue: "{share} negatif",
    angriestNote: "{issue}: {count} komentar, dan {fraction} di antaranya negatif.",
    fraction: {
      most: "sebagian besar",
      overHalf: "lebih dari separuh",
      nearlyHalf: "hampir separuh",
      third: "sekitar sepertiga",
    },
    splitTitle: "Sebaran {count} komentar",
    avgConfidence: "rata-rata keyakinan",
    negativityTitle: "Letak sentimen negatif",
    negativityDescription:
      "Tiap baris adalah satu isu: panjang batang menunjukkan jumlah komentar, angka di kanan menunjukkan seberapa negatif isu itu.",
    actionsTitle: "Apa yang perlu dilakukan",
    actionsDescription:
      "{count} aksi komunikasi, diurutkan. Masing-masing membawa bukti asalnya.",
    statNegative: "dari isu ini bernada negatif",
    statShare: "dari semua komentar",
  },
  sentimentPage: {
    metaTitle: "Sentimen",
    eyebrow: "Sentimen",
    title: "{count} dari sepuluh komentar sekadar melapor, bukan menilai.",
    lead: "Netral mendominasi, sementara positif dan negatif nyaris seimbang. Sinyal yang menarik muncul saat keseimbangan itu bergeser dari minggu ke minggu.",
    weeklyTitle: "Volume mingguan per sentimen",
    weeklyDescription:
      "Dua lonjakan menggerakkan dataset: peluncuran program dan pemberitaan keamanan pangan Mei 2026.",
    weeklyTooltip: "{week} · {count} komentar",
    weeklyAria:
      "Volume komentar mingguan per sentimen dari {start} sampai {end}. Tinggi kolom memakai skala akar kuadrat agar minggu yang sepi tetap terlihat.",
    confidenceTitle: "Keyakinan per kelas",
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
    title: "{loudest} paling ramai. {angriest} paling memicu amarah.",
    lead: "Volume dan kemarahan adalah dua pertanyaan berbeda, jadi daftar ini bisa diurutkan menurut keduanya. Ketuk sebuah isu untuk membuka kata kunci, sebaran sentimen, dan contoh komentarnya.",
    volumeTitle: "Volume dibanding negativitas",
    sortLabel: "Urutkan isu",
    sortVolume: "Menurut volume",
    sortNegativity: "Menurut negativitas",
    sortSeverity: "Menurut keparahan",
    rowMeta: "{count} · keparahan {severity}",
    legend: "biru tua = volume komentar · merah = porsi isu yang bernada negatif",
    showing: "Menampilkan {from}–{to} dari {total} isu",
    openDetail: "Buka detail",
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
    title: "{count} komentar layak dilihat manusia. Tak satu pun adalah vonis.",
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
    queueCount: "{open} terbuka · {handled} ditinjau",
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
      "Tidak ada komentar di sampel ini yang masuk rentang risiko itu. Coba “Semua yang ditandai”.",
    reopen: "Buka ulang antrean",
    showMore: "Tampilkan {count} lagi",
  },
  analyzerPage: {
    metaTitle: "Penganalisis",
    eyebrow: "Penganalisis",
    title: "Nilai satu komentar, lihat persis alasannya.",
    lead: "Ini menjalankan aturan pipeline di peramban Anda: pembersihan, weak labeling, taksonomi isu, dan bobot risiko yang sama. Tidak ada yang dikirim ke mana pun.",
    inputLabel: "Komentar yang dianalisis",
    placeholder: "mis. Katanya semua makanannya beracun, tolong sebarkan!",
    analyze: "Analisis komentar",
    scoring: "Menilai",
    rulesLoaded: "aturan dimuat · 0 panggilan jaringan",
    rulesMissing: "aturan tidak tersedia",
    examplesLabel: "Contoh komentar",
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
