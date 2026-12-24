/**
 * Handcrafted festive SVG illustrations matching the warm scrapbook aesthetic
 * of the reference screenshots.
 */

export function ShakingGiftSvg({ isOpen }: { isOpen?: boolean }) {
  return (
    <svg
      viewBox="0 0 240 250"
      className={`gift-svg ${isOpen ? 'is-opening' : ''}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c42736" />
          <stop offset="55%" stopColor="#9c1824" />
          <stop offset="100%" stopColor="#72101a" />
        </linearGradient>
        <linearGradient id="boxLid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d93847" />
          <stop offset="100%" stopColor="#981622" />
        </linearGradient>
        <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4d6" />
          <stop offset="50%" stopColor="#f2d28b" />
          <stop offset="100%" stopColor="#cfa04d" />
        </linearGradient>
        <radialGradient id="giftShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b1a22" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6b1a22" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft floor shadow */}
      <ellipse cx="120" cy="230" rx="86" ry="15" fill="url(#giftShadow)" />

      {/* Gift box body */}
      <g className="gift-body-group">
        <rect x="44" y="108" width="152" height="118" rx="10" fill="url(#boxBody)" />
        {/* Side shading */}
        <rect x="166" y="108" width="30" height="118" rx="10" fill="#5e0b13" opacity="0.22" />
        {/* Vertical satin ribbon */}
        <rect x="106" y="108" width="28" height="118" fill="url(#ribbonGold)" />
        {/* Horizontal satin ribbon */}
        <rect x="44" y="156" width="152" height="24" fill="url(#ribbonGold)" />
        {/* Subtle highlight */}
        <rect x="52" y="114" width="10" height="104" rx="5" fill="#ffffff" opacity="0.12" />
        {/* Shadow beneath lid */}
        <rect x="44" y="108" width="152" height="11" fill="#4f0810" opacity="0.32" />
      </g>

      {/* Gift lid + big bow */}
      <g className="gift-lid-group">
        {/* Bow tails */}
        <path
          d="M114 78 C98 92, 82 104, 72 122 C84 118, 96 112, 108 100 Z"
          fill="#d9af5f"
        />
        <path
          d="M126 78 C142 92, 158 104, 168 122 C156 118, 144 112, 132 100 Z"
          fill="#cfa04d"
        />
        {/* Bow left loop */}
        <path
          d="M118 76 C94 40, 48 44, 54 74 C58 92, 92 88, 118 76 Z"
          fill="url(#ribbonGold)"
          stroke="#b88435"
          strokeWidth="1.5"
        />
        <path
          d="M108 75 C90 54, 68 58, 70 72 C72 82, 92 80, 108 75 Z"
          fill="#c48f3e"
          opacity="0.35"
        />
        {/* Bow right loop */}
        <path
          d="M122 76 C146 40, 192 44, 186 74 C182 92, 148 88, 122 76 Z"
          fill="url(#ribbonGold)"
          stroke="#b88435"
          strokeWidth="1.5"
        />
        <path
          d="M132 75 C150 54, 172 58, 170 72 C168 82, 148 80, 132 75 Z"
          fill="#c48f3e"
          opacity="0.35"
        />
        {/* Bow center knot */}
        <rect
          x="105"
          y="63"
          width="30"
          height="26"
          rx="10"
          fill="url(#ribbonGold)"
          stroke="#b88435"
          strokeWidth="1.5"
        />

        {/* Lid */}
        <rect x="34" y="82" width="172" height="32" rx="8" fill="url(#boxLid)" />
        <rect x="106" y="82" width="28" height="32" fill="url(#ribbonGold)" />
        <rect x="40" y="86" width="160" height="5" rx="2.5" fill="#fff" opacity="0.18" />
      </g>

      {/* Tiny golden sparkles */}
      <g className="gift-sparkles">
        <path
          d="M36 56 L39 65 L48 68 L39 71 L36 80 L33 71 L24 68 L33 65 Z"
          fill="#e2b45e"
        />
        <path
          d="M204 42 L206 48 L212 50 L206 52 L204 58 L202 52 L196 50 L202 48 Z"
          fill="#d96b78"
        />
        <circle cx="52" cy="36" r="3" fill="#e2b45e" opacity="0.8" />
        <circle cx="192" cy="112" r="2.5" fill="#e2b45e" opacity="0.7" />
      </g>
    </svg>
  );
}

export function DigicamSvg() {
  return (
    <svg viewBox="0 0 132 100" className="box-item-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="camSilver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f1f3f5" />
          <stop offset="100%" stopColor="#aeb5bd" />
        </linearGradient>
        <linearGradient id="camWrap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26543a" />
          <stop offset="100%" stopColor="#143222" />
        </linearGradient>
        <radialGradient id="lensGlass" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#778ca3" />
          <stop offset="35%" stopColor="#1e272e" />
          <stop offset="100%" stopColor="#0a0d10" />
        </radialGradient>
      </defs>
      {/* Top dials */}
      <rect x="22" y="12" width="16" height="8" rx="3" fill="#cfd6dc" />
      <rect x="86" y="10" width="24" height="10" rx="3" fill="#b7bfc7" />
      <rect x="96" y="7" width="8" height="4" rx="2" fill="#dc4c54" />
      {/* Main body */}
      <rect x="10" y="18" width="112" height="72" rx="12" fill="url(#camWrap)" />
      {/* Silver top plate */}
      <path d="M10 30 Q10 18 22 18 H110 Q122 18 122 30 V37 H10 Z" fill="url(#camSilver)" />
      {/* Subtle holly / festive pattern dots */}
      <circle cx="24" cy="54" r="3" fill="#c93545" />
      <circle cx="29" cy="58" r="2.2" fill="#e6b85c" />
      <circle cx="23" cy="76" r="2.5" fill="#e8ece9" opacity="0.7" />
      <circle cx="106" cy="72" r="3" fill="#c93545" />
      <circle cx="111" cy="67" r="2" fill="#e6b85c" />
      <path d="M102 52 l4 -4 l4 4 l-4 4 z" fill="#f3f5f4" opacity="0.75" />
      {/* Viewfinder */}
      <rect x="92" y="23" width="16" height="10" rx="2.5" fill="#2c3e50" />
      <rect x="95" y="25" width="10" height="6" rx="1.5" fill="#81ecec" opacity="0.45" />
      {/* Flash */}
      <rect x="20" y="23" width="18" height="9" rx="2.5" fill="#fdf6d8" stroke="#9ca3af" strokeWidth="1" />
      {/* Camera lens */}
      <circle cx="64" cy="58" r="27" fill="#d7dce0" stroke="#7f8890" strokeWidth="2" />
      <circle cx="64" cy="58" r="22" fill="#212529" />
      <circle cx="64" cy="58" r="17" fill="#3a4046" />
      <circle cx="64" cy="58" r="13" fill="url(#lensGlass)" />
      <ellipse cx="59" cy="52" rx="4" ry="2.5" fill="#ffffff" opacity="0.45" transform="rotate(-25 59 52)" />
      <circle cx="69" cy="63" r="1.8" fill="#74b9ff" opacity="0.55" />
    </svg>
  );
}

export function PicnicBasketSvg() {
  return (
    <svg viewBox="0 0 132 104" className="box-item-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wicker" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfa96e" />
          <stop offset="100%" stopColor="#a76934" />
        </linearGradient>
        <pattern id="ginghamMini" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#fff7f2" />
          <rect width="5" height="10" fill="#d6414d" opacity="0.45" />
          <rect width="10" height="5" fill="#d6414d" opacity="0.45" />
        </pattern>
      </defs>
      {/* Handle */}
      <path
        d="M36 44 C36 6, 96 6, 96 44"
        stroke="#9a5c28"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 44 C36 9, 96 9, 96 44"
        stroke="#d99f62"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Gingham liner cloth peeking out */}
      <path
        d="M16 44 L116 44 L110 66 L94 56 L79 68 L66 56 L51 67 L35 56 L22 65 Z"
        fill="url(#ginghamMini)"
        stroke="#c93545"
        strokeWidth="1"
      />
      {/* Basket body */}
      <path d="M18 48 H114 L106 90 Q105 96 98 96 H34 Q27 96 26 90 Z" fill="url(#wicker)" />
      {/* Weave lines */}
      <path d="M21 62 H111 M23 76 H109" stroke="#854b1f" strokeWidth="2" opacity="0.5" />
      <path d="M38 48 L41 96 M56 48 L57 96 M76 48 L75 96 M94 48 L91 96" stroke="#854b1f" strokeWidth="2" opacity="0.38" />
      {/* Rim */}
      <rect x="13" y="42" width="106" height="10" rx="5" fill="#c78546" stroke="#8c4f1e" strokeWidth="1.2" />
      {/* Cute strawberries peeking out */}
      <circle cx="51" cy="36" r="7" fill="#dc3545" />
      <path d="M47 29 Q51 25 55 29 Q51 33 47 29 Z" fill="#2f855a" />
      <circle cx="79" cy="35" r="6.5" fill="#e04352" />
      <path d="M75 29 Q79 25 83 29 Q79 32 75 29 Z" fill="#2f855a" />
      {/* Center bow */}
      <circle cx="66" cy="47" r="4" fill="#c92a3a" />
      <path d="M62 47 C52 38, 49 54, 62 48 Z" fill="#e03a4b" />
      <path d="M70 47 C80 38, 83 54, 70 48 Z" fill="#e03a4b" />
    </svg>
  );
}

export function GingerbreadSvg({ className = 'box-item-svg' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="gingerGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#d98c4a" />
          <stop offset="70%" stopColor="#b5672c" />
          <stop offset="100%" stopColor="#8a4718" />
        </radialGradient>
      </defs>
      {/* Body */}
      <path
        d="M60 12 C42 12 31 24 31 39 C31 48 37 55 43 58 C34 59 18 52 13 58 C8 65 16 74 28 73 L41 72 L36 96 C34 106 41 113 48 110 C53 108 57 98 60 92 C63 98 67 108 72 110 C79 113 86 106 84 96 L79 72 L92 73 C104 74 112 65 107 58 C102 52 86 59 77 58 C83 55 89 48 89 39 C89 24 78 12 60 12 Z"
        fill="url(#gingerGrad)"
        stroke="#753a11"
        strokeWidth="2"
      />
      {/* Cute icing zig-zags on wrists/ankles */}
      <path d="M22 57 Q26 63 23 71" stroke="#fff7ef" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M98 57 Q94 63 97 71" stroke="#fff7ef" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M37 97 Q46 92 52 99" stroke="#fff7ef" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M68 99 Q74 92 83 97" stroke="#fff7ef" strokeWidth="3.2" strokeLinecap="round" />
      {/* Eyes, blush & smile */}
      <circle cx="50" cy="36" r="3.6" fill="#32180c" />
      <circle cx="70" cy="36" r="3.6" fill="#32180c" />
      <circle cx="49" cy="34.8" r="1.2" fill="#fff" />
      <circle cx="69" cy="34.8" r="1.2" fill="#fff" />
      <ellipse cx="43" cy="43" rx="4.5" ry="2.5" fill="#eb6c79" opacity="0.65" />
      <ellipse cx="77" cy="43" rx="4.5" ry="2.5" fill="#eb6c79" opacity="0.65" />
      <path d="M51 44 Q60 52 69 44" stroke="#fff7ef" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Red bow tie */}
      <path d="M56 59 L47 54 L47 64 Z" fill="#d62839" />
      <path d="M64 59 L73 54 L73 64 Z" fill="#d62839" />
      <circle cx="60" cy="59" r="3.5" fill="#a81b29" />
      {/* Gumdrop buttons */}
      <circle cx="60" cy="71" r="4" fill="#2d8a4e" stroke="#fff7ef" strokeWidth="1" />
      <circle cx="60" cy="83" r="4" fill="#d62839" stroke="#fff7ef" strokeWidth="1" />
    </svg>
  );
}

export function WaxEnvelopeSvg() {
  return (
    <svg viewBox="0 0 132 96" className="box-item-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="envMain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991a27" />
          <stop offset="100%" stopColor="#690e17" />
        </linearGradient>
        <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b02231" />
          <stop offset="100%" stopColor="#7a111c" />
        </linearGradient>
      </defs>
      {/* Envelope body */}
      <rect x="8" y="10" width="116" height="76" rx="8" fill="url(#envMain)" />
      {/* Bottom folds */}
      <path d="M8 82 L66 44 L124 82 Z" fill="#5e0c14" opacity="0.55" />
      {/* Top triangular flap */}
      <path
        d="M8 15 Q8 10 14 10 H118 Q124 10 124 15 L71 58 Q66 62 61 58 Z"
        fill="url(#envFlap)"
        stroke="#4f0910"
        strokeWidth="1"
      />
      {/* Cream wax seal */}
      <circle cx="66" cy="54" r="14" fill="#f3e5c7" stroke="#d1b88a" strokeWidth="1.5" />
      <circle cx="66" cy="54" r="10.5" fill="none" stroke="#c7a974" strokeWidth="1" strokeDasharray="2 2" />
      <path
        d="M66 60 C66 60 59 55.5 59 51.5 C59 49 61.5 47.5 63.5 49 C64.8 50 66 51.5 66 51.5 C66 51.5 67.2 50 68.5 49 C70.5 47.5 73 49 73 51.5 C73 55.5 66 60 66 60 Z"
        fill="#a31c2a"
      />
    </svg>
  );
}

export function PeekingSantaSvg() {
  return (
    <svg viewBox="0 0 80 110" className="peeking-santa" fill="none" aria-hidden="true">
      {/* Hat */}
      <path d="M12 42 Q32 8 60 22 Q54 32 48 44 Z" fill="#d92b3a" />
      <circle cx="63" cy="24" r="7" fill="#fffaf5" />
      <rect x="8" y="39" width="44" height="10" rx="5" fill="#fffaf5" />
      {/* Face */}
      <circle cx="30" cy="54" r="16" fill="#ffdfc4" />
      <circle cx="24" cy="52" r="2.2" fill="#2d1e17" />
      <circle cx="36" cy="52" r="2.2" fill="#2d1e17" />
      <circle cx="30" cy="56" r="3.2" fill="#ef8585" />
      {/* Beard */}
      <path d="M12 58 Q10 82 30 84 Q50 82 48 58 Q38 64 30 60 Q22 64 12 58 Z" fill="#fffaf5" />
      {/* Hands gripping box */}
      <ellipse cx="14" cy="70" rx="6" ry="5" fill="#d92b3a" />
      <ellipse cx="14" cy="84" rx="6" ry="5" fill="#d92b3a" />
    </svg>
  );
}

export function SnowmanSvg() {
  return (
    <svg viewBox="0 0 110 130" className="peeking-snowman" fill="none" aria-hidden="true">
      {/* Hat */}
      <rect x="28" y="18" width="38" height="22" rx="4" fill="#2b2d42" transform="rotate(-10 47 29)" />
      <rect x="18" y="34" width="58" height="8" rx="4" fill="#2b2d42" transform="rotate(-10 47 38)" />
      <rect x="29" y="29" width="36" height="5" fill="#d92b3a" transform="rotate(-10 47 31)" />
      {/* Head */}
      <circle cx="52" cy="58" r="22" fill="#fffdfb" stroke="#e1e6ea" strokeWidth="1.5" />
      {/* Eyes & blush */}
      <circle cx="44" cy="54" r="2.6" fill="#1e272e" />
      <circle cx="58" cy="52" r="2.6" fill="#1e272e" />
      <circle cx="39" cy="61" r="4" fill="#f7b2b7" opacity="0.6" />
      <circle cx="65" cy="59" r="4" fill="#f7b2b7" opacity="0.6" />
      {/* Carrot nose */}
      <path d="M51 56 L72 59 L51 62 Z" fill="#f28123" />
      {/* Smile */}
      <path d="M44 65 Q53 72 62 64" stroke="#1e272e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Body */}
      <circle cx="54" cy="102" r="30" fill="#fffdfb" stroke="#e1e6ea" strokeWidth="1.5" />
      {/* Scarf */}
      <path d="M29 76 Q54 88 79 74 L79 84 Q54 98 29 86 Z" fill="#d62839" />
      <rect x="61" y="79" width="12" height="28" rx="5" fill="#b81d2c" />
      <rect x="61" y="88" width="12" height="4" fill="#fff5e4" />
      {/* Buttons */}
      <circle cx="50" cy="96" r="2.8" fill="#2b2d42" />
      <circle cx="51" cy="107" r="2.8" fill="#2b2d42" />
    </svg>
  );
}

export function GreenBowSvg() {
  return (
    <svg viewBox="0 0 110 58" className="letter-bow-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="greenRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3da35d" />
          <stop offset="100%" stopColor="#1b5e32" />
        </linearGradient>
      </defs>
      {/* Tails */}
      <path d="M48 30 L26 54 L40 50 L50 36 Z" fill="#22753e" />
      <path d="M62 30 L84 54 L70 50 L60 36 Z" fill="#1b5e32" />
      {/* Loops */}
      <path
        d="M52 24 C34 2, 6 8, 12 28 C16 40, 38 36, 52 24 Z"
        fill="url(#greenRibbon)"
        stroke="#154726"
        strokeWidth="1.2"
      />
      <path
        d="M58 24 C76 2, 104 8, 98 28 C94 40, 72 36, 58 24 Z"
        fill="url(#greenRibbon)"
        stroke="#154726"
        strokeWidth="1.2"
      />
      {/* Knot */}
      <rect x="46" y="16" width="18" height="17" rx="6" fill="#2d8a4e" stroke="#154726" strokeWidth="1.2" />
    </svg>
  );
}

export function ChristmasTreeSvg() {
  return (
    <svg
      viewBox="0 0 360 450"
      className="hero-tree-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pineTier1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a8d40" />
          <stop offset="100%" stopColor="#174d24" />
        </linearGradient>
        <linearGradient id="pineTier2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e7d36" />
          <stop offset="100%" stopColor="#123d1c" />
        </linearGradient>
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe885" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffe885" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldStar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="100%" stopColor="#d99a26" />
        </linearGradient>
      </defs>

      {/* Trunk */}
      <rect x="156" y="394" width="48" height="46" rx="6" fill="#6d4329" />

      {/* Bottom tier */}
      <path
        d="M180 198 C132 272, 64 338, 18 394 Q50 404 78 394 Q108 410 144 398 Q180 412 216 398 Q252 410 282 394 Q310 404 342 394 C296 338, 228 272, 180 198 Z"
        fill="url(#pineTier2)"
      />
      {/* Mid-low tier */}
      <path
        d="M180 132 C138 194, 84 248, 36 300 Q68 312 102 300 Q138 316 180 304 Q222 316 258 300 Q292 312 324 300 C276 248, 222 194, 180 132 Z"
        fill="url(#pineTier1)"
      />
      {/* Mid-high tier */}
      <path
        d="M180 78 C144 132, 102 178, 66 222 Q98 232 130 220 Q180 236 230 220 Q262 232 294 222 C258 178, 216 132, 180 78 Z"
        fill="url(#pineTier2)"
      />
      {/* Top tier */}
      <path
        d="M180 36 C154 78, 122 114, 98 148 Q138 158 180 146 Q222 158 262 148 C238 114, 206 78, 180 36 Z"
        fill="url(#pineTier1)"
      />

      {/* Draped golden beaded garlands */}
      <path
        d="M124 128 Q180 156 236 128"
        stroke="#f4d06f"
        strokeWidth="4.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 204 Q180 242 276 204"
        stroke="#f4d06f"
        strokeWidth="5"
        strokeDasharray="1 10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M54 288 Q180 330 306 288"
        stroke="#f4d06f"
        strokeWidth="5"
        strokeDasharray="1 10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 368 Q180 408 324 368"
        stroke="#f4d06f"
        strokeWidth="5"
        strokeDasharray="1 10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cute red bows */}
      <g transform="translate(216,138) rotate(12)">
        <path d="M0 0 L-12 -8 L-10 8 Z" fill="#d92b3a" />
        <path d="M0 0 L12 -8 L10 8 Z" fill="#e63946" />
        <circle r="3.5" fill="#9e1b26" />
      </g>
      <g transform="translate(106,258) rotate(-14)">
        <path d="M0 0 L-13 -9 L-11 9 Z" fill="#d92b3a" />
        <path d="M0 0 L13 -9 L11 9 Z" fill="#e63946" />
        <circle r="4" fill="#9e1b26" />
      </g>
      <g transform="translate(254,328) rotate(10)">
        <path d="M0 0 L-13 -9 L-11 9 Z" fill="#d92b3a" />
        <path d="M0 0 L13 -9 L11 9 Z" fill="#e63946" />
        <circle r="4" fill="#9e1b26" />
      </g>

      {/* Mini stockings */}
      <g transform="translate(242,248) rotate(12)">
        <rect x="-5" y="0" width="12" height="18" rx="3" fill="#d62839" />
        <rect x="-5" y="13" width="18" height="9" rx="4.5" fill="#d62839" />
        <rect x="-7" y="-2" width="16" height="6" rx="2" fill="#fffaf5" />
      </g>
      <g transform="translate(76,326) rotate(-18)">
        <rect x="-5" y="0" width="12" height="18" rx="3" fill="#d62839" />
        <rect x="-5" y="13" width="18" height="9" rx="4.5" fill="#d62839" />
        <rect x="-7" y="-2" width="16" height="6" rx="2" fill="#fffaf5" />
      </g>

      {/* Small candy canes & twinkle lights */}
      <circle cx="152" cy="112" r="4.5" fill="#ffe66d" />
      <circle cx="198" cy="176" r="4" fill="#ff6b6b" />
      <circle cx="144" cy="240" r="4.5" fill="#ffe66d" />
      <circle cx="222" cy="296" r="4.5" fill="#ffe66d" />
      <circle cx="122" cy="356" r="4" fill="#ff6b6b" />
      <circle cx="272" cy="368" r="4.5" fill="#ffe66d" />
      <circle cx="176" cy="348" r="4.5" fill="#ffe66d" />

      {/* Golden star topper */}
      <circle cx="180" cy="30" r="34" fill="url(#starGlow)" />
      <path
        d="M180 4 L188 22 L207 24 L192 36 L197 54 L180 44 L163 54 L168 36 L153 24 L172 22 Z"
        fill="url(#goldStar)"
        stroke="#fff7cc"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
