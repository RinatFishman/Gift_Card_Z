// Colours and fonts for the "Tonight" design: dark night ground, coral accent, Instrument Serif headings.
export const C = {
  deep: '#221d27', // headers, selected chips, card
  night: '#0c0a0e',
  pink: '#ff7a5c', // accent (buttons): use onAcc for text on it
  pinkDark: '#f0603f',
  pink2: '#ff9a80',
  onAcc: '#1a0d08',
  lav: '#d8cfe0',
  lavText: '#c9bfd2',
  bg: '#121014',
  soft: '#1e1a22',
  card: '#1a171d',
  ink: '#f6f1f4',
  mute: '#b3a9b8',
  line: '#2e2833',
  acc: '#ff9a80',
  white: '#ffffff',
};

// Gradients for tonight's swipe cards, picked by position.
export const DECK = ['#b0306a', '#3b2a8f', '#0f6c7a', '#8f3b1d', '#2d6a3e'];

// Loaded in App.tsx with expo-font. Text falls back to the system font until it is ready.
export const SERIF = 'InstrumentSerif_400Regular';
export const SERIF_ITALIC = 'InstrumentSerif_400Regular_Italic';
