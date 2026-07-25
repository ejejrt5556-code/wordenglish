import React, { useState } from 'react';
import { UserState, Theme, Avatar } from '../types';
import { Flame, Coins, Ticket, Sparkles, Edit2, Check } from 'lucide-react';
import { speakEnglishWord } from '../utils/speech';

interface HeaderProps {
  user: UserState;
  currentTheme: Theme;
  currentAvatar: Avatar;
  onUpdateName: (newName: string) => void;
  onOpenShop: () => void;
  onOpenQuests: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  currentTheme,
  currentAvatar,
  onUpdateName,
  onOpenShop,
  onOpenQuests,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);

  const expPercentage = Math.min(100, Math.round((user.exp / user.maxExp) * 100));

  const handleSaveName = () => {
    if (nameInput.trim()) {
      onUpdateName(nameInput.trim());
    }
    setIsEditingName(false);
  };

  return (
    <header className={`${currentTheme.headerBg} px-4 py-3 sm:px-6 sm:py-4 transition-colors duration-300 shadow-xs mb-2`}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        
        {/* Left: User Profile & Level */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          {/* Avatar Icon */}
          <div 
            onClick={onOpenShop}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-[22px] bg-gradient-to-br ${currentAvatar.bgGradient} border-4 border-white shadow-[0_4px_10px_rgba(255,182,193,0.3)] flex items-center justify-center text-3xl cursor-pointer transform hover:scale-105 transition-transform shrink-0 overflow-hidden`}
            title="아바타 변경하기"
          >
            <span>{currentAvatar.emoji}</span>
          </div>

          {/* User Info & EXP Bar */}
          <div>
            <div className="flex items-center gap-2">
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="px-2 py-0.5 text-sm bg-white border border-pink-300 rounded-lg focus:outline-hidden font-bold max-w-[120px]"
                    maxLength={10}
                    autoFocus
                  />
                  <button
                    onClick={handleSaveName}
                    className="p-1 bg-pink-400 text-white rounded-lg hover:bg-pink-500"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <h1 
                  onClick={() => setIsEditingName(true)} 
                  className="text-lg sm:text-xl font-black text-gray-800 tracking-tight flex items-center gap-1.5 cursor-pointer hover:text-pink-600 transition-colors"
                >
                  <span>{user.name}</span>
                  <Edit2 className="w-3.5 h-3.5 text-gray-400" />
                </h1>
              )}

              <span className="text-[10px] font-black text-pink-500 bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100 uppercase tracking-wide">
                LV. {user.level}
              </span>
            </div>

            {/* EXP Bar & Streak */}
            <div className="flex items-center gap-2 mt-1">
              <div className="w-32 sm:w-36 h-2.5 bg-gray-200/50 rounded-full overflow-hidden border border-white">
                <div 
                  className="h-full bg-gradient-to-r from-pink-400 to-pink-300 rounded-full transition-all duration-500" 
                  style={{ width: `${expPercentage}%` }}
                />
              </div>
              <span className="text-[10px] text-gray-400 font-bold">{expPercentage}%</span>

              {/* Streak Tag */}
              <div className="flex items-center gap-1 bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-black border border-amber-100 ml-1">
                <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>{user.streak}일</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Currencies & Quick Actions */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end pt-1 sm:pt-0">
          {/* Coins */}
          <div 
            onClick={onOpenShop}
            className="bg-white px-3.5 py-2 rounded-2xl flex items-center gap-2 border-2 border-yellow-100 shadow-xs cursor-pointer hover:bg-amber-50/50 transition-colors"
            title="상점 열기"
          >
            <span className="text-base">💰</span>
            <span className="font-black text-yellow-600 text-sm sm:text-base">{user.coins.toLocaleString()}</span>
          </div>

          {/* Gacha Tickets */}
          <div 
            onClick={onOpenShop}
            className="bg-white px-3.5 py-2 rounded-2xl flex items-center gap-2 border-2 border-blue-100 shadow-xs cursor-pointer hover:bg-blue-50/50 transition-colors"
            title="뽑기 티켓"
          >
            <span className="text-base">💎</span>
            <span className="font-black text-blue-500 text-sm sm:text-base">{user.tickets}</span>
          </div>

          {/* Quests Quick Button */}
          <button
            onClick={onOpenQuests}
            className="bg-white px-3 py-2 rounded-2xl border-2 border-orange-100 shadow-xs hover:bg-orange-50 font-black text-xs text-orange-600 flex items-center gap-1.5 transition-all"
          >
            <span>📜</span>
            <span className="hidden sm:inline">미션</span>
          </button>
        </div>

      </div>
    </header>
  );
};
