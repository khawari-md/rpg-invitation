"use client";

import React from 'react';
// FAKTA TEKNIS MUTLAK: Import motion untuk mengaktifkan mesin animasi
import { motion } from 'framer-motion'; 

export default function SkyIntro({ onStart }) {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      
      {/* =========================================
          LAYER BACKGROUND: LANGIT SOLID
          ========================================= */}
      <div className="absolute inset-0 w-full h-full bg-[#0A98AC] z-0"></div>

      {/* =========================================
          LAYER BACKGROUND: AWAN BERGERAK (Auto Side-Scroll)
          ========================================= */}
      {/* KOREKSI: Ubah tag <div> menjadi <motion.div> */}
      <motion.div 
        className="absolute inset-0 w-full h-full bg-[url('/assets/environment/ground-tile.png')] bg-top bg-repeat z-1"
        style={{ 
          // Lebar 1000px ini menjadi kunci patokan jarak pergeseran animasi
          backgroundSize: '2000px 1000px', 
          imageRendering: 'pixelated'
        }}
        // INSTRUKSI ANIMASI AWAN
        animate={{ backgroundPositionX: ["0px", "-1000px"] }}
        transition={{ 
          repeat: Infinity, // Ulangi tanpa henti
          ease: "linear",   // Kecepatan stabil (tidak melambat di akhir)
          duration: 30      // Durasi 1 putaran = 30 detik (Semakin besar angka, semakin lambat/santai)
        }}
      ></motion.div>

      {/* =========================================
          LAYER KONTEN (Teks & Tombol)
          ========================================= */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6">
        
        <div className="z-10 text-center drop-shadow-md flex flex-col items-center">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-2 uppercase tracking-widest">
            The Wedding Of
          </h2>
          <h1 className="text-4xl md:text-6xl font-black text-yellow-300 mb-8 tracking-tight flex items-center gap-3">
            Khawari 
            <span className="text-red-500 text-3xl">❤️</span> 
            Vina
          </h1>

          <button 
            onClick={onStart}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xl uppercase tracking-widest border-4 border-amber-900 rounded-lg shadow-[0_8px_0_rgb(120,53,15)] active:translate-y-2 active:shadow-[0_0px_0_rgb(120,53,15)] transition-all"
          >
            Start Quest
          </button>
        </div>

      </div>
    </div>
  );
}