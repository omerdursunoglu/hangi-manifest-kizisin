import type { MemberId } from './members';

export interface MemberPhotoSource {
  /** Yerel yüksek çözünürlüklü orijinal portre yolu (public/assets/members/*.jpg) */
  localPath: string;
  /** İsteğe bağlı doğrulanmış harici basın / Wikimedia görsel URL'si */
  remoteUrl?: string;
  /** Erişilebilirlik metni */
  alt: string;
}

/**
 * İki katmanlı Orijinal Fotoğraf Mimarisi:
 * 1. Öncelik: `/assets/members/<uye>.jpg` (yerel public klasörü)
 * 2. Yedek: `remoteUrl` (doğrulanmış basın veya Wikimedia görseli tanımlıysa)
 * 3. Son çare: UI tarafında üyenin imza rengi ve baş harflerini taşıyan editoryal monogram kartı
 */
const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const MEMBER_PHOTOS: Record<MemberId, MemberPhotoSource> = {
  esin: {
    localPath: `${BASE_URL}assets/members/esin.jpg`,
    remoteUrl: undefined,
    alt: 'Esin Bahat portre fotoğrafı',
  },
  hilal: {
    localPath: `${BASE_URL}assets/members/hilal.jpg`,
    remoteUrl: undefined,
    alt: 'Hilal Yelekçi portre fotoğrafı',
  },
  lidya: {
    localPath: `${BASE_URL}assets/members/lidya.jpg`,
    remoteUrl: undefined,
    alt: 'Lidya Pınar portre fotoğrafı',
  },
  mina: {
    localPath: `${BASE_URL}assets/members/mina.jpg`,
    remoteUrl: undefined,
    alt: 'Mina Solak portre fotoğrafı',
  },
  sueda: {
    localPath: `${BASE_URL}assets/members/sueda.jpg`,
    remoteUrl: undefined,
    alt: 'Sueda Uluca portre fotoğrafı',
  },
  zeynep: {
    localPath: `${BASE_URL}assets/members/zeynep.jpg`,
    remoteUrl: undefined,
    alt: 'Zeynep Sude Oktay portre fotoğrafı',
  },
};
