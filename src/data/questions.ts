import type { MemberId } from './members';

export interface QuizOption {
  id: string;
  text: string;
  primaryMember: MemberId;
  secondaryMember: MemberId;
  reasonSnippet: string;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt:
      'Çok yoğun, uykusuz bir projenin son düzlüğündesin. Seni ayakta tutan iç ses hangisi?',
    options: [
      {
        id: 'q1-esin',
        text: 'Bir sonu olduğunu biliyorum; çalışmayı bırakmaz ve iyiyi seçersem kesin başarırım.',
        primaryMember: 'esin',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Yorulsan bile sonunu görerek disiplinle devam etmen, Esin'in psikoloji ve sporcu sabrıyla birebir örtüşüyor.",
      },
      {
        id: 'q1-hilal',
        text: 'Planımı kurdum, zaten en başından beri bu işi başaracağımı biliyordum.',
        primaryMember: 'hilal',
        secondaryMember: 'mina',
        reasonSnippet:
          "Analitik özgüvenin ve hedefini en baştan net görmen, Hilal'in mühendis zihniyle aynı frekansta.",
      },
      {
        id: 'q1-lidya',
        text: 'Ortaya çıkacak hikâyeyi ve sahneyi kafamda film gibi kurgulamak beni canlı tutuyor.',
        primaryMember: 'lidya',
        secondaryMember: 'sueda',
        reasonSnippet:
          "İşi zihninde sinematik bir hikâyeye dönüştürmen, kendi kliplerini yöneten Lidya'nın dünyasıyla uyuşuyor.",
      },
      {
        id: 'q1-mina',
        text: 'İçimdeki tutku ateşi yüksek; yapıyorsam tam zamanlı ve en iyisini yaparım.',
        primaryMember: 'mina',
        secondaryMember: 'zeynep',
        reasonSnippet:
          'Yaptığın işe tüm ateşinle ve "tam zamanlı" bir netlikle sarılman, Mina\'nın kırmızı enerjisini yansıtıyor.',
      },
      {
        id: 'q1-sueda',
        text: 'Sürece güveniyorum, ekipçe güle oynaya bu tempoyu da atlatacağız.',
        primaryMember: 'sueda',
        secondaryMember: 'esin',
        reasonSnippet:
          "Zorlu tempolarda bile sürece güvenip neşeyi koruman, Sueda'nın ışıklı akışıyla aynı tonda.",
      },
      {
        id: 'q1-zeynep',
        text: 'Yanımdaki arkadaşlarımın enerjisi bana yeter; o birlik her şeyin üstesinden gelir.',
        primaryMember: 'zeynep',
        secondaryMember: 'lidya',
        reasonSnippet:
          'En büyük yakıtını ekip bağından alman, Zeynep\'in "birlik ve beraberlik" mottosuyla doğrudan kesişiyor.',
      },
    ],
  },
  {
    id: 2,
    prompt:
      'Yurt dışı seyahatinde dışarı çıkmana 10 dakika kala saç şekillendiricin bozuldu. Tepkin?',
    options: [
      {
        id: 'q2-hilal',
        text: 'Hiç strese girmem; pratik bir B planı bulur, gerekirse şakasına bambaşka bir stil dener eğlenirim.',
        primaryMember: 'hilal',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Aksilikte paniklemek yerine pratik ve öz-ironik bir çözüm üretmen, Tokyo'da perukla durumu eğlenceye çeviren Hilal'in ta kendisi.",
      },
      {
        id: 'q2-esin',
        text: 'Sakin kalırım, elimdekiyle en temiz ve düzenli görünümü çıkarıp çıkarım.',
        primaryMember: 'esin',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Kriz anında paniği sıfırlayıp sakin bir denge kurman, Esin'in soğukkanlı mizacını gösteriyor.",
      },
      {
        id: 'q2-mina',
        text: 'Aksesuarımı takar, tavrımı yükseltirim; asıl olay taşıdığın auradır.',
        primaryMember: 'mina',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Detaylara takılmadan sahneyi auranla yönetmen, Mina'nın baskın karizmasına çok yakın.",
      },
      {
        id: 'q2-lidya',
        text: 'Bunu anın estetiğine dönüştürür, daha doğal ve sinematik bir hava yakalarım.',
        primaryMember: 'lidya',
        secondaryMember: 'mina',
        reasonSnippet:
          "Kusuru bile estetik bir hikâyeye çevirmen, Lidya'nın sanatsal bakış açısını yansıtıyor.",
      },
      {
        id: 'q2-sueda',
        text: 'Bu komik anı hemen videoya çekip gülerek hazırlanırım, anı yaşamak önemli.',
        primaryMember: 'sueda',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Aksilikleri bile neşeli bir anıya dönüştürmen, Sueda'nın samimi vlog enerjisiyle birebir.",
      },
      {
        id: 'q2-zeynep',
        text: "İlk 2 dakika biraz gerilirim ama sonra 'bu kadar stres olacak bir şey yok' deyip cool bir kombinle çıkarım.",
        primaryMember: 'zeynep',
        secondaryMember: 'esin',
        reasonSnippet:
          "Önce temkinli gerilip sonra özgüvenle silkelenmen, Zeynep'in kendi kendine verdiği o meşhur öğütle aynı.",
      },
    ],
  },
  {
    id: 3,
    prompt: 'Arkadaş grubunda gizli rolün hangisi?',
    options: [
      {
        id: 'q3-esin',
        text: 'Herkesin gelip dertleştiği, yargılamadan dinleyen güvenli liman.',
        primaryMember: 'esin',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Çevrendekilere yargısız bir güvenli alan açman, Esin'in psikoloji temelli sıcak empatisiyle birebir örtüşüyor.",
      },
      {
        id: 'q3-hilal',
        text: 'Hem mantıklı planı kuran hem de grupta en beklenmedik espriyi patlatan kişi.',
        primaryMember: 'hilal',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Analitik aklı keskin bir mizahla birleştirmen, Hilal'in gruptaki zeki ve esprili konumunu yansıtıyor.",
      },
      {
        id: 'q3-lidya',
        text: 'İnce detayları fark eden, sevdikleri için gözünü kırpmadan her şeyi göze alan sırdaş.',
        primaryMember: 'lidya',
        secondaryMember: 'esin',
        reasonSnippet:
          "Sevdiklerin için sessizce ama derinden her şeyi göze alabilmen, Lidya'nın sadık kalbiyle aynı çizgide.",
      },
      {
        id: 'q3-mina',
        text: 'Gerektiğinde masaya yumruğunu koyan, net tavsiyeler veren güçlü abla enerjisi.',
        primaryMember: 'mina',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Net sınırlar çizen korumacı tavrın, Mina'nın girdiği ortama taşıdığı özgüvenli abla enerjisiyle uyuşuyor.",
      },
      {
        id: 'q3-sueda',
        text: 'Ortamın modunu bir saniyede yükselten, herkesin sarılmak istediği neşe kaynağı.',
        primaryMember: 'sueda',
        secondaryMember: 'mina',
        reasonSnippet:
          "En yorgun anlarda bile etrafına sıcaklık bulaştırman, Sueda'nın pozitif ve birleştirici ışığını taşıyor.",
      },
      {
        id: 'q3-zeynep',
        text: 'Dışarıdan cool görünüp ekibini her koşulda koruyan, sadık takım oyuncusu.',
        primaryMember: 'zeynep',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Sakin ve cool duruşunun altında ekibini sonuna kadar kollaman, Zeynep'in güçlü takım ruhunu yansıtıyor.",
      },
    ],
  },
  {
    id: 4,
    prompt: 'Kendini en özgür ve gerçek hissettiğin ifade biçimi hangisi?',
    options: [
      {
        id: 'q4-esin',
        text: 'Ritmin içine tam disiplinle girip bedenimle konuşmak.',
        primaryMember: 'esin',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Bedenini yüksek bir disiplin ve ritim uyumuyla ifade etmen, Esin'in dans sporu geçmişiyle doğrudan bağlanıyor.",
      },
      {
        id: 'q4-hilal',
        text: 'Keskin, güçlü ve özgüvenli bir koreografiyi sıfır hatayla çıkarmak.',
        primaryMember: 'hilal',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Güçlü koreografiyi milimetrik keskinlikle taşıman, baş dansçı Hilal'in sahne mimarisiyle birebir.",
      },
      {
        id: 'q4-lidya',
        text: 'Duygusu yoğun bir şarkı söylemek ya da bir sahnenin yönetmenliğini hayal etmek.',
        primaryMember: 'lidya',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Vokal duygusunu görsel bir sahne diliyle birleştirmen, Lidya'nın sanatçı ve yönetmen yönünü yansıtıyor.",
      },
      {
        id: 'q4-mina',
        text: 'Göz teması kurarak sahne hâkimiyetini ele almak ve iz bırakmak.',
        primaryMember: 'mina',
        secondaryMember: 'esin',
        reasonSnippet:
          "Bakışın ve duruşunla bulunduğu alanı sahiplenmen, Mina'nın Latin ve bale disiplininden gelen sahne gücüyle örtüşüyor.",
      },
      {
        id: 'q4-sueda',
        text: 'İçten gelen güçlü bir vokal veya filtresiz, samimi bir sohbet paylaşmak.',
        primaryMember: 'sueda',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Duyguyu filtresiz bir samimiyet ve ses gücüyle aktarman, Sueda'nın ana vokal enerjisinin özeti.",
      },
      {
        id: 'q4-zeynep',
        text: 'Hızlı ritimler, keskin sözler ve kendi özgün tavrımı koymak.',
        primaryMember: 'zeynep',
        secondaryMember: 'mina',
        reasonSnippet:
          "Keskin ritimlerde kendi özgün tavrını öne çıkarman, Zeynep'in rap ve dinamik sahne kimliğiyle tam uyumlu.",
      },
    ],
  },
  {
    id: 5,
    prompt: 'Büyük bir fırsat kapını çaldı ve seçilmeyi bekliyorsun. İçinden ne geçer?',
    options: [
      {
        id: 'q5-lidya',
        text: 'İlk adımı iyi attıysam hislerim bana doğru yerde olduğumu söyler.',
        primaryMember: 'lidya',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Sezgilerine ve ilk anın duygusal doğruluğuna kulak vermen, Lidya'nın derin içgüdüsüyle aynı çizgide.",
      },
      {
        id: 'q5-hilal',
        text: 'Zaten başvurduğum gün kendimi o sahnede görmüştüm.',
        primaryMember: 'hilal',
        secondaryMember: 'mina',
        reasonSnippet:
          "Yola çıktığın ilk andan itibaren kendini hedefinde görmen, Hilal'in net kararlılığıyla birebir örtüşüyor.",
      },
      {
        id: 'q5-zeynep',
        text: 'Resmen ismim açıklanana kadar kesinleşti demem, temkinliyim.',
        primaryMember: 'zeynep',
        secondaryMember: 'esin',
        reasonSnippet:
          "Son ana kadar ayaklarını yere sağlam basıp temkinli kalman, Zeynep'in gerçekçi sağduyusunu taşıyor.",
      },
      {
        id: 'q5-sueda',
        text: "İlk büyük performansta ışığı yakaladığım an 'tamam, oluyor' derim.",
        primaryMember: 'sueda',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Akışın içinde parladığın o ilk sahne anıyla ikna olman, Sueda'nın sürece güvenen yapısıyla aynı tonda.",
      },
      {
        id: 'q5-esin',
        text: 'Emeğimin karşılığının geleceğini bilerek son ana kadar çalışmaya devam ederim.',
        primaryMember: 'esin',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Bekleyişi bile çalışarak ve emeğe sadık kalarak geçirmen, Esin'in sarsılmaz disiplininin yansıması.",
      },
      {
        id: 'q5-mina',
        text: 'Hazırım; sahne beni bekliyor, gerisi benim enerjim.',
        primaryMember: 'mina',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Hazır olduğun an tereddüt etmeden sahneyi sahiplenmen, Mina'nın tutkulu özgüveniyle eşleşiyor.",
      },
    ],
  },
  {
    id: 6,
    prompt: 'Boş bir pazar gününde zihnini en çok ne besler?',
    options: [
      {
        id: 'q6-lidya',
        text: 'Edebiyat, güçlü filmler, astroloji sohbetleri ve sessiz bir hayal dünyası.',
        primaryMember: 'lidya',
        secondaryMember: 'esin',
        reasonSnippet:
          "Edebiyat ve sinemadan beslenen zengin iç dünyan, Rus Dili ve Edebiyatı okuyan Lidya'nın dünyasıyla doğrudan buluşuyor.",
      },
      {
        id: 'q6-hilal',
        text: 'Yeni bir beceri/teknik çözmek, müzik listeleri karıştırmak ve kafayı dinlemek.',
        primaryMember: 'hilal',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Zihnini yeni teknikler çözerek dinlendirmen, mühendislik ve dansı bir arada yürüten Hilal'in ritmiyle aynı.",
      },
      {
        id: 'q6-esin',
        text: 'Hareket etmek, insan psikolojisine dair içerikler ve düzenli bir rutin.',
        primaryMember: 'esin',
        secondaryMember: 'mina',
        reasonSnippet:
          "İnsan psikolojisine duyduğun merak ve dengeli rutin sevgin, Esin'in günlük yaşam enerjisini yansıtıyor.",
      },
      {
        id: 'q6-mina',
        text: 'Sanat sergileri, iyi müzik, şık bir kahve ve ilham verici sohbetler.',
        primaryMember: 'mina',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Sanatla iç içe şık ve ilham verici bir pazar anlayışın, sanat yönetimi okuyan Mina'nın zevkiyle birebir.",
      },
      {
        id: 'q6-sueda',
        text: 'Görsel tasarım fikirleri, kamera karşısında eğlenceli anlar ve sevdiklerimle buluşmak.',
        primaryMember: 'sueda',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Görsel estetikle samimi anları birleştirmen, iletişim tasarımı okuyan Sueda'nın yaratıcı dünyasıyla örtüşüyor.",
      },
      {
        id: 'q6-zeynep',
        text: 'Yeni beatler dinlemek, söz karalamak ve yakın çevremle plansız vakit geçirmek.',
        primaryMember: 'zeynep',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Ritimlerin arasında söz karalarken yakınlarınla doğaçlama kalman, Zeynep'in doğal ve cool hâliyle uyuşuyor.",
      },
    ],
  },
  {
    id: 7,
    prompt:
      'Biri seni haksız yere eleştirdiğinde ya da üzerine geldiğinde nasıl karşılık verirsin?',
    options: [
      {
        id: 'q7-esin',
        text: 'İçime atıp kırılabilirim ama sonunda kendi doğrularımdan şaşmadan dimdik konuşurum.',
        primaryMember: 'esin',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Hassasiyetini korurken kendi doğrularından asla ödün vermemen, Esin'in yumuşak ama sarsılmaz duruşunu gösteriyor.",
      },
      {
        id: 'q7-hilal',
        text: 'Meseleyi mizahla ve soğukkanlı bir özgüvenle küçültüp yoluma bakarım.',
        primaryMember: 'hilal',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Gerginliği soğukkanlı bir espri anlayışıyla etkisiz bırakman, Hilal'in pratik zekâsıyla birebir.",
      },
      {
        id: 'q7-lidya',
        text: 'Sessizce olgunluğumu korurum; beni gerçekten tanıyanların sevgisi bana yeter.',
        primaryMember: 'lidya',
        secondaryMember: 'esin',
        reasonSnippet:
          "Gürültüye kapılmadan erken olgunlaşmış bir zarafetle durman, Lidya'nın vakur mizacını yansıtıyor.",
      },
      {
        id: 'q7-mina',
        text: 'Lafı dolandırmadan, net ve saygılı bir dille sınırımı çizerim.',
        primaryMember: 'mina',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Doğrudan ve net bir sınır çizgisi çekmen, Mina'nın hiçbir belirsizliğe yer bırakmayan tavrıyla aynı.",
      },
      {
        id: 'q7-sueda',
        text: 'Olumsuz enerjiyi üzerime yapıştırmam, beni sevenlerin enerjisine odaklanırım.',
        primaryMember: 'sueda',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Negatifliği geride bırakıp ışığını sevenlerine saklaman, Sueda'nın dirençli pozitifliğini taşıyor.",
      },
      {
        id: 'q7-zeynep',
        text: 'Ekibimle omuz omuza durur, cevabı lafla değil yaptığım işin başarısıyla veririm.',
        primaryMember: 'zeynep',
        secondaryMember: 'mina',
        reasonSnippet:
          "Söz yarışına girmek yerine cevabı başarınla vermen, Zeynep'in hırslı ve hedef odaklı Koç enerjisiyle uyumlu.",
      },
    ],
  },
  {
    id: 8,
    prompt: 'Stil ve renk seçerken içgüdün seni nereye çeker?',
    options: [
      {
        id: 'q8-esin',
        text: 'Güneş gibi sıcak, enerjik ve imza niteliğinde parlak bir dokunuş.',
        primaryMember: 'esin',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Sıcak ve aydınlık sarı tonlarına çekilmen, Esin'in ortama güven veren güneşli enerjisiyle doğrudan örtüşüyor.",
      },
      {
        id: 'q8-hilal',
        text: 'Gizemli, modern, hafif keskin ve cool tonlar.',
        primaryMember: 'hilal',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Modern ve hafif gizemli mor estetiğini seçmen, Hilal'in keskin sahne karizmasıyla birebir.",
      },
      {
        id: 'q8-lidya',
        text: 'Romantik, yumuşak ama arkasında zarif bir dramatik güç taşıyan pembe tonlar.',
        primaryMember: 'lidya',
        secondaryMember: 'mina',
        reasonSnippet:
          "Yumuşak romantizmin içinde dramatik bir güç barındırman, Lidya'nın imza pembe dünyasını yansıtıyor.",
      },
      {
        id: 'q8-mina',
        text: 'İddialı, tutkulu ve odaya girince hemen fark edilen güçlü kırmızı vurgular.',
        primaryMember: 'mina',
        secondaryMember: 'esin',
        reasonSnippet:
          "İddialı ve tutkulu kırmızı enerjisini sahiplenmen, Mina'nın kendi sözleriyle anlattığı ateşle aynı frekansta.",
      },
      {
        id: 'q8-sueda',
        text: 'Taze, canlı, doğal ve pozitif bir yeşil ferahlığı.',
        primaryMember: 'sueda',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Canlı ve taze bir yeşil ferahlığına yönelmen, Sueda'nın doğal neşesi ve estetik bakışıyla tam uyumlu.",
      },
      {
        id: 'q8-zeynep',
        text: 'Özgün, dinamik, sokak modasına göz kırpan mavi ve kontrast detaylar.',
        primaryMember: 'zeynep',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Dinamik mavi tonları ve sokak stili kontrastları sevmen, Zeynep'in cool ve modern imajıyla birebir.",
      },
    ],
  },
  {
    id: 9,
    prompt: 'Sevdiğin birine bağlılığını nasıl gösterirsin?',
    options: [
      {
        id: 'q9-lidya',
        text: 'Sözle yetinmem; onun için gerçekten büyük ve kalıcı bir fedakârlık yapmaktan korkmam.',
        primaryMember: 'lidya',
        secondaryMember: 'esin',
        reasonSnippet:
          "Sevgiyi büyük ve korkusuz bir fedakârlıkla kanıtlaman, Lidya'nın röportajlara yansıyan derin bağlılığıyla birebir.",
      },
      {
        id: 'q9-esin',
        text: 'Her zaman yanında durarak, dinleyerek ve duygusal olarak onu toparlayarak.',
        primaryMember: 'esin',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Varlığınla karşındakini sessizce toparlayıp güç vermen, Esin'in şefkatli ve dengeli sevgisini yansıtıyor.",
      },
      {
        id: 'q9-sueda',
        text: 'Doğum günlerini ve küçük anları unutulmaz kutlamalara çevirip neşemi paylaşarak.',
        primaryMember: 'sueda',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Özel anları coşkulu bir kutlamaya dönüştürmen, Sueda'nın sevdiklerine değer katan sıcak enerjisiyle aynı.",
      },
      {
        id: 'q9-zeynep',
        text: 'Zor gününde arkasında duvar gibi durup ona özgüven vererek.',
        primaryMember: 'zeynep',
        secondaryMember: 'mina',
        reasonSnippet:
          "En zor günde sırtını dayayabileceği sağlam bir duvar olman, Zeynep'in sarsılmaz dostluk anlayışını gösteriyor.",
      },
      {
        id: 'q9-mina',
        text: 'Korumacı bir sahiplenmeyle ve gerektiğinde onun yerine savaşarak.',
        primaryMember: 'mina',
        secondaryMember: 'zeynep',
        reasonSnippet:
          "Sevdiklerini cesurca koruyup kollaman, Mina'nın tutkulu ve sahiplenici kalbiyle birebir örtüşüyor.",
      },
      {
        id: 'q9-hilal',
        text: 'Hayatını kolaylaştıracak somut çözümler üreterek ve birlikte güçlenerek.',
        primaryMember: 'hilal',
        secondaryMember: 'esin',
        reasonSnippet:
          "Sevgini hayatı kolaylaştıran somut adımlarla göstermen, Hilal'in pratik ve çözüm odaklı zekâsını yansıtıyor.",
      },
    ],
  },
  {
    id: 10,
    prompt:
      'Bundan 5 yıl sonra insanlar seni tek bir cümleyle anlatsa hangisini duymak istersin?',
    options: [
      {
        id: 'q10-esin',
        text: "'Hem çok çalıştı hem kalbinin iyiliğinden hiç vazgeçmedi.'",
        primaryMember: 'esin',
        secondaryMember: 'sueda',
        reasonSnippet:
          "Çalışkanlığı iyilikle yan yana koyman, Esin'in 'iyiyi seçersen başaracaksın' hayat felsefesiyle tam bir uyum içinde.",
      },
      {
        id: 'q10-hilal',
        text: "'Hem zekâsıyla hem yeteneğiyle kendi kurallarını yazdı.'",
        primaryMember: 'hilal',
        secondaryMember: 'mina',
        reasonSnippet:
          "Zekâ ve yeteneği tek potada eritme vizyonun, Hilal'in kendi kurallarını kuran güçlü çizgisiyle birebir.",
      },
      {
        id: 'q10-lidya',
        text: "'Duygusuyla ve hikâyesiyle insanların kalbine dokundu.'",
        primaryMember: 'lidya',
        secondaryMember: 'esin',
        reasonSnippet:
          "İnsanların kalbinde iz bırakan bir hikâye anlatmak istemen, Lidya'nın sinematik ve duygusal ruhunu özetliyor.",
      },
      {
        id: 'q10-mina',
        text: "'Girdiği her yerde tutkusuyla ve duruşuyla iz bıraktı.'",
        primaryMember: 'mina',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Tutkun ve net duruşunla silinmez bir iz bırakma arzun, Mina'nın güçlü aurasıyla doğrudan kesişiyor.",
      },
      {
        id: 'q10-sueda',
        text: "'Hayallerinin peşinden gitti ve enerjisiyle herkesi iyileştirdi.'",
        primaryMember: 'sueda',
        secondaryMember: 'lidya',
        reasonSnippet:
          "Hayallerinin peşinden giderken enerjinle etrafını iyileştirmen, Sueda'nın ışıklı vizyonuyla birebir örtüşüyor.",
      },
      {
        id: 'q10-zeynep',
        text: "'Kendi köklerinden güç alıp dünyaya açıldı.'",
        primaryMember: 'zeynep',
        secondaryMember: 'hilal',
        reasonSnippet:
          "Köklerine ve ekibine bağlı kalıp global bir vizyona açılman, Zeynep'in sınırları aşan hedefiyle aynı çizgide.",
      },
    ],
  },
];
