import { MEMBERS, MEMBER_IDS, type ManifestMember, type MemberId } from '../data/members';
import { QUIZ_QUESTIONS, type QuizOption, type QuizQuestion } from '../data/questions';

export interface ShuffledQuestion {
  id: number;
  prompt: string;
  options: QuizOption[];
}

export interface ReasonItem {
  questionId: number;
  snippet: string;
  isPrimary: boolean;
}

export interface QuizResult {
  winner: ManifestMember;
  compatibilityPercent: number;
  secondaryMember: ManifestMember;
  secondaryPercent: number;
  reasons: ReasonItem[];
  scores: Record<MemberId, number>;
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createShuffledQuiz(
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): ShuffledQuestion[] {
  return questions.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: shuffleArray(q.options),
  }));
}

export function calculateQuizResult(
  questions: ShuffledQuestion[],
  answers: Record<number, QuizOption>
): QuizResult {
  const scores: Record<MemberId, number> = {
    esin: 0,
    hilal: 0,
    lidya: 0,
    mina: 0,
    sueda: 0,
    zeynep: 0,
  };

  const lastThreeScores: Record<MemberId, number> = {
    esin: 0,
    hilal: 0,
    lidya: 0,
    mina: 0,
    sueda: 0,
    zeynep: 0,
  };

  const finalQuestionScores: Record<MemberId, number> = {
    esin: 0,
    hilal: 0,
    lidya: 0,
    mina: 0,
    sueda: 0,
    zeynep: 0,
  };

  const totalQuestions = questions.length;

  questions.forEach((question, index) => {
    const selected = answers[question.id];
    if (!selected) return;

    scores[selected.primaryMember] += 3;
    scores[selected.secondaryMember] += 1;

    // Eşitlik bozma: son 3 soru (değerler / sevgi dili / vizyon)
    if (index >= totalQuestions - 3) {
      lastThreeScores[selected.primaryMember] += 3;
      lastThreeScores[selected.secondaryMember] += 1;
    }

    if (index === totalQuestions - 1) {
      finalQuestionScores[selected.primaryMember] += 3;
      finalQuestionScores[selected.secondaryMember] += 1;
    }
  });

  const rankedIds = [...MEMBER_IDS].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    if (lastThreeScores[b] !== lastThreeScores[a]) {
      return lastThreeScores[b] - lastThreeScores[a];
    }
    if (finalQuestionScores[b] !== finalQuestionScores[a]) {
      return finalQuestionScores[b] - finalQuestionScores[a];
    }
    return MEMBER_IDS.indexOf(a) - MEMBER_IDS.indexOf(b);
  });

  const winnerId = rankedIds[0];
  const secondaryId = rankedIds[1];

  const winnerScore = scores[winnerId];
  const secondaryScore = scores[secondaryId];

  const totalDistributedPoints = Object.values(scores).reduce((acc, v) => acc + v, 0) || 1;

  // Uyum yüzdesi: toplam mümkün 30 puan üzerinden dengeli %62–%98 aralığı
  const compatibilityPercent = Math.min(
    98,
    Math.max(62, Math.round(58 + ((winnerScore - 6) / 24) * 40))
  );

  // İkinci yansıma: toplam enerji dağılımındaki pay
  const secondaryPercent = Math.max(
    1,
    Math.round((secondaryScore / totalDistributedPoints) * 100)
  );

  // "Neden [Üye Adı] Çıktın?" — en belirgin 3 dinamik gerekçe
  const primaryReasons: ReasonItem[] = [];
  const secondaryReasons: ReasonItem[] = [];

  questions.forEach((question) => {
    const selected = answers[question.id];
    if (!selected) return;

    if (selected.primaryMember === winnerId) {
      primaryReasons.push({
        questionId: question.id,
        snippet: selected.reasonSnippet,
        isPrimary: true,
      });
    } else if (selected.secondaryMember === winnerId) {
      secondaryReasons.push({
        questionId: question.id,
        snippet: selected.reasonSnippet,
        isPrimary: false,
      });
    }
  });

  // 3'ten fazla birincil gerekçe varsa, en karakteristik ilk ve son soruları dengeli seç
  let selectedReasons: ReasonItem[];
  if (primaryReasons.length >= 3) {
    // İlk yanıt, orta yanıt ve son (vizyon/değer) yanıtından 3 seçkin madde
    if (primaryReasons.length === 3) {
      selectedReasons = primaryReasons;
    } else {
      const midIdx = Math.floor(primaryReasons.length / 2);
      selectedReasons = [
        primaryReasons[0],
        primaryReasons[midIdx],
        primaryReasons[primaryReasons.length - 1],
      ];
    }
  } else {
    selectedReasons = [
      ...primaryReasons,
      ...secondaryReasons.slice(0, 3 - primaryReasons.length),
    ];
  }

  return {
    winner: MEMBERS[winnerId],
    compatibilityPercent,
    secondaryMember: MEMBERS[secondaryId],
    secondaryPercent,
    reasons: selectedReasons,
    scores,
  };
}
