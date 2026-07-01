const linguaIconPaths = {
  "arrow-left": ['<path d="m12 19-7-7 7-7"></path>', '<path d="M19 12H5"></path>'],
  "arrow-right": ['<path d="M5 12h14"></path>', '<path d="m12 5 7 7-7 7"></path>'],
  "bar-chart-3": ['<path d="M3 3v18h18"></path>', '<path d="M18 17V9"></path>', '<path d="M13 17V5"></path>', '<path d="M8 17v-3"></path>'],
  brain: [
    '<path d="M12 5a3 3 0 0 0-5.8-1.1A3.5 3.5 0 0 0 3 7.4a3.4 3.4 0 0 0 1.2 2.6A4 4 0 0 0 5 18a3 3 0 0 0 5 2.2"></path>',
    '<path d="M12 5a3 3 0 0 1 5.8-1.1A3.5 3.5 0 0 1 21 7.4a3.4 3.4 0 0 1-1.2 2.6A4 4 0 0 1 19 18a3 3 0 0 1-5 2.2"></path>',
    '<path d="M12 5v16"></path>',
    '<path d="M8 9h4"></path>',
    '<path d="M12 14h4"></path>'
  ],
  "book-open-check": [
    '<path d="M12 21V7"></path>',
    '<path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>',
    '<path d="m16 11 2 2 4-4"></path>'
  ],
  "calendar-check": [
    '<rect width="18" height="18" x="3" y="4" rx="2"></rect>',
    '<path d="M16 2v4"></path>',
    '<path d="M8 2v4"></path>',
    '<path d="M3 10h18"></path>',
    '<path d="m9 16 2 2 4-4"></path>'
  ],
  check: ['<path d="M20 6 9 17l-5-5"></path>'],
  eye: [
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path>',
    '<circle cx="12" cy="12" r="3"></circle>'
  ],
  flame: [
    '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5Z"></path>'
  ],
  "graduation-cap": [
    '<path d="M22 10 12 5 2 10l10 5z"></path>',
    '<path d="M6 12v5c3 2 9 2 12 0v-5"></path>',
    '<path d="M22 10v6"></path>'
  ],
  headphones: [
    '<path d="M3 14v3a2 2 0 0 0 2 2h1v-7H5a2 2 0 0 0-2 2Z"></path>',
    '<path d="M18 12v7h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2z"></path>',
    '<path d="M3 14a9 9 0 0 1 18 0"></path>'
  ],
  languages: [
    '<path d="m5 8 6 6"></path>',
    '<path d="m4 14 6-6 2-3"></path>',
    '<path d="M2 5h12"></path>',
    '<path d="M7 2h1"></path>',
    '<path d="m22 22-5-10-5 10"></path>',
    '<path d="M14 18h6"></path>'
  ],
  "message-square-text": [
    '<path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"></path>',
    '<path d="M8 8h8"></path>',
    '<path d="M8 12h6"></path>'
  ],
  mail: [
    '<rect width="20" height="16" x="2" y="4" rx="2"></rect>',
    '<path d="m22 7-10 6L2 7"></path>'
  ],
  "map-pin": [
    '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"></path>',
    '<circle cx="12" cy="10" r="3"></circle>'
  ],
  menu: ['<path d="M4 6h16"></path>', '<path d="M4 12h16"></path>', '<path d="M4 18h16"></path>'],
  "mic-2": [
    '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>',
    '<path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>',
    '<path d="M12 19v3"></path>',
    '<path d="M8 22h8"></path>'
  ],
  newspaper: [
    '<path d="M4 22h16a2 2 0 0 0 2-2V4H6a2 2 0 0 0-2 2v16Z"></path>',
    '<path d="M2 10h4"></path>',
    '<path d="M10 8h8"></path>',
    '<path d="M10 12h8"></path>',
    '<path d="M10 16h5"></path>'
  ],
  phone: [
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8 9.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"></path>'
  ],
  play: ['<path d="m6 3 14 9-14 9z"></path>'],
  "refresh-cw": [
    '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>',
    '<path d="M21 3v5h-5"></path>',
    '<path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>',
    '<path d="M3 21v-5h5"></path>'
  ],
  "rotate-ccw": [
    '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"></path>',
    '<path d="M3 3v5h5"></path>'
  ],
  send: ['<path d="m22 2-7 20-4-9-9-4Z"></path>', '<path d="M22 2 11 13"></path>'],
  shuffle: [
    '<path d="M2 18h1.4a5 5 0 0 0 3.5-1.5L17 6.4A5 5 0 0 1 20.6 5H22"></path>',
    '<path d="m18 2 4 3-4 3"></path>',
    '<path d="M2 6h1.4a5 5 0 0 1 3.5 1.5l1.1 1.1"></path>',
    '<path d="m18 16 4 3-4 3"></path>',
    '<path d="M22 19h-1.4a5 5 0 0 1-3.5-1.5l-1.1-1.1"></path>'
  ],
  sparkles: [
    '<path d="m12 3-1.9 5.8L4 11l6.1 2.2L12 19l1.9-5.8L20 11l-6.1-2.2Z"></path>',
    '<path d="M5 3v4"></path>',
    '<path d="M3 5h4"></path>',
    '<path d="M19 17v4"></path>',
    '<path d="M17 19h4"></path>'
  ],
  "volume-2": [
    '<path d="M11 5 6 9H2v6h4l5 4z"></path>',
    '<path d="M15.5 8.5a5 5 0 0 1 0 7"></path>',
    '<path d="M19 5a9 9 0 0 1 0 14"></path>'
  ],
  users: [
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>',
    '<circle cx="9" cy="7" r="4"></circle>',
    '<path d="M22 21v-2a4 4 0 0 0-3-3.9"></path>',
    '<path d="M16 3.1a4 4 0 0 1 0 7.8"></path>'
  ],
  clock: ['<circle cx="12" cy="12" r="10"></circle>', '<path d="M12 6v6l4 2"></path>']
};

function createLinguaIcons() {
  document.querySelectorAll("[data-lucide]").forEach((node) => {
    const name = node.getAttribute("data-lucide");
    const paths = linguaIconPaths[name];
    if (!paths) return;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = paths.join("");
    node.replaceWith(svg);
  });
}

window.createLinguaIcons = createLinguaIcons;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", createLinguaIcons);
} else {
  createLinguaIcons();
}
