"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import PlayerSprite from './PlayerSprite';

const GOOGLE_APP_URL = "https://script.google.com/macros/s/AKfycbx8XGoCth8Rdhm4PYubC-C9NVZqU1K1GfKUWC29QtjAO784m6PDYnFLs91zFrPaqsuC/exec"; 
const STEP = 400;

// FAKTA TEKNIS: Ujung peta (Satu siklus loop) sekarang dikunci di 1600px sesuai permintaan lu
const LOOP_WIDTH = 1600; 

export default function GroundMap() {
  const [worldX, setWorldX] = useState(50); 
  const [isWalking, setIsWalking] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const [activeModal, setActiveModal] = useState(null); 
  const [guestName, setGuestName] = useState("Tamu Undangan");
  const [timeLeft, setTimeLeft] = useState({ hari: 0, jam: 0, menit: 0, detik: 0 });
  
  const [guestbookData, setGuestbookData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ nama: '', kehadiran: 'Hadir', doa: '' });

  const walkTimeoutRef = useRef(null);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get('to');
    if (to) setGuestName(to);

    const weddingDate = new Date("2026-09-27T07:00:00").getTime();
    const timer = setInterval(() => {
      const dist = weddingDate - new Date().getTime();
      if (dist < 0) return clearInterval(timer);
      setTimeLeft({
        hari: Math.floor(dist / (1000 * 60 * 60 * 24)),
        jam: Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        menit: Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60)),
        detik: Math.floor((dist % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
    
  }, []);

  useEffect(() => {
    if (activeModal === 'guestbook') {
      setIsLoading(true);
      fetch(GOOGLE_APP_URL).then(res => res.json()).then(setGuestbookData).finally(() => setIsLoading(false));
    }
  }, [activeModal]);

  const triggerMovement = (dirRight) => {
    if (activeModal) return;
    setFacingRight(dirRight);
    setIsWalking(true);
    setWorldX(prev => Math.max(200, dirRight ? prev + STEP : prev - STEP));
    
    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = setTimeout(() => setIsWalking(false), 1200); 
  };

  const handleSubmitRSVP = async (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.doa) return alert("Nama dan doa wajib diisi!");
    setIsSubmitting(true);
    try {
      await fetch(GOOGLE_APP_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(formData) });
      setFormData({ nama: '', kehadiran: 'Hadir', doa: '' });
      fetch(GOOGLE_APP_URL).then(res => res.json()).then(setGuestbookData); 
    } catch { alert("Gagal mengirim doa."); }
    setIsSubmitting(false);
  };

  // FAKTA TEKNIS: State untuk mencari titik tengah layar secara dinamis
  const [playerOffset, setPlayerOffset] = useState(164); // 164 sebagai fallback sementara

  useEffect(() => {
    const updateCenter = () => {
      // Lebar layar dibagi 2, lalu dikurangi setengah dari lebar sprite lu (estimasi 32px)
      setPlayerOffset(window.innerWidth / 2 - 32); 
    };
    
    updateCenter(); // Panggil saat pertama kali web dibuka
    window.addEventListener('resize', updateCenter); // Deteksi jika HP diputar (landscape/portrait)
    
    return () => window.removeEventListener('resize', updateCenter);
  }, []);

  const mapX = Math.min(0, -(worldX - playerOffset));
  const playerX = worldX + mapX;
  const closeModal = () => setActiveModal(null);
  
  const currentCycle = Math.floor(worldX / LOOP_WIDTH);
  const renderCycles = [currentCycle - 1, currentCycle, currentCycle + 1].filter(c => c >= 0);  
  // Disesuaikan agar base lebar container tidak terlalu over-size di awal permainan
  const dynamicMapWidth = Math.max(3000, worldX + 2000);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0A98AC] to-sky-200">
      
      {/* 1. HUD TIMER */}
      <div className="absolute top-4 left-0 w-full px-4 z-40 flex justify-center pointer-events-none">
        <div className="bg-stone-900/80 backdrop-blur-sm border-2 border-[#8c5832] rounded-full px-4 py-2 flex items-center gap-4 shadow-lg text-white">
          {Object.entries(timeLeft).map(([unit, val], i) => (
            <React.Fragment key={unit}>
              <div className="flex flex-col items-center">
                <span className={`font-black text-lg leading-none ${unit === 'detik'}`}>{val}</span>
                <span className="text-[8px] uppercase tracking-wider text-amber-400">{unit}</span>
              </div>
              {i < 3 && <span className="font-bold opacity-50 pb-2">:</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. INFINITE WORLD MAP */}
      <motion.div className="absolute top-0 left-0 h-full flex items-end" style={{ width: `${dynamicMapWidth}px` }} animate={{ x: mapX }} transition={{ type: "tween", duration: 1.2, ease: "linear" }}>
        <div className="absolute top-0 left-0 w-full bottom-[254px] bg-[url('/assets/environment/ground-tile.png')] bg-repeat-x bg-[length:auto_100%] z-0" />
        <div className="absolute bottom-0 left-0 w-full h-[254px] bg-amber-800 border-t-8 border-green-600 z-10" />
        
        {renderCycles.map(cycle => {
          const offset = cycle * LOOP_WIDTH;
          return (
            <React.Fragment key={cycle}>
              {/* FAKTA TEKNIS: Pos Surat digeser ke 200 */}
              <button onClick={() => setActiveModal('letter')} className="absolute bottom-[254px] text-center z-20 focus:outline-none" style={{ left: `${200 + offset}px` }}>
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-yellow-400 text-stone-900 text-[10px] uppercase font-black px-2 py-1 border-2 border-stone-900 rounded shadow-md animate-bounce z-10">Buka Surat!<div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-stone-900" /></div>
                <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl animate-pulse opacity-70 scale-150" />
                <div className="w-12 h-14 bg-red-600 border-4 border-stone-900 rounded-t-full relative flex items-center justify-center shadow-md z-0"><div className="absolute -right-2 top-3 w-4 h-2 bg-amber-500 border-2 border-stone-900 origin-left rotate-12" /><div className="w-6 h-2 bg-stone-900 rounded-sm" /></div>
                <div className="w-3 h-10 bg-stone-500 border-x-4 border-stone-900 mx-auto relative z-0" />
              </button>

              {/* FAKTA TEKNIS: Pos Misi digeser ke 600 */}
              <button onClick={() => setActiveModal('event')} className="absolute bottom-[254px] text-center z-20 focus:outline-none flex flex-col items-center" style={{ left: `${600 + offset}px` }}>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-yellow-400 text-stone-900 text-[10px] uppercase font-black px-2 py-1 border-2 border-stone-900 rounded shadow-md animate-bounce z-10">Cek Misi!<div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-stone-900" /></div>
                <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl animate-pulse opacity-50 scale-150" />
                <div className="w-36 h-20 bg-[#8c5832] border-4 border-[#4d3019] shadow-md relative z-10 flex items-center justify-center hover:bg-[#7a4c2b] transition-colors">
                  <div className="absolute left-3 top-2 w-10 h-12 bg-[#f2e3c6] shadow-inner rotate-[-5deg] border border-[#d9b48f] flex flex-col p-1"><div className="w-full h-1 bg-stone-300 mb-1" /><div className="w-3/4 h-1 bg-stone-300 mb-1" /><div className="w-full h-1 bg-stone-300 mb-1" /><div className="w-1/2 h-1 bg-stone-300" /><div className="absolute -top-1 left-4 w-1.5 h-1.5 bg-stone-900 rounded-full" /></div>
                  <div className="absolute right-3 top-3 w-12 h-12 bg-[#e6d0a3] shadow-inner rotate-[8deg] border border-[#d9b48f] flex items-center justify-center overflow-hidden"><svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-40"><path d="M 10,80 Q 40,20 60,60 T 90,20" fill="transparent" stroke="#8c5832" strokeWidth="8" strokeDasharray="10 8" /></svg><span className="text-lg font-black text-red-700 font-serif relative z-10 drop-shadow-sm mt-1">x</span><div className="absolute -top-1 left-5 w-1.5 h-1.5 bg-stone-900 rounded-full z-10" /></div>
                </div>
                <div className="w-28 flex justify-between relative z-0 -mt-1"><div className="w-4 h-12 bg-[#5c3a21] border-x-4 border-[#331e0f]" /><div className="w-4 h-12 bg-[#5c3a21] border-x-4 border-[#331e0f]" /></div>
              </button>

              {/* FAKTA TEKNIS: Pos Peti digeser ke 1000 */}
              <button onClick={() => setActiveModal('gallery')} className="absolute bottom-[254px] text-center z-20 focus:outline-none group" style={{ left: `${1000 + offset}px` }}>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-yellow-400 text-stone-900 text-[10px] uppercase font-black px-2 py-1 border-2 border-stone-900 rounded shadow-md animate-bounce z-10">Buka Peti!<div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-stone-900" /></div>
                <div className="absolute inset-0 bg-amber-400 rounded-full blur-2xl animate-pulse opacity-60 scale-150" />
                <div className="w-24 h-16 relative z-0 group-active:scale-95 transition-transform">
                  <div className="w-full h-8 bg-amber-600 border-4 border-stone-900 rounded-t-xl overflow-hidden relative shadow-inner"><div className="absolute top-0 left-4 w-2 h-full bg-stone-400 border-x border-stone-900" /><div className="absolute top-0 right-4 w-2 h-full bg-stone-400 border-x border-stone-900" /></div>
                  <div className="w-full h-8 bg-amber-500 border-4 border-t-0 border-stone-900 relative"><div className="absolute top-0 left-4 w-2 h-full bg-stone-400 border-x border-stone-900" /><div className="absolute top-0 right-4 w-2 h-full bg-stone-400 border-x border-stone-900" /><div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-5 bg-yellow-300 border-2 border-stone-900 rounded-b-md z-10 flex justify-center items-center"><div className="w-1 h-2 bg-stone-900 rounded-full" /></div></div>
                </div>
              </button>

              {/* FAKTA TEKNIS: Pos Altar digeser ke 1400 */}
              <button onClick={() => setActiveModal('guestbook')} className="absolute bottom-[254px] text-center z-20 focus:outline-none flex flex-col items-center group" style={{ left: `${1400 + offset}px` }}>
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-cyan-400 text-stone-900 text-[10px] uppercase font-black px-2 py-1 border-2 border-stone-900 rounded shadow-md animate-bounce z-30">Tulis Mantra Restu!<div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-stone-900" /></div>
                <div className="absolute bottom-10 inset-0 bg-cyan-300 rounded-full blur-2xl animate-pulse opacity-60 scale-150 z-0" />
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="relative z-20 w-24 h-16 flex justify-center items-end mb-1 drop-shadow-lg">
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="absolute -top-2 left-0 text-cyan-200 text-sm z-30">✨</motion.div>
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }} transition={{ duration: 2.5, repeat: Infinity, delay: 1 }} className="absolute top-2 -right-2 text-cyan-100 text-xs z-30">✨</motion.div>
                  <div className="absolute bottom-1 w-[45%] h-6 bg-purple-900 border-2 border-stone-900 rounded-l-sm skew-y-12 right-1/2" /><div className="absolute bottom-1 w-[45%] h-6 bg-purple-900 border-2 border-stone-900 rounded-r-sm -skew-y-12 left-1/2" />
                  <div className="flex z-10 w-full justify-center">
                    <div className="w-[42%] h-12 bg-[#f2e3c6] border-2 border-[#d9b48f] rounded-tl-md skew-y-12 skew-x-[-10deg] origin-bottom-right flex flex-col justify-evenly p-1.5 shadow-inner"><div className="w-full h-0.5 bg-[#d9b48f] opacity-70" /><div className="w-3/4 h-0.5 bg-[#d9b48f] opacity-70" /><div className="w-full h-0.5 bg-[#d9b48f] opacity-70" /></div>
                    <div className="w-1.5 h-12 bg-[#c6a377] border-y-2 border-stone-900 z-20 shadow-inner" />
                    <div className="w-[42%] h-12 bg-[#f2e3c6] border-2 border-[#d9b48f] rounded-tr-md -skew-y-12 skew-x-[10deg] origin-bottom-left flex flex-col justify-evenly p-1.5 items-end shadow-inner"><div className="w-full h-0.5 bg-[#d9b48f] opacity-70" /><div className="w-5/6 h-0.5 bg-[#d9b48f] opacity-70" /><div className="w-full h-0.5 bg-[#d9b48f] opacity-70" /></div>
                  </div>
                </motion.div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-5 bg-stone-400 border-4 border-stone-900 rounded-t-sm relative"><div className="absolute top-0 left-2 w-1 h-3 bg-stone-600 rotate-45" /></div>
                  <div className="w-12 h-14 bg-stone-500 border-x-4 border-stone-900 flex flex-col justify-evenly items-center shadow-inner"><div className="w-full h-1 bg-stone-700 opacity-50" /><div className="w-full h-1 bg-stone-700 opacity-50" /><div className="w-full h-1 bg-stone-700 opacity-50" /></div>
                  <div className="w-24 h-6 bg-stone-400 border-4 border-stone-900 rounded-b-sm shadow-md" />
                </div>
              </button>
            </React.Fragment>
          );
        })}
      </motion.div>

      {/* 3. PLAYER */}
      <motion.div className="absolute bottom-[177px] z-20 pointer-events-none" animate={{ x: playerX }} transition={{ type: "tween", duration: 1.2, ease: "linear" }}>
        <PlayerSprite isWalking={isWalking} facingRight={facingRight} />
      </motion.div>

      {/* 4. CONTROLS */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between z-30">
        <button onClick={() => triggerMovement(false)} disabled={isWalking || worldX <= 200 || activeModal !== null} suppressHydrationWarning className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${worldX <= 200 || activeModal !== null ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}>&larr;</button>
        <button onClick={() => triggerMovement(true)} disabled={isWalking || activeModal !== null} suppressHydrationWarning className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${activeModal !== null ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}>&rarr;</button>
      </div>

      {/* 5. MODALS */}
      <AnimatePresence>
        {/* A. SURAT */}
        {activeModal === 'letter' && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="w-full max-w-[360px] bg-[#f2e3c6] border-8 border-[#66462c] rounded-sm p-6 shadow-2xl relative flex flex-col items-center text-stone-900">
              <div className="absolute -top-3 w-[104%] h-3 bg-[#d9b48f] border-4 border-[#66462c] rounded-full" /><div className="absolute -bottom-3 w-[104%] h-3 bg-[#d9b48f] border-4 border-[#66462c] rounded-full" />
              <div className="font-serif text-center my-4 overflow-y-auto max-h-[340px] px-2 scrollbar-thin">
                <p className="text-xs uppercase tracking-widest text-[#8c5832] font-bold mb-4">Undangan Pernikahan</p>
                <p className="text-xs text-stone-700 mb-2">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
                <p className="text-lg font-bold text-stone-900 border-b-2 border-[#8c5832] inline-block px-4 pb-1 mb-4 capitalize">{guestName}</p>
                <p className="text-xs leading-relaxed text-stone-800 mb-4">Assalamu'alaikum Warahmatullahi Wabarakatuh.<br/><br/>Tanpa Microsoft mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara pernikahan kami:</p>
                <p className="text-2xl font-black tracking-wide text-stone-950 font-serif mt-2">Khawari</p><p className="text-xs font-bold text-[#8c5832] my-1">&</p><p className="text-2xl font-black tracking-wide text-stone-950 font-serif mb-5">Vina</p>
                <p className="text-xs leading-relaxed text-stone-800 mb-6">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir.<br/><br/>Wassalamu'alaikum Warahmatullahi Wabarakatuh.</p>
                <p className="text-[10px] italic text-stone-600">*Gunakan tombol arah di bawah setelah menutup gulungan ini untuk melihat detail waktu dan lokasi acara.</p>
              </div>
              <button onClick={closeModal} className="mt-2 px-6 py-2.5 bg-[#8c5832] text-[#f2e3c6] font-bold uppercase text-xs border-4 border-[#4d3019] shadow-[0_4px_0_rgb(77,48,25)] active:translate-y-1 active:shadow-none">Tutup Gulungan</button>
            </motion.div>
          </div>
        )}

        {/* B. EVENT/QUEST */}
        {activeModal === 'event' && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="w-full max-w-[340px] bg-[#f2e3c6] rounded-sm shadow-2xl border-8 border-[#66462c] overflow-hidden">
              <div className="bg-[#8c5832] text-[#f2e3c6] text-center py-3 border-b-4 border-[#66462c]"><h2 className="font-black text-xl uppercase tracking-widest font-serif">Main Quest</h2></div>
              <div className="p-5 text-center text-stone-800">
                <p className="font-bold text-sm mb-4">Minggu, 27 September 2026</p>
                <div className="flex gap-2 mb-5">
                  <div className="flex-1 bg-white/50 border-2 border-[#8c5832] p-2 rounded"><p className="text-[10px] uppercase font-bold text-amber-700">Akad Nikah</p><p className="text-xl font-black font-serif text-stone-900">07:00</p><p className="text-[8px] font-bold text-stone-600">WIB</p></div>
                  <div className="flex-1 bg-white/50 border-2 border-[#8c5832] p-2 rounded"><p className="text-[10px] uppercase font-bold text-rose-700">Resepsi</p><p className="text-xl font-black font-serif text-stone-900">10:00</p><p className="text-[8px] font-bold text-stone-600">WIB - Selesai</p></div>
                </div>
                <div className="bg-[#e6d0a3] rounded p-3 mb-5 border-2 border-[#d9b48f]"><p className="font-bold text-sm text-[#8c5832] mb-1">Lokasi</p><p className="text-xs leading-relaxed font-semibold">Ballroom Hotel Odaita<br/>Jl. Raya Sumenep No.88, Kabupaten Pamekasan</p></div>
                <div className="flex flex-col gap-3">
                  <a href="https://maps.app.goo.gl/wt36F13v9nakuMus6" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 bg-[#8c5832] text-[#f2e3c6] font-bold rounded uppercase text-xs border-b-4 border-[#4d3019] active:border-b-0 active:translate-y-1">Lihat Peta</a>
                  <button onClick={closeModal} className="w-full py-2 bg-[#d9b48f] text-[#4d3019] font-bold rounded uppercase text-xs border-b-4 border-[#8c5832] active:border-b-0 active:translate-y-1">Tutup</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* C. GALLERY */}
        {activeModal === 'gallery' && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.8, y: 50, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.8, y: 50, opacity: 0 }} className="w-full max-w-[380px] bg-stone-900 border-4 border-amber-500 rounded-xl shadow-[0_0_40px_rgba(245,158,11,0.4)] overflow-hidden">
              <div className="text-center py-4 bg-gradient-to-r from-amber-700 via-yellow-500 to-amber-700 border-b-4 border-amber-900"><h2 className="font-black text-xl uppercase tracking-widest text-stone-900 drop-shadow-md">Artefak Kenangan</h2></div>
              <div className="p-4 grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto scrollbar-thin">
                {['/assets/gallery/ZRS_6491.jpg', '/assets/gallery/ZRS_6446.jpg', '/assets/gallery/ZRS_6212.jpg', '/assets/gallery/DND02054.jpg', '/assets/gallery/DND02207.jpg', '/assets/gallery/DND01687.jpg'].map((src, i) => (
                  <div key={i} className="aspect-square bg-stone-800 rounded-md border-2 border-amber-700/50 overflow-hidden relative group hover:shadow-[0_0_20px_rgba(253,230,138,0.6)] transition-all">
                    <div className="absolute top-2 right-2 text-amber-200 text-xs opacity-0 group-hover:opacity-100 z-10">✨</div>
                    <img src={src} alt={`Galeri ${i+1}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 mix-blend-luminosity group-hover:mix-blend-normal" />
                  </div>
                ))}
              </div>
              <div className="p-4 bg-stone-950 border-t-4 border-amber-900"><button onClick={closeModal} className="w-full py-3 bg-amber-600 text-white font-bold rounded uppercase text-sm border-b-4 border-amber-900 active:border-b-0 active:translate-y-1">Tutup Peti</button></div>
            </motion.div>
          </div>
        )}

        {/* D. GUESTBOOK */}
        {activeModal === 'guestbook' && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <motion.div initial={{ scale: 0.9, y: 50, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 50, opacity: 0 }} className="w-full max-w-[380px] h-[85vh] bg-stone-100 rounded-xl overflow-hidden shadow-2xl flex flex-col border-4 border-stone-400">
              <div className="bg-[#8c5832] text-white py-3 px-4 flex justify-between items-center border-b-4 border-stone-900"><h3 className="font-bold uppercase tracking-wider text-sm">Buku Tamu & RSVP</h3><button onClick={closeModal} className="font-black text-xl">&times;</button></div>
              <div className="p-4 bg-stone-200 border-b-4 border-stone-300 shrink-0">
                <form onSubmit={handleSubmitRSVP} className="flex flex-col gap-3">
                  <input type="text" placeholder="Nama Lengkap" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} className="w-full p-2 border-2 border-stone-400 rounded text-sm text-stone-900 placeholder-stone-500 focus:outline-none focus:border-[#8c5832]" />
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1 text-sm font-bold text-stone-700"><input type="radio" value="Hadir" checked={formData.kehadiran === 'Hadir'} onChange={e => setFormData({...formData, kehadiran: e.target.value})} /> Hadir</label>
                    <label className="flex items-center gap-1 text-sm font-bold text-stone-700"><input type="radio" value="Tidak Hadir" checked={formData.kehadiran === 'Tidak Hadir'} onChange={e => setFormData({...formData, kehadiran: e.target.value})} /> Maaf, Tidak Hadir</label>
                  </div>
                  <textarea placeholder="Tuliskan doa & harapan untuk kami..." rows="2" value={formData.doa} onChange={e => setFormData({...formData, doa: e.target.value})} className="w-full p-2 border-2 border-stone-400 rounded text-sm text-stone-900 placeholder-stone-500 focus:outline-none focus:border-[#8c5832] resize-none" />
                  <button type="submit" disabled={isSubmitting} className="w-full py-2 bg-green-600 text-white font-bold rounded uppercase text-sm border-b-4 border-green-800 active:border-b-0 active:translate-y-1 disabled:opacity-50">{isSubmitting ? "Mengirim..." : "Kirim Doa"}</button>
                </form>
              </div>
              <div className="flex-1 overflow-y-auto p-4 bg-stone-100 flex flex-col gap-3">
                {isLoading ? <p className="text-center text-stone-500 text-sm animate-pulse mt-10">Membaca mantra tamu...</p> : guestbookData.length === 0 ? <p className="text-center text-stone-500 text-sm mt-10">Jadilah yang pertama mengirimkan doa!</p> : guestbookData.map((g, i) => (
                  <div key={i} className="bg-white p-3 border-2 border-stone-300 rounded shadow-sm">
                    <div className="flex justify-between items-start mb-1"><span className="font-bold text-sm text-[#8c5832]">{g.nama}</span><span className={`text-[10px] px-2 py-0.5 rounded font-bold ${g.kehadiran === 'Hadir' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{g.kehadiran}</span></div>
                    <p className="text-xs text-stone-600 mb-1 leading-relaxed">{g.doa}</p><span className="text-[9px] text-stone-400">{g.timestamp}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}