"use client";
import { useCallback, useSyncExternalStore } from "react";

// The sample websites read these two: ours, and the one the three manpower designs were built with.
const KEYS = ["ojas-sample-name", "manpower_custom_name"];
const listeners = new Set<() => void>();
let memory = "";

const read = () => {
    try {
        return localStorage.getItem(KEYS[0]) ?? "";
    } catch {
        return memory; // Private browsing: remembered until the page closes.
    }
};
const subscribe = (fn: () => void) => {
    listeners.add(fn);
    window.addEventListener("storage", fn);
    return () => {
        listeners.delete(fn);
        window.removeEventListener("storage", fn);
    };
};

/** The visitor's own business name, shown inside every sample. It never leaves their browser. */
export function useSampleName(): [string, (name: string) => void] {
    const name = useSyncExternalStore(subscribe, read, () => "");
    const setName = useCallback((value: string) => {
        memory = value;
        try {
            for (const key of KEYS) {
                if (value.trim()) localStorage.setItem(key, value);
                else localStorage.removeItem(key);
            }
        } catch {
            /* Nothing to do: the samples keep their own names. */
        }
        listeners.forEach((fn) => fn());
    }, []);
    return [name, setName];
}
