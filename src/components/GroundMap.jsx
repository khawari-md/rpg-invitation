"use client";

import React, { useState, useRef } from 'react';
// KOREKSI: Impor AnimatePresence agar animasi saat pop-up ditutup berjalan mulus
import { motion, AnimatePresence } from 'framer-motion'; 
import PlayerSprite from './PlayerSprite';

export default function GroundMap() {
  const [worldX, setWorldX] = useState(50); 
  const [isWalking, setIsWalking] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  
  // STATE BARU: Untuk melacak apakah pop-up surat sedang terbuka atau tidak
  const [showLetter, setShowLetter] = useState(false); 
  
  const walkTimeoutRef = useRef(null);

  const canvasWidth = 430;   
  const mapWidth = 4000;     
  const moveStep = 100;      
  const playerCenterOffset = 164; 

  const triggerMovement = (directionRight) => {
    // Kunci pergerakan karakter jika surat sedang terbuka
    if (showLetter) return;

    setFacingRight(directionRight);
    setIsWalking(true);

    setWorldX((prevX) => {
      let nextX = directionRight ? prevX + moveStep : prevX - moveStep;
      return Math.max(50, Math.min(mapWidth - 150, nextX));
    });

    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = setTimeout(() => {
      setIsWalking(false);
    }, 400); 
  };

  const maxMapScroll = mapWidth - canvasWidth; 
  const targetMapX = -(worldX - playerCenterOffset);
  const mapX = Math.max(-maxMapScroll, Math.min(0, targetMapX));
  const playerX = worldX + mapX;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0A98AC] to-sky-200">
      
      {/* WORLD MAP CONTAINER */}
      <motion.div 
        className="absolute top-0 left-0 h-full flex items-end"
        style={{ width: `${mapWidth}px` }} 
        animate={{ x: mapX }}
        transition={{ type: "tween", duration: 0.4, ease: "linear" }}
      >
        {/* Layer 1: Background Gambar */}
        <div className="absolute top-0 left-0 w-full bottom-[254px] bg-[url('/assets/environment/ground-tile.png')] bg-repeat-x bg-[length:auto_100%] z-0"></div>

        {/* Layer 2: Pijakan Tanah Solid */}
        <div className="absolute bottom-0 left-0 w-full h-[254px] bg-amber-800 border-t-8 border-green-600 z-10"></div>
        
        {/* KOREKSI: REWRITE PAPAN START MENJADI KOTAK POS INTERAKTIF */}
        <button 
          onClick={() => setShowLetter(true)}
          className="absolute bottom-[254px] left-[800px] text-center z-20 group focus:outline-none"
        >
          {/* Teks Petunjuk Hover/Bounce */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-stone-900 text-white text-[10px] uppercase font-bold px-2 py-1 border-2 border-white rounded shadow-md whitespace-nowrap animate-bounce hidden group-hover:block">
            Buka Surat
          </div>
          {/* Kepala Kotak Pos (Style Pixel/Retro) */}
          <div className="w-12 h-14 bg-red-600 border-4 border-stone-900 rounded-t-full relative flex items-center justify-center shadow-md group-hover:bg-red-500 transition-colors">
            {/* Bendera Kotak Pos */}
            <div className="absolute -right-2 top-3 w-4 h-2 bg-amber-500 border-2 border-stone-900 origin-left rotate-12"></div>
            {/* Lubang Surat */}
            <div className="w-6 h-2 bg-stone-900 rounded-sm"></div>
          </div>
          {/* Tiang Kotak Pos */}
          <div className="w-3 h-10 bg-stone-500 border-x-4 border-stone-900 mx-auto"></div>
        </button>

        {/* Pos 1: Akad Nikah */}
        <div className="absolute bottom-[254px] left-[1400px] text-center z-20">
          <div className="w-48 h-40 bg-white border-4 border-amber-500 shadow-xl rounded-lg mx-auto flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-amber-700">Akad Nikah</h3>
            <p className="text-xs text-stone-600">08:00 WIB</p>
          </div>
        </div>

        {/* Pos 2: Resepsi */}
        <div className="absolute bottom-[254px] left-[2800px] text-center z-20">
          <div className="w-64 h-48 bg-white border-4 border-rose-500 shadow-xl rounded-lg mx-auto flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-rose-700">Resepsi</h3>
            <p className="text-xs text-stone-600">11:00 - 14:00 WIB</p>
          </div>
        </div>
      </motion.div>


      {/* KARAKTER PLAYER */}
      <motion.div 
        className="absolute bottom-[177px] z-20 pointer-events-none"
        animate={{ x: playerX }}
        transition={{ type: "tween", duration: 0.4, ease: "linear" }}
      >
        <PlayerSprite isWalking={isWalking} facingRight={facingRight} />
      </motion.div>


      {/* UI CONTROLLER */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between z-30">
        <button 
          onClick={() => triggerMovement(false)}
          disabled={worldX <= 50 || showLetter}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${worldX <= 50 || showLetter ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &larr;
        </button>

        <button 
          onClick={() => triggerMovement(true)}
          disabled={worldX >= mapWidth - 150 || showLetter}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${worldX >= mapWidth - 150 || showLetter ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &rarr;
        </button>
      </div>


      {/* =========================================
          MESIN POP-UP SURAT UNDANGAN ABAD PERTENGAHAN
          ========================================= */}
      <AnimatePresence>
        {showLetter && (
          // Overlay Hitam Transparan mengunci seluruh layar canvas
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              // Styling Kertas Perkamen Kuno Khas RPG
              className="w-full max-w-[360px] bg-[#f2e3c6] border-8 border-[#66462c] rounded-sm p-6 shadow-[0_0_20px_rgba(0,0,0,0.8)] relative flex flex-col items-center text-stone-900"
            >
              {/* Ornamen Gulungan Kayu Atas & Bawah */}
              <div className="absolute -top-3 w-[104%] h-3 bg-[#d9b48f] border-4 border-[#66462c] rounded-full"></div>
              <div className="absolute -bottom-3 w-[104%] h-3 bg-[#d9b48f] border-4 border-[#66462c] rounded-full"></div>

              {/* Isi Isi Surat Kuno */}
              <div className="font-serif text-center my-4 overflow-y-auto max-h-[340px] px-2 scrollbar-thin">
                <p className="text-xs uppercase tracking-widest text-[#8c5832] font-bold mb-4">
                  📜 Maklumat Agung 📜
                </p>
                <p className="text-sm italic font-bold text-stone-700 mb-4">
                  "Dengarlah, Wahai Sekalian Kerabat dan Tetamu yang Budiman..."
                </p>
                <p className="text-xs leading-relaxed text-stone-800 mb-4">
                  Dengan titah kebahagiaan yang dikirimkan melewati batas cakrawala, kami mengabarkan bahwasanya takdir telah mengunci dua jiwa untuk berjalan beriringan dalam ikatan suci.
                </p>
                <p className="text-xs font-bold text-[#8c5832] mb-3 uppercase tracking-wide">
                  Guna Menghadiri Perayaan Agung Pernikahan:
                </p>
                
                {/* Nama Pengantin */}
                <p className="text-2xl font-black tracking-wide text-stone-950 font-serif">
                  Khawari
                </p>
                <p className="text-xs font-bold text-[#8c5832] my-1">&</p>
                <p className="text-2xl font-black tracking-wide text-stone-950 font-serif mb-5">
                  Vina
                </p>

                <p className="text-xs leading-relaxed text-stone-800 mb-6">
                  Kehadiran serta restu luhur Anda adalah sebuah kehormatan besar bagi kerajaan kami. Persiapkan perbekalan Anda, dan bersiaplah untuk menempuh penjelajahan quest suci ini.
                </p>
                <p className="text-[10px] italic text-stone-600">
                  *Gunakan tombol arah di bawah setelah menutup gulungan ini untuk menuju lokasi upacara.
                </p>
              </div>

              {/* Tombol Tutup/Simpan Surat */}
              <button 
                onClick={() => setShowLetter(false)}
                className="mt-2 px-6 py-2.5 bg-[#8c5832] hover:bg-[#734421] text-[#f2e3c6] font-bold font-mono uppercase text-xs tracking-wider border-4 border-[#4d3019] shadow-[0_4px_0_rgb(77,48,25)] active:translate-y-1 active:shadow-none transition-all"
              >
                Tutup Gulungan
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}