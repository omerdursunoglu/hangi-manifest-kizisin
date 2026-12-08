# Hangi Manifest Kızısın?

Türk pop grubu **Manifest** (Esin Bahat, Hilal Yelekçi, Lidya Pınar, Mina Solak, Sueda Uluca, Zeynep Sude Oktay) için geliştirilmiş, mobil öncelikli, 10 soruluk interaktif kişilik testi web uygulaması.

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi almak için:

```bash
npm run build
npm run preview
```

## Orijinal Üye Fotoğraflarını Ekleme

Uygulama iki katmanlı bir fotoğraf çözünürlük zinciri kullanır:

1. **Yerel yüksek çözünürlüklü dosyalar (Öncelikli):**
   - `public/assets/members/esin.jpg`
   - `public/assets/members/hilal.jpg`
   - `public/assets/members/lidya.jpg`
   - `public/assets/members/mina.jpg`
   - `public/assets/members/sueda.jpg`
   - `public/assets/members/zeynep.jpg`
2. **Harici doğrulanmış URL (Yedek):** `src/data/memberPhotos.ts` içerisindeki `remoteUrl` alanına basın veya Wikimedia bağlantısı eklenebilir.
3. **Editoryal Monogram Kartı (Son çare):** Fotoğraflar henüz eklenmemişse kırık görsel yerine her üyenin imza rengi ve baş harflerini taşıyan monogram kartı gösterilir.

### Tek Komutla Fotoğraf İndirme

`scripts/photo-sources.json` dosyasını aşağıdaki biçimde oluşturun:

```json
{
  "esin": "https://...",
  "hilal": "https://...",
  "lidya": "https://...",
  "mina": "https://...",
  "sueda": "https://...",
  "zeynep": "https://..."
}
```

Ardından şu komutu çalıştırın:

```bash
npm run download-photos
```

Görseller otomatik olarak `public/assets/members/*.jpg` olarak kaydedilir.

## Dosya Yapısı

- `src/data/members.ts` — 6 Manifest üyesinin doğrulanmış profilleri, künyeleri ve röportaj alıntıları
- `src/data/memberPhotos.ts` — Yerel ve harici fotoğraf yolları
- `src/data/questions.ts` — 10 soruluk test ve kişiselleştirilmiş `reasonSnippet` eşleşmeleri
- `src/utils/quizEngine.ts` — Seçenek karıştırma, +3/+1 puanlama, son 3 soru eşitlik bozma ve dinamik neden seçimi
- `src/utils/storyCardGenerator.ts` — HTML5 Canvas ile 1080×1920 (9:16) hikâye kartı üretimi
- `src/components/MemberPortrait.tsx` — 4:5 paspartulu portre çerçevesi ve yedek monogram kartı
- `scripts/download-photos.mjs` — Orijinal fotoğraf indirme aracı
