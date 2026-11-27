import { useEffect, useState } from "react";

type params = {
  text: string;
  delay?: number;
};

export function useDebounce({ text, delay = 400 }: params) {
  const [debouncedText, setDebouncedText] = useState(text);
  const isPending = text !== debouncedText

  useEffect(() => {
    const key = setTimeout(() => {
      setDebouncedText(text);
    }, delay);

    return () => clearTimeout(key);
  }, [text, delay]);

  return { debouncedText, isPending };
}
