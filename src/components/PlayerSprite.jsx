"use client";

import React, { useState, useEffect } from 'react';

export default function PlayerSprite({ isWalking, facingRight }) {
  const [frame, setFrame] = useState(0);

  // ==========================================
  // KONFIGURASI STRIP SPRITE SHEET 288x64 (6 Frame)
  // ==========================================
  const frameWidth = 48;      // 288 lebar total / 6 gambar = 48px
  const frameHeight = 64;     // Tinggi total file = 64px
  const totalFrames = 6;      // Total 6 frame (indeks 0 sampai 5)
  
  // FAKTA TEKNIS: Karena 48x64 itu cukup kecil, kita kalikan ukurannya 
  // menjadi 2.5x lipat agar pas dengan skala dunia map lu.
  const scaleMultiplier = 2.5; 
  // ==========================================

  useEffect(() => {
    // FAKTA TEKNIS: Karena Witch ini selalu melayang, animasinya tidak butuh 
    // pengecekan isWalking. Dia akan terus nge-loop dari frame 0 ke 5 tiada henti.
    const interval = setInterval(() => {
      setFrame((prevFrame) => (prevFrame + 1) % totalFrames);
    }, 120); // 120ms sedikit lebih santai untuk efek melayang di udara
    
    return () => clearInterval(interval);
  }, []); // Dependency array kosong = berjalan konstan selamanya

  const xPos = -(frame * frameWidth);
  const yPos = 0;

  return (
    <div
      style={{
        width: `${frameWidth}px`,
        height: `${frameHeight}px`,
        backgroundImage: `url('/assets/characters/WitchFlying.png')`, 
        backgroundPosition: `${xPos}px ${yPos}px`,
        // Menggabungkan skala pembesaran dengan arah hadap kiri/kanan
        transform: `scale(${scaleMultiplier}) scaleX(${facingRight ? -1 : 1})`,
        imageRendering: 'pixelated', 
        backgroundRepeat: 'no-repeat'
      }}
      className="mx-auto"
    />
  );
}