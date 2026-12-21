import { InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic, useFonts } from '@expo-google-fonts/instrument-serif';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShowSheet } from './src/components/ShowSheet';
import { Tab, TabBar } from './src/components/TabBar';
import { BY_KEY, SHOWS, firstDay, started, zurichNow } from './src/data';
import { CardScreen } from './src/screens/CardScreen';
import { Discover } from './src/screens/Discover';
import { Tickets } from './src/screens/Tickets';
import { LANGS, Lang, LangContext, STRINGS, deviceLang } from './src/i18n';
import { loadStored, store } from './src/storage';
import { C, SERIF, SERIF_ITALIC } from './src/theme';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({ InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic });
  if (!fontsLoaded && !fontError) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const insets = useSafeAreaInsets();
  const [now, setNow] = useState(zurichNow);
  const [tab, setTab] = useState<Tab>('discover');
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [tickets, setTickets] = useState<string[]>([]);
  const [u30ok, setU30ok] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [lang, setLangState] = useState<Lang>(deviceLang);
  const s = STRINGS[lang];
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    store('lang', l);
  }, []);
  const ctx = useMemo(() => ({ lang, s: STRINGS[lang], setLang }), [lang, setLang]);

  useEffect(() => {
    const id = setInterval(() => setNow(zurichNow()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    loadStored().then((s) => {
      setSaved(new Set(s.saved));
      setTickets(s.tickets.filter((k) => BY_KEY.has(k)));
      setU30ok(s.u30ok);
      if (s.lang) setLangState(s.lang);
    });
  }, []);

  const toggleSave = useCallback((k: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      store('saved', [...next]);
      return next;
    });
  }, []);

  const book = useCallback((k: string) => {
    setTickets((prev) => {
      const next = prev.includes(k) ? prev : [...prev, k];
      store('tickets', next);
      return next;
    });
  }, []);

  const cancel = useCallback((k: string) => {
    setTickets((prev) => {
      const next = prev.filter((x) => x !== k);
      store('tickets', next);
      return next;
    });
  }, []);

  const confirmU30 = useCallback((v: boolean) => {
    setU30ok(v);
    store('u30ok', v);
  }, []);

  const firstUp = SHOWS.find((e) => e.d >= firstDay(now) && !started(e, now));
  const title =
    tab === 'tickets' ? s.myTickets : tab === 'card' ? s.myCard : firstUp?.d === now.d ? (now.m >= 960 ? s.tonight : s.today) : s.comingUp;
  const open = openKey ? BY_KEY.get(openKey) : undefined;

  return (
    <LangContext.Provider value={ctx}>
      <View style={st.app}>
        <StatusBar style="light" />
        <View style={[st.header, { paddingTop: insets.top + 10 }]}>
          <View style={st.top}>
            <Text style={st.logo}>
              classicard <Text style={st.logoIt}>Zürich</Text>
            </Text>
            <View style={st.lang} accessibilityRole="radiogroup" accessibilityLabel={s.langLabel}>
              {LANGS.map((l) => (
                <Pressable
                  key={l}
                  onPress={() => setLang(l)}
                  style={[st.langB, lang === l && st.langOn]}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: lang === l }}
                  accessibilityLabel={l === 'en' ? 'English' : 'Deutsch'}
                  hitSlop={4}
                >
                  <Text style={[st.langT, lang === l && st.langTOn]}>{l.toUpperCase()}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <Text style={st.title} accessibilityRole="header">
            {title}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          {tab === 'discover' && <Discover now={now} saved={saved} tickets={tickets} onOpen={setOpenKey} onToggleSave={toggleSave} />}
          {tab === 'tickets' && <Tickets tickets={tickets} onOpen={setOpenKey} />}
          {tab === 'card' && <CardScreen now={now} count={tickets.length} />}
        </View>
        <TabBar tab={tab} onChange={setTab} tickets={tickets.length} />
        {open && (
          <ShowSheet
            show={open}
            now={now}
            booked={tickets.includes(open.k)}
            u30ok={u30ok}
            onU30ok={confirmU30}
            onBook={book}
            onCancel={cancel}
            onClose={() => setOpenKey(null)}
          />
        )}
      </View>
    </LangContext.Provider>
  );
}

const st = StyleSheet.create({
  app: { flex: 1, backgroundColor: C.bg },
  header: { backgroundColor: C.bg, paddingHorizontal: 16, paddingBottom: 14 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  logo: { fontFamily: SERIF, fontSize: 18, color: C.white },
  lang: { flexDirection: 'row', padding: 3, borderRadius: 999, backgroundColor: C.soft, borderWidth: 1, borderColor: C.line },
  langB: { minWidth: 44, minHeight: 34, paddingHorizontal: 10, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  langOn: { backgroundColor: C.ink },
  langT: { fontSize: 13, fontWeight: '700', color: C.mute },
  langTOn: { color: C.bg },
  logoIt: { fontFamily: SERIF_ITALIC, color: C.pink2 },
  title: { fontFamily: SERIF, fontSize: 36, lineHeight: 40, color: C.white, marginTop: 4 },
});
