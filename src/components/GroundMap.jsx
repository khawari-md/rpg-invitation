"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GroundMap() {
  // State untuk melacak posisi X dari World Map
  const [mapX, setMapX] = useState(0);
  
  // Kecepatan gerak (berapa pixel map bergeser setiap kali tombol ditekan)
  const moveStep = 300; 
  
  // Batas ujung peta (Berapa panjang dunia yang lu buat. Semakin minus, semakin panjang)
  const maxMapWidth = -2500; 

  const moveRight = () => {
    // Karakter jalan ke kanan = Map geser ke kiri (minus)
    if (mapX > maxMapWidth) {
      setMapX(mapX - moveStep);
    }
  };

  const moveLeft = () => {
    // Karakter jalan ke kiri = Map geser ke kanan (plus)
    if (mapX < 0) {
      setMapX(mapX + moveStep);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-sky-200">
      
      {/* =========================================
          WORLD MAP CONTAINER (Yang bergerak)
          ========================================= */}
      <motion.div 
        className="absolute top-0 left-0 h-full flex items-end"
        style={{ width: '4000px' }} // Panjang total dunia virtual lu
        animate={{ x: mapX }}
        transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
      >
        {/* Lantai / Tanah */}
        <div className="absolute bottom-0 w-full h-48 bg-[url('/assets/environment/ground-tile.png')] bg-repeat-x bg-amber-800 border-t-8 border-green-600"></div>
        
        {/* Dekorasi Lingkungan & Pos (Berada di atas tanah) */}
        {/* Titik Awal */}
        <div className="absolute bottom-48 left-[200px] text-center">
          <div className="w-20 h-32 bg-stone-400 rounded-t-full border-4 border-stone-600 mx-auto mb-2 flex items-center justify-center text-stone-800 font-bold">Start</div>
        </div>

        {/* Pos 1: Akad Nikah */}
        <div className="absolute bottom-48 left-[1200px] text-center">
          <div className="w-48 h-40 bg-white border-4 border-amber-500 shadow-xl rounded-lg mx-auto mb-2 flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-amber-700">Akad Nikah</h3>
            <p className="text-xs text-stone-600">08:00 WIB</p>
          </div>
        </div>

        {/* Pos 2: Resepsi */}
        <div className="absolute bottom-48 left-[2200px] text-center">
          <div className="w-64 h-48 bg-white border-4 border-rose-500 shadow-xl rounded-lg mx-auto mb-2 flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-rose-700">Resepsi</h3>
            <p className="text-xs text-stone-600">11:00 - 14:00 WIB</p>
          </div>
        </div>
      </motion.div>


      {/* =========================================
          KARAKTER PLAYER (Diam di tengah layar)
          ========================================= */}
      <div className="absolute bottom-[160px] left-1/2 transform -translate-x-1/2 z-20">
        {/* Ganti div ini dengan tag img sprite sheet karakter lu nanti */}
        <div className="w-16 h-24 bg-blue-600 border-4 border-black rounded-sm shadow-md flex items-center justify-center text-white text-xs font-bold">
          Player
        </div>
      </div>


      {/* =========================================
          UI CONTROLLER (Tombol Kiri & Kanan)
          ========================================= */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between z-30">
        <button 
          onClick={moveLeft}
          disabled={mapX >= 0}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${mapX >= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &larr;
        </button>

        <button 
          onClick={moveRight}
          disabled={mapX <= maxMapWidth}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${mapX <= maxMapWidth ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &rarr;
        </button>
      </div>

    </div>
  );
}