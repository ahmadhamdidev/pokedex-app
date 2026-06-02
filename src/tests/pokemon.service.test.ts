import { describe, it, expect, vi, beforeEach } from "vitest";
import { PokemonService } from "@/modules/pokemon/pokemon.service";
import api from "@/utils/api";

// Mock the API utility
vi.mock("@/utils/api", () => ({
  default: {
    get: vi.fn(),
  },
}));

const mockPokemonListResponse = {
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
    { ability: { name: "chlorophyll", url: "" }, is_hidden: true, slot: 3 },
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

const mockTypeResponse = {
  pokemon: [
    { pokemon: { name: "charmander", url: "" } },
    { pokemon: { name: "charmeleon", url: "" } },
    { pokemon: { name: "charizard", url: "" } },
  ],
};

const mockTypesListResponse = {
  results: [
    { name: "normal", url: "" },
    { name: "fire", url: "" },
    { name: "water", url: "" },
    { name: "grass", url: "" },
    { name: "electric", url: "" },
    { name: "ice", url: "" },
    { name: "fighting", url: "" },
    { name: "poison", url: "" },
    { name: "ground", url: "" },
    { name: "flying", url: "" },
    { name: "psychic", url: "" },
    { name: "bug", url: "" },
    { name: "rock", url: "" },
    { name: "ghost", url: "" },
    { name: "dragon", url: "" },
    { name: "dark", url: "" },
    { name: "steel", url: "" },
    { name: "fairy", url: "" },
    { name: "unknown", url: "" },
    { name: "shadow", url: "" },
  ],
};

describe("PokemonService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getPokemonList", () => {
    it("fetches Pokemon list with default pagination", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonListResponse });

      const result = await PokemonService.getPokemonList();

      expect(api.get).toHaveBeenCalledWith("pokemon?limit=20&offset=0");
      expect(result).toEqual(mockPokemonListResponse);
      expect(result.results.length).toBe(3);
    });

    it("fetches Pokemon list with custom limit and offset", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonListResponse });

      const result = await PokemonService.getPokemonList(50, 100);

      expect(api.get).toHaveBeenCalledWith("pokemon?limit=50&offset=100");
      expect(result).toEqual(mockPokemonListResponse);
    });

    it("returns correct structure with pagination info", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonListResponse });

      const result = await PokemonService.getPokemonList();

      expect(result).toHaveProperty("count");
      expect(result).toHaveProperty("next");
      expect(result).toHaveProperty("previous");
      expect(result).toHaveProperty("results");
      expect(result.count).toBe(1025);
    });

    it("handles API error", async () => {
      const mockError = new Error("API Error");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonList()).rejects.toThrow(
        "API Error",
      );
    });

    it("returns array of Pokemon with name and url", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonListResponse });

      const result = await PokemonService.getPokemonList();

      result.results.forEach((pokemon) => {
        expect(pokemon).toHaveProperty("name");
        expect(pokemon).toHaveProperty("url");
        expect(typeof pokemon.name).toBe("string");
        expect(typeof pokemon.url).toBe("string");
      });
    });
  });

  describe("getPokemonDetail", () => {
    it("fetches Pokemon detail by ID", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonDetail });

      const result = await PokemonService.getPokemonDetail(1);

      expect(api.get).toHaveBeenCalledWith("pokemon/1");
      expect(result).toEqual(mockPokemonDetail);
      expect(result.name).toBe("bulbasaur");
    });

    it("fetches Pokemon detail by name", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonDetail });

      const result = await PokemonService.getPokemonDetail("bulbasaur");

      expect(api.get).toHaveBeenCalledWith("pokemon/bulbasaur");
      expect(result).toEqual(mockPokemonDetail);
    });

    it("returns complete Pokemon detail structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonDetail });

      const result = await PokemonService.getPokemonDetail(1);

      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("name");
      expect(result).toHaveProperty("height");
      expect(result).toHaveProperty("weight");
      expect(result).toHaveProperty("base_experience");
      expect(result).toHaveProperty("abilities");
      expect(result).toHaveProperty("stats");
      expect(result).toHaveProperty("types");
      expect(result).toHaveProperty("sprites");
    });

    it("returns abilities with correct structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonDetail });

      const result = await PokemonService.getPokemonDetail(1);

      expect(Array.isArray(result.abilities)).toBe(true);
      result.abilities.forEach((ability) => {
        expect(ability).toHaveProperty("ability");
        expect(ability).toHaveProperty("is_hidden");
        expect(ability).toHaveProperty("slot");
      });
    });

    it("returns stats with correct structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockPokemonDetail });

      const result = await PokemonService.getPokemonDetail(1);

      expect(Array.isArray(result.stats)).toBe(true);
      result.stats.forEach((stat) => {
        expect(stat).toHaveProperty("base_stat");
        expect(stat).toHaveProperty("effort");
        expect(stat).toHaveProperty("stat");
      });
    });

    it("handles Pokemon not found error", async () => {
      const mockError = new Error("404 Not Found");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonDetail(99999)).rejects.toThrow(
        "404 Not Found",
      );
    });

    it("handles API error", async () => {
      const mockError = new Error("Network Error");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonDetail("invalid")).rejects.toThrow(
        "Network Error",
      );
    });
  });

  describe("getPokemonByType", () => {
    it("fetches Pokemon by type", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypeResponse });

      const result = await PokemonService.getPokemonByType("fire");

      expect(api.get).toHaveBeenCalledWith("type/fire");
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(3);
    });

    it("returns correct Pokemon data structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypeResponse });

      const result = await PokemonService.getPokemonByType("fire");

      result.forEach((pokemon) => {
        expect(pokemon).toHaveProperty("name");
        expect(pokemon).toHaveProperty("url");
        expect(typeof pokemon.name).toBe("string");
        expect(typeof pokemon.url).toBe("string");
      });
    });

    it("extracts Pokemon from nested structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypeResponse });

      const result = await PokemonService.getPokemonByType("fire");

      expect(result[0].name).toBe("charmander");
      expect(result[1].name).toBe("charmeleon");
      expect(result[2].name).toBe("charizard");
    });

    it("handles error when type doesn't exist", async () => {
      const mockError = new Error("Type not found");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonByType("invalid-type")).rejects.toThrow(
        "Type not found",
      );
    });

    it("handles API error", async () => {
      const mockError = new Error("Server Error");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonByType("water")).rejects.toThrow(
        "Server Error",
      );
    });

    it("handles empty type results", async () => {
      vi.mocked(api.get).mockResolvedValue({
        data: {
          pokemon: [],
        },
      });

      const result = await PokemonService.getPokemonByType("unknown");

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });

  describe("getPokemonTypes", () => {
    it("fetches all available Pokemon types", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypesListResponse });

      const result = await PokemonService.getPokemonTypes();

      expect(api.get).toHaveBeenCalledWith("type");
      expect(Array.isArray(result)).toBe(true);
    });

    it("filters out unknown and shadow types", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypesListResponse });

      const result = await PokemonService.getPokemonTypes();

      const typeNames = result.map((t) => t.name);
      expect(typeNames).not.toContain("unknown");
      expect(typeNames).not.toContain("shadow");
    });

    it("returns standard types", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypesListResponse });

      const result = await PokemonService.getPokemonTypes();

      const typeNames = result.map((t) => t.name);
      expect(typeNames).toContain("fire");
      expect(typeNames).toContain("water");
      expect(typeNames).toContain("grass");
      expect(typeNames).toContain("electric");
    });

    it("returns correct type structure", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypesListResponse });

      const result = await PokemonService.getPokemonTypes();

      result.forEach((type) => {
        expect(type).toHaveProperty("name");
        expect(type).toHaveProperty("url");
        expect(typeof type.name).toBe("string");
        expect(typeof type.url).toBe("string");
      });
    });

    it("handles API error", async () => {
      const mockError = new Error("API Error");
      vi.mocked(api.get).mockRejectedValue(mockError);

      await expect(PokemonService.getPokemonTypes()).rejects.toThrow(
        "API Error",
      );
    });

    it("returns at least 18 standard types", async () => {
      vi.mocked(api.get).mockResolvedValue({ data: mockTypesListResponse });

      const result = await PokemonService.getPokemonTypes();

      // Should have all standard types minus unknown and shadow
      expect(result.length).toBe(mockTypesListResponse.results.length - 2);
    });
  });
});
