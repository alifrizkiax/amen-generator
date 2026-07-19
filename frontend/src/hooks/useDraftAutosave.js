import { useCallback, useEffect, useRef } from 'react';

const DEBOUNCE_MS = 600;

// Debounced localStorage persistence. Deliberately dumb: callers own the
// shape of the draft object and when to load/clear it.
export default function useDraftAutosave(storageKey) {
  const timerRef = useRef(null);

  const loadDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [storageKey]);

  const saveDraft = useCallback(
    (draft) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        try {
          localStorage.setItem(storageKey, JSON.stringify(draft));
        } catch {
          // localStorage unavailable (private mode / quota) - fail silently,
          // autosave is a convenience, not a hard requirement.
        }
      }, DEBOUNCE_MS);
    },
    [storageKey]
  );

  const clearDraft = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  }, [storageKey]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  return { loadDraft, saveDraft, clearDraft };
}
