import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

/**
 * A client-side page change leaves focus on an element that is gone, and screen readers silent.
 * Move focus to the new page's heading or, on Back, to the link that was followed to leave it,
 * so keyboard users continue where they were in the list.
 */
export function useFocusOnNavigation() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const cameFrom = previousPathname.current;
    if (cameFrom === pathname) return; // first load, or only the filters changed
    previousPathname.current = pathname;

    const links = document.querySelectorAll<HTMLElement>('main a');
    const followedLink =
      navigationType === 'POP' && [...links].find((link) => link.getAttribute('href') === cameFrom);
    const target = followedLink || document.querySelector<HTMLElement>('h1');
    target?.focus({ preventScroll: true }); // ScrollRestoration decides the position
  }, [pathname, navigationType]);
}
