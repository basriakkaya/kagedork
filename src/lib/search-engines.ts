import type { SearchEngineId } from '../types/dork';
export interface SearchEngineAdapter {
  id: SearchEngineId;
  label: string;
  buildSearchUrl(query: string): URL;
}
const make = (
  id: SearchEngineId,
  label: string,
  base: string,
  param: string,
): SearchEngineAdapter => ({
  id,
  label,
  buildSearchUrl(query) {
    const url = new URL(base);
    url.searchParams.set(param, query);
    return url;
  },
});
export const searchEngines = {
  google: make('google', 'Google', 'https://www.google.com/search', 'q'),
  bing: make('bing', 'Bing', 'https://www.bing.com/search', 'q'),
  duckduckgo: make('duckduckgo', 'DuckDuckGo', 'https://duckduckgo.com/', 'q'),
} satisfies Record<SearchEngineId, SearchEngineAdapter>;
