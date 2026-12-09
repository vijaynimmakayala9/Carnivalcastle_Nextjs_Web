"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  festivalConfig,
  festivalThemes,
  resolveFestivalTheme,
} from "@/data/festivalThemes";
import { designFor, validPreview } from "@/data/festivalDesigns";
const FestivalContext = createContext(null);
const storageKey = "cc-festival-preview-v1";
export function FestivalProvider({ children }) {
  const [automatic, setAutomatic] = useState(
    () => festivalConfig.fixedTheme || festivalConfig.defaultTheme,
  );
  const [preview, setPreviewState] = useState("auto");
  const [effects, setEffectsState] = useState(true);
  const setEffects = useCallback((value) => {
    setEffectsState(Boolean(value));
    try {
      sessionStorage.setItem("cc-festival-effects", value ? "on" : "off");
    } catch {}
  }, []);
  useEffect(() => {
    const update = () => setAutomatic(resolveFestivalTheme());
    update();
    try {
      setEffectsState(sessionStorage.getItem("cc-festival-effects") !== "off");
      if (festivalConfig.allowPreview)
        setPreviewState(
          validPreview(sessionStorage.getItem(storageKey), festivalThemes),
        );
    } catch {
      /* storage may be disabled */
    }
    const timer = setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const setPreview = useCallback((value) => {
    if (!festivalConfig.allowPreview) return;
    const next = validPreview(value, festivalThemes);
    setPreviewState(next);
    try {
      sessionStorage.setItem(storageKey, next);
    } catch {
      /* optional preference only */
    }
  }, []);
  const active = validPreview(
    preview === "auto" ? automatic : preview,
    festivalThemes,
  );
  const key = active === "auto" ? "royal" : active;
  const value = useMemo(
    () => ({
      active: key,
      preview,
      setPreview,
      theme: festivalThemes[key],
      design: designFor(key),
      festive: key !== "royal",
      effects,
      setEffects,
    }),
    [key, preview, setPreview, effects, setEffects],
  );
  return (
    <FestivalContext.Provider value={value}>
      {children}
    </FestivalContext.Provider>
  );
}
export function useFestival() {
  const value = useContext(FestivalContext);
  if (!value) throw new Error("FestivalProvider is required");
  return value;
}
