import React from 'react';
import { Badge } from '../types';
import { Award, Lock, Sparkles, CheckCircle } from 'lucide-react';

interface BadgesViewProps {
  badges: Badge[];
}

export const BadgesView: React.FC<BadgesViewProps> = ({ badges }) => {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>🏅</span>
            <span>달성 배지 업적 컬렉션</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            단어 학습, 퀴즈, 레벨업 미션을 완수하여 귀여운 수집 배지를 해금하세요!
          </p>
        </div>

        <div className="bg-amber-100 text-amber-800 px-3 py-1.5 rounded-2xl border border-amber-200 text-xs font-bold flex items-center gap-1.5 shadow-2xs">
          <Award className="w-4 h-4 text-amber-600" />
          <span>수집 현황: {unlockedCount} / {badges.length}</span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`p-4 rounded-3xl border-2 flex flex-col items-center text-center transition-all duration-300 relative ${
              badge.unlocked
                ? 'bg-white border-amber-300 shadow-md transform hover:-translate-y-1'
                : 'bg-gray-50/80 border-gray-200 opacity-60 grayscale'
            }`}
          >
            {/* Icon */}
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 relative ${
                badge.unlocked
                  ? 'bg-gradient-to-br from-amber-100 via-yellow-100 to-amber-200 border-2 border-amber-300 shadow-inner'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              <span>{badge.icon}</span>
              {!badge.unlocked && (
                <div className="absolute inset-0 bg-gray-900/20 backdrop-blur-2xs rounded-2xl flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

            <h4 className="font-bold text-gray-800 text-sm">{badge.title}</h4>
            <p className="text-[11px] text-gray-500 mt-1 min-h-[32px] leading-tight">
              {badge.description}
            </p>

            <div className="mt-3 w-full">
              {badge.unlocked ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3" />
                  해금 완료
                </span>
              ) : (
                <span className="inline-block text-[10px] font-bold text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                  잠김
                </span>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
