import React from "react";
import { usePokemonTypes } from "../pokemon.hook";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import { formatPokemonName } from "@/utils/pokemon-colors";
import type { PokemonFilterBarProps } from "../pokemon.interface";

export const PokemonFilterBar: React.FC<PokemonFilterBarProps> = ({
  search,
  onSearchChange,
  type,
  onTypeChange,
}) => {
  const { types, isLoading } = usePokemonTypes();

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-4xl mx-auto mb-8 items-center bg-card/50 backdrop-blur-md p-4 rounded-2xl border border-border shadow-md">
      {/* Search Input */}
      <div className="relative w-full sm:flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search Pokemon by name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-11 bg-background/50 border-border rounded-xl focus-visible:ring-primary w-full"
        />
      </div>

      {/* Filter Select Options */}
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground hidden sm:inline" />
        <Select
          value={type || "all"}
          onValueChange={(val) => onTypeChange(val === "all" ? "" : val)}
        >
          <SelectTrigger className="h-11 w-full sm:w-[180px] bg-background/50 border-border rounded-xl font-medium focus:ring-primary">
            <SelectValue placeholder="Filter by Type" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px] rounded-xl border border-border">
            <SelectItem value="all">All Types</SelectItem>
            {isLoading ? (
              <SelectItem value="loading" disabled>
                Loading types...
              </SelectItem>
            ) : (
              types.map((t) => (
                <SelectItem key={t.name} value={t.name} className="capitalize">
                  {formatPokemonName(t.name)}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
