"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
    <main className="w-full h-screen overflow-hidden">
          <GroundMap />
    </main>
  );
}