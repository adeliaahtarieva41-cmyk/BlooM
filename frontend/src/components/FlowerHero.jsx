import React from "react";

function FlowerHero() {
  return <svg className="hero-flower" viewBox="0 0 560 560" role="img" aria-label="Ромашка BlooM">
    <defs>
      <linearGradient id="petalFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf5"/><stop offset="1" stopColor="#f8dce4"/></linearGradient>
      <linearGradient id="leafFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b0d6c4"/><stop offset="1" stopColor="#6eaa8e"/></linearGradient>
    </defs>
    <path d="M280 305 C275 390 260 455 220 510" fill="none" stroke="#6eaa8e" strokeWidth="19" strokeLinecap="round"/>
    <path d="M270 400 C180 355 128 386 142 430 C190 454 238 432 270 400Z" fill="url(#leafFill)"/>
    <path d="M266 456 C350 390 405 418 390 462 C350 486 304 474 266 456Z" fill="url(#leafFill)"/>
    <g transform="translate(280 230)" fill="url(#petalFill)" stroke="#f4d2da" strokeWidth="2">{Array.from({length:12},(_,i)=><ellipse key={i} cy="-115" rx="47" ry="105" transform={`rotate(${i*30})`}/>)}</g>
    <circle cx="280" cy="230" r="77" fill="#f4c85f"/><circle cx="280" cy="230" r="62" fill="#e9b64d"/>
    <g fill="#d79c39">{[[256,213],[296,199],[313,239],[272,255],[243,242],[283,228],[301,264]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="5"/>)}</g>
  </svg>;
}

export default FlowerHero;
