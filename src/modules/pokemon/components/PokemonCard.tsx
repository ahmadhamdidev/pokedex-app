import React, { useState } from "react";
import { usePokemonDetail } from "../pokemon.hook";
import type { PokemonCardProps } from "../pokemon.interface";
import { getTypeStyle, formatPokemonName } from "@/utils/pokemon-colors";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eye, Loader2 } from "lucide-react";

function getPokemonIdFromUrl(url: string): number {
  const parts = url.split("/").filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
}

export const PokemonCard: React.FC<PokemonCardProps> = ({
  name,
  url,
  detail: initialDetail,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCardImageLoading, setIsCardImageLoading] = useState(true);
  const [isDetailImageLoading, setIsDetailImageLoading] = useState(true);
  const { pokemon: fetchedPokemon, isLoading } = usePokemonDetail(
    isOpen && !initialDetail ? name : "",
  );
  const pokemon = initialDetail || fetchedPokemon;

  const pokemonId = getPokemonIdFromUrl(url);
  const formattedId = `#${String(pokemonId).padStart(4, "0")}`;

  // Use the loaded details type style, otherwise default to a sleek neutral style
  const primaryType = pokemon?.types[0]?.type.name || "normal";
  const style = getTypeStyle(primaryType);
  const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

  return (
    <Card
      className={`group relative overflow-hidden border ${style.border} bg-gradient-to-br ${style.gradient} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:${style.glow} dark:bg-zinc-900/40`}
    >
      {/* Decorative colored glow on hover */}
      <div
        className={`absolute -right-16 -top-16 h-32 w-32 rounded-full bg-current opacity-5 blur-2xl transition-all duration-500 group-hover:scale-150 ${style.text}`}
      />

      <CardContent className="p-6 flex flex-col justify-between h-[280px]">
        {/* Card Header Info */}
        <div className="flex justify-between items-start">
          <span
            className={`text-xs font-mono font-bold px-2 py-0.5 rounded bg-background/60 backdrop-blur-xs text-muted-foreground`}
          >
            {formattedId}
          </span>
        </div>

        {/* Pokemon Image */}
        <div className="relative flex justify-center py-2 h-32 select-none">
          {isCardImageLoading && (
            <div
              className="absolute inset-0 m-auto h-28 w-28 rounded-lg bg-gradient-to-br from-muted to-muted/50 animate-pulse z-5"
              data-testid="card-image-skeleton"
            />
          )}
          <img
            src={artworkUrl}
            alt={name}
            loading="lazy"
            onLoad={() => setIsCardImageLoading(false)}
            onError={() => setIsCardImageLoading(false)}
            className={`object-contain h-full z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.15)] transition-all duration-300 group-hover:scale-110 ${
              isCardImageLoading ? "opacity-0" : "opacity-100"
            }`}
          />
          {/* Subtle background circle */}
          <div className="absolute inset-0 m-auto h-24 w-24 rounded-full bg-white/20 dark:bg-black/10 blur-md z-0" />
        </div>

        {/* Pokemon Info */}
        <div className="text-center space-y-3">
          <h3 className="font-bold text-lg tracking-tight text-foreground transition-colors group-hover:text-primary capitalize">
            {formatPokemonName(name)}
          </h3>

          <div className="flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            {/* Link/Action for detail View */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="default"
                  className="h-8 gap-1.5 text-xs"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Detail
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg bg-card border border-border shadow-2xl rounded-2xl p-3 sm:p-6 max-w-full">
                {!pokemon && isLoading ? (
                  <div className="flex flex-col items-center justify-center p-6 sm:p-12 text-center min-h-[300px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
                    <p className="text-sm text-muted-foreground font-semibold">
                      Retrieving Pokémon details...
                    </p>
                  </div>
                ) : pokemon ? (
                  <>
                    <DialogHeader className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4 space-y-0 mt-1 sm:mt-3">
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-mono font-semibold text-muted-foreground">
                          {formattedId}
                        </span>
                        <DialogTitle className="text-lg sm:text-2xl font-black capitalize mt-1 break-words">
                          {formatPokemonName(pokemon.name)}
                        </DialogTitle>
                        <DialogDescription className="hidden" />
                      </div>
                      <div className="flex gap-1 sm:gap-1.5 flex-wrap sm:flex-nowrap flex-shrink-0">
                        {pokemon.types.map((t) => {
                          const typeStyle = getTypeStyle(t.type.name);
                          return (
                            <Badge
                              key={t.type.name}
                              className={`text-xs uppercase font-bold ${typeStyle.bg} ${typeStyle.border} ${typeStyle.text}`}
                            >
                              {t.type.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </DialogHeader>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mt-3 sm:mt-4">
                      {/* Left Column - Mini visual card */}
                      <div
                        className={`flex flex-col items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} border ${style.border} p-3 sm:p-6`}
                      >
                        {isDetailImageLoading && (
                          <div
                            className="h-24 w-24 sm:h-36 sm:w-36 rounded-lg bg-gradient-to-br from-muted to-muted/50 animate-pulse"
                            data-testid="detail-image-skeleton"
                          />
                        )}
                        <img
                          src={
                            pokemon.sprites.other["official-artwork"]
                              .front_default || artworkUrl
                          }
                          alt={pokemon.name}
                          onLoad={() => setIsDetailImageLoading(false)}
                          onError={() => setIsDetailImageLoading(false)}
                          className={`h-24 w-24 sm:h-36 sm:w-36 object-contain filter drop-shadow-lg transition-opacity duration-300 ${
                            isDetailImageLoading
                              ? "opacity-0 absolute"
                              : "opacity-100"
                          }`}
                        />
                        <div className="mt-2 sm:mt-4 flex gap-2 sm:gap-4 text-xs font-bold text-center">
                          <div>
                            <span className="text-muted-foreground block text-[10px] uppercase">
                              EXP
                            </span>
                            <span>{pokemon.base_experience}</span>
                          </div>
                          <div className="w-px bg-border h-6 self-center" />
                          <div>
                            <span className="text-muted-foreground block text-[10px] uppercase">
                              Height
                            </span>
                            <span>{pokemon.height / 10} m</span>
                          </div>
                          <div className="w-px bg-border h-6 self-center" />
                          <div>
                            <span className="text-muted-foreground block text-[10px] uppercase">
                              Weight
                            </span>
                            <span>{pokemon.weight / 10} kg</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Stats Bar charts */}
                      <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Base Stats
                        </h4>
                        <div className="space-y-2">
                          {pokemon.stats.map((s) => {
                            const maxStat = 255;
                            const pct = Math.min(
                              100,
                              (s.base_stat / maxStat) * 100,
                            );
                            const statNameMap: Record<string, string> = {
                              hp: "HP",
                              attack: "ATK",
                              defense: "DEF",
                              "special-attack": "SATK",
                              "special-defense": "SDEF",
                              speed: "SPD",
                            };
                            const displayName =
                              statNameMap[s.stat.name] ||
                              s.stat.name.toUpperCase();

                            return (
                              <div key={s.stat.name} className="space-y-1">
                                <div className="flex justify-between text-xs font-semibold">
                                  <span className="text-muted-foreground uppercase">
                                    {displayName}
                                  </span>
                                  <span>{s.base_stat}</span>
                                </div>
                                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-500 bg-primary`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Abilities */}
                    <div className="mt-3 sm:mt-4 bg-muted/30 p-3 sm:p-4 rounded-xl border border-border">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Abilities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {pokemon.abilities.map((a) => (
                          <span
                            key={a.ability.name}
                            className="px-3 py-1 bg-card border border-border rounded-lg text-xs font-semibold capitalize flex items-center gap-1.5"
                          >
                            {formatPokemonName(a.ability.name)}
                            {a.is_hidden && (
                              <Badge
                                variant="secondary"
                                className="text-[9px] scale-90 px-1 py-0.5"
                              >
                                Hidden
                              </Badge>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center p-12 text-center text-red-500 font-semibold text-sm min-h-[300px]">
                    Failed to load Pokémon details. Please check your
                    connection.
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
