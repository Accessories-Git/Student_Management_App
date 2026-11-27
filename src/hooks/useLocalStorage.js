import { useEffect, useState } from "react";

// Works like useState, but the value is also saved in the browser's LocalStorage.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue ? JSON.parse(storedValue) : initialValue;
    } catch (error) {
      return initialValue; // storage blocked or data corrupted
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // storage full or blocked: the app keeps working without saving
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
