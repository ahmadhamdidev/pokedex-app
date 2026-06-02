import { useEffect, useState } from "react";
import { PokemonFilterBar } from "./components/PokemonFilterBar";
import { PokemonGrid } from "./components/PokemonGrid";
import { usePokemonList } from "./pokemon.hook";

const Pokemon = () => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { pokemonList, isLoading, isLoadingMore, hasMore, loadMore } =
    usePokemonList(type, debouncedSearch);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);
    return () => clearTimeout(handler);
  }, [search]);

  const handleResetFilters = () => {
    setSearch("");
    setType("");
    setDebouncedSearch("");
  };

  return (
    <>
      <section className="px-6">
        <PokemonFilterBar
          search={search}
          onSearchChange={setSearch}
          type={type}
          onTypeChange={setType}
        />
      </section>

      <section>
        <PokemonGrid
          pokemonList={pokemonList}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          loadMore={loadMore}
          onResetFilters={handleResetFilters}
        />
      </section>
    </>
  );
};

export default Pokemon;
