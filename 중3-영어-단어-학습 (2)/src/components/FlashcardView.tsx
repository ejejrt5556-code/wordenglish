import React, { useState } from 'react';
import { Word } from '../types';
import { Volume2, RotateCw, CheckCircle, ChevronLeft, ChevronRight, Search, Sparkles, Filter, BookmarkCheck } from 'lucide-react';
import { speakEnglishWord } from '../utils/speech';

interface FlashcardViewProps {
  words: Word[];
  learnedWordIds: string[];
  onToggleLearned: (wordId: string) => void;
  onWordLearnedProgress: () => void;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  words,
  learnedWordIds,
  onToggleLearned,
  onWordLearnedProgress,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Filter words based on user selection
  const filteredWords = words.filter((w) => {
    const matchesDifficulty = difficultyFilter === 'all' || w.difficulty === difficultyFilter;
    const matchesSearch =
      w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.meaning.includes(searchQuery);
    return matchesDifficulty && matchesSearch;
  });

  const currentWord = filteredWords[currentIndex] || filteredWords[0];

  const handleNext = () => {
    setIsFlipped(false);
    if (filteredWords.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % filteredWords.length);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (filteredWords.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length);
    }
  };

  const handleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentWord) return;
    setIsPlayingAudio(true);
    speakEnglishWord(currentWord.word, () => setIsPlayingAudio(false));
  };

  const handleToggleKnown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentWord) return;
    const wasLearned = learnedWordIds.includes(currentWord.id);
    onToggleLearned(currentWord.id);
    if (!wasLearned) {
      onWordLearnedProgress();
    }
  };

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto px-4 py-6">
      
      {/* Title & Filter Bar */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>📖</span>
            <span>중3 필수 단어 플래시카드</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            카드를 클릭해 뜻을 뒤집어보고, 오디오 아이콘으로 원어민 발음을 들어보세요!
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-36">
            <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="단어/뜻 검색"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-pink-200 rounded-xl focus:outline-hidden focus:border-pink-400 shadow-2xs"
            />
          </div>

          <select
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="py-1.5 px-2.5 text-xs bg-white border border-pink-200 rounded-xl font-medium text-gray-700 focus:outline-hidden focus:border-pink-400 shadow-2xs cursor-pointer"
          >
            <option value="all">전체 난이도</option>
            <option value="중3-기초">중3-기초</option>
            <option value="중3-핵심">중3-핵심</option>
            <option value="중3-심화">중3-심화</option>
          </select>
        </div>
      </div>

      {/* Main Flashcard Container */}
      {filteredWords.length === 0 ? (
        <div className="w-full bg-white/80 border-2 border-dashed border-pink-200 rounded-3xl p-10 text-center text-gray-500 shadow-sm">
          <p className="text-lg font-bold text-gray-700">검색된 단어가 없습니다 😿</p>
          <p className="text-xs text-gray-400 mt-1">검색어나 난이도 필터를 변경해보세요.</p>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          
          {/* Progress Indicator */}
          <div className="w-full flex items-center justify-between text-xs text-gray-500 font-medium mb-3 px-2">
            <span>
              총 <strong className="text-pink-600">{filteredWords.length}</strong>개 중 <strong className="text-pink-600">{currentIndex + 1}</strong>번째
            </span>
            <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <BookmarkCheck className="w-3.5 h-3.5" />
              숙지 완료: {learnedWordIds.length}/{words.length}
            </span>
          </div>

          {/* 3D Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-80 sm:h-96 perspective-1000 cursor-pointer group my-2"
          >
            <div
              className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Side (English Word) */}
              <div className="absolute inset-0 w-full h-full bg-white rounded-[44px] sm:rounded-[48px] border-8 border-[#FFFBEB] shadow-2xl relative flex flex-col items-center justify-between p-6 sm:p-10 text-center overflow-hidden backface-hidden">
                
                {/* Header Tag */}
                <div className="w-full flex items-center justify-between">
                  <span className="bg-indigo-100 text-indigo-600 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-200/50">
                    {currentWord.difficulty}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleToggleKnown}
                      className={`px-3 py-1 rounded-full text-xs font-black transition-all border ${
                        learnedWordIds.includes(currentWord.id)
                          ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                          : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-emerald-50 hover:text-emerald-600'
                      }`}
                      title={learnedWordIds.includes(currentWord.id) ? '완벽 숙지됨' : '암기 완료로 표시'}
                    >
                      {learnedWordIds.includes(currentWord.id) ? '✓ 숙지됨' : '암기 체크'}
                    </button>
                  </div>
                </div>

                {/* Main Word Display */}
                <div className="my-auto space-y-2">
                  <h3 className="text-5xl sm:text-7xl font-black text-gray-800 tracking-tighter">
                    {currentWord.word}
                  </h3>
                  <p className="text-xl sm:text-2xl text-pink-400 font-medium italic">
                    {currentWord.phonetics}
                  </p>
                  <span className="inline-block text-xs text-gray-400 font-semibold bg-gray-50 px-3 py-0.5 rounded-full border border-gray-100">
                    {currentWord.partOfSpeech}
                  </span>
                </div>

                {/* Card Action Row */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAudio}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-xl shadow-xs border-2 transition-all ${
                      isPlayingAudio ? 'bg-pink-100 border-pink-300 text-pink-600 animate-bounce' : 'bg-gray-50 hover:bg-gray-100 border-gray-100 text-gray-600'
                    }`}
                    title="원어민 발음 듣기"
                  >
                    🔊
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFlipped(true);
                    }}
                    className="px-8 sm:px-10 py-3 sm:py-3.5 bg-pink-400 text-white rounded-[24px] font-black text-base sm:text-lg shadow-[0_10px_25px_rgba(244,114,182,0.4)] border-b-4 border-pink-600 active:translate-y-1 active:border-b-0 transition-all"
                  >
                    GOT IT! (뜻 보기)
                  </button>
                </div>
              </div>

              {/* Back Side (Korean Meaning & Example) */}
              <div className="absolute inset-0 w-full h-full bg-white rounded-[44px] sm:rounded-[48px] border-8 border-[#FFFBEB] shadow-2xl relative flex flex-col items-center justify-between p-6 sm:p-10 text-center overflow-hidden backface-hidden rotate-y-180">
                
                {/* Header Tag */}
                <div className="w-full flex items-center justify-between">
                  <span className="bg-orange-100 text-orange-600 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-orange-200/50">
                    {currentWord.category}
                  </span>
                  
                  <button
                    onClick={handleAudio}
                    className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 flex items-center justify-center text-lg"
                    title="원어민 발음 듣기"
                  >
                    🔊
                  </button>
                </div>

                {/* Meaning Display */}
                <div className="my-auto text-center w-full max-w-md">
                  <div className="p-6 sm:p-8 bg-[#FAFAFA] rounded-[32px] sm:rounded-[36px] w-full border-2 border-gray-100 shadow-2xs">
                    <p className="text-2xl sm:text-3xl font-black text-gray-800 mb-2">
                      {currentWord.meaning}
                    </p>
                    <hr className="my-3 border-gray-200/60" />
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed italic">
                      "{currentWord.exampleEn}"
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {currentWord.exampleKo}
                    </p>
                  </div>
                </div>

                {/* Back Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(false);
                  }}
                  className="px-8 py-3 bg-indigo-500 text-white rounded-[20px] font-black text-sm shadow-[0_8px_20px_rgba(99,102,241,0.3)] border-b-4 border-indigo-700 active:translate-y-1 active:border-b-0 transition-all"
                >
                  앞면으로 돌아가기
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Navigation & Stats Bar */}
          <div className="flex items-center justify-between w-full mt-4 gap-3">
            <button
              onClick={handlePrev}
              className="flex-1 py-3 px-4 bg-white border-2 border-gray-100 rounded-2xl text-gray-700 font-extrabold flex items-center justify-center gap-2 hover:bg-gray-50 active:scale-95 transition-all shadow-2xs"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400" />
              <span>이전 단어</span>
            </button>

            <button
              onClick={handleNext}
              className="flex-1 py-3 px-4 bg-pink-400 text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-pink-500 active:scale-95 border-b-4 border-pink-600 active:border-b-0 transition-all shadow-md"
            >
              <span>다음 단어</span>
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Quick Stats Row matching design */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full mt-6">
            <div className="bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-blue-50 flex items-center gap-3 shadow-xs">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-xl shrink-0">
                🏆
              </div>
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] text-gray-400 font-black uppercase tracking-wider">학습률</div>
                <div className="text-base sm:text-xl font-black text-blue-500 truncate">
                  {learnedWordIds.length} / {words.length}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-orange-50 flex items-center gap-3 shadow-xs">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-xl shrink-0">
                🔥
              </div>
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] text-gray-400 font-black uppercase tracking-wider">난이도</div>
                <div className="text-base sm:text-xl font-black text-orange-500 truncate">
                  {currentWord.difficulty.replace('중3-', '')}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-green-50 flex items-center gap-3 shadow-xs">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-xl shrink-0">
                💡
              </div>
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] text-gray-400 font-black uppercase tracking-wider">품사</div>
                <div className="text-base sm:text-xl font-black text-green-500 truncate">
                  {currentWord.partOfSpeech}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
