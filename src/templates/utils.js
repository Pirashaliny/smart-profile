export const web = v => /^https?:\/\//i.test(v) ? v : 'https://' + v;

export function saveContact(d) {
  const c = s => (s || '').replace(/[\n\r;]/g, ' ');
  const v = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${c(d.name)}`, `N:;${c(d.name)};;;`,
    `TITLE:${c(d.position)}`, `ORG:${c(d.company)}`,
    `TEL:${c(d.phone)}`, `EMAIL:${c(d.email)}`,
    `URL:${c(d.website)}`, 'END:VCARD',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }));
  a.download = 'contact.vcf';
  a.click();
}

export const THEME_COLORS = {
  blue:   { a: '#38d5ff', b: '#8b6cff' },
  pink:   { a: '#ff6fb5', b: '#9b5cff' },
  gold:   { a: '#ffd166', b: '#ff9f43' },
  green:  { a: '#4ef0b5', b: '#2bb8d9' },
  white:  { a: '#ffffff', b: '#b9c0e0' },
};
