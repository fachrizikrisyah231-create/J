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

export const STORAGE_KEY = 'hny_sayanggg_config_v3';

export const DEFAULT_CONFIG: GreetingConfig = {
  passcode: '210926',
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
    'hiii sayanggg, selamat tahun baru yaaa! sebelum kita mulai sibuk lagi, aku mau bilang sesuatu ke perumpuan paling spesial yang aku punya. iyaaa, si gajah jihan!! 🤍',
    'pertama-tama, makasih kamu udah mau nerima aku di hidup kamu di tahun kemarin. makasih udah mau nemenin hari aku yang membosankan. makasih udah mau luangin waktu kamu yang berharga buat aku. makasih kamu mau dengerin cerita ga jelas aku yang mana bikin kamu eneg dengerinnya. makasih loh sayang kamu mau nurutin ego aku kamu harus ngalah kalo aku marah makasih kamu mau nurutin semua yang aku larang makasih udah mau sabar dengan sifat aku yang mana pertama kali ungkin kamu temuin selama hidup kamu ini makasih kamu kamu maafin aku terus . makasih udah ga bosen selama jalanin hubungan yang toxic ini, kau makasih banyak kamu ma bertahan mau kasih kesempatan ke aku yang tolol ini. mungkin buat orang lain hal-hal itu udah ga ketolong sih, aku tau banget kesalahan aku kemarin. jadi aku mau terima kasih banget banget banget ke kamuu. aku sebenrnya ga pantes sih nerima semua ini tapi aku makasih banget itu semuanya berarti banget sayanggg akohhh.',
    'jujur ya sayang, aku seneng banget bisa kenal kamu. dari sekian banyak orang yang aku kenal di tahun kemarin,aku bersyukur banget  ternyata ada kamu yang menjadi rumah tempat aku bersadandar dan istirahat dengan nyaman saat aku capek. sayang banget la aku mah kamu jihann 🥹💗',
    'di tahun yang baru ini aku punya banyak harapan buat kita. aku pengen kita jadi lebih dewasa, lebih sabar, lebih terbuka, dan pastinya lebih ngerti satu sama lain. kalau ada masalah, semoga kita bisa ngobrol baik-baik, bukan malah saling diem atau menjauh. aku mau kita sama-sama belajar buat mempertahankan sesuatu yang udah kita bangun bareng.',
    'aku juga berharap semoga tahun ini jadi tahun yang baik buat kamu. semoga semua hal yang lagi kamu perjuangin bisa pelan-pelan tercapai. semoga langkah kamu selalu dimudahkan, rezeki kamu dilancarkan, kesehatan kamu dijaga, dan semua doa yang selama ini kamu simpan bisa menemukan jalannya buat terkabul. jangan terlalu keras sama diri sendiri yaa, sayang. kamu juga berhak istirahat dan bahagia.',
    'kalau nanti ada hari-hari yang berat, please remember that you are not alone. kamu punya aku yang siap dengerin cerita kamu, nemenin kamu, dan jadi tempat kamu pulang ketika dunia lagi terasa capek. kamu nggak harus selalu keliatan kuat di depan aku. kalau capek, cerita aja. kalau sedih, nggak apa-apa buat nangis. aku pengen kamu bisa jadi diri sendiri ketika sama aku.',
    'ada satu yang pengen banget aku bilang. semoga di tahun ini kita kesempatan buat ketemu, aku pengen banget liat kamu secara langsung, ngobrol secara langsung, dengerin kamu secara langsung, peyukk kmuu, ciumm kmu bikin kenangan baru, pergi ke tempat-tempat lucu, foto bareng, ketawa sampe lupa waktu, pokoknya aku mau kitaaa ketemuuuu sayanggg!! 🫶',
    'aku memang nggak bisa janji kalau semuanya bakal selalu indah. pasti ada hari ketika kita beda pendapat, ada salah paham, atau mungkin saling bikin kecewa. tapi aku mau kita selalu punya alasan buat benerin semuanya. bukan tentang siapa yang paling benar, tapi aku pengen kek apa ya kita tuh jalanin bareng gitu auda klo marah tapi jangan ego tinggi saling dengeri la saling ngerti jangan langsung narik kesimpulan jangan langsung pergi gamau dengerin penjelsan aku gamau kek kemarin ak jg gitu kamu jg gitu kalo marah dah pergi keluar dc ga mau tlponan ga mau denger pokokny mau ngambek aja, aku harap kita ga gitu yauda dengerin dlu aku mau kita jangan mudah percaya omongan orang masa kita percaya orang lain dari pada pasangan kita yang udah lama ama kita. toloong ya sayangg angan kek gitu lagi kita, aku tau sih kamu kek aneh kalo    kita tiba tiba langsung baik baik aj klo udha berantem, aku tau aku aeh kamu nya pasti kesel liat ak yg kek gitu kek gaada apa apa, tapi gini lo sayang klo mau i kenang tr itu kapan selesainya makanya maaf ya kalo ak selalu kek gitu kalo udah berantem, aku gamau kita jadi canggung yauda kalo kmu gitu tapi ak tetep bakal kek biasa gabisa aku maud ie dieman canggung gitu gabisa aku gamau aku malah nnti ilang rasa diantara kita, maaf ya sayanggg aku ga ngetiin kamu , maaf aksa kamu buat ngertiin aku mulu ngikutin aku mulu, tapi ak ngerasa kalo ak ga gitu kmu bakal hilang arah gitu loh jdi bingung kamu nya, daripada kamuny bingung trs ak ny ngelepas gitu aa mending ak tuntun dong ak arahin ak paksa, tapi kalo kamu ngerasa itu salah aku minta maaf ya sayang, aku cuma lakuin demi kita, kamu tau la aku sesayang apa ama kmuu, aku ga mau kmau pergi aku ga mau kmu bergantung ke cowo lain aku ga mau kamu mlah ada rasa ke orang lain, maaf ya sayangg, semuanya itu demi kamuu, aku sayangg kamuuu BANGETTT jihannn akoehhh',
    'aku harap kamu nggak pernah ngerasa kalau kehadiran kamu itu biasa aja buat aku, karena honestly, having you is one of my favorite things in life. 🤍',
    "so, let's start this new chapter together, shall we? semoga di 2027 ini kita masih bisa saling menggenggam, saling support, saling sayang, dan menciptakan banyak cerita yang bisa kita kenang nanti.",
    'sekali lagi, HAPPY NEW YEAR, MY LOVE!! semoga tahun ini lebih banyak bahagianya, lebih sedikit nangisnya, lebih banyak ketawanya, dan semoga aku masih jadi salah satu alasan kamu tersenyum setiap hari. hehe, 🤭',
    "i love you, more than these words can explain. jangan bosen-bosen sama aku yaaa. let's make 2027 our beautiful chapter!! 🫶",
    'stay healthy, stay happy, and stay with me. love youuu so muchhhh, sayangggg!! 💗',
  ],
  letterSignOff: 'with lots of love,',
  senderName: 'Pengagum Jihan - F',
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
