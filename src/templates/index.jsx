import CardTemplate    from './CardTemplate';
import GlowTemplate    from './GlowTemplate';
import DevTemplate     from './DevTemplate';
import VibrantTemplate from './VibrantTemplate';
import NightTemplate   from './NightTemplate';

export const TEMPLATES = {
  card:    { label: 'Card',    component: CardTemplate,    desc: 'Phone-style card with icon buttons' },
  dev:     { label: 'Dev',     component: DevTemplate,     desc: 'Dark portfolio — typewriter hero, orbit skills' },
  glow:    { label: 'Glow',    component: GlowTemplate,    desc: 'Deep dark glass card with aurora glow' },
  color:   { label: 'Color',   component: VibrantTemplate, desc: 'Bold colourful blocks, vibrant layout' },
  night:   { label: 'Night',   component: NightTemplate,   desc: 'Starry dark sky with glowing accents' },
};

export const THEMES = [
  { key: 'blue',  label: 'Blue',  colors: ['#38d5ff', '#8b6cff'] },
  { key: 'pink',  label: 'Pink',  colors: ['#ff6fb5', '#9b5cff'] },
  { key: 'gold',  label: 'Gold',  colors: ['#ffd166', '#ff9f43'] },
  { key: 'green', label: 'Green', colors: ['#4ef0b5', '#2bb8d9'] },
  { key: 'white', label: 'White', colors: ['#ffffff', '#b9c0e0'] },
];

export default function ProfileTemplate({ p, isOwner = false }) {
  const tpl = TEMPLATES[p.template] || TEMPLATES.dev;
  const Component = tpl.component;
  return <Component p={p} isOwner={isOwner} />;
}
