import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True only after hydration on the client. Useful for theme-dependent UI. */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
