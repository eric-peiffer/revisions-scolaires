// Schematic, hand-drawn maps for the 6e history chapters (engine "map", viewBox 0 0 640 400).
// Coastlines are simplified but computed from real longitudes/latitudes, so relative positions are right.
//   PROCHE_ORIENT: x = (lon − 24) × 22.9, y = (40 − lat) × 20
//   MEDITERRANEE:  x = (lon + 6) × 13.9, y = (48 − lat) × 17.4
//   MONDE_ANTIQUE: x = (lon + 10) × 4.57, y = (62 − lat) × 5.8

export const MAP_VIEWBOX = '0 0 640 400';

const LAND = '#f5e6c4';
const SEA = 'fill="#a5d8f3" stroke="#74b9ff" stroke-width="2" stroke-linejoin="round"';
const RIVER = (w = 3) => `fill="none" stroke="#0984e3" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const LABEL = (size = 14) => `font-size="${size}" fill="#636e72" font-style="italic" text-anchor="middle"`;
const REGION = (size = 15, color = '#8d6e63') => `font-size="${size}" fill="${color}" font-weight="bold" letter-spacing="2" text-anchor="middle"`;

// ---------- 1. Proche-Orient et Égypte (Croissant fertile) ----------
export const PROCHE_ORIENT_SVG = `
  <rect width="640" height="400" fill="${LAND}"/>
  <path d="M250 178 Q256 108 300 82 Q360 48 430 74 Q492 110 548 196" fill="none" stroke="#2ecc71" stroke-width="42" stroke-linecap="round" opacity=".28"/>
  <path d="M210 400 L203 320 L197 286 Q192 252 176 236 L165 200" fill="none" stroke="#74b9ff" stroke-width="16" stroke-linecap="round" opacity=".45"/>
  <path d="M165 200 L142 172 L184 172 Z" fill="#74b9ff" opacity=".45"/>
  <path d="M0 0 L70 0 L72 30 L78 60 L98 64 L153 62 L201 80 L242 64 L279 68 L270 90 L263 122 L251 144 L238 170 L190 174 L178 170 L162 176 L146 170 L135 176 L23 170 L0 172 Z" ${SEA}/>
  <ellipse cx="218" cy="100" rx="24" ry="8" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <ellipse cx="26" cy="96" rx="28" ry="5" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M194 200 L200 202 L238 240 L252 212 L256 214 L250 250 L300 310 L360 400 L320 400 L270 330 L230 258 L192 204 Z" ${SEA}/>
  <path d="M549 200 L575 215 L610 245 L640 260 L640 305 L620 300 L590 265 L560 230 L545 210 Z" ${SEA}/>
  <ellipse cx="263" cy="170" rx="3.5" ry="9" fill="#a5d8f3" stroke="#74b9ff" stroke-width="1.5"/>
  <path d="M261 126 L263 161" ${RIVER(2)}/>
  <path d="M210 400 L203 320 L197 286 Q192 252 176 236 L165 200 M165 200 L146 172 M165 200 L178 171 M165 200 L163 173" ${RIVER()}/>
  <path d="M343 18 L338 50 L331 80 L377 100 L466 150 L505 181 L535 182 L549 200" ${RIVER()}/>
  <path d="M354 30 L411 54 L437 74 L441 90 L466 134 L498 150 L535 182" ${RIVER()}/>
  <text x="95" y="275" ${REGION()}>ÉGYPTE</text>
  <text x="500" y="112" ${REGION(13)}>MÉSOPOTAMIE</text>
  <text x="430" y="290" ${LABEL()}>désert d'Arabie</text>
  <text x="300" y="30" ${LABEL()}>Anatolie</text>
  <rect x="12" y="356" width="26" height="14" fill="#2ecc71" opacity=".35"/>
  <text x="44" y="368" font-size="13" fill="#2d3436">Croissant fertile</text>
  <rect x="12" y="376" width="26" height="14" fill="#74b9ff" opacity=".45"/>
  <text x="44" y="388" font-size="13" fill="#2d3436">Vallée du Nil</text>`;

// ---------- 2. La Méditerranée antique ----------
export const MEDITERRANEE_SVG = `
  <rect width="640" height="400" fill="${LAND}"/>
  <path d="M0 150 L8 190 L6 209 L4 232 L0 260 Z" ${SEA}/>
  <path d="M6 209 L22 197 L70 181 L78 148 L96 127 L114 115 L129 99 L125 83 L159 82 L185 75 L207 63 L220 68 L229 87 L255 110 L282 125 L302 139 L300 172
    L321 155 L323 130 L339 143 L341 137 L318 120 L306 106 L271 77 L255 45 L275 42 L312 78 L335 94 L354 117 L355 132 L362 148 L371 160 L380 181 L386 195
    L397 202 L406 202 L412 188 L420 182 L428 165 L410 150 L402 129 L416 139 L424 123 L444 125 L449 137 L462 128 L487 121 L485 128 L464 136 L457 148
    L459 167 L465 191 L477 195 L511 193 L540 209 L565 195 L587 198 L581 217 L577 245 L570 264 L562 287 L533 290 L515 285 L499 292 L417 277 L362 277
    L348 308 L306 292 L267 263 L223 245 L234 231 L231 202 L237 190 L227 195 L221 186 L192 193 L125 195 L75 214 L10 210 Z" ${SEA}/>
  <path d="M487 121 L473 87 L483 61 L501 35 L543 35 L570 52 L612 17 L640 35 L640 122 L584 113 L543 104 L515 118 Z" ${SEA}/>
  <path d="M257 172 L300 169 L293 197 L276 190 L259 181 Z" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M200 118 L217 118 L217 153 L203 158 L200 129 Z" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M203 104 L214 87 L216 104 L212 115 Z" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <ellipse cx="430" cy="224" rx="22" ry="5" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <ellipse cx="543" cy="224" rx="15" ry="6" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <ellipse cx="124" cy="146" rx="9" ry="4" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M515 285 L517 313 L515 365 L536 400" ${RIVER()}/>
  <text x="150" y="40" ${REGION()}>GAULE</text>
  <text x="290" y="112" ${REGION(12)} transform="rotate(40 290 112)">ITALIE</text>
  <text x="372" y="112" ${REGION()}>GRÈCE</text>
  <text x="530" y="160" ${REGION()}>ASIE MINEURE</text>
  <text x="470" y="340" ${REGION()}>ÉGYPTE</text>
  <text x="150" y="290" ${REGION()}>AFRIQUE</text>
  <text x="60" y="160" ${REGION(13)}>IBÉRIE</text>
  <text x="560" y="80" ${LABEL()}>Mer Noire</text>
  <text x="330" y="240" ${LABEL()}>Mer Méditerranée</text>`;

// ---------- 3. Le monde antique : Empire romain et Chine des Han (IIe siècle) ----------
export const MONDE_ANTIQUE_SVG = `
  <rect width="640" height="400" fill="${LAND}"/>
  <path d="M0 100 L25 79 L46 72 L54 64 L66 56 L75 59 L82 75 L87 81 L121 80 L133 84 L140 78 L160 78 L170 85 L181 97 L190 110 L235 116 L242 125 L229 135
    L233 150 L226 165 L214 180 L208 192 L200 200 L198 222 L186 226 L182 198 L160 190 L137 182 L120 186 L106 176 L88 170 L60 162 L35 166 L0 172 Z"
    fill="#fab1a0" stroke="#d63031" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M479 120 L520 118 L558 110 L603 119 L622 133 L622 140 L605 143 L594 151 L603 180 L592 209 L562 229 L544 250 L530 258 L515 240 L512 220
    L505 200 L515 170 L505 150 L490 140 L479 135 Z" fill="#ffeaa7" stroke="#e17055" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M479 118 L520 116 L558 108 L600 116" fill="none" stroke="#8d6e63" stroke-width="3" stroke-dasharray="2 3"/>
  <ellipse cx="455" cy="172" rx="48" ry="20" fill="#d7c4a3" opacity=".8"/>
  <path d="M0 0 L72 0 L80 22 L85 38 L66 55 L54 64 L46 72 L25 79 L40 95 L37 108 L6 110 L4 145 L20 151 L12 168 L0 186 Z" ${SEA}/>
  <path d="M96 44 L112 46 L138 40 L146 26 L156 12 L180 12 L178 4 L150 0 L118 0 L116 18 L108 30 L100 36 Z" ${SEA}/>
  <path d="M20 70 L52 63 L53 54 L46 52 L44 43 L39 41 L31 41 L31 46 L25 50 L26 55 L22 60 L30 63 Z" fill="#fab1a0" stroke="#74b9ff" stroke-width="2"/>
  <path d="M31 41 L39 41 L44 38 L40 30 L38 20 L30 18 L22 22 L24 30 L26 38 Z" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M28 41 L42 41" stroke="#d63031" stroke-width="3"/>
  <ellipse cx="10" cy="48" rx="8" ry="11" fill="${LAND}" stroke="#74b9ff" stroke-width="2"/>
  <path d="M20 151 L25 147 L41 142 L44 131 L50 124 L56 119 L61 114 L59 109 L70 108 L79 106 L86 102 L94 110 L102 118 L111 123 L117 139 L124 133 L124 125
    L130 127 L119 117 L108 107 L102 96 L109 95 L121 107 L134 120 L137 131 L143 142 L149 148 L155 141 L150 124 L158 123 L166 127 L178 121 L178 124
    L168 130 L169 137 L175 146 L186 146 L196 151 L204 146 L211 147 L209 154 L208 163 L203 177 L183 179 L137 173 L132 184 L106 169 L91 163 L96 144
    L93 146 L81 146 L59 146 L43 153 L21 151 Z" ${SEA}/>
  <path d="M178 121 L174 110 L183 93 L197 93 L219 87 L229 93 L235 118 L210 119 L187 121 Z" ${SEA}/>
  <path d="M261 87 L274 87 L288 116 L289 128 L287 145 L274 145 L269 125 L263 110 Z" ${SEA}/>
  <path d="M194 186 L201 198 L244 286 L240 289 L220 242 L192 190 Z" ${SEA}/>
  <path d="M264 185 L281 200 L304 205 L300 212 L283 218 L262 192 Z" ${SEA}/>
  <path d="M243 287 L251 285 L313 229 L319 229 L352 216 L366 238 L379 249 L400 313 L413 284 L448 232 L475 261 L494 313 L521 352 L544 290 L530 244
    L562 229 L592 209 L603 180 L605 143 L585 133 L599 125 L615 120 L640 110 L640 400 L226 400 L229 377 L265 331 L279 291 Z" ${SEA}/>
  <path d="M103 139 L117 138 L115 148 L103 142 Z" fill="#fab1a0" stroke="#74b9ff" stroke-width="1.5"/>
  <path d="M84 121 L89 121 L89 133 L84 133 Z" fill="#fab1a0" stroke="#74b9ff" stroke-width="1.5"/>
  <ellipse cx="157" cy="155" rx="7" ry="2" fill="#fab1a0" stroke="#74b9ff" stroke-width="1"/>
  <ellipse cx="415" cy="318" rx="5" ry="7" fill="${LAND}" stroke="#74b9ff" stroke-width="1.5"/>
  <ellipse cx="503" cy="360" rx="9" ry="30" transform="rotate(-40 503 360)" fill="${LAND}" stroke="#74b9ff" stroke-width="1.5"/>
  <ellipse cx="567" cy="350" rx="20" ry="28" fill="${LAND}" stroke="#74b9ff" stroke-width="1.5"/>
  <path d="M183 179 L186 190 L190 205 L196 220 L200 240" ${RIVER(2)}/>
  <path d="M222 151 L249 171 L263 180 L265 186 M238 143 L249 166 L263 180" ${RIVER(2)}/>
  <path d="M375 162 L357 220 M402 186 L448 232" ${RIVER(2)}/>
  <path d="M485 157 L517 151 L530 128 L549 125 L553 157 L585 142 M503 197 L526 191 L558 183 L603 178" ${RIVER(2)}/>
  <path d="M87 81 L121 80 L133 84 L139 100 L181 97" ${RIVER(2)}/>
  <path d="M544 161 L520 151 L479 127 L453 112 L430 118 L393 131 L352 130 L328 142 L290 155 L250 168 L221 159 L211 150" fill="none" stroke="#e67e22" stroke-width="4" stroke-dasharray="9 5" stroke-linecap="round"/>
  <path d="M211 150 L180 160 L140 152 L104 118" fill="none" stroke="#e67e22" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/>
  <text x="115" y="62" ${REGION(12, "#c0392b")}>EMPIRE ROMAIN</text>
  <text x="560" y="208" ${REGION(12, "#d35400")}>CHINE DES HAN</text>
  <text x="240" y="225" ${LABEL(12)}>Arabie</text>
  <text x="430" y="375" ${LABEL()}>Océan Indien</text>
  <text x="300" y="60" ${LABEL(12)}>steppes</text>
  <rect x="440" y="10" width="16" height="10" fill="#fab1a0"/><text x="462" y="19" font-size="12" fill="#2d3436">Empire romain</text>
  <rect x="440" y="26" width="16" height="10" fill="#ffeaa7" stroke="#e17055"/><text x="462" y="35" font-size="12" fill="#2d3436">Chine des Han</text>
  <path d="M440 48 L456 48" stroke="#e67e22" stroke-width="4" stroke-dasharray="6 3"/><text x="462" y="52" font-size="12" fill="#2d3436">route de la soie</text>`;
