import React from "react";
import { PokemonCard } from "./PokemonCard";
import type { PokemonGridProps } from "../pokemon.interface";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, RefreshCcw } from "lucide-react";

export const PokemonGrid: React.FC<PokemonGridProps> = ({
  pokemonList,
  isLoading,
  isLoadingMore,
  hasMore,
  loadMore,
  onResetFilters,
}) => {
  // Loading skeletons for first page load
  if (isLoading && pokemonList.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-7xl mx-auto px-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="border border-border bg-card/40 rounded-2xl animate-pulse h-[280px] p-6 flex flex-col justify-between"
          >
            <div className="flex justify-between items-center">
              <div className="h-4 bg-muted rounded w-12" />
              <div className="h-5 bg-muted rounded w-16" />
            </div>
            <div className="h-28 w-28 bg-muted rounded-full mx-auto" />
            <div className="space-y-2">
              <div className="h-5 bg-muted rounded w-2/3 mx-auto" />
              <div className="flex justify-center gap-1.5">
                <div className="h-4 bg-muted rounded w-10" />
                <div className="h-4 bg-muted rounded w-10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state handling
  if (pokemonList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center max-w-md mx-auto bg-card border border-border rounded-2xl shadow-xl mt-8">
        <div className="h-16 w-16 bg-muted/60 rounded-full flex items-center justify-center mb-4 text-muted-foreground animate-bounce">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-foreground">No Pokémon Found</h3>
        <p className="text-muted-foreground text-sm mt-2 mb-6">
          We couldn't find any Pokemon matching your search query or type
          filters. Try searching for a different name or resetting the filters.
        </p>
        {onResetFilters && (
          <Button onClick={onResetFilters} className="gap-2 rounded-xl">
            <RefreshCcw className="h-4 w-4" />
            Reset All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 space-y-10 pb-16">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {pokemonList.map((item) => (
          <PokemonCard
            key={item.name}
            name={item.name}
            url={item.url}
            detail={item.detail}
          />
        ))}
      </div>

      {/* Infinite Scroll Trigger Indicator */}
      {hasMore && (
        <div className="flex justify-center py-6">
          {isLoadingMore ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-semibold px-4 py-2 bg-muted/40 rounded-full border border-border">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              Summoning more Pokémon...
            </div>
          ) : (
            <Button
              variant="outline"
              onClick={loadMore}
              className="rounded-full px-6 border-border bg-card/60 backdrop-blur-xs font-semibold"
            >
              Load More
            </Button>
          )}
        </div>
      )}

      {/* Reached end marker */}
      {!hasMore && pokemonList.length > 0 && (
        <p className="text-center text-xs font-bold uppercase tracking-wider text-muted-foreground pt-4 select-none">
          ✨ You've seen all Pokémon in this region! ✨
        </p>
      )}
    </div>
  );
};
