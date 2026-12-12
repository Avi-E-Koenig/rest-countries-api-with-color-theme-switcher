import { useEffect } from 'react';

const siteTitle = 'Where in the world?';

/** Names the browser tab after the page; the home page passes nothing. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteTitle}` : siteTitle;
  }, [title]);
}
