/**
 * useUrlParams — URL Query Parameter State Sync
 *
 * Reads initial filter/sort/search state from URL on mount.
 * Writes state changes to URL using router.replace() (NOT push — no history pollution).
 * Debounces search updates at 300ms. Filter/sort changes are immediate.
 */

import { watch, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTranslationStore, type SortOption } from '../stores/translation';

let searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;

export function useUrlParams() {
  const router = useRouter();
  const route = useRoute();
  const store = useTranslationStore();

  /** Read and apply URL query params to the store on component mount */
  function hydrateFromUrl() {
    const q = route.query;

    if (q.q && typeof q.q === 'string') store.searchQuery = q.q;
    if (q.exact === '1') store.searchExactMatch = true;
    if (q.cs === '1') store.searchCaseSensitive = true;

    if (q.langs && typeof q.langs === 'string') {
      store.selectedLangs = q.langs.split(',').filter(Boolean);
    }
    if (q.ns && typeof q.ns === 'string') {
      store.selectedNamespaces = q.ns.split(',').filter(Boolean);
    }
    if (q.sort && typeof q.sort === 'string') {
      store.sortOption = q.sort as SortOption;
    }
    if (q.f && typeof q.f === 'string') {
      const keys = q.f.split(',');
      if (keys.includes('pending')) store.activeFilters.pendingApproval = true;
      if (keys.includes('approved')) store.activeFilters.approved = true;
      if (keys.includes('updated')) store.activeFilters.recentlyUpdated = true;
      if (keys.includes('added')) store.activeFilters.recentlyAdded = true;
      if (keys.includes('untranslated')) store.activeFilters.untranslated = true;
    }
  }

  /** Build URL query object from current store state */
  function buildQuery(): Record<string, string | undefined> {
    const filters: string[] = [];
    if (store.activeFilters.pendingApproval) filters.push('pending');
    if (store.activeFilters.approved) filters.push('approved');
    if (store.activeFilters.recentlyUpdated) filters.push('updated');
    if (store.activeFilters.recentlyAdded) filters.push('added');
    if (store.activeFilters.untranslated) filters.push('untranslated');

    return {
      q: store.searchQuery || undefined,
      exact: store.searchExactMatch ? '1' : undefined,
      cs: store.searchCaseSensitive ? '1' : undefined,
      langs: store.selectedLangs.length ? store.selectedLangs.join(',') : undefined,
      ns: store.selectedNamespaces.length ? store.selectedNamespaces.join(',') : undefined,
      sort: store.sortOption !== 'last_added' ? store.sortOption : undefined,
      f: filters.length ? filters.join(',') : undefined,
    };
  }

  /** Push state to URL (router.replace = no history entry) */
  function pushToUrl() {
    const query = buildQuery();
    // Remove undefined values
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined) clean[k] = v;
    }
    router.replace({ query: clean });
  }

  /** Debounced URL push for search (300ms) */
  function debouncedPush() {
    if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(pushToUrl, 300);
  }

  onMounted(() => {
    hydrateFromUrl();
  });

  // Watch search with debounce
  watch(() => store.searchQuery, debouncedPush);
  watch(() => store.searchExactMatch, pushToUrl);
  watch(() => store.searchCaseSensitive, pushToUrl);

  // Watch filters/sort immediately
  watch(() => store.selectedLangs, pushToUrl, { deep: true });
  watch(() => store.selectedNamespaces, pushToUrl, { deep: true });
  watch(() => store.sortOption, pushToUrl);
  watch(() => store.activeFilters, pushToUrl, { deep: true });

  return { hydrateFromUrl, pushToUrl };
}
