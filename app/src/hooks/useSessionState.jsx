import { useState, useEffect } from "react";

export const useSessionState = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = sessionStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be blocked or full. The filter just won't be remembered.
    }
  }, [key, value]);

  return [value, setValue];
};