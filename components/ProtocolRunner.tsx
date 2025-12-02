import React, { useState, useEffect } from 'react';
import { AppState } from '../types';
import { generateObliteration, generateGacor } from '../utils/virtexLogic';

interface ProtocolRunnerProps {
  mode: AppState.PROTOCOL_OBLITERATION | AppState.PROTOCOL_GACOR;
  onBack: () => void;
}

const ProtocolRunner: React.FC<ProtocolRunnerProps> = ({ mode, onBack }) => {
  const isObliteration = mode === AppState.PROTOCOL_OBLITERATION;
  
  // Strict Modern Color Palette
  const accentColor = isObliteration ? '#FF0033' : '#00FF41';
  const accentClass = isObliteration ? 'text-wb-red' : 'text-wb-green';
  const borderClass = isObliteration ? 'border-wb-red' : 'border-wb-green';
  const bgClass = isObliteration ? 'bg-wb-red' : 'bg-wb-green';
  
  // Logic Limits matching browser safety standards to prevent crash
  const [intensity, setIntensity] = useState<number>(isObliteration ? 100 : 10000);
  const [virtexType, setVirtexType] = useState<'zws' | 'vortex' | 'combining'>('zws');
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string>('SISTEM SIAP');

  const getMinMax = () => {
    // Strictly reduced limits to prevent Browser OOM (Out of Memory) crashes
    // Obliteration blocks are ~1.7KB each. 1000 * 1.7KB = ~1.7MB (Safe)
    if (isObliteration) return { min: 10, max: 1000 }; 
    if (virtexType === 'zws') return { min: 1000, max: 100000 };
    if (virtexType === 'vortex') return { min: 100, max: 20000 };
    if (virtexType === 'combining') return { min: 100, max: 10000 };
    return { min: 100, max: 10000 };
  };

  const { min, max } = getMinMax();

  // Reset intensity when type changes for Gacor
  useEffect(() => {
    if (!isObliteration) {
        if (virtexType === 'zws') setIntensity(10000);
        if (virtexType === 'vortex') setIntensity(5000);
        if (virtexType === 'combining') setIntensity(1000);
    } else {
        setIntensity(100);
    }
  }, [virtexType, isObliteration]);

  const handleGenerate = () => {
    setIsLoading(true);
    setStatus('MENJALANKAN PROTOKOL...');
    setOutput('');
    
    // Slight delay to allow UI to update before heavy calculation
    setTimeout(() => {
        try {
            let result = '';
            // Additional safety cap check at execution time
            const safeIntensity = Math.min(intensity, max);
            
            if (isObliteration) {
                result = generateObliteration(safeIntensity);
            } else {
                result = generateGacor(safeIntensity, virtexType);
            }
            setOutput(result);
            setStatus(`PEMBUATAN SELESAI: ${result.length.toLocaleString()} BYTES`);
        } catch (e) {
            console.error(e);
            setStatus('KESALAHAN KRITIS: BATAS MEMORI TERAMPAUI');
        } finally {
            setIsLoading(false);
        }
    }, 100);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
        setStatus('DISALIN KE PAPAN KLIP');
    }).catch(() => {
        setStatus('PENYALINAN GAGAL');
    });
  };

  const handleWhatsApp = () => {
    if (!output) return;
    
    // Safety check: URL length limits prevent sending massive payloads via deep link
    if (output.length > 2000) {
        setStatus('PAYLOAD TERLALU BESAR UNTUK TAUTAN LANGSUNG. GUNAKAN SALIN.');
        return;
    }

    const encoded = encodeURIComponent(output);
    window.location.href = `whatsapp://send?text=${encoded}`;
    setStatus('MELUNCURKAN APLIKASI EKSTERNAL...');
  };

  return (
    <div className="min-h-screen p-6 flex flex-col items-center max-w-5xl mx-auto w-full font-mono text-white">
      {/* Navigation */}
      <div className="w-full flex justify-between items-center mb-16 pt-4 border-b border-neutral-800 pb-6">
        <button onClick={onBack} className="text-neutral-500 hover:text-white text-xs uppercase tracking-widest flex items-center gap-2 transition-colors">
          <span>&lt;</span> Kembali ke Basis
        </button>
        <div className={`text-xs uppercase tracking-[0.3em] font-bold ${accentClass}`}>
          {isObliteration ? 'Virtex-01: Penghancuran' : 'Virtex-02: Gacor'}
        </div>
      </div>

      <div className="w-full grid lg:grid-cols-2 gap-12">
        
        {/* Left Column: Controls */}
        <div className="flex flex-col gap-8">
            <div className="border border-neutral-800 p-8 bg-black">
                <h3 className={`text-xs uppercase tracking-widest font-bold mb-8 flex items-center gap-2 ${accentClass}`}>
                   <span className={`w-2 h-2 ${bgClass}`}></span> Konfigurasi
                </h3>
                
                {!isObliteration && (
                    <div className="mb-8">
                        <label className="block text-neutral-500 text-[10px] uppercase tracking-widest mb-3">Vektor Target</label>
                        <div className="relative">
                            <select 
                                value={virtexType}
                                onChange={(e) => setVirtexType(e.target.value as any)}
                                className={`w-full bg-black border border-neutral-700 text-white p-4 text-xs uppercase focus:border-white outline-none appearance-none rounded-none cursor-pointer transition-colors hover:border-neutral-500`}
                            >
                                <option value="zws">Banjir Tak Terlihat (ZWS)</option>
                                <option value="vortex">Kegilaan Vortex (RLO)</option>
                                <option value="combining">Neraka Tumpukan (Stack)</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">▼</div>
                        </div>
                    </div>
                )}

                <div className="mb-8">
                    <div className="flex justify-between mb-3 items-end">
                        <label className="block text-neutral-500 text-[10px] uppercase tracking-widest">Intensitas Payload</label>
                        <span className={`text-xl font-bold ${accentClass}`}>{intensity.toLocaleString()}</span>
                    </div>
                    
                    <input 
                        type="number"
                        min={min}
                        max={max}
                        value={intensity}
                        onChange={(e) => {
                            const val = parseInt(e.target.value);
                            if (!isNaN(val)) setIntensity(val);
                        }}
                        className={`w-full bg-black border border-neutral-700 text-white p-4 text-xs font-mono mb-4 focus:${borderClass} outline-none transition-colors`}
                    />
                    
                    <input 
                        type="range"
                        min={min}
                        max={max}
                        step={Math.max(1, Math.floor((max - min) / 100))}
                        value={intensity}
                        onChange={(e) => setIntensity(parseInt(e.target.value))}
                        className="w-full h-1 bg-neutral-800 appearance-none cursor-pointer"
                        style={{
                            accentColor: accentColor
                        }}
                    />
                    <div className="flex justify-between text-[10px] text-neutral-600 mt-2 font-mono">
                        <span>MIN: {min}</span>
                        <span>MAX: {max}</span>
                    </div>
                </div>

                <div className="border-t border-neutral-800 pt-6 mt-6">
                    <p className={`text-[10px] mb-4 ${isObliteration ? 'text-red-900' : 'text-green-900'} uppercase`}>
                        Peringatan: Intensitas maksimum dibatasi demi keamanan browser.
                    </p>
                    <button 
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className={`w-full py-5 text-sm font-bold uppercase tracking-[0.2em] border ${borderClass} ${accentClass} hover:bg-white hover:text-black hover:border-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:${accentClass}`}
                    >
                        {isLoading ? 'Mengompilasi...' : 'Jalankan Protokol'}
                    </button>
                </div>
            </div>

            <div className="bg-neutral-900/20 border border-neutral-800 p-4 text-center">
                 <span className={`text-[10px] uppercase tracking-widest ${accentClass} animate-pulse`}>
                    Status: {status}
                 </span>
            </div>
        </div>

        {/* Right Column: Output */}
        <div className="flex flex-col h-full">
            <div className={`flex-grow border border-neutral-800 bg-black p-1 relative group ${output ? 'opacity-100' : 'opacity-100'}`}>
                <div className={`absolute top-0 left-0 w-full h-1 ${bgClass} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <textarea 
                    readOnly
                    value={output}
                    placeholder="// KONSOL OUTPUT MENUNGGU DATA..."
                    className="w-full h-full min-h-[400px] bg-black text-neutral-400 text-xs p-6 outline-none resize-none font-mono leading-relaxed"
                />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
                <button 
                    onClick={handleCopy}
                    disabled={!output}
                    className="border border-neutral-700 bg-black text-white py-4 px-6 text-xs uppercase tracking-widest hover:bg-neutral-900 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    Salin Payload
                </button>
                <button 
                    onClick={handleWhatsApp}
                    disabled={!output}
                    className={`border ${borderClass} ${bgClass} text-black font-bold py-4 px-6 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                    Luncurkan Serangan
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ProtocolRunner;