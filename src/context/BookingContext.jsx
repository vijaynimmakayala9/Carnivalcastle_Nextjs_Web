"use client";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import { initial, reducer } from "@/lib/booking";
const Context = createContext(null);
const KEY = "cc-demo-v1";
export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) dispatch({ type: "restore", value: JSON.parse(saved) });
    } catch {
      /* unavailable or malformed storage */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage optional */
    }
  }, [state, ready]);
  return (
    <Context.Provider value={{ state, dispatch, ready }}>
      {children}
    </Context.Provider>
  );
}
export function useBooking() {
  const value = useContext(Context);
  if (!value) throw new Error("BookingProvider missing");
  return value;
}
