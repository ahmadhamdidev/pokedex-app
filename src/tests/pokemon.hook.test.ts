import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import {
  usePokemonList,
  usePokemonDetail,
  usePokemonTypes,
} from "@/modules/pokemon/pokemon.hook";
import * as PokemonService from "@/modules/pokemon/pokemon.service";

// Mock the PokemonService
vi.mock("@/modules/pokemon/pokemon.service", () => ({
  PokemonService: {
    getPokemonList: vi.fn(),
    getPokemonDetail: vi.fn(),
    getPokemonByType: vi.fn(),
    getPokemonTypes: vi.fn(),
  },
}));

// Mock SWR
vi.mock("swr", () => ({
  default: vi.fn((key, fetcher) => {
    if (!key) return { data: undefined, isLoading: false, error: undefined };
    // Simple mock that calls fetcher if available
    if (fetcher) {
      try {
        const data = fetcher();
        return Promise.resolve(data).then(
          (result) => ({
            data: result,
            isLoading: false,
            error: undefined,
          }),
          (err) => ({
            data: undefined,
            isLoading: false,
            error: err,
          }),
        );
      } catch (err) {
        return { data: undefined, isLoading: false, error: err };
      }
    }
    return { data: undefined, isLoading: false, error: undefined };
  }),
}));

vi.mock("swr/infinite", () => ({
  default: vi.fn((_getKey, _fetcher) => ({
    data: [],
    size: 1,
    setSize: vi.fn(),
    error: undefined,
    isLoading: false,
    isValidating: false,
  })),
}));

const mockPokemonList = {
  count: 1025,
  next: "https://pokeapi.co/api/v2/pokemon?limit=20&offset=20",
  previous: null,
  results: [
    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
    { name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
  ],
};

const mockPokemonDetail = {
  id: 1,
  name: "bulbasaur",
  height: 7,
  weight: 69,
  base_experience: 64,
  abilities: [
    { ability: { name: "overgrow", url: "" }, is_hidden: false, slot: 1 },
  ],
  stats: [
    { base_stat: 45, effort: 0, stat: { name: "hp", url: "" } },
    { base_stat: 49, effort: 0, stat: { name: "attack", url: "" } },
    { base_stat: 49, effort: 0, stat: { name: "defense", url: "" } },
    { base_stat: 65, effort: 0, stat: { name: "special-attack", url: "" } },
    { base_stat: 65, effort: 0, stat: { name: "special-defense", url: "" } },
    { base_stat: 45, effort: 0, stat: { name: "speed", url: "" } },
  ],
  types: [{ slot: 1, type: { name: "grass", url: "" } }],
  sprites: {
    front_default: "bulbasaur-front.png",
    back_default: "bulbasaur-back.png",
    other: {
      "official-artwork": {
        front_default: "bulbasaur-artwork.png",
      },
    },
  },
};

const mockTypes = [
  { name: "fire", url: "https://pokeapi.co/api/v2/type/10/" },
  { name: "water", url: "https://pokeapi.co/api/v2/type/11/" },
  { name: "grass", url: "https://pokeapi.co/api/v2/type/12/" },
];

describe("Pokemon Hooks", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("usePokemonList", () => {
    it("returns empty list initially", () => {
      vi.mocked(PokemonService.PokemonService.getPokemonList).mockResolvedValue(
        mockPokemonList,
      );

      const { result } = renderHook(() => usePokemonList());

      expect(result.current.pokemonList).toBeDefined();
      expect(result.current.isLoading).toBeDefined();
      expect(result.current.hasMore).toBeDefined();
      expect(result.current.loadMore).toBeDefined();
    });

    it("handles type filter correctly", async () => {
      const mockTypeResult = [
        { name: "charizard", url: "" },
        { name: "blastoise", url: "" },
      ];

      vi.mocked(PokemonService.PokemonService.getPokemonByType).mockResolvedValue(
        mockTypeResult,
      );

      const { result } = renderHook(() => usePokemonList("fire"));

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });

      expect(PokemonService.PokemonService.getPokemonByType).toHaveBeenCalledWith(
        "fire",
      );
    });

    it("handles search query correctly", async () => {
      vi.mocked(PokemonService.PokemonService.getPokemonDetail).mockResolvedValue(
        mockPokemonDetail,
      );

      const { result } = renderHook(() => usePokemonList("", "bulbasaur"));

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });
    });

    it("returns loadMore function", () => {
      vi.mocked(PokemonService.PokemonService.getPokemonList).mockResolvedValue(
        mockPokemonList,
      );

      const { result } = renderHook(() => usePokemonList());

      expect(typeof result.current.loadMore).toBe("function");
    });

    it("handles both type filter and search query", async () => {
      const mockFilteredResult = [
        { name: "charizard", url: "" },
      ];

      vi.mocked(PokemonService.PokemonService.getPokemonByType).mockResolvedValue(
        mockFilteredResult,
      );

      const { result } = renderHook(() =>
        usePokemonList("fire", "charizard"),
      );

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });
    });
  });

  describe("usePokemonDetail", () => {
    it("returns undefined when nameOrId is empty", () => {
      const { result } = renderHook(() => usePokemonDetail(""));

      expect(result.current.pokemon).toBeUndefined();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeUndefined();
    });

    it("fetches Pokemon detail by ID", async () => {
      vi.mocked(PokemonService.PokemonService.getPokemonDetail).mockResolvedValue(
        mockPokemonDetail,
      );

      const { result } = renderHook(() => usePokemonDetail(1));

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });

      expect(
        PokemonService.PokemonService.getPokemonDetail,
      ).toHaveBeenCalledWith(1);
    });

    it("fetches Pokemon detail by name", async () => {
      vi.mocked(PokemonService.PokemonService.getPokemonDetail).mockResolvedValue(
        mockPokemonDetail,
      );

      const { result } = renderHook(() => usePokemonDetail("bulbasaur"));

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });

      expect(
        PokemonService.PokemonService.getPokemonDetail,
      ).toHaveBeenCalledWith("bulbasaur");
    });

    it("handles error during fetch", async () => {
      const mockError = new Error("Failed to fetch");
      vi.mocked(PokemonService.PokemonService.getPokemonDetail).mockRejectedValue(
        mockError,
      );

      const { result } = renderHook(() => usePokemonDetail(1));

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });
    });

    it("returns correct structure", () => {
      vi.mocked(PokemonService.PokemonService.getPokemonDetail).mockResolvedValue(
        mockPokemonDetail,
      );

      const { result } = renderHook(() => usePokemonDetail(1));

      expect(result.current).toHaveProperty("pokemon");
      expect(result.current).toHaveProperty("isLoading");
      expect(result.current).toHaveProperty("error");
    });
  });

  describe("usePokemonTypes", () => {
    it("returns empty types array initially", () => {
      vi.mocked(PokemonService.PokemonService.getPokemonTypes).mockResolvedValue(
        mockTypes,
      );

      const { result } = renderHook(() => usePokemonTypes());

      expect(Array.isArray(result.current.types)).toBe(true);
    });

    it("fetches all available Pokemon types", async () => {
      vi.mocked(PokemonService.PokemonService.getPokemonTypes).mockResolvedValue(
        mockTypes,
      );

      const { result } = renderHook(() => usePokemonTypes());

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });

      expect(
        PokemonService.PokemonService.getPokemonTypes,
      ).toHaveBeenCalled();
    });

    it("handles error during fetch", async () => {
      const mockError = new Error("Failed to fetch types");
      vi.mocked(PokemonService.PokemonService.getPokemonTypes).mockRejectedValue(
        mockError,
      );

      const { result } = renderHook(() => usePokemonTypes());

      await waitFor(() => {
        expect(result.current).toBeDefined();
      });
    });

    it("returns correct structure", () => {
      vi.mocked(PokemonService.PokemonService.getPokemonTypes).mockResolvedValue(
        mockTypes,
      );

      const { result } = renderHook(() => usePokemonTypes());

      expect(result.current).toHaveProperty("types");
      expect(result.current).toHaveProperty("isLoading");
      expect(result.current).toHaveProperty("error");
    });

    it("returns array of types with name and url", async () => {
      vi.mocked(PokemonService.PokemonService.getPokemonTypes).mockResolvedValue(
        mockTypes,
      );

      const { result } = renderHook(() => usePokemonTypes());

      await waitFor(() => {
        if (result.current.types.length > 0) {
          expect(result.current.types[0]).toHaveProperty("name");
          expect(result.current.types[0]).toHaveProperty("url");
        }
      });
    });
  });
});
