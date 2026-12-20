import React from "react";

function PlantArt({ variant = 0 }) {
  if (variant === 0) return <svg viewBox="0 0 180 200" role="img" aria-label="Иллюстрация ромашки">
    <path d="M90 95 Q86 150 100 185" stroke="#6eaa8e" strokeWidth="10" fill="none" strokeLinecap="round"/>
    <path d="M94 150 Q35 113 28 150 Q55 174 94 150Z" fill="#91c5a6"/>
    <g transform="translate(90 70)" fill="#fffdf5" stroke="#f1d2d7" strokeWidth="1.5">{Array.from({length:8},(_,i)=><ellipse key={i} cy="-42" rx="20" ry="39" transform={`rotate(${i*45})`}/>)}</g>
    <circle cx="90" cy="70" r="27" fill="#f3c65e"/>
  </svg>;
  if (variant === 2) return <svg viewBox="0 0 180 200" role="img" aria-label="Иллюстрация фикуса">
    <path d="M90 180 Q92 115 90 55" stroke="#689d7c" strokeWidth="9" fill="none"/>
    <g fill="#91c5a6" stroke="#6eaa8e" strokeWidth="2">
      <ellipse cx="60" cy="120" rx="30" ry="48" transform="rotate(-45 60 120)"/>
      <ellipse cx="120" cy="105" rx="30" ry="48" transform="rotate(45 120 105)"/>
      <ellipse cx="68" cy="65" rx="25" ry="43" transform="rotate(-25 68 65)"/>
      <ellipse cx="112" cy="55" rx="25" ry="43" transform="rotate(25 112 55)"/>
      <ellipse cx="90" cy="35" rx="22" ry="35"/>
    </g>
  </svg>;
  return <svg viewBox="0 0 180 200" role="img" aria-label="Иллюстрация монстеры">
    <path d="M90 184 Q88 130 90 45" stroke="#689d7c" strokeWidth="9" fill="none"/>
    <g fill="#7fb695" stroke="#5d9875" strokeWidth="2">
      <path d="M87 116 C30 118 18 72 40 48 C52 68 68 58 74 40 C91 62 100 80 87 116Z"/>
      <path d="M94 145 C150 146 169 105 145 78 C132 97 117 86 110 67 C92 90 82 110 94 145Z"/>
      <path d="M89 77 C47 72 51 35 71 20 C79 39 92 33 99 19 C115 43 112 64 89 77Z"/>
    </g>
  </svg>;
}

export default PlantArt;
