"use client";

import { useEffect, useState } from "react";

const greetings = [
  "Salut",
  "Bonjour",
  "Hello",
  "Hola",
  "Ciao",
  "Olá",
  "Hallo",
  "Hej",
  "Kia ora",
  "Namaste",
];

const CYCLE_INTERVAL = 1800;

export default function AnimatedGreeting() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => prev + 1);
    }, CYCLE_INTERVAL);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-4 py-1 text-lg font-semibold text-white shadow-lg shadow-black/30 backdrop-blur">
      <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400" />
      {greetings[index % greetings.length]} 👋
    </span>
  );
}
