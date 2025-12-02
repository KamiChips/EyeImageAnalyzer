import { useState } from "react";

export default function useUndoRedo<T>() {
  const [history, setHistory] = useState<T[]>([]);
  const [future, setFuture] = useState<T[]>([]);

  const push = (current: T) => {
    setHistory(h => [...h, current]);
    setFuture([]);
  };

  const popUndo = (): T | null => {
    let last: T | null = null;
    setHistory(h => {
      if (h.length === 0) return h;
      last = h[h.length - 1];
      return h.slice(0, -1);
    });
    return last;
  };

  const popRedo = (): T | null => {
    let next: T | null = null;
    setFuture(f => {
      if (f.length === 0) return f;
      next = f[0];
      return f.slice(1);
    });
    return next;
  };

  const pushFuture = (state: T) => setFuture(f => [state, ...f]);

  return { history, future, push, popUndo, popRedo, pushFuture, setHistory: setHistory as any, setFuture: setFuture as any };
}
