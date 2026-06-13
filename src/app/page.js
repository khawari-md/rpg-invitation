"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SkyIntro from '../components/SkyIntro';
import GroundMap from '../components/GroundMap';

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  const [guestName, setGuestName] = useState('Hero');

  // Mengambil nama dari URL (Persis seperti logic sebelumnya)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) setGuestName(toParam);
  }, []);

  return (
    <main className="w-full h-screen overflow-hidden bg-white font-sans">
      
      {/* MESIN KAMERA UTAMA (Framer Motion)
        Div ini membungkus Sky dan Ground. Tingginya 200vh (2x layar).
        Saat gameStarted true, ia akan menarik diri ke atas sejauh -100vh.
      */}
      <motion.div 
        className="w-full h-[200vh] flex flex-col"
        initial={{ y: 0 }}
        animate={{ y: gameStarted ? "-100vh" : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        
        {/* LAYAR 1: LANGIT (Atas) */}
        <div className="w-full h-screen relative">
          <SkyIntro onStart={() => setGameStarted(true)} />
        </div>

        {/* LAYAR 2: TANAH / MAP (Bawah) */}
        <div className="w-full h-screen relative overflow-hidden">
          <GroundMap />
        </div>

      </motion.div>

    </main>
  );
}