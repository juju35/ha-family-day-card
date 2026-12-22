// ---------------------------------------------------------------------------
// Pictures of the days, animated (see the styles below)
// ---------------------------------------------------------------------------
import { ICONS } from "./icons.js";
import { KINDS } from "./kinds-day.js";

export const ART = {
  school: `<g class="a-bag"><path d="${ICONS.bag}"/></g>`,
  weekend: `<g class="a-sun"><g class="rays">${[0, 45, 90, 135, 180, 225, 270, 315]
    .map((r) => `<rect x="11" y="1.2" width="2" height="3.6" rx="1" transform="rotate(${r} 12 12)"/>`)
    .join("")}</g><circle class="core" cx="12" cy="12" r="5"/></g>`,
  holidays: `<g class="a-beach"><g class="umbrella"><path d="M12 3.2c5.2 0 9.4 3.6 9.6 8.2-1.2-1.4-2.6-1.9-4-1.9s-2.7.6-3.6 1.8c-.5-1.1-1.2-1.8-2-1.8s-1.5.7-2 1.8c-.9-1.2-2.2-1.8-3.6-1.8s-2.8.5-4 1.9C2.6 6.8 6.8 3.2 12 3.2z"/><rect x="11.2" y="9" width="1.6" height="10" rx=".8"/></g><clipPath id="fd-sea"><rect width="24" height="24"/></clipPath><g clip-path="url(#fd-sea)"><path class="wave" d="M-6 20.5c2 0 2-1.4 4-1.4s2 1.4 4 1.4 2-1.4 4-1.4 2 1.4 4 1.4 2-1.4 4-1.4 2 1.4 4 1.4 2-1.4 4-1.4 2 1.4 4 1.4 2-1.4 4-1.4 2 1.4 4 1.4V23H-6z"/></g></g>`,
  public_holiday: `<g class="a-party"><g class="popper"><path d="${ICONS.public_holiday}"/></g>${[
    [5, 4, 1.1, "c1"],
    [9, 2, 0.9, "c2"],
    [19, 3, 1, "c3"],
    [21, 9, 0.9, "c1"],
    [16, 1.5, 0.8, "c2"],
  ]
    .map(([x, y, r, c], i) => `<circle class="confetti ${c} d${i}" cx="${x}" cy="${y}" r="${r}"/>`)
    .join("")}</g>`,
  day_off: `<g class="a-sofa"><path d="${ICONS.day_off}"/><text class="z z1" x="16" y="5">z</text><text class="z z2" x="19" y="3">z</text></g>`,
  unknown: `<g><path d="${ICONS.unknown}"/></g>`,
};
export const art = (kind) => `<svg class="art-svg" viewBox="0 0 24 24" aria-hidden="true">${ART[KINDS.includes(kind) ? kind : "unknown"]}</svg>`;

// ---------------------------------------------------------------------------
// The illustrated header: a 230 × 80 scene (x 200 to 430) of what tomorrow is, at the right of a 90 px banner, over a 10 px
// ground strip under the whole banner (a lawn, or sand for the holidays). The left of the banner is open sky: the title,
// the subtitle and the round icon sit there, and the scene fades in after them (fitScene). Drawn day and night.
// ---------------------------------------------------------------------------

// mdiSchool: the round icon of the illustrated header.
export const SCHOOL_ICON = "M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z";

// Night picture: forced by illustration_theme, else Home Assistant's dark theme alone (a light theme keeps the day picture after sunset).
export const isNight = (hass, config) => {
  const theme = config?.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// The ground strip of each kind of day: sand for the holidays, a lawn otherwise.
export const GROUND = { holidays: "sand" };

export const FD_STARS = [[208, 10, 0.6], [222, 28, 0.5], [251, 8, 0.9], [279, 24, 0.6], [305, 7, 0.7], [338, 16, 0.9], [362, 30, 0.6], [392, 8, 0.8], [416, 24, 0.7]];

// The sun or the moon, and a cloud: flat, without ids, so that two cards on a page never share one.
const skyCloud = (x, y, s, night, grey = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${grey ? (night ? "#46566d" : "#8b9aab") : night ? "#53678a" : "#fff"}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `<path d="M-22 5q3 2.6 6 2.6h42q3 0 4.4 -2.8M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" fill="none" stroke="${grey ? (night ? "#2c394e" : "#66778b") : night ? "#33456a" : "#b7cfe6"}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/></g>`;

// Sky: the sun or the moon at (x, y), clouds at [x, y, scale], the stars by night.
export const fdSky = (n, x, y, clouds) =>
  (n
    ? `<g class="fds-stars">${FD_STARS.map(([sx, sy, r], i) => `<circle class="fds-star${i % 3 ? "" : " tw"}" cx="${sx}" cy="${sy}" r="${r}"/>`).join("")}</g><circle cx="${x}" cy="${y}" r="13" fill="#dfe8ff" opacity=".16"/><circle cx="${x}" cy="${y}" r="6" fill="#f1ecd2"/><circle cx="${x - 2}" cy="${y - 1.5}" r="1.4" fill="#d6cfae"/><circle cx="${x + 2}" cy="${y + 1.6}" r="1.7" fill="#d6cfae"/>`
    : `<circle cx="${x}" cy="${y}" r="14" fill="#ffd257" opacity=".28"/><circle cx="${x}" cy="${y}" r="7.5" fill="#ffb91f"/><circle cx="${x - 2}" cy="${y - 2}" r="3.4" fill="#ffd96a" opacity=".8"/>`) +
  clouds.map(([cx, cy, s], i) => `<g class="fds-cloud${i ? " c2" : ""}">${skyCloud(cx, cy, s, n)}</g>`).join("");

export const fdHills = (k) => `<path d="M0 74Q70 62 140 68T268 56T372 58T430 52V90H0Z" fill="${k("#b2daa4", "#214250")}"/>
    <path d="M0 82Q110 74 200 76T330 70T430 73V90H0Z" fill="${k("#85c366", "#1e4536")}"/>`;

export const fdTree = (k, x, s = 1) =>
  `<g transform="translate(${x} 80) scale(${s})"><ellipse cx="0" cy="0" rx="13" ry="2" fill="#0b2239" opacity=".2"/><path d="M-1.8 0L-1.2 -17H1.2L1.8 0Z" fill="${k("#6e4027", "#4a3020")}"/><g fill="${k("#8cbf34", "#305b3d")}"><circle cx="-8" cy="-22" r="8"/><circle cx="8" cy="-21" r="8.5"/><circle cx="-4" cy="-31" r="9"/><circle cx="6" cy="-32" r="8"/><circle cx="0" cy="-24" r="9"/></g><path d="M0 -14V-28M0 -20L-5 -25M0 -22L5 -27" stroke="${k("#6e4027", "#4a3020")}" stroke-width="1.3" stroke-linecap="round"/><g fill="none" stroke="${k("#d3ea7a", "#5c8f60")}" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M-10 -34a7 7 0 0 1 5 -4.5M3 -38a6 6 0 0 1 6 0M-14 -25a6 6 0 0 1 2 -3"/></g></g>`;

export const FD_SCENES = {
  // A school day: the school, its clock and flag, the school bus driving up.
  school: (n, k) =>
    `${fdSky(n, 250, 18, [[226, 20, 0.75], [300, 17, 0.55]])}${fdHills(k)}${fdTree(k, 420)}
    <rect x="310" y="46" width="98" height="34" fill="${k("#d57d57", "#5f413d")}"/>
    <path d="M310 52h98M310 58h98M310 64h98M310 70h98M310 76h98" stroke="#fff" stroke-width=".6" opacity=".18"/>
    <path d="M304 47L314 36H404L414 47Z" fill="${k("#4f637e", "#323d55")}"/>
    <rect x="342" y="34" width="34" height="46" fill="${k("#d57d57", "#5f413d")}"/>
    <path d="M337 36L359 19L381 36Z" fill="${k("#4f637e", "#323d55")}"/>
    <path d="M359 19V7" stroke="#8b98a8" stroke-width="1.4"/>
    <g class="fds-flag"><path d="M359.5 7h12l-3 3.5 3 3.5h-12Z" fill="#2f7fe0"/></g>
    <circle cx="359" cy="31" r="5.2" fill="#fff" stroke="#24384f"/>
    <path d="M359 31v-3.2M359 31l2.2 1" stroke="#24384f" stroke-width="1" stroke-linecap="round"/>
    <rect x="315" y="53" width="9" height="12" fill="${k("#cdeafc", "#ffd86b")}" stroke="#fff" stroke-width="1.2"/>
    <path d="M319.5 53v12M315 59h9" stroke="#fff" stroke-width=".8"/>
    <rect x="328" y="53" width="9" height="12" fill="${k("#cdeafc", "#ffd86b")}" stroke="#fff" stroke-width="1.2"/>
    <path d="M332.5 53v12M328 59h9" stroke="#fff" stroke-width=".8"/>
    <rect x="381" y="53" width="9" height="12" fill="${k("#cdeafc", "#ffd86b")}" stroke="#fff" stroke-width="1.2"/>
    <path d="M385.5 53v12M381 59h9" stroke="#fff" stroke-width=".8"/>
    <rect x="394" y="53" width="9" height="12" fill="${k("#cdeafc", "#ffd86b")}" stroke="#fff" stroke-width="1.2"/>
    <path d="M398.5 53v12M394 59h9" stroke="#fff" stroke-width=".8"/>
    <path d="M350 80V60a9 9 0 0 1 18 0V80Z" fill="${k("#1f6f63", "#ffdf8a")}"/>
    <path d="M359 52V80" stroke="#fff" stroke-width=".8" opacity=".6"/>
    <rect x="346" y="78" width="26" height="2" fill="#c3ccd6"/>
    <g class="fds-bus"><g transform="translate(230 82)"><ellipse cx="25" cy="1" rx="27" ry="1.8" fill="#000" opacity=".2"/><path d="M0 -20q0 -4 4 -4H42q3 0 4 3l3 9q1 1 1 3v5H0Z" fill="#ffb800"/><path d="M0 -9H50" stroke="#33302a" stroke-width="1.6"/><g fill="${k("#d8f0ff", "#fff0b5")}"><rect x="4" y="-20" width="8" height="7" rx="1"/><rect x="14" y="-20" width="8" height="7" rx="1"/><rect x="24" y="-20" width="8" height="7" rx="1"/><path d="M35 -20h7l3 7H35Z"/></g><circle cx="49" cy="-7" r="1.2" fill="#fff3b0"/><g fill="#20262e"><circle cx="11" cy="-3" r="4.2"/><circle cx="39" cy="-3" r="4.2"/></g><g fill="#b6c0ca"><circle cx="11" cy="-3" r="1.7"/><circle cx="39" cy="-3" r="1.7"/></g></g></g>`,
  // The weekend: the park, a parent and a child flying a kite, a bicycle.
  weekend: (n, k) =>
    `${fdSky(n, 232, 17, [[276, 18, 0.75], [396, 14, 0.6]])}${fdHills(k)}${fdTree(k, 262, 1.15)}${fdTree(k, 420)}
    <path d="M318 58Q330 30 356 22" stroke="${k("#7b8794", "#aeb8c4")}" stroke-width="0.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="fds-kite"><path d="M356 8l12 13l-12 17l-10 -17Z" fill="#ff5f7a"/>
      <path d="M356 8v30l-10 -17Z" fill="#ffc531"/>
      <path d="M356 38q6 6 0 12t2 10" stroke="#3fb8e8" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(312 80) scale(1.05)"><ellipse cx="0" cy="0" rx="9" ry="1.5" fill="#000" opacity=".18"/><path d="M-2.5 -13V-2M2.5 -13V-2" stroke="#33476b" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2.5 -.8h-2.5M2.5 -.8h2.5" stroke="#24384f" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.5 -27q0 -3 3 -3h5q3 0 3 3l1 14h-13Z" fill="#2f8fd8"/><path d="M-6 -26l-2 9M6 -26l3 8" stroke="#2f8fd8" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-35" r="4.6" fill="#f0c09a"/><path d="M-4.9 -34.5a4.9 4.9 0 0 1 9.8 -1q-4 .3 -6 -1.3q-1.5 2 -3.8 2.3Z" fill="#5b3a26"/></g>
    <g transform="translate(294 80) scale(0.72)"><ellipse cx="0" cy="0" rx="9" ry="1.5" fill="#000" opacity=".18"/><path d="M-2.5 -13V-2M2.5 -13V-2" stroke="#33476b" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2.5 -.8h-2.5M2.5 -.8h2.5" stroke="#24384f" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.5 -27q0 -3 3 -3h5q3 0 3 3l1 14h-13Z" fill="#e8890c"/><path d="M-6 -26l-2 9M6 -26l3 8" stroke="#e8890c" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-35" r="4.6" fill="#f0c09a"/><path d="M-4.9 -34.5a4.9 4.9 0 0 1 9.8 -1q-4 .3 -6 -1.3q-1.5 2 -3.8 2.3Z" fill="#5b3a26"/></g>
    <g transform="translate(378 80)"><circle cx="-13" cy="-8" r="8" fill="none" stroke="#24303d" stroke-width="2"/><circle cx="13" cy="-8" r="8" fill="none" stroke="#24303d" stroke-width="2"/><path d="M-13 -8L-5 -20H7L13 -8M-5 -20L1 -8H-13M1 -8L7 -20M7 -20L5 -25h5M-7 -23h6" stroke="#e5383b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(342 80) scale(0.9)" fill="${k("#73b22f", "#2b5539")}"><circle cx="-6" cy="-3.5" r="4.5"/><circle cx="0" cy="-6" r="5.5"/><circle cx="6.5" cy="-4" r="5"/><rect x="-10.5" y="-4" width="22" height="4" rx="2"/></g>
    <path d="M336 81v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="336" cy="76.4" r="1.5" fill="#ff6f91" opacity="${k("1", "0.6")}"/>
    <circle cx="336" cy="76.4" r=".55" fill="#fff3b0"/>
    <path d="M350 81v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="350" cy="76.4" r="1.5" fill="#ffd166" opacity="${k("1", "0.6")}"/>
    <circle cx="350" cy="76.4" r=".55" fill="#fff3b0"/>
    <path d="M402 81v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="402" cy="76.4" r="1.5" fill="#b48cff" opacity="${k("1", "0.6")}"/>
    <circle cx="402" cy="76.4" r=".55" fill="#fff3b0"/>`,
  // The school holidays: the sea and a sailing boat, the beach, a parasol, a bucket and spade.
  holidays: (n, k) =>
    `${fdSky(n, 240, 16, [[280, 16, 0.7]])}
    <rect x="200" y="46" width="230" height="30" fill="${k("#3fb0e8", "#1f5f96")}"/><rect x="200" y="58" width="230" height="16" fill="${k("#6fd0f0", "#2f7fb0")}"/>
    <g class="fds-wave"><path d="M276 53q6 -2 12 0t12 0M390 56q6 -2 12 0t12 0M250 62q6 -2 12 0" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/></g>
    <g class="fds-boat"><path d="M284 46l12 -18v18ZM296 46V24l10 22ZM280 47h30l-5 5h-20Z" fill="#fff"/></g>
    <path d="M200 74Q270 64 340 70T430 66V82H200Z" fill="${k("#f7dfa8", "#8f7a50")}"/>
    <g class="fds-parasol"><g transform="translate(352 80)"><path d="M-34 0q17 -9 36 -5t30 5Z" fill="#f3d79a"/><path d="M-2 -4L8 -50" stroke="#dfe5ea" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 -36Q-12 -62 12 -56Q36 -49 34 -25Q22 -36 8 -38Q-8 -42 -20 -36Z" fill="#ef5b62"/><path d="M-6 -40Q0 -58 12 -56Q22 -52 21 -33Q15 -37 8 -38Q0 -41 -6 -40Z" fill="#fff"/><circle cx="20" cy="-7" r="7" fill="#fff" stroke="#b9c5d1" stroke-width=".6"/><path d="M20 -14a7 7 0 0 1 6 3.5l-6 3.5ZM13.5 -9.5a7 7 0 0 0 1 7l5.5 -4.5Z" fill="#3f8fe0"/><path d="M27 -7a7 7 0 0 1 -4 6.5l-3 -6.5Z" fill="#ffc531"/></g></g>
    <g transform="translate(402 80) scale(1.05)"><path d="M-13 -4L-9 -22h18l4 18Z" fill="#ffc531"/><path d="M-11.5 -11h23l1.5 7h-26Z" fill="#f0a43a"/><path d="M-8 -22q8 -12 16 0" stroke="#8b98a8" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 -2L22 -26" stroke="#e5383b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 -26h6l1 -7h-7Z" fill="#e5383b"/></g>`,
  // A public holiday: the town hall with its flags and bunting, fireworks.
  public_holiday: (n, k) =>
    `${fdSky(n, 224, 18, [[262, 20, 0.7]])}${fdHills(k)}${fdTree(k, 262)}${fdTree(k, 420, 0.95)}
    ${[[290, 16, "a", 0], [410, 16, "b", 1], [244, 34, "c", 2]]
      .map(([x, y, c, i]) => `<g class="fds-burst d${i} ${c}" transform="translate(${x} ${y})"><g>${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<path d="M0 -3V-9" transform="rotate(${r})"/>`).join("")}</g></g>`)
      .join("")}
    <rect x="300" y="36" width="96" height="44" fill="${k("#f1e2c8", "#5c5444")}"/>
    <path d="M294 37L302 24H394L402 37Z" fill="${k("#5a6f8c", "#33415a")}"/>
    <rect x="332" y="22" width="32" height="58" fill="${k("#f6ead4", "#655c4a")}"/>
    <path d="M328 23L348 8L368 23Z" fill="${k("#4f6484", "#2c3950")}"/>
    <circle cx="348" cy="31" r="5.5" fill="#fff" stroke="#59636f"/>
    <path d="M348 31v-3.5M348 31l2.5 1" stroke="#24303d" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="306" y="42" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M310 42V53M306 47.5H314" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="318" y="42" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M322 42V53M318 47.5H326" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="370" y="42" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M374 42V53M370 47.5H378" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="382" y="42" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M386 42V53M382 47.5H390" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="306" y="60" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M310 60V71M306 65.5H314" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="318" y="60" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M322 60V71M318 65.5H326" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="370" y="60" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M374 60V71M370 65.5H378" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="382" y="60" width="8" height="11" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.6" stroke="#fff" stroke-width="1.6"/>
    <path d="M386 60V71M382 65.5H390" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M341 80V62a7 7 0 0 1 14 0V80Z" fill="${k("#7a4e30", "#4a3222")}"/>
    <path d="M348 8V-2" stroke="#8b98a8" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="fds-pennant"><g transform="rotate(-14 326 40)"><path d="M326 46V24" stroke="#8b98a8" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="326" y="24" width="5" height="11" fill="#2f5fc4"/><rect x="331" y="24" width="5" height="11" fill="#fff"/><rect x="336" y="24" width="5" height="11" fill="#e5383b"/></g></g>
    <g class="fds-pennant"><g transform="rotate(14 370 40)"><path d="M370 46V24" stroke="#8b98a8" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="370" y="24" width="5" height="11" fill="#2f5fc4"/><rect x="375" y="24" width="5" height="11" fill="#fff"/><rect x="380" y="24" width="5" height="11" fill="#e5383b"/></g></g>
    <path d="M262 46Q282 58 300 40M396 40Q410 56 424 44" stroke="${k("#7b8794", "#a9b4c0")}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="fds-bunting"><path d="M264.5 49h7l-3.5 7Z" fill="#2f5fc4"/>
      <path d="M274.5 51h7l-3.5 7Z" fill="#fff"/>
      <path d="M285.5 48h7l-3.5 7Z" fill="#e5383b"/>
      <path d="M398.5 46h7l-3.5 7Z" fill="#2f5fc4"/>
      <path d="M407.5 49h7l-3.5 7Z" fill="#fff"/>
      <path d="M414.5 47h7l-3.5 7Z" fill="#e5383b"/></g>`,
  // A day off (Workday): the house, a hammock between two trees, "z z".
  day_off: (n, k) =>
    `${fdSky(n, 312, 16, [[348, 20, 0.6]])}${fdHills(k)}
    <g transform="translate(176 19.28) scale(0.09)"><ellipse cx="863" cy="692" rx="470" ry="16" fill="#0b2239" opacity=".22"/><path d="M445 350L638 190L820 350V690H445Z" fill="${k("#446488", "#2b425e")}"/><path d="M820 345H1285V690H820Z" fill="${k("#3c597a", "#253953")}"/><path d="M820 345H1285V378H820Z" fill="#0c1f38" opacity=".3"/><path d="M445 420h375M445 480h375M445 560h375M445 620h375M820 420h465M820 560h465M820 620h465" stroke="#0c1f38" stroke-width="3" opacity=".13"/><path d="M676 82H772V190H730L676 160Z" fill="${k("#a4a4a4", "#767c86")}"/><rect x="661" y="45" width="126" height="38" rx="7" fill="${k("#a6a6a6", "#767c86")}"/><path d="M638 160H1085L1312 345V356H832Z" fill="${k("#fb5822", "#a63b16")}"/><path d="M700 212h440M765 270h447M812 322h465" stroke="#5c1500" stroke-width="3" opacity=".14"/><path d="M830 342H1312V357H830Z" fill="${k("#dd3a10", "#7a270b")}"/><path d="M414 345L638 163L834 340V357H820L638 197L446 357H414Z" fill="${k("#fb5822", "#a63b16")}"/><path d="M416 344L638 164L832 341" stroke="${k("#ff9a4a", "#d0662f")}" stroke-width="6" fill="none"/><path d="M756 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M820 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M948 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M1012 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M786 249H913M978 249H1105" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="4"/><circle cx="638" cy="286" r="25" fill="#ffe27a" stroke="#5a7796" stroke-width="5"/><rect x="531" y="412" width="210" height="138" rx="4" fill="${k("#a5680f", "#7a4b0b")}"/><rect x="543" y="423" width="85" height="118" fill="#ffe575"/><rect x="644" y="423" width="85" height="118" fill="#ffe575"/><path d="M543 482H729" stroke="${k("#a5680f", "#7a4b0b")}" stroke-width="5"/><path d="M555 536L616 440M656 536L719 440" stroke="#fff" stroke-width="9" opacity="0.4"/><rect x="1057" y="412" width="178" height="138" rx="4" fill="${k("#a5680f", "#7a4b0b")}"/><rect x="1069" y="423" width="69" height="118" fill="#ffe575"/><rect x="1154" y="423" width="69" height="118" fill="#ffe575"/><path d="M1069 482H1223" stroke="${k("#a5680f", "#7a4b0b")}" stroke-width="5"/><path d="M1081 536L1126 440M1166 536L1213 440" stroke="#fff" stroke-width="9" opacity="0.4"/><path d="M880 414H1010V668H880Z" fill="#1b3350"/><rect x="882" y="420" width="112" height="250" fill="#ffd45a" opacity="0.13"/><rect x="917" y="465" width="42" height="44" fill="#ffe680"/><circle cx="894" cy="556" r="8" fill="#e6c25a"/><rect x="855" y="669" width="177" height="21" rx="3" fill="#8593a3"/></g>
    ${fdTree(k, 334, 1.15)}${fdTree(k, 412, 1.15)}
    <path class="fds-rope" d="M335 58L344 65M411 58L402 65"/>
    <g class="fds-hammock"><path d="M343 64Q373 92 403 64Q373 76 343 64Z"/><ellipse class="fds-pillow" cx="355" cy="69.4" rx="5.5" ry="2.6"/></g>
    <g class="fds-z"><text class="z1" x="372" y="58">z</text><text class="z2" x="382" y="49">z</text></g>`,
  // Not known yet (loading): the hills and their trees alone.
  unknown: (n, k) => `${fdSky(n, 290, 18, [[330, 18, 0.7], [400, 14, 0.5]])}${fdHills(k)}${fdTree(k, 336, 1.2)}${fdTree(k, 388, 0.95)}`,
};

// The banner's picture for a kind of day.
export const fdSceneSvg = (kind, night) => {
  const k = (day, dark) => (night ? dark : day);
  return `<svg class="fd-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${(FD_SCENES[kind] || FD_SCENES.unknown)(night, k)}
  </svg><div class="fd-ground g-${GROUND[kind] || "lawn"}"></div>`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".fd-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

export const SCENE_STYLE = `
  .banner { position: relative; overflow: hidden; height: 90px; color: #0d2a45;
            background: linear-gradient(90deg, #f1f8ff 0%, #e2f1fd 34%, #b9def8 70%, #9fd0f3 100%); }
  .banner.night { color: #fff; background: linear-gradient(90deg, #1b2f52 0%, #15284a 36%, #0f1f3d 72%, #0a1830 100%); }
  .fd-scene { position: absolute; right: 0; bottom: 10px; width: 230px; height: 80px; overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
  .fd-ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; }
  .g-lawn { background: repeating-linear-gradient(90deg, #5aa83d 0 22px, #6cbb4c 22px 44px); }
  .night .g-lawn { background: repeating-linear-gradient(90deg, #1f4a2a 0 22px, #245433 22px 44px); }
  .g-sand { background: #f3d79a radial-gradient(#d9b979 .8px, transparent 1px) 0 0 / 7px 5px; }
  .night .g-sand { background-color: #7d6a45; background-image: radial-gradient(#665536 .8px, transparent 1px); }
  /* The round icon, the title and the subtitle on the sky at the left. */
  .htext { position: absolute; left: 12px; top: 6px; bottom: 12px; right: calc(min(200px, 56%) + 4px);
           display: flex; align-items: center; gap: 10px; min-width: 0; }
  .htext .titles { display: flex; flex-direction: column; gap: 2px; }
  /* Up to two lines each, so a long title or answer is not cut short next to the scene. */
  .banner .name { font-weight: 500; white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
  .banner .sub { color: #3b5b78; white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; line-height: 1.3; }
  .banner.night .sub { color: rgba(255,255,255,.78); }
  /* The icon's colour is the colour of tomorrow's kind of day (grey while not known). */
  .banner .badge { position: relative; color: var(--c); background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 22%, transparent); }
  .banner .badge .icon { fill: currentColor; }
  .banner.night .badge { color: color-mix(in srgb, var(--c) 55%, #fff); background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .banner .chip { background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
  .banner.night .chip { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
  .banner .zoom { color: #33506b; background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7);
                  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
  .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .banner .zoom:hover { background: rgba(255,255,255,.75); color: #33506b; }
  .banner.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
  /* Narrow card: more room for the text, a smaller scene, then the sky alone. */
  .compact .htext { right: calc(min(176px, 46%) + 4px); }
  .compact .banner .name { font-size: 15px; line-height: 1.2; }
  @container fd-card (max-width: 300px) { .htext, .compact .htext { right: calc(38% + 4px); } }
  /* The mini card's answer and its pill take more of a narrow banner: a smaller scene. */
  @container fd-card (max-width: 280px) { .fd-scene { width: 172px; height: 60px; } .compact .htext { right: calc(30% + 4px); } }
  @container fd-card (max-width: 250px) { .fd-scene { width: 138px; height: 48px; } .compact .htext { right: calc(25% + 2px); } }
  @container fd-card (max-width: 230px) { .fd-scene { display: none; } .htext, .compact .htext { right: 8px; }
    .compact .banner .name { font-size: 13px; line-height: 1.2; -webkit-line-clamp: 3; overflow-wrap: normal; }
    .compact .banner .sub { -webkit-line-clamp: 1; } .banner:has(.zoom) .htext { right: 36px; } }
  /* Scene colours, day and night. */
  .fds-star { fill: #fff; opacity: .85; }
  .fds-rope { stroke: #8a939c; stroke-width: 1.2; fill: none; } .night .fds-rope { stroke: #aeb8c4; }
  .fds-burst path { stroke-width: 1.2; stroke-linecap: round; }
  .fds-burst.a path { stroke: var(--fd-public); } .fds-burst.b path { stroke: var(--fd-holidays); } .fds-burst.c path { stroke: #e5484d; }
  .night .fds-burst.a path { stroke: #c9a7ff; } .night .fds-burst.b path { stroke: #ffd27a; } .night .fds-burst.c path { stroke: #ff8a8e; }
  .fds-hammock path { fill: var(--fd-off); } .night .fds-hammock path { fill: #1a8a7e; }
  .fds-pillow { fill: #fff; } .night .fds-pillow { fill: #c9d3df; }
  .fds-z { fill: #3b5b78; font: 700 11px sans-serif; } .night .fds-z { fill: #cfe0ff; }
  /* Animations: drifting clouds, twinkling stars, the bus driving up, the flag, the kite, the waves, the
     fireworks, "z z" rising. Still under prefers-reduced-motion (see BASE_STYLE). */
  .fds-flag, .fds-pennant, .fds-bunting path, .fds-kite, .fds-boat, .fds-parasol, .fds-burst > g, .fds-hammock, .fds-z text { transform-box: fill-box; }
  .fds-cloud { animation: fds-drift 6s ease-in-out infinite alternate; } .fds-cloud.c2 { animation-duration: 8s; }
  .fds-star.tw { animation: fds-twinkle 3.2s ease-in-out infinite alternate; }
  .fds-bus { animation: fds-drive 8s linear infinite; }
  .fds-flag, .fds-pennant { transform-origin: 0 50%; animation: fds-flutter 1.6s ease-in-out infinite; }
  .fds-bunting path { transform-origin: 50% 0; animation: fds-flutter 1.6s ease-in-out infinite; }
  .fds-kite { transform-origin: 0 50%; animation: fds-sway 3.4s ease-in-out infinite; }
  .fds-boat { transform-origin: 50% 100%; animation: fds-sway 4.4s ease-in-out infinite; }
  .fds-wave { animation: fds-wave 3s ease-in-out infinite; }
  .fds-parasol { transform-origin: 40% 100%; animation: fds-tilt 4s ease-in-out infinite; }
  .fds-burst > g { transform-origin: 50% 50%; animation: fds-burst 2.4s ease-out infinite; opacity: 0; }
  .fds-burst.d0 > g { animation-delay: -1.2s; } .fds-burst.d1 > g { animation-delay: -.4s; } .fds-burst.d2 > g { animation-delay: -2s; }
  .fds-hammock { transform-origin: 50% 0; animation: fds-rock 4s ease-in-out infinite; }
  .fds-z text { opacity: 0; animation: fds-z 3s ease-out infinite; } .fds-z .z2 { animation-delay: -1.5s; font-size: 8px; }
  @keyframes fds-drift { to { transform: translateX(5px); } }
  @keyframes fds-twinkle { from { opacity: .3; } to { opacity: 1; } }
  /* The bus waits at the school (the first frame, kept by still screenshots), leaves, then drives up again. */
  @keyframes fds-drive { 0%, 30% { transform: translateX(14px); opacity: 1; } 38% { transform: translateX(14px); opacity: 0; } 39% { transform: translateX(-70px); opacity: 0; }
    48% { opacity: 1; } 85%, 100% { transform: translateX(14px); opacity: 1; animation-timing-function: ease-out; } }
  @keyframes fds-flutter { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(.8) skewY(4deg); } }
  @keyframes fds-wave { 50% { transform: translateX(-6px); } }
  @keyframes fds-tilt { 0%, 100% { transform: rotate(-1deg); } 50% { transform: rotate(1deg); } }
  @keyframes fds-sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
  @keyframes fds-burst { 0% { transform: scale(.2); opacity: 0; } 10% { opacity: 1; } 60% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.15); opacity: 0; } }
  @keyframes fds-rock { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
  @keyframes fds-z { 0% { transform: translate(0, 3px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translate(3px, -6px); opacity: 0; } }
`;
