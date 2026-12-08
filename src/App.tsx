import { useCallback, useEffect, useRef, useState } from 'react';
import { MEMBER_IDS, MEMBERS } from './data/members';
import type { QuizOption } from './data/questions';
import {
  calculateQuizResult,
  createShuffledQuiz,
  type QuizResult,
  type ShuffledQuestion,
} from './utils/quizEngine';
import { MemberPortrait } from './components/MemberPortrait';
import { generateAndDownloadStoryCard } from './utils/storyCardGenerator';

type ScreenPhase = 'intro' | 'quiz' | 'calculating' | 'result';
type SlideDirection = 'next' | 'prev';

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export function App() {
  const [phase, setPhase] = useState<ScreenPhase>('intro');
  const [questions, setQuestions] = useState<ShuffledQuestion[]>(() =>
    createShuffledQuiz()
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<SlideDirection>('next');
  const [answers, setAnswers] = useState<Record<number, QuizOption>>({});
  const [pendingOptionId, setPendingOptionId] = useState<string | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [resolvedPhotoSrc, setResolvedPhotoSrc] = useState<string | null>(null);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);
  const calcTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
      if (calcTimerRef.current) window.clearTimeout(calcTimerRef.current);
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const activeOptionId = pendingOptionId ?? selectedOption?.id ?? null;

  const startQuiz = () => {
    setPhase('quiz');
    setCurrentIndex(0);
    setDirection('next');
  };

  const resetQuiz = () => {
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    if (calcTimerRef.current) window.clearTimeout(calcTimerRef.current);

    setQuestions(createShuffledQuiz());
    setAnswers({});
    setPendingOptionId(null);
    setResult(null);
    setResolvedPhotoSrc(null);
    setCurrentIndex(0);
    setDirection('next');
    setPhase('quiz');
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  };

  const finishQuiz = useCallback(
    (finalAnswers: Record<number, QuizOption>) => {
      setPhase('calculating');
      const computed = calculateQuizResult(questions, finalAnswers);

      calcTimerRef.current = window.setTimeout(() => {
        setResult(computed);
        setPhase('result');
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      }, 1200);
    },
    [questions]
  );

  const handleSelectOption = (option: QuizOption) => {
    if (!currentQuestion || pendingOptionId !== null) return;

    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: option,
    };

    setAnswers(updatedAnswers);
    setPendingOptionId(option.id);

    advanceTimerRef.current = window.setTimeout(() => {
      setPendingOptionId(null);
      if (currentIndex < questions.length - 1) {
        setDirection('next');
        setCurrentIndex((prev) => prev + 1);
      } else {
        finishQuiz(updatedAnswers);
      }
    }, 230);
  };

  const handlePrevQuestion = () => {
    if (pendingOptionId !== null || currentIndex === 0) return;
    setDirection('prev');
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextExistingQuestion = () => {
    if (pendingOptionId !== null || !selectedOption) return;
    if (currentIndex < questions.length - 1) {
      setDirection('next');
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz(answers);
    }
  };

  const handleDownloadStory = async () => {
    if (!result || isGeneratingStory) return;
    setIsGeneratingStory(true);
    try {
      await generateAndDownloadStoryCard(result, resolvedPhotoSrc);
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const progressPercent =
    phase === 'quiz'
      ? ((currentIndex + 1) / questions.length) * 100
      : phase === 'calculating' || phase === 'result'
        ? 100
        : 0;

  const formattedCounter = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    questions.length
  ).padStart(2, '0')}`;

  return (
    <div className="editorial-stage">
      <div className="paper-grain-overlay" aria-hidden="true" />

      <main
        ref={scrollContainerRef}
        className={`magazine-frame ${
          phase === 'result' ? 'magazine-frame--result' : ''
        }`}
      >
        {/* Üst kesintisiz ilerleme çizgisi (Quiz sırasında) */}
        {phase === 'quiz' && (
          <div
            className="w-full h-[2.5px] shrink-0"
            style={{ backgroundColor: 'var(--pink-blush)' }}
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
          >
            <div
              className="h-full transition-all duration-300 ease-out"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: 'var(--pink-deep)',
              }}
            />
          </div>
        )}

        {/* EKRAN 1: DERGİ KAPAĞI GİRİŞİ */}
        {phase === 'intro' && (
          <section className="flex-1 flex flex-col justify-between px-6 safe-top-pad safe-bottom-pad animate-fade-rise">
            <header className="pt-2 flex items-center justify-between border-b pb-3.5 border-[var(--border-hairline)]">
              <span className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                MANIFEST
              </span>
              <span className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[var(--pink-deep)]">
                10 SORU
              </span>
            </header>

            <div className="my-auto py-8 flex flex-col items-center text-center">
              {/* 6 Üye İmza Renk Şeridi */}
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-7"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                }}
                aria-label="Manifest grup üyeleri renk paleti"
              >
                {MEMBER_IDS.map((id) => (
                  <span
                    key={id}
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: MEMBERS[id].colorHex }}
                    title={MEMBERS[id].name}
                  />
                ))}
              </div>

              <h1 className="font-editorial text-[40px] sm:text-[46px] md:text-[52px] leading-[1.08] font-semibold text-[var(--ink-primary)] tracking-[-0.02em]">
                Hangi Manifest Kızısın?
              </h1>

              <p className="mt-5 max-w-[340px] md:max-w-[460px] text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#452D36]">
                Sahne enerjinden kriz anındaki reflekslerine, arkadaşlık bağlarından
                hayallerine kadar seni yansıtan seçimleri yap; hangi Manifest üyesiyle
                aynı frekansta olduğunu keşfet.
              </p>

              {/* İnce dergi künye listesi */}
              <div
                className="mt-8 w-full max-w-[350px] md:max-w-[470px] py-4 px-4 rounded-[14px]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <p className="text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-2">
                  ALTI ENERJİ, TEK SAHNE
                </p>
                <p className="font-editorial italic font-medium text-[16px] md:text-[17px] leading-[1.65] tracking-normal text-[var(--ink-primary)]">
                  Esin Bahat · Hilal Yelekçi · Lidya Pınar · Mina Solak · Sueda Uluca · Zeynep Sude Oktay
                </p>
              </div>
            </div>

            <div className="pt-4 md:max-w-[420px] md:w-full md:mx-auto">
              <button
                type="button"
                onClick={startQuiz}
                className="w-full min-h-[54px] rounded-[14px] font-medium text-[15px] tracking-[0.02em] flex items-center justify-center gap-2.5 transition-transform duration-150 active:scale-[0.985] cursor-pointer"
                style={{
                  backgroundColor: 'var(--pink-deep)',
                  color: '#FFF9FA',
                  boxShadow: '0 10px 24px -12px rgba(181, 88, 118, 0.55)',
                }}
              >
                <span>Teste Başla</span>
                <ArrowRightIcon />
              </button>
            </div>
          </section>
        )}

        {/* EKRAN 2: 10 SORULUK TEST */}
        {phase === 'quiz' && currentQuestion && (
          <section className="flex-1 flex flex-col px-5 sm:px-6 pt-4 safe-bottom-pad">
            {/* Üst editoryal başlık ve sayaç */}
            <header className="flex items-center justify-between pb-3.5 border-b border-[var(--border-hairline)]">
              <span className="font-editorial text-[17px] font-semibold text-[var(--ink-primary)]">
                Hangi Manifest Kızısın?
              </span>
              <span
                className="font-editorial italic font-semibold text-[16px] tabular-nums"
                style={{ color: 'var(--pink-deep)' }}
              >
                {formattedCounter}
              </span>
            </header>

            {/* Soru + Seçenekler (Animasyonlu) */}
            <div
              key={currentQuestion.id}
              className={`flex-1 flex flex-col justify-between pt-5 ${
                direction === 'next' ? 'animate-enter-next' : 'animate-enter-prev'
              }`}
            >
              <div>
                <h2 className="font-editorial text-[23px] sm:text-[26px] md:text-[28px] leading-[1.35] font-semibold text-[var(--ink-primary)] mb-5 md:mb-6">
                  {currentQuestion.prompt}
                </h2>

                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-3"
                  role="radiogroup"
                  aria-label={currentQuestion.prompt}
                >
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = activeOptionId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => handleSelectOption(option)}
                        className="option-card w-full md:min-h-[78px] text-left px-3.5 py-3.5 md:px-4 md:py-4 flex items-center gap-3"
                      >
                        <span
                          className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[12px] font-semibold transition-colors"
                          style={{
                            backgroundColor: isSelected
                              ? 'var(--pink-deep)'
                              : 'var(--pink-blush)',
                            color: isSelected ? '#FFF9FA' : 'var(--ink-muted)',
                          }}
                        >
                          {OPTION_LABELS[idx]}
                        </span>
                        <span className="text-[15px] md:text-[15.5px] leading-[1.52] font-normal text-[var(--ink-primary)]">
                          {option.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Alt navigasyon (Geri & mevcut seçim varsa İleri) */}
              <div className="pt-5 pb-1 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentIndex === 0 || pendingOptionId !== null}
                  className="min-h-[44px] px-4 rounded-[10px] inline-flex items-center gap-1.5 text-[14px] font-medium transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-default"
                  style={{
                    color: 'var(--ink-muted)',
                    border: '1px solid var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <ArrowLeftIcon />
                  <span>Geri</span>
                </button>

                {selectedOption && (
                  <button
                    type="button"
                    onClick={handleNextExistingQuestion}
                    disabled={pendingOptionId !== null}
                    className="min-h-[44px] px-4 rounded-[10px] inline-flex items-center gap-1.5 text-[14px] font-medium transition-transform active:scale-[0.985] cursor-pointer"
                    style={{
                      color: '#FFF9FA',
                      backgroundColor: 'var(--pink-deep)',
                    }}
                  >
                    <span>
                      {currentIndex === questions.length - 1 ? 'Sonucu Gör' : 'İleri'}
                    </span>
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* EKRAN 3: 1.2 SANİYELİK GEÇİŞ EKRANI */}
        {phase === 'calculating' && (
          <section
            className="flex-1 flex flex-col items-center justify-center px-8 text-center animate-fade-rise"
            aria-live="polite"
          >
            <div className="flex items-center justify-center gap-2 h-9 mb-5" aria-hidden="true">
              <span className="rhythm-bar" style={{ animationDelay: '0ms' }} />
              <span className="rhythm-bar" style={{ animationDelay: '150ms' }} />
              <span className="rhythm-bar" style={{ animationDelay: '300ms' }} />
              <span className="rhythm-bar" style={{ animationDelay: '450ms' }} />
              <span className="rhythm-bar" style={{ animationDelay: '220ms' }} />
            </div>
            <p className="font-editorial italic font-medium text-[23px] text-[var(--ink-primary)]">
              Cevapların bir araya geliyor...
            </p>
          </section>
        )}

        {/* EKRAN 4: DERGİ KAPAĞI SONUÇ EKRANI */}
        {phase === 'result' && result && (
          <section className="flex-1 flex flex-col px-5 sm:px-6 md:px-8 pt-5 safe-bottom-pad animate-fade-rise">
            <header className="flex items-center justify-between pb-3.5 border-b border-[var(--border-hairline)] mb-5 md:mb-6">
              <span className="font-editorial text-[17px] font-semibold text-[var(--ink-primary)]">
                Hangi Manifest Kızısın?
              </span>
              <span
                className="px-3 py-1 rounded-full text-[12px] font-semibold tracking-[0.05em]"
                style={{
                  backgroundColor: 'var(--pink-deep)',
                  color: '#FFF9FA',
                }}
              >
                %{result.compatibilityPercent} Uyum
              </span>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 items-start">
              {/* Sol Sütun (iPad'de dergi portre sayfası) */}
              <div className="md:col-span-5 flex flex-col">
                <MemberPortrait
                  member={result.winner}
                  onResolvedImageChange={setResolvedPhotoSrc}
                />

                <div className="mt-5 text-center md:text-left">
                  <h2 className="font-editorial text-[34px] sm:text-[38px] md:text-[34px] leading-[1.1] font-semibold text-[var(--ink-primary)]">
                    {result.winner.name}
                  </h2>
                  <p
                    className="mt-1.5 font-editorial italic font-medium text-[20px] leading-[1.35]"
                    style={{ color: 'var(--pink-deep)' }}
                  >
                    {result.winner.title}
                  </p>

                  {/* Künye Etiketleri */}
                  <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2">
                    <MetaPill
                      dotColor={result.winner.colorHex}
                      label={`Temsil Rengi: ${result.winner.colorName}`}
                    />
                    <MetaPill label={`Burç: ${result.winner.zodiac}`} />
                    <MetaPill label={result.winner.role} />
                  </div>
                  <p className="mt-2.5 text-[13px] font-medium text-[var(--ink-muted)]">
                    {result.winner.education}
                  </p>
                </div>
              </div>

              {/* Sağ Sütun (iPad'de editoryal analiz & aksiyonlar) */}
              <div className="md:col-span-7 flex flex-col">
                <p className="text-[15px] md:text-[15.5px] leading-[1.7] text-[var(--ink-primary)] text-left">
                  {result.winner.summary}
                </p>

                {/* 2. "Neden [Üye Adı] Çıktın?" Şeffaf Dinamik Analiz */}
                <div
                  className="mt-5 p-4 sm:p-5 rounded-[14px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <h3 className="font-editorial text-[21px] font-semibold text-[var(--ink-primary)] mb-3.5">
                    Neden {result.winner.name} Çıktın?
                  </h3>
                  <ul className="flex flex-col gap-3.5">
                    {result.reasons.map((item) => (
                      <li
                        key={item.questionId}
                        className="flex items-start gap-2.5 text-[14.5px] md:text-[15px] leading-[1.65] text-[var(--ink-primary)]"
                      >
                        <span
                          className="mt-[9px] w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: 'var(--pink-deep)' }}
                        />
                        <span>{item.snippet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Kendi Ağzından Alıntı Kartı */}
                <blockquote
                  className="mt-4 p-5 rounded-[14px] relative"
                  style={{
                    backgroundColor: 'var(--pink-blush)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--pink-deep)] mb-2">
                    KENDİ AĞZINDAN
                  </span>
                  <p className="font-editorial italic font-medium text-[20px] md:text-[21px] leading-[1.52] tracking-normal text-[var(--ink-primary)]">
                    “{result.winner.quote}”
                  </p>
                  <footer className="mt-3 text-[13px] font-medium text-[var(--ink-muted)]">
                    — {result.winner.name}, {result.winner.quoteSource}
                  </footer>
                </blockquote>

                {/* 4. İkinci Yansıma */}
                <div
                  className="mt-4 px-4 py-3.5 rounded-[12px] flex items-center justify-between gap-2 text-[14px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <span className="text-[var(--ink-muted)]">
                    İkinci yansımanda{' '}
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      %{result.secondaryPercent} {result.secondaryMember.name}
                    </strong>{' '}
                    enerjisi var
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: result.secondaryMember.colorHex }}
                    aria-hidden="true"
                  />
                </div>

                {/* 5. Etkileşim Butonları */}
                <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadStory}
                    disabled={isGeneratingStory}
                    className="w-full sm:flex-[1.35] min-h-[54px] px-4 rounded-[14px] font-medium text-[14px] flex items-center justify-center gap-2 transition-transform active:scale-[0.985] cursor-pointer disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--pink-deep)',
                      color: '#FFF9FA',
                      boxShadow: '0 10px 24px -12px rgba(181, 88, 118, 0.5)',
                    }}
                  >
                    <DownloadIcon />
                    <span>
                      {isGeneratingStory
                        ? 'Hazırlanıyor...'
                        : 'Sonuç Kartını İndir (9:16 Hikaye)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="w-full sm:flex-1 min-h-[52px] px-4 rounded-[14px] font-medium text-[14px] flex items-center justify-center gap-2 transition-colors active:scale-[0.985] cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <RefreshIcon />
                    <span>Testi Tekrar Çöz</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function MetaPill({ label, dotColor }: { label: string; dotColor?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-medium"
      style={{
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--ink-primary)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      {dotColor && (
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: dotColor }}
        />
      )}
      <span>{label}</span>
    </span>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 2.75V11.75M9 11.75L5.5 8.25M9 11.75L12.5 8.25M3.25 13.75V14.5C3.25 14.9142 3.58579 15.25 4 15.25H14C14.4142 15.25 14.75 14.9142 14.75 14.5V13.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.75 8.75C14.75 11.9256 12.1756 14.5 9 14.5C5.82436 14.5 3.25 11.9256 3.25 8.75C3.25 5.57436 5.82436 3 9 3C11.12 3 12.9718 4.14764 13.9675 5.855M14.5 3.25V6.25H11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default App;
