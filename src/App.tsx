/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, Calendar, Hash, BookOpen, Sparkles, Navigation, 
  CheckSquare, Calculator as CalcIcon, GraduationCap, MessageSquare, 
  Lock, Crown, X, Plus, Trash2, Download, Copy, Camera, Send,
  ChevronLeft, ChevronRight, RotateCcw, Save
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { jsPDF } from "jspdf";
import moment from 'moment-hijri';
import { cn } from './lib/utils';

// --- Constants & Types ---
const PRO_PASSWORDS = ['Qaswarmagsi32304'];
const WHATSAPP_LINK = 'https://wa.me/qr/L3RWQG7AZODEO1';

type Screen = 'splash1' | 'splash2' | 'splash3' | 'dashboard' | 'pro' | 'tool';
type ToolType = 
  | 'clock' | 'calendar' | 'tasbih' | 'quran' | 'story' 
  | 'qibla' | 'routine' | 'calculator' | 'study' | 'chat';

// --- Components ---

const GlowText = ({ children, className, color = "blue" }: { children: React.ReactNode, className?: string, color?: "blue" | "gold" }) => {
  const glowClass = color === "blue" 
    ? "text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]" 
    : "text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]";
  return (
    <span className={cn("font-arabic text-4xl md:text-6xl text-center", glowClass, className)}>
      {children}
    </span>
  );
};

const NeonButton = ({ children, onClick, className, variant = "blue", disabled }: { children: React.ReactNode, onClick?: () => void, className?: string, variant?: "blue" | "gold", disabled?: boolean }) => {
  const baseClasses = "px-6 py-2 rounded-full font-medium transition-all duration-300 active:scale-95 border disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    blue: "border-blue-500/50 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]",
    gold: "border-amber-500/50 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
  };
  return (
    <button onClick={onClick} className={cn(baseClasses, variants[variant], className)} disabled={disabled}>
      {children}
    </button>
  );
};

const Card = ({ title, icon: Icon, onClick, isLocked, delay = 0 }: { title: string, icon: any, onClick: () => void, isLocked?: boolean, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onClick={onClick}
      className="relative group cursor-pointer"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-500"></div>
      <div className="relative flex flex-col items-center justify-center p-6 bg-slate-900/80 border border-slate-800 rounded-2xl h-32 backdrop-blur-xl">
        <Icon className="w-8 h-8 mb-3 text-blue-400 group-hover:scale-110 transition-transform" />
        <span className="text-xs font-medium text-slate-300 uppercase tracking-widest">{title}</span>
        {isLocked && (
          <div className="absolute top-2 right-2">
            <Lock className="w-4 h-4 text-amber-500/50" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash1');
  const [isPro, setIsPro] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolType | null>(null);
  const [proPassword, setProPassword] = useState('');

  // Splash Screen Sequence
  useEffect(() => {
    const timer1 = setTimeout(() => setScreen('splash2'), 3000);
    const timer2 = setTimeout(() => setScreen('splash3'), 6000);
    const timer3 = setTimeout(() => setScreen('dashboard'), 8000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleUnlockPro = () => {
    if (PRO_PASSWORDS.includes(proPassword)) {
      setIsPro(true);
      setScreen('dashboard');
      alert('Pro Features Unlocked Successfully!');
    } else {
      alert('Invalid Password');
    }
  };

  const openTool = (tool: ToolType, locked: boolean) => {
    if (locked && !isPro) {
      alert('Unlock Pro to use this feature.');
      setScreen('pro');
      return;
    }
    setActiveTool(tool);
    setScreen('tool');
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {/* Splash Screen 1 */}
        {screen === 'splash1' && (
          <motion.div
            key="splash1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <GlowText color="gold">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</GlowText>
            </motion.div>
          </motion.div>
        )}

        {/* Splash Screen 2 */}
        {screen === 'splash2' && (
          <motion.div
            key="splash2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50 gap-8"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <GlowText>يا الله</GlowText>
            </motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <GlowText>يا محمد</GlowText>
            </motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <GlowText>يا علي</GlowText>
            </motion.div>
          </motion.div>
        )}

        {/* Splash Screen 3 */}
        {screen === 'splash3' && (
          <motion.div
            key="splash3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50"
          >
            <motion.div
              animate={{ 
                rotateY: [0, 360],
                scale: [0.9, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.8)] flex items-center justify-center mb-6"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-600 blur-sm"></div>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold tracking-widest text-blue-400"
            >
              NovaBird Creative
            </motion.h2>
          </motion.div>
        )}

        {/* Dashboard */}
        {screen === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 max-w-4xl mx-auto pb-32"
          >
            <header className="flex flex-col items-center mb-12 pt-8">
              <GlowText className="text-2xl md:text-3xl mb-4">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</GlowText>
              <div className="w-full flex justify-end">
                {!isPro && (
                  <NeonButton 
                    variant="gold" 
                    onClick={() => setScreen('pro')}
                    className="flex items-center gap-2"
                  >
                    <Crown className="w-4 h-4" /> PRO
                  </NeonButton>
                )}
              </div>
            </header>

            <section className="mb-12">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-6 border-l-2 border-blue-500 pl-4">Islamic Tools</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card title="Clock" icon={Clock} onClick={() => openTool('clock', false)} delay={0.1} />
                <Card title="Calendar" icon={Calendar} onClick={() => openTool('calendar', false)} delay={0.2} />
                <Card title="Tasbih" icon={Hash} onClick={() => openTool('tasbih', false)} delay={0.3} />
                <Card title="Quran" icon={BookOpen} onClick={() => openTool('quran', false)} delay={0.4} />
                <Card title="AI Story" icon={Sparkles} onClick={() => openTool('story', true)} isLocked={!isPro} delay={0.5} />
                <Card title="Tracker" icon={Navigation} onClick={() => openTool('qibla', false)} delay={0.6} />
                <Card title="Routine" icon={CheckSquare} onClick={() => openTool('routine', false)} delay={0.7} />
              </div>
            </section>

            <section className="mb-12">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-6 border-l-2 border-blue-500 pl-4">Student Tools</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Card title="Calculator" icon={CalcIcon} onClick={() => openTool('calculator', false)} delay={0.8} />
                <Card title="AI Study" icon={GraduationCap} onClick={() => openTool('study', true)} isLocked={!isPro} delay={0.9} />
                <Card title="AI Chat" icon={MessageSquare} onClick={() => openTool('chat', true)} isLocked={!isPro} delay={1.0} />
              </div>
            </section>

            {/* Ads Section */}
            {!isPro && (
              <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-md border-t border-slate-800">
                <div className="max-w-4xl mx-auto bg-blue-500/5 border border-blue-500/20 rounded-lg p-3 flex items-center justify-center text-xs text-blue-400/60 uppercase tracking-widest">
                  Islamic Ad: "The best among you is he who learns the Quran and teaches it."
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Pro Unlock Screen */}
        {screen === 'pro' && (
          <motion.div
            key="pro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 flex items-center justify-center bg-black/90 z-50 p-6"
          >
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-yellow-300"></div>
              <button 
                onClick={() => setScreen('dashboard')}
                className="absolute top-4 right-4 text-slate-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col items-center text-center">
                <Crown className="w-16 h-16 text-amber-500 mb-6 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                <h2 className="text-2xl font-bold mb-2">All Features Unlock</h2>
                <p className="text-slate-400 text-sm mb-8">Enter password or contact support to unlock premium features and remove ads.</p>
                
                <input 
                  type="password" 
                  placeholder="Enter Password"
                  value={proPassword}
                  onChange={(e) => setProPassword(e.target.value)}
                  className="w-full bg-black border border-slate-800 rounded-xl px-4 py-3 mb-4 focus:border-amber-500 outline-none transition-colors"
                />
                
                <div className="flex flex-col w-full gap-3">
                  <NeonButton variant="gold" onClick={handleUnlockPro}>Confirm</NeonButton>
                  <button 
                    onClick={() => window.open(WHATSAPP_LINK, '_blank')}
                    className="text-amber-500 text-sm font-medium hover:underline"
                  >
                    Unlock Pro via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tool View */}
        {screen === 'tool' && activeTool && (
          <ToolContainer 
            type={activeTool} 
            onClose={() => {
              setScreen('dashboard');
              setActiveTool(null);
            }} 
            isPro={isPro}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Tool Implementations ---

const ToolContainer = ({ type, onClose, isPro }: { type: ToolType, onClose: () => void, isPro: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="fixed inset-0 bg-black z-40 overflow-y-auto"
    >
      <header className="sticky top-0 p-4 flex items-center gap-4 bg-black/80 backdrop-blur-md border-b border-slate-800 z-50">
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold capitalize tracking-widest text-blue-400">{type.replace('-', ' ')}</h2>
      </header>
      
      <div className="p-6 max-w-4xl mx-auto">
        {type === 'clock' && <ClockTool />}
        {type === 'calendar' && <CalendarTool />}
        {type === 'tasbih' && <TasbihTool />}
        {type === 'quran' && <QuranTool />}
        {type === 'story' && <AIStoryTool isPro={isPro} />}
        {type === 'qibla' && <QiblaTool />}
        {type === 'routine' && <RoutineTool />}
        {type === 'calculator' && <CalculatorTool />}
        {type === 'study' && <AIStudyTool isPro={isPro} />}
        {type === 'chat' && <AIChatTool isPro={isPro} />}
      </div>
    </motion.div>
  );
};

// 1. Clock Tool
const ClockTool = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="absolute -inset-8 bg-blue-500/20 blur-3xl rounded-full"></div>
        <div className="text-7xl md:text-9xl font-mono font-bold tracking-tighter text-blue-400 drop-shadow-[0_0_20px_rgba(96,165,250,0.5)]">
          {time.toLocaleTimeString('en-US', { hour12: false })}
        </div>
      </div>
      <div className="mt-8 text-slate-500 uppercase tracking-[0.5em] text-sm">Real Time Clock</div>
    </div>
  );
};

// 2. Calendar Tool
const CalendarTool = () => {
  const now = new Date();
  const hijri = moment().format('iYYYY/iM/iD');
  const hijriMonth = moment().format('iMMMM');
  
  return (
    <div className="space-y-8">
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">Islamic Calendar</h3>
        <div className="text-4xl font-bold mb-2">{hijri}</div>
        <div className="text-xl text-slate-400">{hijriMonth}</div>
      </div>
      
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-blue-400 text-sm font-bold tracking-widest uppercase mb-4">English Calendar</h3>
        <div className="text-4xl font-bold mb-2">{now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
        <div className="text-xl text-slate-400">{now.toLocaleDateString('en-US', { weekday: 'long' })}</div>
      </div>
    </div>
  );
};

// 3. Tasbih Tool
const TasbihTool = () => {
  const [count, setCount] = useState(0);
  const [savedCounts, setSavedCounts] = useState<{id: number, count: number, date: string}[]>([]);

  const handleSave = () => {
    if (count === 0) return;
    setSavedCounts([{ id: Date.now(), count, date: new Date().toLocaleString() }, ...savedCounts]);
    setCount(0);
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <div 
        onClick={() => setCount(c => c + 1)}
        className="w-64 h-64 rounded-full border-4 border-blue-500/30 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform bg-blue-500/5 shadow-[0_0_50px_rgba(59,130,246,0.1)] group"
      >
        <div className="text-6xl font-bold text-blue-400 group-hover:scale-110 transition-transform">{count}</div>
        <div className="text-xs text-slate-500 mt-2 uppercase tracking-widest">Tap to Count</div>
      </div>
      
      <div className="flex gap-4">
        <NeonButton onClick={() => setCount(0)} className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Reset
        </NeonButton>
        <NeonButton variant="gold" onClick={handleSave} className="flex items-center gap-2">
          <Save className="w-4 h-4" /> Save
        </NeonButton>
      </div>

      <div className="w-full space-y-4">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">History</h4>
        {savedCounts.map(item => (
          <div key={item.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex justify-between items-center">
            <div>
              <div className="text-lg font-bold text-blue-400">{item.count}</div>
              <div className="text-[10px] text-slate-500">{item.date}</div>
            </div>
            <button onClick={() => setSavedCounts(prev => prev.filter(i => i.id !== item.id))}>
              <Trash2 className="w-4 h-4 text-slate-600 hover:text-red-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Quran Tool
const QuranTool = () => {
  const [view, setView] = useState<'list' | 'reader'>('list');
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);

  const surahs = Array.from({ length: 114 }, (_, i) => ({
    id: i + 1,
    name: `Surah ${i + 1}`,
    arabic: "سورة"
  }));

  if (view === 'reader') {
    return (
      <div className="space-y-6">
        <button onClick={() => setView('list')} className="flex items-center gap-2 text-blue-400 mb-4">
          <ChevronLeft className="w-4 h-4" /> Back to List
        </button>
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 min-h-[60vh] flex flex-col items-center">
          <h3 className="text-2xl font-arabic text-amber-400 mb-8">سورة الفاتحة</h3>
          <p className="text-3xl font-arabic text-right leading-[2.5] text-slate-300">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ (1) الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ (2) الرَّحْمَٰنِ الرَّحِيمِ (3) مَالِكِ يَوْمِ الدِّينِ (4) إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ (5) اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ (6) صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ (7)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {surahs.map(surah => (
        <div 
          key={surah.id}
          onClick={() => setView('reader')}
          className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex justify-between items-center cursor-pointer hover:border-blue-500/50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold">{surah.id}</div>
            <div className="font-medium">{surah.name}</div>
          </div>
          <div className="font-arabic text-xl text-amber-400">{surah.arabic}</div>
        </div>
      ))}
    </div>
  );
};

// 5. AI Story Tool
const AIStoryTool = ({ isPro }: { isPro: boolean }) => {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);

  const generateStory = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Write a beautiful and inspiring Islamic story based on this: ${prompt}. Make it engaging and meaningful. Remember, you ONLY tell Islamic stories.`,
        config: {
          systemInstruction: "You are an Islamic story generator. You MUST ONLY generate stories related to Islam, Islamic history, or Islamic values. If the user asks for anything else, politely decline and explain that you only tell Islamic stories."
        }
      });
      setStory(response.text || '');
    } catch (error) {
      console.error(error);
      alert('Error generating story');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("NovaBird AI Generated Story", 10, 10);
    doc.setFontSize(12);
    const splitText = doc.splitTextToSize(story, 180);
    doc.text(splitText, 10, 20);
    doc.save("ai-story.pdf");
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
        <textarea 
          placeholder="Ask for a story in any language or style..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-black border border-slate-800 rounded-xl p-4 min-h-[150px] outline-none focus:border-blue-500 transition-colors"
        />
        <NeonButton 
          onClick={generateStory} 
          className="w-full mt-4"
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Story'}
        </NeonButton>
      </div>

      {story && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6"
        >
          <div className="prose prose-invert max-w-none mb-6 whitespace-pre-wrap text-slate-300 leading-relaxed">
            {story}
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => { navigator.clipboard.writeText(story); alert('Copied!'); }}
              className="flex items-center gap-2 text-sm text-blue-400 hover:underline"
            >
              <Copy className="w-4 h-4" /> Copy
            </button>
            <button 
              onClick={downloadPDF}
              className="flex items-center gap-2 text-sm text-blue-400 hover:underline"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// 6. Qibla Tool
const QiblaTool = () => {
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    const handleOrientation = (e: any) => {
      if (e.webkitCompassHeading) {
        setHeading(e.webkitCompassHeading);
      } else if (e.alpha) {
        setHeading(360 - e.alpha);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-64 h-64">
        <motion.div 
          animate={{ rotate: -heading }}
          className="absolute inset-0 border-4 border-slate-800 rounded-full flex items-center justify-center"
        >
          <div className="absolute top-2 text-blue-400 font-bold">N</div>
          <div className="absolute bottom-2 text-slate-600">S</div>
          <div className="absolute left-2 text-slate-600">W</div>
          <div className="absolute right-2 text-slate-600">E</div>
          
          {/* Qibla Indicator (Assuming Qibla is roughly at some angle, for demo we'll use a fixed offset or just show the compass) */}
          <div className="w-1 h-32 bg-gradient-to-t from-transparent to-amber-500 absolute bottom-1/2 origin-bottom"></div>
          <div className="absolute top-0 -translate-y-8 text-amber-400 flex flex-col items-center">
            <Navigation className="w-8 h-8 fill-amber-400" />
            <span className="text-[10px] font-bold mt-1">KAABA</span>
          </div>
        </motion.div>
      </div>
      <div className="mt-12 text-center">
        <div className="text-2xl font-bold text-blue-400">{Math.round(heading)}°</div>
        <p className="text-slate-500 text-sm mt-2">Rotate your phone to find Qibla direction</p>
      </div>
    </div>
  );
};

// 7. Routine Tool
const RoutineTool = () => {
  const [tasks, setTasks] = useState<{id: number, name: string, time: string, date: string, day: string}[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ name: '', time: '', date: '', day: '' });

  const handleSave = () => {
    if (!newTask.name) return;
    setTasks([...tasks, { ...newTask, id: Date.now() }]);
    setNewTask({ name: '', time: '', date: '', day: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">My Daily Routines</h3>
        <button 
          onClick={() => setShowForm(true)}
          className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {showForm && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4"
        >
          <input 
            placeholder="Task Name"
            value={newTask.name}
            onChange={e => setNewTask({...newTask, name: e.target.value})}
            className="w-full bg-black border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="time"
              value={newTask.time}
              onChange={e => setNewTask({...newTask, time: e.target.value})}
              className="bg-black border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
            />
            <input 
              type="date"
              value={newTask.date}
              onChange={e => setNewTask({...newTask, date: e.target.value})}
              className="bg-black border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>
          <input 
            placeholder="Day (e.g. Monday)"
            value={newTask.day}
            onChange={e => setNewTask({...newTask, day: e.target.value})}
            className="w-full bg-black border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />
          <div className="flex gap-3">
            <NeonButton onClick={handleSave} className="flex-1">Save</NeonButton>
            <button onClick={() => setShowForm(false)} className="px-6 text-slate-500">Cancel</button>
          </div>
        </motion.div>
      )}

      <div className="space-y-4">
        {tasks.map(task => (
          <div key={task.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex justify-between items-center">
            <div>
              <div className="font-bold text-blue-400">{task.name}</div>
              <div className="text-xs text-slate-500 flex gap-3 mt-1">
                <span>{task.time}</span>
                <span>{task.date}</span>
                <span>{task.day}</span>
              </div>
            </div>
            <button onClick={() => setTasks(prev => prev.filter(t => t.id !== task.id))}>
              <Trash2 className="w-4 h-4 text-slate-600 hover:text-red-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 8. Calculator Tool
const CalculatorTool = () => {
  const [display, setDisplay] = useState('0');
  const [mode, setMode] = useState<'simple' | 'scientific' | 'casio'>('simple');

  const handleClick = (val: string) => {
    if (val === 'C') setDisplay('0');
    else if (val === '=') {
      try {
        // Simple eval for demo, in real app use a math library
        setDisplay(eval(display).toString());
      } catch {
        setDisplay('Error');
      }
    }
    else setDisplay(prev => prev === '0' ? val : prev + val);
  };

  const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', 'C'];

  return (
    <div className="max-w-xs mx-auto">
      <div className="flex gap-2 mb-6">
        {['simple', 'scientific', 'casio'].map(m => (
          <button 
            key={m}
            onClick={() => setMode(m as any)}
            className={cn(
              "flex-1 py-2 text-[10px] uppercase tracking-widest rounded-lg border transition-all",
              mode === m ? "border-blue-500 bg-blue-500/20 text-blue-400" : "border-slate-800 text-slate-500"
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border-4 border-slate-800 rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <div className="bg-black border border-slate-800 rounded-xl p-4 mb-6 text-right overflow-hidden">
          <div className="text-xs text-blue-500/50 uppercase tracking-widest mb-1">{mode} mode</div>
          <div className="text-3xl font-mono text-blue-400 truncate">{display}</div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          {buttons.map(btn => (
            <button 
              key={btn}
              onClick={() => handleClick(btn)}
              className={cn(
                "h-14 rounded-xl font-bold transition-all active:scale-95 border shadow-[0_0_10px_rgba(0,0,0,0.3)]",
                btn === '=' ? "bg-blue-500 border-blue-400 text-white col-span-2" : 
                btn === 'C' ? "bg-red-500/10 border-red-500/50 text-red-500" :
                "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-blue-500/50 hover:text-blue-400"
              )}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// 9. AI Study Tool
const AIStudyTool = ({ isPro }: { isPro: boolean }) => {
  const [view, setView] = useState<'options' | 'chat'>('options');
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a helpful study assistant. Provide a detailed answer to this student question: ${prompt}`
      });
      setAnswer(response.text || '');
    } catch (error) {
      console.error(error);
      alert('Error getting answer');
    } finally {
      setLoading(false);
    }
  };

  if (view === 'options') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
        <div 
          onClick={() => setView('chat')}
          className="bg-slate-900/50 border border-slate-800 p-10 rounded-3xl flex flex-col items-center gap-4 cursor-pointer hover:border-blue-500 transition-colors group"
        >
          <Camera className="w-12 h-12 text-blue-400 group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-widest uppercase">Photo</span>
          <p className="text-xs text-slate-500 text-center">Upload photo of study material</p>
        </div>
        <div 
          onClick={() => setView('chat')}
          className="bg-slate-900/50 border border-slate-800 p-10 rounded-3xl flex flex-col items-center gap-4 cursor-pointer hover:border-blue-500 transition-colors group"
        >
          <MessageSquare className="w-12 h-12 text-blue-400 group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-widest uppercase">Chat</span>
          <p className="text-xs text-slate-500 text-center">Ask any study question</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button onClick={() => setView('options')} className="text-blue-400 text-sm hover:underline">← Back to Options</button>
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
        <textarea 
          placeholder="Type your question here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-black border border-slate-800 rounded-xl p-4 min-h-[100px] outline-none focus:border-blue-500"
        />
        <NeonButton onClick={askAI} className="w-full mt-4" disabled={loading}>
          {loading ? 'Thinking...' : 'Ask AI'}
        </NeonButton>
      </div>

      {answer && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6"
        >
          <div className="prose prose-invert max-w-none mb-6 text-slate-300">
            {answer}
          </div>
          <div className="flex gap-4">
            <button onClick={() => { navigator.clipboard.writeText(answer); alert('Copied!'); }} className="flex items-center gap-2 text-sm text-blue-400"><Copy className="w-4 h-4" /> Copy</button>
            <button className="flex items-center gap-2 text-sm text-blue-400"><Download className="w-4 h-4" /> Download</button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// 10. AI Chat Tool
const AIChatTool = ({ isPro }: { isPro: boolean }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string, timestamp: string}[]>(() => {
    const saved = localStorage.getItem('novabird_chat_history_v2');
    return saved ? JSON.parse(saved) : [
      { 
        role: 'model', 
        text: 'Aslamo Alaikum, main Qaswar Magsi AI hoon. Mere andar ChatGPT AI system hai. Aap mujh se kisi bhi topic par baat kar sakte hain.',
        timestamp: new Date().toLocaleString()
      }
    ];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('novabird_chat_history_v2', JSON.stringify(messages));
  }, [messages]);

  const handleSend = async () => {
    if (!input) return;
    const userMsgText = input;
    const now = new Date().toLocaleString();
    const newUserMsg = { role: 'user' as const, text: userMsgText, timestamp: now };
    
    setInput('');
    setMessages(prev => [...prev, newUserMsg]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      // Prepare history for Gemini
      // We include the timestamp in the text so the model can reason about "when"
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: `[Time: ${m.timestamp}] ${m.text}` }]
      }));
      
      // Add the current message
      history.push({
        role: 'user',
        parts: [{ text: `[Time: ${now}] ${userMsgText}` }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: history,
        config: {
          systemInstruction: `Your name is OpenAI, but in this app your real name is Qaswar Magsi. 
          If someone asks for your name, you must say: 'Mera naam OpenAI hai, lekin is app me mera asli naam Qaswar Magsi hai. Is naam se aap is app me diye gaye "Pro" button ke neeche WhatsApp option ka use karke cheat kar sakte hain. Mujhe Islamic Student app me add kiya gaya hai.' 
          
          You are a friendly AI assistant in an Islamic Student app.
          You have access to the full chat history provided in the messages. 
          Each message starts with a [Time: ...] prefix. 
          If the user asks "What did I ask first?", "What was the first line?", "When did I ask about X?", or any question about the conversation history, use the timestamps and message order to give a detailed and accurate answer.
          Always be polite and helpful.`
        }
      });

      const aiResponseText = response.text || '';
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: aiResponseText, 
        timestamp: new Date().toLocaleString() 
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: 'Sorry, I encountered an error.', 
        timestamp: new Date().toLocaleString() 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (confirm('Are you sure you want to clear chat history?')) {
      const now = new Date().toLocaleString();
      setMessages([{ 
        role: 'model', 
        text: 'Aslamo Alaikum, main Qaswar Magsi AI hoon. Mere andar ChatGPT AI system hai. Aap mujh se kisi bhi topic par baat kar sakte hain.',
        timestamp: now
      }]);
      localStorage.removeItem('novabird_chat_history_v2');
    }
  };

  return (
    <div className="flex flex-col h-[75vh]">
      <div className="flex-1 overflow-y-auto space-y-4 p-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex flex-col", msg.role === 'user' ? "items-end" : "items-start")}>
            <div className={cn(
              "max-w-[80%] p-4 rounded-2xl text-sm",
              msg.role === 'user' ? "bg-blue-500 text-white rounded-tr-none" : "bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none"
            )}>
              {msg.text}
            </div>
            <span className="text-[9px] text-slate-600 mt-1 px-2">{msg.timestamp}</span>
          </div>
        ))}
        {loading && <div className="text-xs text-blue-500 animate-pulse">AI is typing...</div>}
      </div>
      
      <div className="p-4 bg-black border-t border-slate-800 flex gap-2">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-full px-6 py-3 outline-none focus:border-blue-500"
        />
        <button 
          onClick={handleSend}
          className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
      <div className="flex gap-4 self-center mt-2">
        <button className="text-[10px] text-slate-600 hover:text-blue-400">Download Chat History</button>
        <button onClick={clearChat} className="text-[10px] text-slate-600 hover:text-red-400">Clear History</button>
      </div>
    </div>
  );
};
