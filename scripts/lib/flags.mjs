/**
 * @param {'de'|'gb'|'jp'} id
 * @param {number} w
 * @param {number} h
 */
export function flag(id, w, h) {
  const outline = `<rect width="${w}" height="${h}" rx="2" fill="none" stroke="#26282C" stroke-width="0.5"/>`;
  if (id === 'de') {
    const sh = h / 3;
    return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 5 3">${outline}<rect width="5" height="1" fill="#000000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>`;
  }
  if (id === 'gb') {
    return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 60 30">${outline}<rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFF" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="2"/><path d="M30,0 v30 M0,15 h60" stroke="#FFF" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`;
  }
  if (id === 'jp') {
    return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 30 20">${outline}<rect width="30" height="20" fill="#FFFFFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/></svg>`;
  }
  return '';
}