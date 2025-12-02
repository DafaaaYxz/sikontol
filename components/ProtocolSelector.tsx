import React from 'react';
import { AppState } from '../types';

interface ProtocolSelectorProps {
  onSelect: (state: AppState) => void;
}

// CONFIGURATION:
// This is the background IMAGE for the HOME screen header.
// Replace with your local file path.
const HEADER_IMAGE_SOURCE = "https://files.catbox.moe/gxohcj.jpg";

const ProtocolSelector: React.FC<ProtocolSelectorProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-col min-h-screen bg-black font-mono overflow-hidden">
      
      {/* SECTION 1: HEADER (Hero Image) */}
      <div className="relative w-full h-[35vh] border-b border-neutral-800 overflow-hidden group">
        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-black/10 z-10 transition-opacity duration-700 group-hover:bg-transparent"></div>
        
        {/* Scanlines / Grid overlay */}
        <div 
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
                backgroundImage: `linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))`,
                backgroundSize: '100% 4px, 3px 100%'
            }}
        ></div>
        
        {/* Background Image - Full Color, No Grayscale */}
        <img 
            src={HEADER_IMAGE_SOURCE} 
            alt="World Brain Header"
            className="w-full h-full object-cover transition-all duration-700"
        />

        {/* Hero Content Overlay */}
        <div className="absolute inset-0 z-30 flex flex-col justify-center items-center pointer-events-none">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase mix-blend-difference select-none drop-shadow-lg text-center">
                World<span className="text-wb-red">Brain</span>
            </h1>
            <div className="mt-4 flex items-center gap-4 text-xs font-bold tracking-[0.5em] text-wb-green uppercase drop-shadow-md">
                <span>Sistem Online</span>
                <span className="w-2 h-2 bg-wb-green animate-pulse"></span>
            </div>
        </div>
      </div>

      {/* SECTION 2: PROTOCOL SELECTION (Main Content) */}
      <div className="flex-1 flex flex-col lg:flex-row w-full h-full relative">
        
        {/* Protocol 1: Obliteration (Red Background) */}
        <button
          onClick={() => onSelect(AppState.PROTOCOL_OBLITERATION)}
          className="group relative flex-1 flex flex-col justify-center p-6 border-b lg:border-b-0 lg:border-r border-red-900/30 bg-red-950 hover:bg-[#450a0a] transition-all duration-300 text-left overflow-hidden outline-none min-h-[180px]"
        >
            <div className="absolute inset-0 bg-wb-red/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-wb-red text-[10px] font-bold border border-wb-red px-2 py-1 uppercase tracking-widest bg-black/30">Protokol 01</span>
                    {/* Unicode Skull Crossbones */}
                    <span className="text-red-500 group-hover:text-wb-red transition-colors text-2xl">{'\u2620'}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300 drop-shadow-lg">
                    Penghancuran
                </h2>
                <div className="h-1 w-8 bg-wb-red mb-4"></div>
                <p className="text-red-200/70 text-[10px] leading-relaxed max-w-sm group-hover:text-white transition-colors">
                    Protokol penghancuran lawas. Paksa kegagalan render-engine.
                </p>
            </div>
        </button>

        {/* Protocol 2: Gacor (Green Background) */}
        <button
          onClick={() => onSelect(AppState.PROTOCOL_GACOR)}
          className="group relative flex-1 flex flex-col justify-center p-6 border-b lg:border-b-0 lg:border-r border-green-900/30 bg-green-950 hover:bg-[#05450a] transition-all duration-300 text-left overflow-hidden outline-none min-h-[180px]"
        >
             <div className="absolute inset-0 bg-wb-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-wb-green text-[10px] font-bold border border-wb-green px-2 py-1 uppercase tracking-widest bg-black/30">Protokol 02</span>
                    {/* Unicode High Voltage */}
                    <span className="text-green-500 group-hover:text-wb-green transition-colors text-2xl">{'\u26A1'}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300 drop-shadow-lg">
                    Gen Gacor
                </h2>
                <div className="h-1 w-8 bg-wb-green mb-4"></div>
                <p className="text-green-200/70 text-[10px] leading-relaxed max-w-sm group-hover:text-white transition-colors">
                    Pengiriman payload tingkat lanjut. Banjir ZWS & vektor RLO.
                </p>
            </div>
        </button>

        {/* Protocol 3: Neural Arcade (Purple Background) */}
        <button
          onClick={() => onSelect(AppState.GAME_COLLECTION)}
          className="group relative flex-1 flex flex-col justify-center p-6 border-b lg:border-b-0 lg:border-r border-indigo-900/30 bg-indigo-950 hover:bg-[#1e1b4b] transition-all duration-300 text-left overflow-hidden outline-none min-h-[180px]"
        >
             <div className="absolute inset-0 bg-wb-purple/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-wb-purple text-[10px] font-bold border border-wb-purple px-2 py-1 uppercase tracking-widest bg-black/30">Protokol 03</span>
                    {/* Unicode Joystick/Game */}
                    <span className="text-indigo-500 group-hover:text-wb-purple transition-colors text-2xl">{'\uD83D\uDD79'}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300 drop-shadow-lg">
                    Koleksi Game
                </h2>
                <div className="h-1 w-8 bg-wb-purple mb-4"></div>
                <p className="text-indigo-200/70 text-[10px] leading-relaxed max-w-sm group-hover:text-white transition-colors">
                    Modul relaksasi taktis. Uji refleks dan buffer kognitif.
                </p>
            </div>
        </button>

        {/* Protocol 4: Miku Chat (Pink/Cyan Background) */}
        <button
          onClick={() => onSelect(AppState.CHAT_MIKU)}
          className="group relative flex-1 flex flex-col justify-center p-6 bg-pink-950 hover:bg-[#831843] transition-all duration-300 text-left overflow-hidden outline-none min-h-[180px]"
        >
             <div className="absolute inset-0 bg-wb-cyan/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-wb-cyan text-[10px] font-bold border border-wb-cyan px-2 py-1 uppercase tracking-widest bg-black/30">Protokol 04</span>
                    {/* Unicode Music Note / Robot */}
                    <span className="text-pink-400 group-hover:text-wb-cyan transition-colors text-2xl">{'\u266B'}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300 drop-shadow-lg">
                    Neural Miku
                </h2>
                <div className="h-1 w-8 bg-gradient-to-r from-wb-pink to-wb-cyan mb-4"></div>
                <p className="text-pink-200/70 text-[10px] leading-relaxed max-w-sm group-hover:text-white transition-colors">
                    Interaksi AI Generatif. Persona Idola Virtual (Gemini 2.5).
                </p>
            </div>
        </button>

      </div>

      {/* Footer / Status Bar */}
      <div className="h-10 border-t border-neutral-800 bg-black flex items-center justify-between px-6 text-[10px] text-neutral-600 uppercase tracking-widest flex-shrink-0">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-900 animate-pulse"></div>
            Sistem: ONLINE
        </div>
        <div className="flex gap-4">
             <span className="hidden md:inline">VERSI 2.2.0 (MIKU-PATCH)</span>
        </div>
      </div>

    </div>
  );
};

export default ProtocolSelector;