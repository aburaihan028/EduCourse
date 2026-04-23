import { useLayoutEffect } from "react";

// Scrolling in the background will no longer work when a menu is open
export function useLockBody(isLocked) {
  useLayoutEffect(() => {
    if (!isLocked) return;

    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isLocked]);
}
