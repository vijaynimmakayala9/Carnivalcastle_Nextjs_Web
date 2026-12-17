function Cake({ custom }) {
  const icing = custom ? "#9651a4" : "#ec7492";
  return (
    <>
      <path fill="#f5b854" d="M89 123h22l4 12h11v4H74v-4h11z" />
      <ellipse cx="100" cy="119" rx="64" ry="10" fill="#bd733d" />
      <ellipse cx="100" cy="116" rx="64" ry="10" fill="#ffdb8e" />
      <path d="M48 77h104v36q-52 15-104 0z" fill="#ffedce" />
      <path d="M48 99q52 14 104 0v7q-52 14-104 0z" fill={icing} />
      <path d="M48 77h104v14q-6 8-12 0t-12 0v4a7 7 0 0 1-14 0q-7-9-14 0t-14 0q-6-8-12-1v5a7 7 0 0 1-14 0v-7q-6-7-12 0z" fill={icing} />
      <ellipse cx="100" cy="77" rx="52" ry="11" fill={custom ? "#d99de8" : "#ffbbca"} />
      {custom && (
        <>
          <path d="M68 51h64v23q-32 10-64 0z" fill="#fff0db" />
          <path d="M68 51h64v11q-8 8-16 0t-16 0t-16 0t-16 0z" fill={icing} />
          <ellipse cx="100" cy="51" rx="32" ry="7" fill="#d99de8" />
          <path d="M83 48l-4-19 13 9 8-17 8 17 13-9-4 19z" fill="#e7a128" />
        </>
      )}
      {!custom && [80,100,120].map((x) => (
        <g key={x} transform={`translate(${x} ${x === 100 ? 0 : 6})`}>
          <rect x="-4" y="47" width="8" height="23" rx="2" fill="#673358" />
          <path d="M0 28Q-13 46 0 45Q12 44 0 28" fill="#f29429" />
        </g>
      ))}
      {[60,77,94,111,128,143].map((x) => (
        <circle key={x} cx={x} cy={x < 70 || x > 140 ? 77 : 81} r="4" fill="#fff9ed" />
      ))}
    </>
  );
}

function Bouquet() {
  return (
    <>
      <path fill="#c47564" d="M37 54L90 137h24l48-83-63 22z" />
      <path fill="#41795f" d="M79 91Q36 86 32 38q35 5 47 53M113 94q15-55 54-62-4 48-54 62M95 69Q65 45 78 13q24 9 17 56" />
      {[[65,49],[100,37],[135,52],[83,72],[116,72]].map(([x,y], i) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${i*46})`}>
          <circle r="21" fill={i%2 ? "#cf2650" : "#ed5770"} />
          <path d="M-17-3Q-6-25 10-10Q24 5 5 14Q-10 21-13 6Q-15-8-2-8Q12-7 6 4Q-1 11-5 2" fill="none" stroke="#9b1540" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M43 65l68 38-22 34z" fill="#f2b68a" />
      <path d="M156 65l-75 42 29 30z" fill="#ffdcad" />
      <path d="M100 109q-43-33-30-3 8 12 30 3 42-31 30-3-8 12-30 3l-24 26m24-26 23 25" fill="none" stroke="#82214d" strokeWidth="6" />
    </>
  );
}

function Camera() {
  return (
    <>
      <path d="M43 57V44h24v13h12l8-20h42l9 20" fill="#35204a" />
      <rect x="30" y="53" width="140" height="72" rx="13" fill="#392452" />
      <path d="M30 78V65q0-12 12-12h116q12 0 12 12v13z" fill="#956cad" />
      <rect x="43" y="61" width="22" height="10" rx="3" fill="#fff2ce" />
      <circle cx="109" cy="88" r="38" fill="#f4c46e" />
      <circle cx="109" cy="88" r="32" fill="#241635" />
      <circle cx="109" cy="88" r="23" fill="#62518c" />
      <circle cx="109" cy="88" r="15" fill="#291d49" />
      <circle cx="101" cy="79" r="7" fill="white" opacity=".8" />
    </>
  );
}

function Fog() {
  return (
    <>
      <path d="M58 116V59a42 42 0 0 1 84 0v57" fill="#553377" stroke="#eeb25d" strokeWidth="5" />
      <path d="M71 113V60a29 29 0 0 1 58 0v53" fill="#c7aff3" />
      <path d="M100 38L58 124h84z" fill="#fff4ce" />
      {[23,47,71,130,153,176].map((x,i) => (
        <circle key={x} cx={x} cy={i%2 ? 103 : 114} r={i%2 ? 24 : 19} fill="white" />
      ))}
      <path d="M21 123q10-24 41-9t57 0q34-19 61 9-64 28-159 0" fill="#f6f3ff" />
    </>
  );
}

export default function ExtraArtwork({ id }) {
  return (
    <svg viewBox="0 0 200 155" aria-hidden="true" className="h-full w-full motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105">
      <circle cx="100" cy="77" r="68" fill="white" opacity=".35" />
      <ellipse cx="100" cy="136" rx="64" ry="6" fill="#331444" opacity=".09" />
      {id === "bouquet" ? <Bouquet /> : id === "photo" ? <Camera /> :
        id === "fog" ? <Fog /> : <Cake custom={id === "custom-cake"} />}
      <path fill="#c98a29" d="M28 28l3 10 9 3-9 3-3 10-3-10-9-3 9-3zM151 12l3 9 8 3-8 3-3 9-3-9-8-3 8-3zM176 43l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
    </svg>
  );
}
