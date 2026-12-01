import React from 'react';
import { sounds } from '../utils/audio';

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

/**
 * 1. BySense (PT Batari Energy)
 */
export const BySenseLogo: React.FC<LogoProps> = ({ className = "w-12 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center p-2 transition-transform duration-300 group/logo overflow-hidden select-none border ${
        isDark
          ? "bg-[#1A202C] border-slate-700/65 hover:bg-[#222B3B]"
          : "bg-[#E2E8F0] border-slate-300 hover:bg-[#D5DFEC]"
      }`}
    >
      <img
        src="/projects/bysense-icon.png"
        alt="BySense Logo"
        className="w-full h-full object-contain relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};

/**
 * 2. Zoom Petcare Bandung
 */
export const ZoomPetcareLogo: React.FC<LogoProps> = ({ className = "w-12 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center p-1 transition-transform duration-300 group/logo overflow-hidden select-none border ${
        isDark
          ? "bg-[#1A202C] border-slate-700/65 hover:bg-[#222B3B]"
          : "bg-[#E2E8F0] border-slate-300 hover:bg-[#D5DFEC]"
      }`}
    >
      <img
        src="/projects/zoom-petcare-logo.jpg"
        alt="Zoom Petcare Logo"
        className="w-full h-full object-cover rounded-lg relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};

/**
 * 3. BRIN (Badan Riset dan Inovasi Nasional)
 */
export const BrinLogo: React.FC<LogoProps> = ({ className = "w-12 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center p-2 transition-transform duration-300 group/logo overflow-hidden select-none border ${
        isDark
          ? "bg-[#1A202C] border-slate-700/65 hover:bg-[#222B3B]"
          : "bg-[#E2E8F0] border-slate-300 hover:bg-[#D5DFEC]"
      }`}
    >
      <img
        src="/projects/brin-official.png"
        alt="BRIN Logo"
        className="w-full h-full object-contain relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};

/**
 * 4. NutriMood (Personalized Nutrition Recommender)
 */
export const NutriMoodLogo: React.FC<LogoProps> = ({ className = "w-12 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center p-2 transition-transform duration-300 group/logo overflow-hidden select-none bg-white ${
        isDark
          ? "shadow-sm"
          : "border border-black/10 shadow-2xs"
      }`}
    >
      <img
        src="/projects/nutrimood-logo.png"
        alt="NutriMood Logo"
        className="w-full h-full object-contain relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};

/**
 * 5. PT Cimahi Battery Indonesia (CBI)
 */
export const CbiLogo: React.FC<LogoProps> = ({ className = "w-14 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center px-2.5 py-1.5 transition-transform duration-300 group/logo overflow-hidden select-none bg-white ${
        isDark
          ? "shadow-sm"
          : "border border-black/10 shadow-2xs"
      }`}
    >
      <img
        src="/projects/logoCBI.png"
        alt="CBI Logo"
        className="max-w-full max-h-full object-contain relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};

/**
 * 6. Calisfun (Literacy and Numeracy Platform)
 */
export const CalisfunLogo: React.FC<LogoProps> = ({ className = "w-16 h-12", isDark = true }) => {
  return (
    <div
      onMouseEnter={() => sounds.playHover()}
      className={`relative ${className} rounded-xl flex items-center justify-center px-2 py-1.5 transition-transform duration-300 group/logo overflow-hidden select-none bg-white ${
        isDark
          ? "shadow-sm"
          : "border border-black/10 shadow-2xs"
      }`}
    >
      <img
        src="/projects/calisfun-logo.png"
        alt="Calisfun Logo"
        className="max-w-full max-h-full object-contain relative z-10 transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
};
