// Saved shows, demo tickets, the under-30 confirmation and the language, kept on the phone.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Lang } from './i18n';

const KEYS = { saved: 'cz.saved', tickets: 'cz.tickets', u30ok: 'cz.u30ok', lang: 'cz.lang' } as const;
export type Stored = { saved: string[]; tickets: string[]; u30ok: boolean; lang: Lang | null };

async function read(key: string): Promise<unknown> {
  try {
    const v = await AsyncStorage.getItem(key);
    return v ? (JSON.parse(v) as unknown) : null;
  } catch {
    return null;
  }
}

const strings = (x: unknown) => (Array.isArray(x) ? x.filter((y): y is string => typeof y === 'string') : []);

export async function loadStored(): Promise<Stored> {
  const [saved, tickets, u30ok, lang] = await Promise.all([read(KEYS.saved), read(KEYS.tickets), read(KEYS.u30ok), read(KEYS.lang)]);
  return { saved: strings(saved), tickets: strings(tickets), u30ok: u30ok === true, lang: lang === 'en' || lang === 'de' ? lang : null };
}

export function store(key: keyof typeof KEYS, value: unknown) {
  AsyncStorage.setItem(KEYS[key], JSON.stringify(value)).catch(() => {});
}
