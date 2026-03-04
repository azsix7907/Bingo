/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Trophy, MapPin, Bus, Camera, Coffee, Waves, Shuffle, Music, Star, Beer } from 'lucide-react';

const BINGO_POOL = [
  "แก๊งหลังรถบัสแย่งไมค์เกะ",
  "แดนซ์ลืมตายบนรถบัส",
  "โดนลิงเขาสามมุขขู่ (เกือบขิต)",
  "ลิงฉกของกินต่อหน้าต่อตา",
  "ตู้แมงกะพรุน ม.บูรพา คนล้นหลาม",
  "จ้องตาปลาไหลมอเรย์ (สู้ชีวิต)",
  "ข้าวหลามหนองมน (บูดเฉย!)",
  "หอยจ๊อไหม้แต่ก็ยังกิน",
  "ของฝากหายบนรถบัส (อิหยังวะ)",
  "เตียงผ้าใบหนีบมือที่บางแสน",
  "บานาน่าโบ๊ทคว่ำกลางทะเล",
  "ทรายเข้าทุกซอกตึก (กลับบ้านไปเจอ)",
  "แอบกินขนมหลังรถครูไม่รู้",
  "ครูจับได้ว่าแอบเล่นไพ่ (ช็อตฟีล)",
  "จุดพักรถมอเตอร์เวย์ คนเยอะจัด",
  "ถาม \"ถึงยัง?\" จนเพื่อนรำคาญ",
  "หลับน้ำลายยืดใส่ไหล่เพื่อน",
  "ถ่ายรูปหมู่แต่หน้าเหวอสุดๆ",
  "ทรายติดรองเท้าเต็มรถบัส",
  "แวะเซเว่นมอเตอร์เวย์เหมาขนม",
  "เสียงนกหวีดครูปลุกตอนเช้า",
  "ลืมชุดว่ายน้ำ (อดเล่นน้ำเฉย)",
  "ตัวแดงแปร๊ดเพราะแดดบางแสน",
  "เพื่อนหลงทางในตลาดหนองมน",
  "แย่งกันชาร์จแบตที่จุดพักรถ",
  "เห็นครูใส่ชุดลำลองแล้วอึ้ง!",
  "เมารถบัสจนหน้าเขียวเป็นพระอินทร์",
  "แอบผสมเหล้าใส่ขวดน้ำเปล่า",
  "ครูจับได้ว่าแอบก๊งเหล้าในห้อง",
  "เมาค้างจนตื่นไปดูพระอาทิตย์ไม่ไหว"
];

const FREE_SPACE = "🌟 ฟรี! (ถึงชลบุรีแล้ว) 🌟";

export default function App() {
  const [items, setItems] = useState([]);
  const [marked, setMarked] = useState(new Array(25).fill(false));
  const [hasBingo, setHasBingo] = useState(false);

  const generateBoard = () => {
    const shuffled = [...BINGO_POOL].sort(() => Math.random() - 0.5);
    const board = shuffled.slice(0, 24);
    board.splice(12, 0, FREE_SPACE);
    
    setItems(board);
    const newMarked = new Array(25).fill(false);
    newMarked[12] = true;
    setMarked(newMarked);
    setHasBingo(false);
  };

  useEffect(() => {
    generateBoard();
  }, []);

  const toggleMark = (index) => {
    if (index === 12) return;
    const newMarked = [...marked];
    newMarked[index] = !marked[index];
    setMarked(newMarked);
  };

  const checkBingo = () => {
    const lines = [
      [0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14], [15, 16, 17, 18, 19], [20, 21, 22, 23, 24],
      [0, 5, 10, 15, 20], [1, 6, 11, 16, 21], [2, 7, 12, 17, 22], [3, 8, 13, 18, 23], [4, 9, 14, 19, 24],
      [0, 6, 12, 18, 24], [4, 8, 12, 16, 20]
    ];
    return lines.some(line => line.every(idx => marked[idx]));
  };

  useEffect(() => {
    if (items.length === 25 && checkBingo()) {
      setHasBingo(true);
    } else {
      setHasBingo(false);
    }
  }, [marked, items]);

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#2D2D2D] font-sans selection:bg-orange-200 overflow-x-hidden">
      {/* Fun Background Accents */}
      <div className="fixed inset-0 pointer-events-none opacity-10 overflow-hidden">
        <div className="absolute top-20 left-10 rotate-12"><Music size={120} className="text-orange-400" /></div>
        <div className="absolute bottom-40 right-10 -rotate-12"><Waves size={150} className="text-blue-400" /></div>
        <div className="absolute top-1/2 left-1/4 opacity-50"><Star size={80} className="text-yellow-400" /></div>
      </div>

      <header className="pt-12 pb-10 px-6 max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500 text-white text-xs font-black uppercase tracking-widest mb-6 shadow-lg shadow-orange-200"
        >
          <Bus size={14} />
          ทัศนศึกษาชลบุรี
        </motion.div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-[0.85] uppercase">
          <span className="block text-stone-800">บิงโก</span>
          <span className="block text-orange-500 italic">วีรกรรมกาวๆ</span>
        </h1>
        
        <p className="text-xl text-stone-500 max-w-xl mx-auto font-bold mt-6 leading-tight">
          รวมอินไซด์ทริปชลบุรีที่อ่านแล้วต้องร้อง <span className="text-orange-500">"จริง!"</span> ใครเจอครบก่อนชนะไปเลย!
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-24 relative z-10">
        <div className="relative">
          {/* Bingo Grid */}
          <div className="grid grid-cols-5 gap-2 md:gap-4 bg-white p-3 md:p-6 rounded-[2.5rem] shadow-2xl shadow-orange-100 border-4 border-orange-100">
            {items.map((item, index) => (
              <motion.button
                key={`${item}-${index}`}
                whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 0.5 : -0.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleMark(index)}
                className={`
                  relative aspect-square flex flex-col items-center justify-center p-1.5 md:p-4 text-center rounded-2xl md:rounded-3xl transition-all duration-300 overflow-hidden border-2
                  ${marked[index] 
                    ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-200' 
                    : 'bg-stone-50 border-stone-100 hover:bg-white hover:border-orange-300 text-stone-700'}
                  ${index === 12 ? 'border-yellow-400 bg-yellow-50' : ''}
                `}
              >
                <span className={`text-[9px] sm:text-[11px] md:text-sm font-black leading-tight tracking-tight ${marked[index] ? 'text-white' : 'text-stone-700'}`}>
                  {item}
                </span>
                
                {index === 12 && !marked[index] && (
                  <div className="absolute bottom-2 animate-bounce">
                    <Star className="text-yellow-500" size={18} fill="currentColor" />
                  </div>
                )}
                
                <AnimatePresence>
                  {marked[index] && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.2 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <Trophy size={60} className="text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </div>

          {/* Bingo Celebration Overlay */}
          <AnimatePresence>
            {hasBingo && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
              >
                <div className="bg-white/95 backdrop-blur-md px-12 py-10 rounded-[3rem] shadow-2xl border-4 border-orange-500 flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                  >
                    <Trophy className="text-orange-500" size={64} />
                  </motion.div>
                  <span className="text-5xl font-black text-orange-600 uppercase tracking-tighter italic">BINGO!</span>
                  <span className="text-sm font-bold text-stone-400 uppercase tracking-widest">คุณคือตำนานทริปนี้</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
          <button
            onClick={generateBoard}
            className="group relative flex items-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-full font-black text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-95"
          >
            <Shuffle size={24} className="group-hover:rotate-180 transition-transform duration-500" />
            สุ่มตารางใหม่ (แจกเพื่อน)
          </button>
          
          <button
            onClick={() => {
              const newMarked = new Array(25).fill(false);
              newMarked[12] = true;
              setMarked(newMarked);
              setHasBingo(false);
            }}
            className="flex items-center gap-2 px-8 py-4 bg-white text-stone-500 rounded-full font-bold hover:bg-stone-50 transition-all border-2 border-stone-100 active:scale-95"
          >
            <RefreshCw size={20} />
            ล้างกระดาน
          </button>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="border-t border-stone-100 py-16 px-6 text-center bg-white">
        <div className="flex justify-center gap-10 mb-8 text-stone-200">
          <Music size={24} />
          <Waves size={24} />
          <Camera size={24} />
          <Beer size={24} />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-400">
          CHONBURI SCHOOL TRIP • THE MASTER OF FUN
        </p>
      </footer>
    </div>
  );
}
