import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initPurchases, getIsPro } from './purchases';

export interface Settings {
  lockEnabled: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  lockEnabled: false,
};

const SETTINGS_KEY = 'stuffkeep.settings.v1';

/** Items allowed on the free tier. */
export const FREE_ITEM_LIMIT = 30;
/** Photos per item on the free tier. */
export const FREE_PHOTOS_PER_ITEM = 1;
/** Photos per item on Pro (storage sanity cap). */
export const PRO_PHOTOS_PER_ITEM = 6;

interface AppState {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => Promise<void>;
  isPro: boolean;
  setIsPro: (v: boolean) => void;
  refreshPro: () => Promise<void>;
  paywallVisible: boolean;
  /** The upgrade page was asked for inside the item form, so it opens on top of the form. */
  paywallInForm: boolean;
  showPaywall: () => void;
  showPaywallInForm: () => void;
  hidePaywall: () => void;
  ready: boolean;
  /** Bumped whenever inventory data changes, so screens refetch. */
  itemsVersion: number;
  bumpItems: () => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isPro, setIsPro] = useState(false);
  const [paywallVisible, setPaywallVisible] = useState(false);
  const [paywallInForm, setPaywallInForm] = useState(false);
  const [ready, setReady] = useState(false);
  const [itemsVersion, setItemsVersion] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (raw) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
      } catch {
        // corrupted settings -> defaults
      }
      try {
        await initPurchases();
        setIsPro(await getIsPro());
      } catch {
        setIsPro(false);
      }
      setReady(true);
    })();
  }, []);

  const updateSettings = useCallback(
    async (patch: Partial<Settings>) => {
      const next = { ...settings, ...patch };
      setSettings(next);
      try {
        await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // non-fatal
      }
    },
    [settings]
  );

  const refreshPro = useCallback(async () => {
    setIsPro(await getIsPro());
  }, []);

  const value = useMemo<AppState>(
    () => ({
      settings,
      updateSettings,
      isPro,
      setIsPro,
      refreshPro,
      paywallVisible,
      paywallInForm,
      showPaywall: () => {
        setPaywallInForm(false);
        setPaywallVisible(true);
      },
      showPaywallInForm: () => {
        setPaywallInForm(true);
        setPaywallVisible(true);
      },
      hidePaywall: () => setPaywallVisible(false),
      ready,
      itemsVersion,
      bumpItems: () => setItemsVersion((v) => v + 1),
    }),
    [settings, updateSettings, isPro, refreshPro, paywallVisible, paywallInForm, ready, itemsVersion]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
