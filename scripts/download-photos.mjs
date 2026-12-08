#!/usr/bin/env node
/**
 * Manifest Üye Portreleri İndirme Yardımcısı
 *
 * Kullanım:
 * 1. `scripts/photo-sources.json` dosyası oluşturun (veya bu dosyadaki `PHOTO_SOURCES` alanını doldurun).
 * 2. Komutu çalıştırın: `npm run download-photos`
 *
 * Görseller `public/assets/members/<uye>.jpg` konumuna kaydedilir.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'assets', 'members');
const CONFIG_PATH = path.join(__dirname, 'photo-sources.json');

/**
 * İsteğe bağlı doğrudan URL haritası.
 * Alternatif olarak `scripts/photo-sources.json` dosyası oluşturabilirsiniz:
 * {
 *   "esin": "https://...",
 *   "hilal": "https://...",
 *   "lidya": "https://...",
 *   "mina": "https://...",
 *   "sueda": "https://...",
 *   "zeynep": "https://..."
 * }
 */
const DEFAULT_SOURCES = {
  esin: '',
  hilal: '',
  lidya: '',
  mina: '',
  sueda: '',
  zeynep: '',
};

async function loadSources() {
  try {
    const raw = await readFile(CONFIG_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SOURCES, ...parsed };
  } catch {
    return DEFAULT_SOURCES;
  }
}

async function downloadPhoto(memberId, url) {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) {
    console.log(`- [${memberId}] URL tanımlı değil, atlandı.`);
    return false;
  }

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Manifest-Portrait-Fetcher/1.0',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) {
    throw new Error(`Beklenmeyen içerik türü: ${contentType}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (buffer.byteLength < 1024) {
    throw new Error('Dosya boyutu çok küçük, geçersiz görsel olabilir.');
  }

  const targetPath = path.join(OUTPUT_DIR, `${memberId}.jpg`);
  await writeFile(targetPath, buffer);
  console.log(`✓ [${memberId}] Kaydedildi -> public/assets/members/${memberId}.jpg (${Math.round(buffer.byteLength / 1024)} KB)`);
  return true;
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  const sources = await loadSources();

  const entries = Object.entries(sources);
  const hasAnyUrl = entries.some(([, url]) => Boolean(url));

  if (!hasAnyUrl) {
    console.log('Tanımlı görsel URL’si bulunamadı.');
    console.log('İndirme için `scripts/photo-sources.json` dosyası oluşturup her üye için yüksek çözünürlüklü basın/Wikimedia görsel URL’si ekleyin.');
    console.log('Alternatif olarak orijinal fotoğrafları doğrudan `public/assets/members/<uye>.jpg` yoluna kopyalayabilirsiniz.');
    return;
  }

  let savedCount = 0;
  for (const [memberId, url] of entries) {
    try {
      const ok = await downloadPhoto(memberId, url);
      if (ok) savedCount += 1;
    } catch (error) {
      console.error(`✗ [${memberId}] İndirme başarısız: ${error.message}`);
    }
  }

  console.log(`\nTamamlandı: ${savedCount} fotoğraf güncellendi.`);
}

main().catch((err) => {
  console.error('Beklenmeyen hata:', err);
  process.exitCode = 1;
});
