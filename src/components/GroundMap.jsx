"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import PlayerSprite from './PlayerSprite'; // Memanggil mesin karakter

export default function GroundMap() {
  const [mapX, setMapX] = useState(0);
  
  // State baru untuk animasi karakter
  const [isWalking, setIsWalking] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  
  // Ref untuk mengamankan timer animasi agar tidak bertabrakan jika user spam klik
  const walkTimeoutRef = useRef(null);

  const moveStep = 300; 
  const maxMapWidth = -2500; 

  const triggerMovement = (directionRight) => {
    // 1. Ubah arah hadap karakter
    setFacingRight(directionRight);
    
    // 2. Nyalakan animasi jalan
    setIsWalking(true);

    // 3. Kalkulasi pergerakan Map
    if (directionRight) {
      if (mapX > maxMapWidth) setMapX(mapX - moveStep);
    } else {
      if (mapX < 0) setMapX(mapX + moveStep);
    }

    // 4. Matikan animasi jalan tepat setelah transisi map selesai (0.5 detik / 500ms)
    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = setTimeout(() => {
      setIsWalking(false);
    }, 500); 
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-sky-200">
      
      {/* WORLD MAP CONTAINER */}
      <motion.div 
        className="absolute top-0 left-0 h-full flex items-end"
        style={{ width: '4000px' }} 
        animate={{ x: mapX }}
        transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
      >
        {/* =========================================
            LAYER 1: BACKGROUND GAMBAR (Berhenti di batas rumput)
            ========================================= */}
        <div className="absolute top-0 left-0 w-full bottom-[254px] bg-[url('/assets/environment/ground-tile.png')] bg-repeat-x bg-[length:auto_100%] z-0"></div>

        {/* =========================================
            LAYER 2: PIJAKAN TANAH SOLID (Hanya di bawah)
            ========================================= */}
        <div className="absolute bottom-[0px] left-0 w-full h-[255px] bg-amber-800 border-t-8 border-green-600 z-10"></div>
        {/* Titik Awal */}
        <div className="absolute bottom-48 left-[200px] text-center">
          <div className="w-20 h-32 bg-stone-400 rounded-t-full border-4 border-stone-600 mx-auto mb-2 flex items-center justify-center text-stone-800 font-bold">Start</div>
        </div>

        {/* Pos 1: Akad Nikah */}
        <div className="absolute bottom-48 left-[1200px] text-center">
          <div className="w-48 h-40 bg-white border-4 border-amber-500 shadow-xl rounded-lg mx-auto mb-2 flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-amber-700">Akad Nikah</h3>
            <p className="text-xs text-stone-600">07:00 WIB</p>
          </div>
        </div>

        {/* Pos 2: Resepsi */}
        <div className="absolute bottom-48 left-[2200px] text-center">
          <div className="w-64 h-48 bg-white border-4 border-rose-500 shadow-xl rounded-lg mx-auto mb-2 flex flex-col items-center justify-center p-2">
            <h3 className="font-bold text-rose-700">Resepsi</h3>
            <p className="text-xs text-stone-600">10:00 - 12:00 WIB</p>
          </div>
        </div>
      </motion.div>


      {/* KARAKTER PLAYER (Diganti menggunakan PlayerSprite) */}
      <div className="absolute bottom-[192px] left-1/2 transform -translate-x-1/2 z-20">
        <PlayerSprite isWalking={isWalking} facingRight={facingRight} />
      </div>


      {/* UI CONTROLLER */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between z-30">
        <button 
          onClick={() => triggerMovement(false)}
          disabled={mapX >= 0}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${mapX >= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &larr;
        </button>

        <button 
          onClick={() => triggerMovement(true)}
          disabled={mapX <= maxMapWidth}
          className={`w-20 h-20 rounded-full border-4 border-stone-700 bg-stone-300 shadow-[0_6px_0_rgb(87,83,78)] flex items-center justify-center text-3xl font-black active:translate-y-2 active:shadow-none transition-all ${mapX <= maxMapWidth ? 'opacity-50 cursor-not-allowed' : 'hover:bg-stone-200'}`}
        >
          &rarr;
        </button>
      </div>

    </div>
  );
}