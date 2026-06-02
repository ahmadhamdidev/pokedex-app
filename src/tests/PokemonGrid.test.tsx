import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { PokemonGrid } from "@/modules/pokemon/components/PokemonGrid";

// Mock PokemonCard to keep grid tests simple and pure
vi.mock("@/modules/pokemon/components/PokemonCard", () => ({
  PokemonCard: ({ name }: { name: string }) => (
    <div data-testid="pokemon-card">{name}</div>
  ),
}));

describe("PokemonGrid Component", () => {
  const mockPokemonList = [
    { name: "bulbasaur", url: "" },
    { name: "ivysaur", url: "" },
    { name: "venusaur", url: "" },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading skeletons on initial page load", () => {
    render(
      <PokemonGrid
        pokemonList={[]}
        isLoading={true}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
      />,
    );

    // Verify 8 skeleton cards are animated in the DOM
    const skeletons = document.querySelectorAll(".animate-pulse");
    expect(skeletons.length).toBe(8);
  });

  it("renders grid with correct amount of PokemonCards", () => {
    render(
      <PokemonGrid
        pokemonList={mockPokemonList}
        isLoading={false}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
      />,
    );

    const cards = screen.getAllByTestId("pokemon-card");
    expect(cards.length).toBe(3);
    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
    expect(screen.getByText("ivysaur")).toBeInTheDocument();
    expect(screen.getByText("venusaur")).toBeInTheDocument();
  });

  it("renders with single Pokemon card", () => {
    render(
      <PokemonGrid
        pokemonList={[{ name: "pikachu", url: "" }]}
        isLoading={false}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
      />,
    );

    const cards = screen.getAllByTestId("pokemon-card");
    expect(cards.length).toBe(1);
    expect(screen.getByText("pikachu")).toBeInTheDocument();
  });

  it("renders empty state illustration and triggers reset callback", () => {
    const onReset = vi.fn();
    render(
      <PokemonGrid
        pokemonList={[]}
        isLoading={false}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
        onResetFilters={onReset}
      />,
    );

    expect(screen.getByText("No Pokémon Found")).toBeInTheDocument();

    const resetBtn = screen.getByRole("button", { name: /reset all filters/i });
    fireEvent.click(resetBtn);
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("renders spinner message when loadMore is loading", () => {
    const loadMoreMock = vi.fn();
    render(
      <PokemonGrid
        pokemonList={mockPokemonList}
        isLoading={false}
        isLoadingMore={true}
        hasMore={true}
        loadMore={loadMoreMock}
      />,
    );

    expect(screen.getByText("Summoning more Pokémon...")).toBeInTheDocument();
  });

  it("renders standard Load More button if not currently fetching more", () => {
    const loadMoreMock = vi.fn();
    render(
      <PokemonGrid
        pokemonList={mockPokemonList}
        isLoading={false}
        isLoadingMore={false}
        hasMore={true}
        loadMore={loadMoreMock}
      />,
    );

    const btn = screen.getByRole("button", { name: /load more/i });
    fireEvent.click(btn);
    expect(loadMoreMock).toHaveBeenCalledTimes(1);
  });

  it("does not render Load More button when hasMore is false", () => {
    render(
      <PokemonGrid
        pokemonList={mockPokemonList}
        isLoading={false}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
      />,
    );

    const buttons = screen.queryAllByRole("button", { name: /load more/i });
    expect(buttons.length).toBe(0);
  });

  it("renders empty grid when no Pokemon and not loading", () => {
    render(
      <PokemonGrid
        pokemonList={[]}
        isLoading={false}
        isLoadingMore={false}
        hasMore={false}
        loadMore={vi.fn()}
      />,
    );

    expect(screen.getByText("No Pokémon Found")).toBeInTheDocument();
  });
});
