"use client";

import React from 'react';

export default function SkyIntro({ onStart }) {
  return (
    <div 
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      // Jika lu punya aset langit, ganti bg-sky-400 dengan class background image:
      //className="... bg-[url('/assets/environment/sky-bg.png')] bg-cover bg-center bg-no-repeat"
      style={{ backgroundColor: '#87CEEB' }} 
    >
      {/* Dekorasi Awan (Bisa diganti dengan tag img jika punya aset pixel awan) */}
      <div className="absolute top-20 left-10 w-32 h-10 bg-white rounded-full opacity-80"></div>
      <div className="absolute top-25 left-15 w-32 h-10 bg-white rounded-full opacity-80"></div>
      <div className="absolute top-35 right-25 w-30 h-6 bg-white rounded-full opacity-70"></div>
      <div className="absolute top-40 right-20 w-40 h-12 bg-white rounded-full opacity-70"></div>

      {/* Teks Judul */}
      <div className="z-10 text-center drop-shadow-md flex flex-col items-center">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2 uppercase tracking-widest">
          The Wedding Of
        </h2>
        <h1 className="text-4xl md:text-6xl font-black text-yellow-300 mb-8 tracking-tight flex items-center gap-3">
          Khawari 
          <span className="text-red-500 text-3xl">❤️</span> 
          Vina
        </h1>

        {/* Tombol Start ala RPG */}
        <button 
          onClick={onStart}
          className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xl uppercase tracking-widest border-4 border-amber-900 rounded-lg shadow-[0_8px_0_rgb(120,53,15)] active:translate-y-2 active:shadow-[0_0px_0_rgb(120,53,15)] transition-all"
        >
          Start Quest
        </button>
      </div>
    </div>
  );
}