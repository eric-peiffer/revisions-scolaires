// Original 24 × 24 outline icons, bundled inline so they also work offline.
const paths = {
  book: 'M12 5v16m0-16c-3-3-7-3-10-2v15c4-1 7 0 10 3 3-3 6-4 10-3V3c-3-1-7-1-10 2Z',
  chapters: 'M4 5h16M4 12h16M4 19h16M8 3v4m8 3v4m-6 3v4',
  review: 'M20 7v5h-5M4 17v-5h5m-4-3a8 8 0 0 1 13-3l2 3M4 15l2 3a8 8 0 0 0 13-3',
  clipboard: 'M8 5H5v16h14V5h-3M8 3h8v4H8zM8 12h8m-8 4h6',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
  group: 'M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2ZM16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v2',
  calculator: 'M5 2h14v20H5zM8 6h8v4H8zm0 8h1m6 0h1m-8 4h1m6 0h1',
  flask: 'M9 2h6m-5 0v7l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V2m-6 12h8',
  leaf: 'M4 20c1-5 5-8 10-11m-9 7C1 7 12 3 21 3c0 11-7 17-16 13Z',
  landmark: 'M2 9l10-6 10 6H2Zm2 11h16M6 9v8m6-8v8m6-8v8',
  chat: 'M3 4h18v12H9l-6 4V4Zm5 6h8',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
  spark: 'M12 2v20M2 12h20M5 5l14 14m0-14L5 19',
  heart: 'M12 21 3 12a5 5 0 0 1 7-7l2 2 2-2a5 5 0 0 1 7 7Z',
  flame: 'M12 2c1 6 6 6 8 12a8 8 0 1 1-16 0c0-3 1-5 3-7 0 4 2 5 3 5 2-3 2-6 2-10Zm0 13c-5 4-1 8 2 5 2-2 0-4-2-5Z',
  trophy: 'M7 3h10v7a5 5 0 0 1-10 0V3Zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4M12 15v6m-4 0h8',
  medal: 'm8 12-4-9h5l3 6 3-6h5l-4 9m2 4a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  flag: 'M5 22V3h14l-3 4 3 4H5',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7Z',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 12h.01',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l3 2',
  calendar: 'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18m-14 5h2m4 0h2',
  sound: 'M3 9h4l5-4v14l-5-4H3Zm13 0c2 2 2 4 0 6m3-9c4 4 4 8 0 12',
  mute: 'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
  school: 'm2 10 10-7 10 7m-2-1v12H4V9m5 12v-7h6v7m-3-11h.01',
  settings: 'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  chevron: 'm9 5 7 7-7 7',
  up: 'M12 20V4m-6 6 6-6 6 6',
  down: 'M12 4v16m-6-6 6 6 6-6',
  play: 'm8 4 12 8-12 8Z',
  close: 'm6 6 12 12M18 6 6 18',
  check: 'm4 12 5 5L20 6',
  bulb: 'M9 19h6m-5 3h4m-5-6c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7Z',
  pin: 'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  map: 'm2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3Zm6-3v15m8-12v15',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z',
  pen: 'm3 17 13-13 4 4L7 21H3Zm10-10 4 4',
  file: 'M5 2h9l5 5v15H5Zm9 0v5h5M8 12h8m-8 4h8',
  chart: 'M3 3v18h18M8 17v-5m5 5V7m5 10v-8',
  grid: 'M3 3h18v18H3Zm0 6h18M3 15h18M9 3v18m6-18v18',
  ruler: 'm3 16 13-13 5 5L8 21Zm7-7 3 3m1-7 3 3m-11 5 3 3',
  shapes: 'M3 20h8v-8H3Zm10 0 4-8 4 8Zm3-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  drop: 'M12 2c0 0-7 8-7 13a7 7 0 1 0 14 0c0-5-7-13-7-13Zm-3 13a3 3 0 0 0 3 3',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  lock: 'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3',
  shield: 'm12 2 8 4v5c0 5-4 9-8 11-4-2-8-6-8-11V6Z',
  music: 'M9 18V5l12-3v13M9 8l12-3M9 18c0 4-6 4-6 1s6-5 6-1Zm12-3c0 4-6 4-6 1s6-5 6-1Z',
  mountain: 'm2 20 7-12 4 6 3-10 6 16Zm13-12 2 2 2-1',
  question: 'M8 8a4 4 0 1 1 6 3c-2 1-2 2-2 4m0 4h.01',
  basket: 'M3 11h18l-2 9H5Zm3 0 4-7m8 7-4-7m-1 10v3m-3-3v3',
  backspace: 'M3 12l6-7h12v14H9Zm9-3 6 6m0-6-6 6',
};

export const hasIcon = (name) => Object.hasOwn(paths, name);

export function icon(name) {
  return `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><use href="#ico-${hasIcon(name) ? name : 'book'}"/></svg>`;
}

export function iconSprite() {
  return `<svg class="icon-sprite" aria-hidden="true" width="0" height="0">${Object.entries(paths).map(([name, path]) =>
    `<symbol id="ico-${name}" viewBox="0 0 24 24"><path d="${path}"/></symbol>`).join('')}</svg>`;
}

export function starsHTML(count) {
  return `<span class="stars" role="img" aria-label="${count} sur 3 étoiles">${[1, 2, 3].map((n) =>
    `<span class="${n <= count ? 'on' : 'off'}" style="--star-delay:${n * .25}s">${icon('star')}</span>`).join('')}</span>`;
}
