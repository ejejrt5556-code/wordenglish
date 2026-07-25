import React from 'react';
import { Word } from '../types';
import { Volume2, CheckCircle2, Trash2, FileText, Sparkles, BookOpen } from 'lucide-react';
import { speakEnglishWord } from '../utils/speech';

interface WrongNotesViewProps {
  wrongWordIds: string[];
  allWords: Word[];
  onRemoveFromWrong: (wordId: string) => void;
  onClearAllWrong: () => void;
  onGoToQuiz: () => void;
}

export const WrongNotesView: React.FC<WrongNotesViewProps> = ({
  wrongWordIds,
  allWords,
  onRemoveFromWrong,
  onClearAllWrong,
  onGoToQuiz,
}) => {
  const wrongWords = allWords.filter((w) => wrongWordIds.includes(w.id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>📝</span>
            <span>나만의 오답 노트</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            퀴즈에서 틀린 단어가 자동으로 모이는 공간입니다. 복습 후 지워보세요!
          </p>
        </div>

        {wrongWords.length > 0 && (
          <button
            onClick={onClearAllWrong}
            className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-xs font-bold hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>전체 비우기</span>
          </button>
        )}
      </div>

      {wrongWords.length === 0 ? (
        <div className="bg-white/80 border-2 border-dashed border-emerald-200 rounded-3xl p-10 text-center shadow-sm">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 text-3xl">
            ✨
          </div>
          <h3 className="text-lg font-bold text-gray-800">오답 노트가 깨끗해요!</h3>
          <p className="text-xs text-gray-500 mt-1">
            틀린 단어가 하나도 없습니다. 퀴즈에서 만점에 도전해보세요!
          </p>
          <button
            onClick={onGoToQuiz}
            className="mt-4 px-5 py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-2xl text-xs font-bold shadow-md hover:opacity-95 transition-transform"
          >
            퀴즈 테스트 하러가기
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-xs text-gray-500 font-medium px-1">
            복습해야 할 단어: <strong className="text-rose-600 font-bold">{wrongWords.length}</strong>개
          </div>

          {wrongWords.map((word) => (
            <div
              key={word.id}
              className="bg-white border-2 border-rose-100 hover:border-rose-300 rounded-2xl p-4 sm:p-5 shadow-xs transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-bold text-gray-800 font-gowun">{word.word}</h4>
                  <span className="text-xs font-mono text-pink-500">{word.phonetics}</span>
                  <button
                    onClick={() => speakEnglishWord(word.word)}
                    className="p-1 text-pink-500 hover:bg-pink-50 rounded-lg"
                    title="발음 들어가기"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm font-bold text-rose-600 mt-1">
                  {word.partOfSpeech} {word.meaning}
                </p>

                <div className="mt-2 p-2.5 bg-rose-50/50 rounded-xl border border-rose-100 text-xs text-gray-700">
                  <p className="font-medium">"{word.exampleEn}"</p>
                  <p className="text-gray-500 mt-0.5">{word.exampleKo}</p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onRemoveFromWrong(word.id)}
                className="w-full sm:w-auto px-3.5 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>암기 완료! (노트에서 지우기)</span>
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
