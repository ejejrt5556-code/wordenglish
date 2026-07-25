import React, { useState, useEffect } from 'react';
import { Word } from '../types';
import { Volume2, Lightbulb, CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import { speakEnglishWord } from '../utils/speech';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  words: Word[];
  userHints: number;
  onUseHint: () => boolean;
  onQuizComplete: (
    score: number,
    totalQuestions: number,
    correctCount: number,
    earnedExp: number,
    earnedCoins: number,
    wrongWords: Word[]
  ) => void;
  onOpenShop: () => void;
}

interface Question {
  targetWord: Word;
  options: string[]; // 4 Korean meanings
  correctAnswerIndex: number;
}

export const QuizView: React.FC<QuizViewProps> = ({
  words,
  userHints,
  onUseHint,
  onQuizComplete,
  onOpenShop,
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongWords, setWrongWords] = useState<Word[]>([]);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Generate 5 questions round from words pool
  const generateQuiz = () => {
    if (words.length < 4) return;

    const shuffledWords = [...words].sort(() => 0.5 - Math.random());
    const selectedWords = shuffledWords.slice(0, 5); // 5 questions per quiz session

    const newQuestions: Question[] = selectedWords.map((targetWord) => {
      // Pick 3 wrong distractor meanings
      const distractors = words
        .filter((w) => w.id !== targetWord.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map((w) => w.meaning);

      const allOptions = [...distractors, targetWord.meaning].sort(() => 0.5 - Math.random());
      const correctIndex = allOptions.indexOf(targetWord.meaning);

      return {
        targetWord,
        options: allOptions,
        correctAnswerIndex: correctIndex,
      };
    });

    setQuestions(newQuestions);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setDisabledOptions([]);
    setScore(0);
    setCorrectCount(0);
    setWrongWords([]);
    setIsQuizFinished(false);
  };

  useEffect(() => {
    generateQuiz();
  }, [words]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered || disabledOptions.includes(index) || !currentQuestion) return;

    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctAnswerIndex;

    if (isCorrect) {
      setScore((prev) => prev + 20);
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongWords((prev) => [...prev, currentQuestion.targetWord]);
    }
  };

  const handleHint = () => {
    if (isAnswered || disabledOptions.length > 0 || !currentQuestion) return;

    const success = onUseHint();
    if (success) {
      // Remove 2 incorrect options
      const incorrectIndices = [0, 1, 2, 3].filter(
        (i) => i !== currentQuestion.correctAnswerIndex
      );
      const shuffledIncorrect = incorrectIndices.sort(() => 0.5 - Math.random());
      setDisabledOptions([shuffledIncorrect[0], shuffledIncorrect[1]]);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setDisabledOptions([]);
    } else {
      // Finish Quiz
      setIsQuizFinished(true);
      const finalExp = correctCount * 10 + (correctCount === questions.length ? 30 : 0);
      const finalCoins = correctCount * 5 + (correctCount === questions.length ? 20 : 0);

      if (correctCount === questions.length) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }

      onQuizComplete(score, questions.length, correctCount, finalExp, finalCoins, wrongWords);
    }
  };

  if (!currentQuestion && !isQuizFinished) {
    return (
      <div className="max-w-md mx-auto p-8 text-center text-gray-500">
        퀴즈 데이터를 준비하고 있습니다...
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      
      {/* Quiz Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>✏️</span>
            <span>중3 영어 단어 퀴즈</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">정답 시 EXP +10 & 코인 +5 획득!</p>
        </div>

        {/* Hint Button */}
        {!isQuizFinished && (
          <button
            onClick={handleHint}
            disabled={isAnswered || disabledOptions.length > 0 || userHints <= 0}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-bold transition-all shadow-2xs ${
              userHints > 0 && !isAnswered && disabledOptions.length === 0
                ? 'bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200 active:scale-95'
                : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
            }`}
            title="오답 2개 지우기"
          >
            <Lightbulb className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>힌트 ({userHints}개)</span>
          </button>
        )}
      </div>

      {/* Quiz Content or Finish Screen */}
      {!isQuizFinished ? (
        <div className="bg-white rounded-[36px] border-8 border-[#FFFBEB] p-6 sm:p-8 shadow-xl relative overflow-hidden">
          
          {/* Progress bar inside card */}
          <div className="flex items-center justify-between text-xs font-black text-gray-500 mb-3">
            <span className="uppercase tracking-wider">문제 {currentIndex + 1} / {questions.length}</span>
            <span className="text-pink-500 font-black">현재 점수: {score}점</span>
          </div>

          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-6 border border-gray-200/50">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-pink-300 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Box */}
          <div className="text-center py-6 px-4 bg-[#FAFAFA] border-2 border-gray-100 rounded-[28px] mb-6 relative">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1.5 block">
              알맞은 한글 뜻을 선택하세요
            </span>
            <div className="flex items-center justify-center gap-3">
              <h3 className="text-3xl sm:text-5xl font-black text-gray-800 tracking-tight">
                {currentQuestion.targetWord.word}
              </h3>
              <button
                onClick={() => speakEnglishWord(currentQuestion.targetWord.word)}
                className="w-10 h-10 bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors shadow-2xs flex items-center justify-center text-lg"
                title="발음 듣기"
              >
                🔊
              </button>
            </div>
            <p className="text-xs font-mono text-pink-400 font-semibold mt-1">
              {currentQuestion.targetWord.phonetics} ({currentQuestion.targetWord.partOfSpeech})
            </p>
          </div>

          {/* Options List */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctAnswerIndex;
              const isDisabled = disabledOptions.includes(idx);

              let optionStyle =
                'bg-white border-2 border-gray-100 text-gray-800 hover:border-pink-300 hover:bg-pink-50/50';

              if (isDisabled) {
                optionStyle = 'bg-gray-100 border-gray-200 text-gray-300 line-through cursor-not-allowed';
              } else if (isAnswered) {
                if (isCorrect) {
                  optionStyle = 'bg-emerald-50 border-2 border-emerald-400 text-emerald-900 font-black';
                } else if (isSelected) {
                  optionStyle = 'bg-rose-50 border-2 border-rose-400 text-rose-900 font-black';
                } else {
                  optionStyle = 'bg-gray-50 border-gray-200 text-gray-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered || isDisabled}
                  className={`w-full py-4 px-5 rounded-[20px] text-left text-sm sm:text-base font-bold transition-all duration-150 flex items-center justify-between shadow-xs ${optionStyle}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-pink-50 border border-pink-100 text-pink-600 font-black text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{option}</span>
                  </span>

                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Next Button after answering */}
          {isAnswered && (
            <div className="mt-6 pt-4 border-t-2 border-gray-100 flex items-center justify-between">
              <div className="text-xs">
                {selectedOption === currentQuestion.correctAnswerIndex ? (
                  <span className="text-emerald-600 font-black flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> 정답입니다! (+10 EXP, +5 코인)
                  </span>
                ) : (
                  <span className="text-rose-500 font-black">
                    오답 노트에 저장되었습니다.
                  </span>
                )}
              </div>

              <button
                onClick={handleNextQuestion}
                className="px-6 py-3 bg-pink-400 text-white rounded-[20px] font-black text-sm shadow-[0_8px_20px_rgba(244,114,182,0.35)] border-b-4 border-pink-600 active:translate-y-1 active:border-b-0 transition-all flex items-center gap-1.5"
              >
                <span>{currentIndex < questions.length - 1 ? '다음 문제' : '결과 보기'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* Quiz Summary Screen */
        <div className="bg-white rounded-[40px] border-8 border-[#FFFBEB] p-8 text-center shadow-2xl relative overflow-hidden">
          <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-amber-100 text-amber-500 flex items-center justify-center text-4xl shadow-xs animate-bounce-cute">
            {correctCount === questions.length ? '👑' : correctCount >= 3 ? '🎉' : '💪'}
          </div>

          <h3 className="text-3xl font-black text-gray-800 tracking-tight">
            {correctCount === questions.length ? '완벽 만점 달성!' : '퀴즈 배틀 완료!'}
          </h3>
          <p className="text-xs text-gray-400 font-bold mt-1">
            수고하셨습니다! 보상이 지급되었습니다.
          </p>

          {/* Score Box */}
          <div className="my-6 p-5 bg-[#FAFAFA] rounded-[28px] border-2 border-gray-100 flex items-center justify-around shadow-2xs">
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase">맞힌 문제</p>
              <p className="text-2xl font-black text-pink-500">{correctCount} / {questions.length}</p>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase">획득 EXP</p>
              <p className="text-2xl font-black text-amber-500">+{correctCount * 10 + (correctCount === questions.length ? 30 : 0)}</p>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase">획득 코인</p>
              <p className="text-2xl font-black text-blue-500">+{correctCount * 5 + (correctCount === questions.length ? 20 : 0)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={generateQuiz}
              className="flex-1 py-3.5 px-4 bg-pink-400 text-white rounded-[24px] font-black text-base shadow-[0_10px_25px_rgba(244,114,182,0.4)] border-b-4 border-pink-600 active:translate-y-1 active:border-b-0 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>다시 도전하기</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
