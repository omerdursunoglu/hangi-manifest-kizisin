import { useEffect, useRef, useState } from 'react';
import { MEMBER_PHOTOS } from '../data/memberPhotos';
import type { ManifestMember } from '../data/members';

interface MemberPortraitProps {
  member: ManifestMember;
  onResolvedImageChange?: (src: string | null) => void;
}

type PhotoStage = 'local' | 'remote' | 'monogram';

const loggedMissingNotice = new Set<string>();

export function MemberPortrait({
  member,
  onResolvedImageChange,
}: MemberPortraitProps) {
  const photo = MEMBER_PHOTOS[member.id];
  const [stage, setStage] = useState<PhotoStage>('local');
  const loggedRef = useRef(false);

  useEffect(() => {
    setStage('local');
    loggedRef.current = false;
  }, [member.id]);

  useEffect(() => {
    if (stage === 'local') {
      onResolvedImageChange?.(photo.localPath);
    } else if (stage === 'remote' && photo.remoteUrl) {
      onResolvedImageChange?.(photo.remoteUrl);
    } else {
      onResolvedImageChange?.(null);
    }
  }, [stage, photo.localPath, photo.remoteUrl, onResolvedImageChange]);

  const notifyDeveloperOnce = () => {
    if (loggedRef.current || loggedMissingNotice.has(member.id)) return;
    loggedRef.current = true;
    loggedMissingNotice.add(member.id);
    console.info(
      `[Manifest Portre] ${member.name} için orijinal fotoğraf henüz eklenmemiş. ` +
        `Yüksek çözünürlüklü portre görselini "public${photo.localPath}" konumuna ekleyebilir ` +
        `veya "npm run download-photos" aracını kullanabilirsiniz.`
    );
  };

  const handleImageError = () => {
    if (stage === 'local' && photo.remoteUrl) {
      setStage('remote');
      return;
    }
    notifyDeveloperOnce();
    setStage('monogram');
  };

  const activeSrc =
    stage === 'local'
      ? photo.localPath
      : stage === 'remote'
        ? photo.remoteUrl
        : undefined;

  return (
    <div
      className="relative w-full p-2.5 rounded-[16px]"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-hairline)',
        boxShadow: '0 10px 28px -18px rgba(38, 21, 28, 0.2)',
      }}
    >
      {/* 4:5 Dergi Portre Çerçevesi */}
      <div
        className="relative w-full aspect-[4/5] overflow-hidden rounded-[10px]"
        style={{ backgroundColor: 'var(--pink-blush)' }}
      >
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={photo.alt}
            onError={handleImageError}
            className="w-full h-full object-cover object-top block"
          />
        ) : (
          <EditorialMonogramCard member={member} />
        )}

        {/* Üyenin imza rengini taşıyan zarif köşe etiketi */}
        <div
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-[0.06em] uppercase"
          style={{
            backgroundColor: 'rgba(255, 249, 250, 0.92)',
            color: 'var(--ink-primary)',
            border: '1px solid var(--border-hairline)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: member.colorHex }}
          />
          <span>{member.colorName}</span>
        </div>
      </div>
    </div>
  );
}

function EditorialMonogramCard({ member }: { member: ManifestMember }) {
  return (
    <div
      className="w-full h-full relative flex flex-col items-center justify-between p-6 select-none"
      style={{
        background: `linear-gradient(160deg, #FFF9FA 0%, ${member.colorHex}18 55%, ${member.colorHex}33 100%)`,
      }}
    >
      {/* İnce dergi iç çerçevesi */}
      <div
        className="absolute inset-3 rounded-[6px] pointer-events-none"
        style={{ border: `1px solid ${member.colorHex}55` }}
      />

      <div className="w-full flex items-center justify-between pt-1 px-1">
        <span className="ml-auto text-[11.5px] tracking-[0.16em] uppercase font-semibold text-[var(--ink-muted)]">
          {member.zodiac}
        </span>
      </div>

      {/* Büyük Editorial Monogram */}
      <div className="flex flex-col items-center justify-center my-auto text-center">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-4"
          style={{
            border: `1.5px solid ${member.colorHex}`,
            backgroundColor: 'rgba(255, 249, 250, 0.85)',
          }}
        >
          <span
            className="font-editorial text-[40px] leading-none italic font-semibold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {member.initials}
          </span>
        </div>
        <p className="font-editorial font-semibold text-[24px] leading-tight text-[var(--ink-primary)]">
          {member.name}
        </p>
        <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {member.role}
        </p>
      </div>

      <div className="w-full flex items-center justify-center pb-1">
        <span
          className="h-[1px] w-10"
          style={{ backgroundColor: `${member.colorHex}80` }}
        />
      </div>
    </div>
  );
}
