"use client";

import React, { useState, useEffect } from 'react';

export default function PlayerSprite({ isWalking, facingRight }) {
  const [frame, setFrame] = useState(7); // Default langsung di set ke 7 (gambar ke-8)

  // ==========================================
  // KONFIGURASI STRIP SPRITE SHEET 2048x256
  // ==========================================
  const frameWidth = 256;      // 2048 lebar total / 8 gambar = 256px
  const frameHeight = 256;     // Tinggi total file = 256px (1 baris)
  const totalWalkFrames = 7;   // Gambar 1 sampai 7 (indeks 0-6) untuk jalan
  const idleFrameIndex = 7;    // Gambar ke-8 (indeks 7) untuk posisi diam/idle
  
  // Menyesuaikan ukuran karakter di layar web (0.6 = sekitar 150px)
  const scaleMultiplier = 0.4; 
  // ==========================================

  useEffect(() => {
    let interval;
    if (isWalking) {
      // Jika berjalan, lakukan loop dari indeks 0 sampai 6
      interval = setInterval(() => {
        setFrame((prevFrame) => {
          // Jika sebelumnya berada di frame idle (7), mulai jalan dari 0
          if (prevFrame >= totalWalkFrames - 1) return 0;
          return prevFrame + 1;
        });
      }, 100); // 100ms per frame agar perpindahan 7 animasi jalannya halus
    } else {
      // Jika berhenti, paksa kembali ke gambar ke-8 (indeks 7)
      setFrame(idleFrameIndex);
    }
    
    return () => clearInterval(interval);
  }, [isWalking]);

  // Karena hanya ada 1 baris, posisi koordinat Y selalu terkunci di 0
  const xPos = -(frame * frameWidth);
  const yPos = 0;

  return (
    <div
      style={{
        width: `${frameWidth}px`,
        height: `${frameHeight}px`,
        backgroundImage: `url('/assets/characters/guest-sprite.png')`,
        backgroundPosition: `${xPos}px ${yPos}px`,
        // Menggabungkan skala ukuran dengan arah balik badan (kiri/kanan)
        transform: `scale(${scaleMultiplier}) scaleX(${facingRight ? 1 : -1})`,
        imageRendering: 'pixelated', // Memastikan piksel tetap tajam saat di-scale
        backgroundRepeat: 'no-repeat'
      }}
      className="mx-auto"
    />
  );
}