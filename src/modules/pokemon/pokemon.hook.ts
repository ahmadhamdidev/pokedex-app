import { useMemo } from "react";
import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
import { PokemonService } from "./pokemon.service";
import type { PokemonDetail, NamedAPIResource } from "./pokemon.interface";

export function usePokemonList(
  typeFilter: string = "",
  searchQuery: string = "",
) {
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const isSearching = trimmedSearch.length > 0;

  // 1. Fetch all pokemon of a type if filter is active
  const { data: typeFilteredData, isLoading: isLoadingType } = useSWR<
    NamedAPIResource[]
  >(typeFilter ? `pokemon/type-filter/${typeFilter}` : null, () =>
    PokemonService.getPokemonByType(typeFilter),
  );

  // 2. Infinite paginated list (always active when no type filter, keeps cache for search)
  const getKey = (pageIndex: number, previousPageData: any) => {
    if (typeFilter) return null;
    if (previousPageData && !previousPageData.results.length) return null;
    const limit = 20;
    const offset = pageIndex * limit;
    return `pokemon/list?limit=${limit}&offset=${offset}`;
  };

  const {
    data: infinitePages,
    size,
    setSize,
    error: infiniteError,
    isLoading: isLoadingInfinite,
    isValidating,
  } = useSWRInfinite(
    getKey,
    async (key) => {
      const parts = key.split("?")[1];
      const params = new URLSearchParams(parts);
      const limit = parseInt(params.get("limit") || "20", 10);
      const offset = parseInt(params.get("offset") || "0", 10);
      return PokemonService.getPokemonList(limit, offset);
    },
    {
      revalidateFirstPage: false,
      revalidateOnFocus: false,
    },
  );

  // 3. Check loaded data for search matches first
  const loadedResults = useMemo(() => {
    const pages = infinitePages || [];
    return pages.flatMap((page) => page.results);
  }, [infinitePages]);

  const localMatches = useMemo(() => {
    if (!isSearching || typeFilter) return [];
    return loadedResults.filter((p) =>
      p.name.toLowerCase().includes(trimmedSearch),
    );
  }, [isSearching, typeFilter, loadedResults, trimmedSearch]);

  const needsApiFetch = isSearching && !typeFilter && localMatches.length === 0;

  // 4. Only fetch from API if no local matches found
  const {
    data: searchResult,
    error: searchError,
    isLoading: isLoadingSearch,
  } = useSWR<PokemonDetail | null>(
    needsApiFetch ? `pokemon/search/${trimmedSearch}` : null,
    async () => {
      try {
        return await PokemonService.getPokemonDetail(trimmedSearch);
      } catch {
        return null;
      }
    },
    {
      revalidateOnFocus: false,
    },
  );

  // Process and combine data based on state
  let pokemonList: { name: string; url: string; detail?: PokemonDetail }[] = [];
  let hasMore = false;
  let error: any = null;

  if (isSearching && !typeFilter) {
    if (localMatches.length > 0) {
      // Found in loaded data — use local matches
      pokemonList = localMatches;
    } else if (searchResult) {
      // Not found locally — use API result
      pokemonList = [
        {
          name: searchResult.name,
          url: `https://pokeapi.co/api/v2/pokemon/${searchResult.id}/`,
          detail: searchResult,
        },
      ];
    }
    hasMore = false;
    error = searchError;
  } else if (typeFilter) {
    const list = typeFilteredData || [];
    const filtered = isSearching
      ? list.filter((p) => p.name.toLowerCase().includes(trimmedSearch))
      : list;
    pokemonList = filtered;
    hasMore = false;
    error = null;
  } else {
    // Default: infinite paginated scroll
    pokemonList = loadedResults;
    const lastPage = (infinitePages || [])[(infinitePages || []).length - 1];
    hasMore = lastPage ? !!lastPage.next : true;
    error = infiniteError;
  }

  const loadMore = () => {
    if (
      !typeFilter &&
      !isSearching &&
      !isLoadingInfinite &&
      !isValidating &&
      hasMore
    ) {
      setSize(size + 1);
    }
  };

  const isLoading = isSearching
    ? !typeFilter
      ? needsApiFetch
        ? isLoadingSearch
        : false
      : isLoadingType
    : typeFilter
      ? isLoadingType
      : isLoadingInfinite && size === 1;

  return {
    pokemonList,
    isLoading,
    isLoadingMore:
      !isSearching && (isValidating || (size > 1 && isLoadingInfinite)),
    hasMore,
    loadMore,
    error,
  };
}

export function usePokemonDetail(nameOrId: string | number) {
  const { data, error, isLoading } = useSWR<PokemonDetail>(
    nameOrId ? `pokemon/detail/${nameOrId}` : null,
    () => PokemonService.getPokemonDetail(nameOrId),
  );

  return {
    pokemon: data,
    error,
    isLoading,
  };
}

export function usePokemonTypes() {
  const { data, error, isLoading } = useSWR<NamedAPIResource[]>(
    "pokemon/types",
    () => PokemonService.getPokemonTypes(),
  );

  return {
    types: data || [],
    error,
    isLoading,
  };
}
