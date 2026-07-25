import React from 'react';
import { UserState, LeaderboardUser } from '../types';
import { AI_LEADERBOARD_RIVALS } from '../data/initialData';
import { Crown, Trophy, Sparkles, TrendingUp } from 'lucide-react';

interface LeaderboardViewProps {
  user: UserState;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ user }) => {
  // Combine user with AI rivals and sort by score & level
  const userLeaderboardEntry: Omit<LeaderboardUser, 'rank'> = {
    id: 'current_user',
    name: `${user.name} (나)`,
    avatarEmoji: user.avatarId === 'cat' ? '🐱' : user.avatarId === 'rabbit' ? '🐰' : user.avatarId === 'bear' ? '🐻' : user.avatarId === 'penguin' ? '🐧' : user.avatarId === 'chick' ? '🐥' : user.avatarId === 'fox' ? '🦊' : user.avatarId === 'panda' ? '🐼' : '🦄',
    avatarBg: 'bg-pink-100',
    level: user.level,
    weeklyScore: user.weeklyScore + user.level * 100,
    isUser: true,
    badgeTitle: `Lv.${user.level} 보카러`,
  };

  const allEntries = [...AI_LEADERBOARD_RIVALS, userLeaderboardEntry].sort(
    (a, b) => b.weeklyScore - a.weeklyScore
  );

  const rankedEntries: LeaderboardUser[] = allEntries.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));

  const userRank = rankedEntries.find((e) => e.isUser)?.rank || 1;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>🏆</span>
            <span>주간 단어 랭킹 리더보드</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            퀴즈 학습 점수를 모아 1위 왕관의 주인공이 되어보세요!
          </p>
        </div>

        <div className="bg-pink-100 text-pink-800 px-3 py-1.5 rounded-2xl border border-pink-200 text-xs font-bold flex items-center gap-1 shadow-2xs">
          <TrendingUp className="w-4 h-4 text-pink-600" />
          <span>나의 랭킹: {userRank}위</span>
        </div>
      </div>

      {/* Top 3 Crown Showcase */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 pt-6">
        {/* Rank 2 */}
        {rankedEntries[1] && (
          <div className="bg-white/90 border-2 border-slate-200 rounded-3xl p-3 sm:p-4 text-center shadow-sm flex flex-col items-center justify-end transform hover:scale-105 transition-all">
            <div className="text-xl mb-1">🥈</div>
            <div className={`w-12 h-12 rounded-2xl ${rankedEntries[1].avatarBg} text-2xl flex items-center justify-center mb-2 shadow-xs border`}>
              {rankedEntries[1].avatarEmoji}
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-gray-800 truncate max-w-[90px]">
              {rankedEntries[1].name}
            </h4>
            <p className="text-[10px] text-pink-600 font-bold mt-0.5">
              {rankedEntries[1].weeklyScore.toLocaleString()}점
            </p>
          </div>
        )}

        {/* Rank 1 (Gold Crown) */}
        {rankedEntries[0] && (
          <div className="bg-gradient-to-b from-amber-50 to-yellow-100 border-2 border-amber-300 rounded-3xl p-4 text-center shadow-lg flex flex-col items-center justify-end -mt-4 transform hover:scale-105 transition-all relative">
            <div className="absolute -top-4 text-2xl animate-bounce-cute">👑</div>
            <div className={`w-14 h-14 rounded-2xl ${rankedEntries[0].avatarBg} text-3xl flex items-center justify-center mb-2 shadow-md border-2 border-amber-300`}>
              {rankedEntries[0].avatarEmoji}
            </div>
            <h4 className="font-extrabold text-xs sm:text-base text-amber-950 truncate max-w-[100px]">
              {rankedEntries[0].name}
            </h4>
            <span className="text-[10px] bg-amber-200 text-amber-900 font-extrabold px-2 py-0.5 rounded-full mt-1">
              1위 챔피언
            </span>
            <p className="text-xs text-amber-700 font-extrabold mt-1">
              {rankedEntries[0].weeklyScore.toLocaleString()}점
            </p>
          </div>
        )}

        {/* Rank 3 */}
        {rankedEntries[2] && (
          <div className="bg-white/90 border-2 border-amber-100 rounded-3xl p-3 sm:p-4 text-center shadow-sm flex flex-col items-center justify-end transform hover:scale-105 transition-all">
            <div className="text-xl mb-1">🥉</div>
            <div className={`w-12 h-12 rounded-2xl ${rankedEntries[2].avatarBg} text-2xl flex items-center justify-center mb-2 shadow-xs border`}>
              {rankedEntries[2].avatarEmoji}
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-gray-800 truncate max-w-[90px]">
              {rankedEntries[2].name}
            </h4>
            <p className="text-[10px] text-pink-600 font-bold mt-0.5">
              {rankedEntries[2].weeklyScore.toLocaleString()}점
            </p>
          </div>
        )}
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-white rounded-[32px] border-4 border-[#FFFBEB] p-4 shadow-sm space-y-2.5">
        {rankedEntries.map((entry) => (
          <div
            key={entry.id}
            className={`p-3.5 rounded-[20px] flex items-center justify-between gap-3 transition-all ${
              entry.isUser
                ? 'bg-pink-50 border-2 border-pink-200 shadow-xs scale-[1.02]'
                : 'bg-white border border-gray-100 hover:bg-pink-50/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center shrink-0 ${
                entry.rank === 1 ? 'bg-yellow-400 text-white' : entry.rank === 2 ? 'bg-gray-200 text-gray-600' : entry.rank === 3 ? 'bg-orange-100 text-orange-400' : 'bg-gray-100 text-gray-500'
              }`}>
                {entry.rank}
              </span>

              <div className={`w-10 h-10 rounded-2xl ${entry.avatarBg} text-xl flex items-center justify-center shrink-0 border border-black/5`}>
                {entry.avatarEmoji}
              </div>

              <div className="min-w-0">
                <h4 className={`font-black text-xs sm:text-sm truncate ${entry.isUser ? 'text-gray-800' : 'text-gray-700'}`}>
                  {entry.name}
                </h4>
                <span className="text-[10px] text-gray-400 font-bold">{entry.badgeTitle}</span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="font-black text-xs sm:text-sm text-yellow-600">
                {entry.weeklyScore.toLocaleString()} pts
              </p>
              <p className="text-[10px] text-gray-400 font-bold">Lv.{entry.level}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
