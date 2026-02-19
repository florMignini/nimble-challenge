import { useEffect, useRef, useState } from "react";

export function useAutoClearMessage(duration = 4000) {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!message) return;

    timeoutRef.current = setTimeout(() => {
      setMessage("");
    }, duration);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [message, duration]);

  return { message, setMessage };
}
