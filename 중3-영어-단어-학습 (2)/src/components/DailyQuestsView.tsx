import React from 'react';
import { DailyQuest } from '../types';
import { CheckCircle2, Gift, Sparkles, Coins, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DailyQuestsViewProps {
  quests: DailyQuest[];
  onClaimReward: (questId: string) => void;
}

export const DailyQuestsView: React.FC<DailyQuestsViewProps> = ({
  quests,
  onClaimReward,
}) => {
  const handleClaim = (quest: DailyQuest) => {
    if (quest.completed && !quest.claimed) {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 },
      });
      onClaimReward(quest.id);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span>📜</span>
          <span>매일 매일 일일 미션</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
          매일 자정에 미션이 리셋됩니다! 미션을 완료하고 코인과 경험치를 받아가세요.
        </p>
      </div>

      {/* Quest Cards */}
      <div className="space-y-4">
        {quests.map((quest) => {
          const progressPercent = Math.min(100, Math.round((quest.current / quest.target) * 100));

          return (
            <div
              key={quest.id}
              className={`p-5 rounded-3xl border-2 transition-all shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                quest.claimed
                  ? 'bg-gray-50 border-gray-200 opacity-75'
                  : quest.completed
                  ? 'bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100/60 border-emerald-300 shadow-md'
                  : 'bg-white border-pink-100 hover:border-pink-200'
              }`}
            >
              {/* Left Info */}
              <div className="flex items-start gap-3.5 flex-1 w-full">
                <div className="w-12 h-12 rounded-2xl bg-pink-100 text-2xl flex items-center justify-center shrink-0 shadow-2xs">
                  {quest.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-800 text-base">{quest.title}</h4>
                    {quest.completed && !quest.claimed && (
                      <span className="text-[10px] bg-emerald-500 text-white font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                        달성 완료!
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{quest.description}</p>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-1">
                      <span>진행도</span>
                      <span>{quest.current} / {quest.target} ({progressPercent}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-black/5">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Rewards Preview */}
                  <div className="flex items-center gap-3 mt-3 text-xs font-bold">
                    <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      <Coins className="w-3.5 h-3.5 text-amber-500" />
                      +{quest.rewardCoin} 코인
                    </span>
                    <span className="flex items-center gap-1 text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                      <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                      +{quest.rewardExp} EXP
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Action Button */}
              <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                {quest.claimed ? (
                  <button
                    disabled
                    className="w-full sm:w-auto px-4 py-2.5 bg-gray-200 text-gray-500 rounded-2xl text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gray-400" />
                    <span>보상 수령 완료</span>
                  </button>
                ) : quest.completed ? (
                  <button
                    onClick={() => handleClaim(quest)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl text-xs font-bold shadow-md hover:from-emerald-600 hover:to-teal-600 active:scale-95 transition-all flex items-center justify-center gap-1.5 animate-bounce-cute"
                  >
                    <Gift className="w-4 h-4" />
                    <span>보상 받기</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full sm:w-auto px-4 py-2.5 bg-gray-100 text-gray-400 border border-gray-200 rounded-2xl text-xs font-bold cursor-not-allowed"
                  >
                    진행 중
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
