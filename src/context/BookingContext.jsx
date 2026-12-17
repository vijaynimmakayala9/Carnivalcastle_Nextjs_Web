"use client";
import { createContext, useContext, useEffect, useReducer, useRef, useState } from "react";
import { initial, reducer } from "@/lib/booking";
import { authRequest } from "@/lib/authClient";

const Context = createContext(null);
const KEY = "cc-demo-v1";
const SIGNAL = "cc-session-change";

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState(null);
  const revision = useRef(0);

  function updateSession(next) {
    revision.current++;
    setSession(next);
    dispatch({ type: "account", id: next?.id || "" });
    try {
      localStorage.setItem(SIGNAL, String(Date.now()));
    } catch {
      // The session cookie works without cross-tab notifications.
    }
  }

  useEffect(() => {
    let saved;
    let active = true;
    try {
      saved = JSON.parse(sessionStorage.getItem(KEY));
      localStorage.removeItem("cc-preview-session");
    } catch {
      // Browser storage is optional.
    }
    async function sync(event) {
      if (event?.type === "storage" && event.key !== SIGNAL) return;
      const version = ++revision.current;
      const current = await authRequest().then((data) => data.session).catch(() => null);
      if (!active || version !== revision.current) return;
      if (saved) {
        dispatch({ type: "restore", value: saved });
        if (saved.accountId !== (current?.id || ""))
          dispatch({ type: "account", id: current?.id || "" });
        saved = null;
      } else {
        dispatch({ type: "account", id: current?.id || "" });
      }
      setSession(current);
      setReady(true);
    }
    sync();
    window.addEventListener("storage", sync);
    return () => {
      active = false;
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    const timer = setTimeout(() => {
      setSession(null);
      dispatch({ type: "account", id: "" });
    }, Math.max(0, session.expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [session]);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Booking previews can also run without browser storage.
    }
  }, [state, ready]);
  return (
    <Context.Provider value={{ state, dispatch, ready, session, updateSession }}>
      {children}
    </Context.Provider>
  );
}
export function useBooking() {
  const value = useContext(Context);
  if (!value) throw new Error("BookingProvider missing");
  return value;
}
