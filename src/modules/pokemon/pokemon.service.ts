import api from "@/utils/api";
import type { PokemonListResponse, PokemonDetail } from "./pokemon.interface";
import { PAGINATION } from "@/constants/pagination";

export const PokemonService = {
  /**
   * Fetch a paginated list of Pokemon.
   */
  async getPokemonList(
    limit: number = PAGINATION.PAGE_LIMIT,
    offset: number = PAGINATION.PAGE_OFFSET,
  ): Promise<PokemonListResponse> {
    const response = await api.get<PokemonListResponse>(
      `pokemon?limit=${limit}&offset=${offset}`,
    );
    return response.data;
  },

  /**
   * Fetch detailed information of a specific Pokemon by name or ID.
   */
  async getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
    const response = await api.get<PokemonDetail>(`pokemon/${nameOrId}`);
    return response.data;
  },

  /**
   * Fetch all Pokemon belonging to a specific type.
   */
  async getPokemonByType(
    type: string,
  ): Promise<{ name: string; url: string }[]> {
    const typeResponse = await api.get<{
      pokemon: { pokemon: { name: string; url: string } }[];
    }>(`type/${type}`);
    return typeResponse.data.pokemon.map((p) => p.pokemon);
  },

  /**
   * Fetch all available Pokemon types for the filter select component.
   */
  async getPokemonTypes(): Promise<{ name: string; url: string }[]> {
    const response = await api.get<{
      results: { name: string; url: string }[];
    }>("type");
    // Filter out some specialty/unknown types if we want, or keep standard ones
    return response.data.results.filter(
      (type) => !["unknown", "shadow"].includes(type.name),
    );
  },
};
