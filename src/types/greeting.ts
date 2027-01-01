export type StepId =
  | 'lock'
  | 'unlocked'
  | 'question'
  | 'yeay'
  | 'newyear'
  | 'letter'
  | 'cheers'
  | 'finale';

export interface GreetingConfig {
  passcode: string;
  clue: string;
  year: string;
  lockTitle: string;
  lockSubtitle: string;
  lockSubHint: string;
  unlockedTitle: string;
  unlockedSubtitle: string;
  unlockedSubtext: string;
  questionLine1: string;
  questionLine2: string;
  yeaySubtitle: string;
  newYearSubtitle: string;
  letterCardTitle: string;
  letterParagraphs: string[];
  letterSignOff: string;
  senderName: string;
  cheersSubtitle: string;
  cheersLine2: string;
  finaleSubtitle: string;
  finaleLine2: string;
}

export const STORAGE_KEY = 'hny_sayanggg_config_v1';

export const DEFAULT_CONFIG: GreetingConfig = {
  passcode: '010127',
  clue: 'clue: tanggal spesial kitaa 🤍',
  year: '2027',
  lockTitle: 'hallo sayanggg!!',
  lockSubtitle: 'welcome 2027 🩵🤍',
  lockSubHint: 'masukin password nya dong sayanggg',
  unlockedTitle: 'WAAAAA!!',
  unlockedSubtitle: 'berhasil dibukaaa 😭🤍',
  unlockedSubtext: 'hmmm sayangg deh kamu tau passwordnya',
  questionLine1: 'sayanggg, udah siap masuk ke',
  questionLine2: 'tahun yang baru bareng aku??',
  yeaySubtitle:
    'makasih udah mau buka kejutan kecil dari aku. sekarang siap-siap yaa, ada pesan spesial buat manusia favorit akuuu 🤍',
  newYearSubtitle:
    'new year, new memories, but still the same person i wanna spend my days with. YOUUU!!',
  letterCardTitle: 'selamat tahun baru sayangku 🥺🤍',
  letterParagraphs: [
    'hiii sayanggg, selamat tahun baru yaaa! akhirnya kita sampai juga di tahun yang baru. sebelum semuanya mulai sibuk lagi, aku mau nyempetin buat bilang sesuatu ke manusia paling spesial yang aku punya. iyaaa, kamuuu!! 🤍',
    'pertama-tama, makasih banyak yaa udah hadir di hidup aku. makasih udah jadi bagian dari hari-hari aku, udah mau dengerin cerita random aku, nemenin aku, ngadepin sifat aku yang kadang ngeselin, dan tetep bertahan sama aku sampai sekarang. mungkin buat orang lain hal-hal itu sederhana, tapi buat aku semuanya berarti banget.',
    'jujur ya sayang, aku seneng banget bisa kenal kamu. dari sekian banyak orang yang mungkin cuma lewat di hidup aku, ternyata ada kamu yang berhasil jadi seseorang yang punya tempat spesial di hati aku. kinda crazy, right? hihiii 🥹💗',
    'di tahun yang baru ini aku punya banyak harapan buat kita. aku pengen kita jadi lebih dewasa, lebih sabar, lebih terbuka, dan pastinya lebih ngerti satu sama lain. kalau ada masalah, semoga kita bisa ngobrol baik-baik, bukan malah saling diem atau menjauh. aku mau kita sama-sama belajar buat mempertahankan sesuatu yang udah kita bangun bareng.',
    'aku juga berharap semoga tahun ini jadi tahun yang baik buat kamu. semoga semua hal yang lagi kamu perjuangin bisa pelan-pelan tercapai. semoga langkah kamu selalu dimudahkan, rezeki kamu dilancarkan, kesehatan kamu dijaga, dan semua doa yang selama ini kamu simpan bisa menemukan jalannya buat terkabul. jangan terlalu keras sama diri sendiri yaa, sayang. kamu juga berhak istirahat dan bahagia.',
    'kalau nanti ada hari-hari yang berat, please remember that you are not alone. kamu punya aku yang siap dengerin cerita kamu, nemenin kamu, dan jadi tempat kamu pulang ketika dunia lagi terasa capek. kamu nggak harus selalu keliatan kuat di depan aku. kalau capek, cerita aja. kalau sedih, nggak apa-apa buat nangis. aku pengen kamu bisa jadi diri sendiri ketika sama aku.',
    'satu hal lagi yang pengen aku bilang. semoga di tahun ini kita punya lebih banyak kesempatan buat ketemu, bikin kenangan baru, pergi ke tempat-tempat lucu, foto bareng, ketawa sampai lupa waktu, dan melakukan banyak hal sederhana yang nantinya bakal kita rindukan. pokoknya aku mau lebih banyak cerita tentang kitaaa!! 🫶',
    'aku memang nggak bisa janji kalau semuanya bakal selalu indah. pasti ada hari ketika kita beda pendapat, ada salah paham, atau mungkin saling bikin kecewa. tapi aku mau kita selalu punya alasan buat memperbaiki semuanya. bukan tentang siapa yang paling benar, tapi tentang gimana caranya kita tetap saling memilih dan saling menghargai.',
    'thank you for being my favorite person. thank you for making ordinary days feel a little more special. aku harap kamu nggak pernah ngerasa kalau kehadiran kamu itu biasa aja buat aku, karena honestly, having you is one of my favorite things in life. 🤍',
    "so, let's start this new chapter together, shall we? semoga di 2027 ini kita masih bisa saling menggenggam, saling support, saling sayang, dan menciptakan banyak cerita yang bisa kita kenang nanti.",
    'sekali lagi, HAPPY NEW YEAR, MY LOVE!! semoga tahun ini lebih banyak bahagianya, lebih sedikit nangisnya, lebih banyak ketawanya, dan semoga aku masih jadi salah satu alasan kamu tersenyum setiap hari. hehe, agak narsis dikit gapapaa kan? 🤭',
    "i love you, more than these words can explain. jangan bosen-bosen sama aku yaaa. let's make 2027 our beautiful chapter!! 🫶",
    'stay healthy, stay happy, and stay with me. love youuu so muchhhh, sayangggg!! 💗',
  ],
  letterSignOff: 'with lots of love,',
  senderName: '',
  cheersSubtitle:
    "makasih ya udah jadi salah satu cerita paling indah di hidup aku. i'm so lucky to have youuu! 🥺",
  cheersLine2: 'more laughter, more hugs, more memories, and more us!!',
  finaleSubtitle:
    'tahun baru, cerita baru, tapi orang favorit aku tetap kamu. see you in every beautiful moment, sayanggg!! 🤍',
  finaleLine2: 'i love you, always. 🤍',
};

export function loadConfig(): GreetingConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<GreetingConfig>;
    const passcode =
      typeof parsed.passcode === 'string' && /^\d{6}$/.test(parsed.passcode)
        ? parsed.passcode
        : DEFAULT_CONFIG.passcode;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      passcode,
      letterParagraphs:
        Array.isArray(parsed.letterParagraphs) && parsed.letterParagraphs.length > 0
          ? parsed.letterParagraphs.filter((p) => typeof p === 'string')
          : DEFAULT_CONFIG.letterParagraphs,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: GreetingConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore quota or privacy mode errors
  }
}
