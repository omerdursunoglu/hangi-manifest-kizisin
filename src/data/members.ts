export type MemberId = 'esin' | 'hilal' | 'lidya' | 'mina' | 'sueda' | 'zeynep';

export interface ManifestMember {
  id: MemberId;
  name: string;
  firstName: string;
  initials: string;
  title: string;
  colorName: string;
  colorHex: string;
  zodiac: string;
  education: string;
  role: string;
  quote: string;
  quoteSource: string;
  summary: string;
}

export const MEMBERS: Record<MemberId, ManifestMember> = {
  esin: {
    id: 'esin',
    name: 'Esin Bahat',
    firstName: 'Esin',
    initials: 'EB',
    title: 'Sakin Güç & Disiplinli Denge',
    colorName: 'Sarı',
    colorHex: '#E6B93D',
    zodiac: 'Aslan',
    education: 'Doğuş Üni. Psikoloji',
    role: 'Dansçı & Yardımcı Vokal',
    quote:
      'Kendinle gurur duy, çünkü çalışmayı hiçbir koşulda bırakmaz ve her zaman iyiyi seçersen başaracaksın.',
    quoteSource: 'Hürriyet',
    summary:
      'Uluslararası dans sporu disiplinini psikoloji altyapısının getirdiği sakin empatiyle birleştiren, yorulduğunda bile sonunu görüp pes etmeyen, kriz anlarında çevresini dengeleyen sıcak ve kararlı karakter.',
  },
  hilal: {
    id: 'hilal',
    name: 'Hilal Yelekçi',
    firstName: 'Hilal',
    initials: 'HY',
    title: 'Analitik Karizma & Sahne Mimarı',
    colorName: 'Mor',
    colorHex: '#8B5CF6',
    zodiac: 'Boğa',
    education: 'İTÜ Bilgisayar Mühendisliği',
    role: 'Baş Dansçı',
    quote:
      'Başvurduğum andan itibaren kendimi burada görüyordum çünkü en büyük hayalim bir kız grubunda olmaktı.',
    quoteSource: 'Hürriyet',
    summary:
      '"Gruptaki tek sayısalcı" zekâsıyla "swag ama seksi" dans disiplinini birleştiren; hedefini net bilen, aksilik çıktığında pratik ve esprili çözümler üreten, öz-ironisi yüksek güçlü karakter.',
  },
  lidya: {
    id: 'lidya',
    name: 'Lidya Pınar',
    firstName: 'Lidya',
    initials: 'LP',
    title: 'Sinematik Ruh & Derin Sadakat',
    colorName: 'Pembe',
    colorHex: '#E27AA0',
    zodiac: 'Yengeç',
    education: 'Yeditepe Üni. Rus Dili ve Edebiyatı',
    role: 'Baş Vokalist & Klip Yönetmeni',
    quote:
      'Genç yaşımda ameliyat masasına yatmaktan ya da oluşacak yara izlerinden zerre korkmadım çünkü halamı çok seviyordum.',
    quoteSource: 'Röportaj anlatımı',
    summary:
      'Kendi kliplerini yönetecek kadar görsel bir hikâye anlatıcısı; buz pateni ve edebiyattan beslenen zarif estetiğinin altında erken olgunlaşmış, sevdikleri için gözünü kırpmadan fedakârlık yapabilen derin bir kalp taşır.',
  },
  mina: {
    id: 'mina',
    name: 'Mina Solak',
    firstName: 'Mina',
    initials: 'MS',
    title: 'Tutkunun Ateşi & Net Aura',
    colorName: 'Kırmızı',
    colorHex: '#C9384B',
    zodiac: 'Boğa',
    education: 'Bilgi Üni. Sanat ve Kültür Yönetimi',
    role: 'Yardımcı Vokalist & Dansçı',
    quote: 'Kırmızı enerjimi ve tutkumun ateşini temsil ediyor.',
    quoteSource: 'Cumhuriyet',
    summary:
      'Bale ve Latin danslarından gelen sahne hâkimiyetini, sanat yönetimi vizyonu ve esprili netliğiyle harmanlar. Ne istediğini bilir, girdiği ortama "tam zamanlı" özgüven ve abla sıcaklığı taşır.',
  },
  sueda: {
    id: 'sueda',
    name: 'Sueda Uluca',
    firstName: 'Sueda',
    initials: 'SU',
    title: 'Akışa Güvenen Enerji & Sıcak Işık',
    colorName: 'Yeşil',
    colorHex: '#4A9B74',
    zodiac: 'Aslan',
    education: 'Özyeğin Üni. İletişim Tasarımı',
    role: 'Ana Vokalist',
    quote: 'Her şey çok güzel olacak, sürece güven.',
    quoteSource: 'Hürriyet',
    summary:
      'Grubun en genç üyesi ama ana vokal gücüyle sahneyi dolduran enerjisi; iletişim tasarımı gözüyle anları estetik ve samimi biçimde yakalayan, en zor tempolarda bile dostlukla neşeyi canlı tutan pozitif ruh.',
  },
  zeynep: {
    id: 'zeynep',
    name: 'Zeynep Sude Oktay',
    firstName: 'Zeynep',
    initials: 'ZO',
    title: 'Cool Vizyon & Ekip Ruhu',
    colorName: 'Mavi',
    colorHex: '#3E7CB1',
    zodiac: 'Koç',
    education: 'Marmara Üni. Halkla İlişkiler',
    role: 'Yardımcı Vokalist & Rap/Dans',
    quote:
      'Beni bu süreçte en çok motive eden şeyse arkadaşlarımdı. O birlik ve beraberlik bazen her şeyin üstesinden gelmenizi sağlıyor.',
    quoteSource: 'Hürriyet',
    summary:
      'Dışarıdan son derece cool, ritmik ve global hedeflere kilitlenmiş bir duruş sergilerken; içinde temkinli düşünen, son ana kadar ayaklarını yere basan ve gerçek gücünü ekip bağından alan Koç enerjisi.',
  },
};

export const MEMBER_IDS: MemberId[] = [
  'esin',
  'hilal',
  'lidya',
  'mina',
  'sueda',
  'zeynep',
];
