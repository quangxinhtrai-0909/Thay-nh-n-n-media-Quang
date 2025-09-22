
import type { Preset, Tone, Resolution } from './types';
import { DarkIcon, LightIcon, ImageIcon } from './components/icons';

export const BACKGROUND_PRESETS: Preset[] = [
  {
    name: "Dark",
    icon: DarkIcon,
    prompts: [
      {
        name: "Fantasy Cave Glow",
        prompt: "A dark fantasy cave interior, glowing crystals on the walls, mystical blue and purple light reflections, soft magical fog, dramatic shadows that make the resin lamp glow like a magical artifact"
      },
      {
        name: "Dark Marble Luxury",
        prompt: "Elegant black marble background with glossy texture, subtle golden reflections, minimal ambient light, luxury photography studio style, creating a premium contrast for the glowing resin lamp"
      },
      {
        name: "Mystic Smoke Backdrop",
        prompt: "Dark gradient background with swirling smoke effects, glowing red, purple and neon blue hues, cinematic mysterious atmosphere, perfect for highlighting fantasy resin art"
      },
      {
        name: "Cyberpunk Shadow",
        prompt: "Industrial wall with cyberpunk neon reflections, dark concrete texture, glowing pink and cyan LED accents, moody futuristic vibe, ideal for gaming-themed resin lamps"
      },
      {
        name: "Stage Spotlight Black",
        prompt: "Pure black background, single bright spotlight from above, soft shadow below product, dramatic stage photography look, making the resin lamp appear like an exhibition piece"
      }
    ],
  },
  {
    name: "Light",
    icon: LightIcon,
    prompts: [
      {
        name: "Minimalist White Studio",
        prompt: "Clean white studio background, seamless paper backdrop, soft daylight diffusion, professional product photography lighting, minimal shadows, Etsy-ready style"
      },
      {
        name: "Wooden Tabletop Cozy",
        prompt: "Light wooden desk with blurred cozy living room background, soft natural sunlight from a window, warm and homely atmosphere, perfect for handmade decor products"
      },
      {
        name: "Modern Living Room",
        prompt: "Bright modern living room interior, neutral walls, simple furniture, daylight coming through large windows, stylish and cozy environment to showcase resin art"
      },
      {
        name: "Scandinavian Style",
        prompt: "Scandinavian interior with pastel walls, light wood furniture, small green plants, bright natural light, minimalist and artistic home decor style"
      },
      {
        name: "Art Gallery White Wall",
        prompt: "White gallery wall background, wooden floor, overhead spotlight directed at the product, artistic exhibition atmosphere, making the resin lamp look like a collectible art piece"
      }
    ]
  },
  {
    name: "Tùy chỉnh",
    icon: ImageIcon,
    prompts: [],
  },
];


export const TONES: Tone[] = [
  { value: "warm", label: "Ấm" },
  { value: "cool", label: "Lạnh" },
  { value: "neutral", label: "Trung tính" },
];

export const RESOLUTIONS: Resolution[] = [
  { value: 'low', label: 'Thấp' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'high', label: 'Cao' },
];

export const ASPECT_RATIOS = [
  { value: 'original', label: 'Tỷ lệ gốc' },
  { value: '3000:3000', label: '3000x3000px (Etsy)' },
  { value: '1:1', label: '1:1 (Vuông)' },
  { value: '4:5', label: '4:5 (Dọc)' },
  { value: '16:9', label: '16:9 (Ngang)' },
  { value: '9:16', label: '9:16 (Story)' },
];
