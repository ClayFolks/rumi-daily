/**
 * Thirty public-domain couplets from Jalal al-Din Mohammad Rumi.
 * Persian is the classical Masnavi and Divan-e Shams text.
 * Transliteration and English were written for this app.
 * sungClip stays null until a sung recording is added later.
 */

export type VerseWork = "Masnavi" | "Divan-e Shams";

export type Verse = {
  id: string;
  work: VerseWork;
  persian: readonly [string, string];
  transliteration: readonly [string, string];
  english: string;
  source: string;
  /** Reserved URL for a future sung clip. Null in this pack. */
  sungClip: string | null;
};

export const verses: readonly Verse[] = [
  {
    id: "m1-01",
    work: "Masnavi",
    persian: ["بشنو این نی چون شکایت می‌کند", "از جدایی‌ها حکایت می‌کند"],
    transliteration: ["beshno in ney chon shekāyat mi-konad", "az jodāyi-hā hekāyat mi-konad"],
    english: "This reed is making its complaint. It is recounting the separations.",
    source: "Masnavi, Book 1, lines 1-2",
    sungClip: null,
  },
  {
    id: "m1-02",
    work: "Masnavi",
    persian: ["کز نیستان تا مرا ببریده‌اند", "در نفیرم مرد و زن نالیده‌اند"],
    transliteration: ["kaz neyestān tā marā bobride-and", "dar nafiram mard o zan nālide-and"],
    english: "Ever since they cut me from the reed-bed, men and women have been lamenting in my cry.",
    source: "Masnavi, Book 1, lines 3-4",
    sungClip: null,
  },
  {
    id: "m1-03",
    work: "Masnavi",
    persian: ["سینه خواهم شرحه‌شرحه از فراق", "تا بگویم شرح درد اشتیاق"],
    transliteration: ["sine khāham sharhe-sharhe az ferāq", "tā beguyam sharh-e dard-e eshtiāq"],
    english: "I want a chest torn strip by strip from separation, so I can lay out the pain of longing.",
    source: "Masnavi, Book 1, lines 5-6",
    sungClip: null,
  },
  {
    id: "m1-04",
    work: "Masnavi",
    persian: ["هر کسی کو دور ماند از اصل خویش", "باز جوید روزگار وصل خویش"],
    transliteration: ["har kasi ku dur mānd az asl-e khish", "bāz juyad ruzegār-e vasl-e khish"],
    english: "Anyone who stays far from their own origin goes looking again for the time they were joined to it.",
    source: "Masnavi, Book 1, lines 7-8",
    sungClip: null,
  },
  {
    id: "m1-05",
    work: "Masnavi",
    persian: ["من به هر جمعیّتی نالان شدم", "جفت بدحالان و خوش‌حالان شدم"],
    transliteration: ["man be har jam'iyati nālān shodam", "joft-e bad-hālān o khosh-hālān shodam"],
    english: "I have wailed in every gathering. I have become a companion of the downcast and of the cheerful.",
    source: "Masnavi, Book 1, lines 9-10",
    sungClip: null,
  },
  {
    id: "m1-06",
    work: "Masnavi",
    persian: ["هر کسی از ظنّ خود شد یار من", "از درون من نجست اسرار من"],
    transliteration: ["har kasi az zann-e khod shod yār-e man", "az darun-e man najost asrār-e man"],
    english: "Everyone became my friend out of a guess of their own. They did not go looking inside me for my secrets.",
    source: "Masnavi, Book 1, lines 11-12",
    sungClip: null,
  },
  {
    id: "m1-07",
    work: "Masnavi",
    persian: ["سرّ من از نالهٔ من دور نیست", "لیک چشم و گوش را آن نور نیست"],
    transliteration: ["serr-e man az nāle-ye man dur nist", "lik chashm o gush rā ān nur nist"],
    english: "My secret is not far from my wail. But the eye and the ear do not have that light.",
    source: "Masnavi, Book 1, lines 13-14",
    sungClip: null,
  },
  {
    id: "m1-08",
    work: "Masnavi",
    persian: ["تن ز جان و جان ز تن مستور نیست", "لیک کس را دید جان دستور نیست"],
    transliteration: ["tan ze jān o jān ze tan mastur nist", "lik kas rā did-e jān dastur nist"],
    english: "The body is not veiled from the soul, nor the soul from the body. Still, no one is permitted to see the soul.",
    source: "Masnavi, Book 1, lines 15-16",
    sungClip: null,
  },
  {
    id: "m1-09",
    work: "Masnavi",
    persian: ["آتش است این بانگ نای و نیست باد", "هر که این آتش ندارد نیست باد"],
    transliteration: ["ātash ast in bāng-e nāy o nist bād", "har ke in ātash nadārad nist bād"],
    english: "This sound of the reed is fire, not wind. Whoever does not have this fire, let them come to nothing.",
    source: "Masnavi, Book 1, lines 17-18",
    sungClip: null,
  },
  {
    id: "m1-10",
    work: "Masnavi",
    persian: ["آتش عشق است کاندر نی فتاد", "جوشش عشق است کاندر می فتاد"],
    transliteration: ["ātash-e eshq ast k-andar ney fetād", "jush-e eshq ast k-andar mey fetād"],
    english: "It is the fire of love that fell into the reed. It is love coming to a boil that fell into the wine.",
    source: "Masnavi, Book 1, lines 19-20",
    sungClip: null,
  },
  {
    id: "m1-11",
    work: "Masnavi",
    persian: ["همچو نی زهری و تریاقی که دید؟", "همچو نی دمساز و مشتاقی که دید؟"],
    transliteration: ["hamcho ney zahri o teryāqi ke did", "hamcho ney dam-sāz o moshtāqi ke did"],
    english: "Who has seen a poison and an antidote like the reed? Who has seen a sympathizer and a yearning one like the reed?",
    source: "Masnavi, Book 1, lines 23-24",
    sungClip: null,
  },
  {
    id: "m1-12",
    work: "Masnavi",
    persian: ["در نیابد حال پخته هیچ خام", "پس سخن کوتاه باید والسّلام"],
    transliteration: ["dar nayābad hāl-e pokhte hich khām", "pas sokhan kutāh bāyad v-as-salām"],
    english: "No raw person grasps the state of a ripe one. So the speech should be brief, and that is the end of it.",
    source: "Masnavi, Book 1, lines 35-36",
    sungClip: null,
  },
  {
    id: "m1-13",
    work: "Masnavi",
    persian: ["بند بگسل، باش آزاد، ای پسر!", "چند باشی بند سیم و بند زر"],
    transliteration: ["band bogsel, bāsh āzād, ey pesar", "chand bāshi band-e sim o band-e zar"],
    english: "Undo the knot and be free, child. How long will you stay bound to silver and bound to gold?",
    source: "Masnavi, Book 1, lines 37-38",
    sungClip: null,
  },
  {
    id: "m1-14",
    work: "Masnavi",
    persian: ["چون که گل رفت و گلستان درگذشت", "نشنوی زآن پس ز بلبل سرگذشت"],
    transliteration: ["chon ke gol raft o golestān dargozasht", "nashnavi z-ān pas ze bolbol sargozasht"],
    english: "Once the rose has gone and the garden has passed, you will not hear the nightingale's story after that.",
    source: "Masnavi, Book 1, lines 57-58",
    sungClip: null,
  },
  {
    id: "m2-1529",
    work: "Masnavi",
    persian: ["از محبت تلخ‌ها شیرین شود", "از محبت مس‌ها زرین شود"],
    transliteration: ["az mohabbat talkh-hā shirin shavad", "az mohabbat mes-hā zarrin shavad"],
    english: "Affection turns bitter things sweet. Affection turns copper into gold.",
    source: "Masnavi, Book 2, couplet 1529",
    sungClip: null,
  },
  {
    id: "m3-3212",
    work: "Masnavi",
    persian: ["آب کم جو، تشنگی آور به‌دست", "تا بجوشد آب از بالا و پست"],
    transliteration: ["āb kam ju, teshnegi āvar be-dast", "tā bejushad āb az bālā o past"],
    english: "Ask for less water. Get hold of thirst, and water will surge from the high places and the low ones.",
    source: "Masnavi, Book 3, couplet 3212",
    sungClip: null,
  },
  {
    id: "sh1393",
    work: "Divan-e Shams",
    persian: ["مرده بدم زنده شدم، گریه بدم خنده شدم", "دولت عشق آمد و من دولت پاینده شدم"],
    transliteration: ["morde bodam zende shodam, gerye bodam khande shodam", "dowlat-e eshq āmad o man dowlat-e pāyande shodam"],
    english: "I was dead and I became alive. I was weeping and I became laughter. Love's fortune arrived, and I became a fortune that stays.",
    source: "Divan-e Shams, ghazal 1393, couplet 1",
    sungClip: null,
  },
  {
    id: "sh441",
    work: "Divan-e Shams",
    persian: ["بنمای رخ که باغ و گلستانم آرزوست", "بگشای لب که قند فراوانم آرزوست"],
    transliteration: ["benmāy rokh ke bāgh o golestānam ārzust", "bogshāy lab ke qand-e farāvānam ārzust"],
    english: "Show your face. What I want is a garden and a bed of roses. Open your lip. What I want is sugar, and plenty of it.",
    source: "Divan-e Shams, ghazal 441, couplet 1",
    sungClip: null,
  },
  {
    id: "sh37",
    work: "Divan-e Shams",
    persian: ["یار مرا، غار مرا، عشق جگرخوار مرا", "یار تویی، غار تویی، خواجه نگهدار مرا"],
    transliteration: ["yār-e marā, ghār-e marā, eshq-e jegar-khār-e marā", "yār toyi, ghār toyi, khāje negahdār-e marā"],
    english: "Friend for me, cave for me, love that eats at the liver for me. You are the friend, you are the cave. Keeper, hold on to me.",
    source: "Divan-e Shams, ghazal 37, couplet 1",
    sungClip: null,
  },
  {
    id: "sh463",
    work: "Divan-e Shams",
    persian: ["هر نفس آواز عشق می‌رسد از چپ و راست", "ما به فلک می‌رویم عزم تماشا که راست"],
    transliteration: ["har nafas āvāz-e eshq mi-resad az chap o rāst", "mā be falak mi-ravim azm-e tamāshā ke rāst"],
    english: "With every breath a call of love arrives from the left and from the right. We are going up to the sky. The outing is set. Who is ready?",
    source: "Divan-e Shams, ghazal 463, couplet 1",
    sungClip: null,
  },
  {
    id: "sh563",
    work: "Divan-e Shams",
    persian: ["دلا نزد کسی بنشین که او از دل خبر دارد", "به زیر آن درختی رو که او گل‌های تر دارد"],
    transliteration: ["delā nazd-e kasi benshin ke u az del khabar dārad", "be zir-e ān derakhti ro ke u gol-hā-ye tar dārad"],
    english: "Heart, sit down beside someone who has news of the heart. Go under that tree, the one with fresh roses.",
    source: "Divan-e Shams, ghazal 563, couplet 1",
    sungClip: null,
  },
  {
    id: "sh1855",
    work: "Divan-e Shams",
    persian: ["چه دانستم که این سودا مرا زین سان کند مجنون", "دلم را دوزخی سازد دو چشمم را کند جیحون"],
    transliteration: ["che dānestam ke in sowdā marā zin sān konad majnun", "delam rā duzakhi sāzad do chashmam rā konad jeyhun"],
    english: "How was I to know this longing would turn me into a madman like this, make a hell of my heart, and turn my two eyes into the Oxus?",
    source: "Divan-e Shams, ghazal 1855, couplet 1",
    sungClip: null,
  },
  {
    id: "sh1535",
    work: "Divan-e Shams",
    persian: ["بیا تا قدر یکدیگر بدانیم", "که تا ناگه ز یکدیگر نمانیم"],
    transliteration: ["biyā tā qadr-e yekdigar bedānim", "ke tā nāgah ze yekdigar namānim"],
    english: "Come, so we learn what the other is worth, and do not, all of a sudden, remain without each other.",
    source: "Divan-e Shams, ghazal 1535, couplet 1",
    sungClip: null,
  },
  {
    id: "sh1621",
    work: "Divan-e Shams",
    persian: ["چو غلام آفتابم هم از آفتاب گویم", "نه شبم نه شب پرستم که حدیث خواب گویم"],
    transliteration: ["cho gholām-e āftābam ham az āftāb guyam", "na shabam na shab-parastam ke hadis-e khāb guyam"],
    english: "Since I am a servant of the sun, I will speak of the sun as well. I am not the night and I do not worship the night, so I am not about to talk of sleep.",
    source: "Divan-e Shams, ghazal 1621, couplet 1",
    sungClip: null,
  },
  {
    id: "sh765",
    work: "Divan-e Shams",
    persian: ["هله نومید نباشی که تو را یار براند", "گرت امروز براند، نه، که فردات بخواند"],
    transliteration: ["hale nomid nabāshi ke to rā yār berānad", "garat emruz berānad, na, ke fardāt bekhānad"],
    english: "Do not settle into hopelessness, as if the friend has sent you away. If they send you away today, no: tomorrow they will call you.",
    source: "Divan-e Shams, ghazal 765, couplet 1",
    sungClip: null,
  },
  {
    id: "sh329",
    work: "Divan-e Shams",
    persian: ["بیایید بیایید که گلزار دمیده‌ست", "بیایید بیایید که دلدار رسیده‌ست"],
    transliteration: ["biyāyid biyāyid ke golzār damide-st", "biyāyid biyāyid ke deldār reside-st"],
    english: "Come along, come along, the rose-garden has opened. Come along, come along, the heart's dear one has arrived.",
    source: "Divan-e Shams, ghazal 329, couplet 1",
    sungClip: null,
  },
  {
    id: "sh818",
    work: "Divan-e Shams",
    persian: ["ساقیان سرمست در کار آمدند", "مستیان در کوی خمار آمدند"],
    transliteration: ["sāqiyān-e sarmast dar kār āmadand", "mastiyān dar kuy-e khammār āmadand"],
    english: "Tipsy cupbearers have shown up for the work. The drunks have shown up in the wine-shop lane.",
    source: "Divan-e Shams, ghazal 818, couplet 1",
    sungClip: null,
  },
  {
    id: "sh290",
    work: "Divan-e Shams",
    persian: ["بی یار مهل ما را بی‌یار مخسب امشب", "زنهار مخور با ما زنهار مخسب امشب"],
    transliteration: ["bi yār mahal mā rā, bi-yār makhsp emshab", "zenhār makhor bā mā, zenhār makhsp emshab"],
    english: "Do not leave us without the friend. Do not sleep without the friend tonight. Careful, do not drink beside us. Careful, do not sleep tonight.",
    source: "Divan-e Shams, ghazal 290, couplet 1",
    sungClip: null,
  },
  {
    id: "sh2280",
    work: "Divan-e Shams",
    persian: ["ای عاشقان ای عاشقان دیوانه‌ام کو سلسله", "ای سلسله جنبان جان عالم ز تو پرغلغله"],
    transliteration: ["ey āsheqān ey āsheqān divāne-am ku selsele", "ey selsele-jonbān-e jān ālam ze to por-gholghole"],
    english: "Lovers, lovers, I am out of my mind. Where is the chain? You who shake the chain of the soul, the world is an uproar because of you.",
    source: "Divan-e Shams, ghazal 2280, couplet 1",
    sungClip: null,
  },
  {
    id: "sh13",
    work: "Divan-e Shams",
    persian: ["ای باد بی‌آرام ما با گل بگو پیغام ما", "کای گل گریز اندر شکر چون گشتی از گلشن جدا"],
    transliteration: ["ey bād-e bi-ārām-e mā bā gol begu peyghām-e mā", "k-ey gol goriz andar shekar chon gashti az golshan jodā"],
    english: "Restless wind of ours, tell the rose our message: rose, run into the sugar, now that you have left the garden.",
    source: "Divan-e Shams, ghazal 13, couplet 1",
    sungClip: null,
  },
];

const seen = new Set<string>();
for (const verse of verses) {
  if (seen.has(verse.id)) {
    throw new Error(`Duplicate verse id ${verse.id}`);
  }
  seen.add(verse.id);
  if (verse.persian.some((line) => line.trim().length === 0)) {
    throw new Error(`Empty Persian line in ${verse.id}`);
  }
  if (verse.transliteration.some((line) => line.trim().length === 0)) {
    throw new Error(`Empty transliteration in ${verse.id}`);
  }
  if (verse.english.trim().length < 20 || !/\d/.test(verse.source)) {
    throw new Error(`Incomplete English or source in ${verse.id}`);
  }
  if (verse.sungClip !== null) {
    throw new Error(`Sung clip should be empty in this pack: ${verse.id}`);
  }
}

if (verses.length !== 30) {
  throw new Error(`Rumi Daily expected 30 verses, found ${verses.length}.`);
}

const byId = new Map(verses.map((verse) => [verse.id, verse]));

export function verseById(id: string): Verse | undefined {
  return byId.get(id);
}
