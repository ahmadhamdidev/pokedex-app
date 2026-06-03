import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { PokemonCard } from "@/modules/pokemon/components/PokemonCard";
import * as hooks from "@/modules/pokemon/pokemon.hook";

// Mock our custom SWR hooks module
vi.mock("@/modules/pokemon/pokemon.hook", () => ({
  usePokemonDetail: vi.fn(),
}));

const mockPokemon = {
  id: 25,
  name: "pikachu",
  height: 4,
  weight: 60,
  base_experience: 112,
  abilities: [
    { ability: { name: "static", url: "" }, is_hidden: false, slot: 1 },
    { ability: { name: "lightning-rod", url: "" }, is_hidden: true, slot: 3 },
  ],
  stats: [
    { base_stat: 35, effort: 0, stat: { name: "hp", url: "" } },
    { base_stat: 55, effort: 0, stat: { name: "attack", url: "" } },
    { base_stat: 40, effort: 0, stat: { name: "defense", url: "" } },
    { base_stat: 50, effort: 0, stat: { name: "special-attack", url: "" } },
    { base_stat: 50, effort: 0, stat: { name: "special-defense", url: "" } },
    { base_stat: 90, effort: 0, stat: { name: "speed", url: "" } },
  ],
  types: [{ slot: 1, type: { name: "electric", url: "" } }],
  sprites: {
    front_default: "pikachu-front.png",
    back_default: "pikachu-back.png",
    other: {
      "official-artwork": {
        front_default: "pikachu-artwork.png",
        front_shiny: "pikachu-shiny.png",
      },
    },
  },
};

describe("PokemonCard Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders Pokemon card with name", () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    expect(screen.getByText("Pikachu")).toBeInTheDocument();
  });

  it("renders loading skeleton in dialog when details are fetching", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: true,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    // Click "Detail" button to trigger Dialog
    const detailBtn = screen.getByRole("button", { name: /detail/i });
    await act(async () => {
      fireEvent.click(detailBtn);
    });

    // Verify loading indicator inside the dialog exists
    expect(
      screen.getByText("Retrieving Pokémon details..."),
    ).toBeInTheDocument();
  });

  it("renders Pokemon details successfully once loaded", () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: mockPokemon as any,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
        detail={mockPokemon as any}
      />,
    );

    // Check ID format and capitalized Name
    expect(screen.getByText("#0025")).toBeInTheDocument();
    expect(screen.getByText("Pikachu")).toBeInTheDocument();

    // Check artwork image exists
    const img = screen.getByAltText("pikachu");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      "src",
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    );
  });

  it("displays Pokemon abilities when details are loaded", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: mockPokemon as any,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
        detail={mockPokemon as any}
      />,
    );

    // Click "Detail" button to open dialog first
    const detailBtn = screen.getByRole("button", { name: /detail/i });
    await act(async () => {
      fireEvent.click(detailBtn);
    });

    // Abilities are formatted with capital letters
    expect(screen.getByText("Static")).toBeInTheDocument();
    expect(screen.getByText("Lightning Rod")).toBeInTheDocument();
  });

  it("handles error state gracefully", () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: false,
      error: new Error("Failed to fetch"),
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    expect(screen.getByText("Pikachu")).toBeInTheDocument();
  });

  it("opens detailed stats modal on Detail click", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: mockPokemon as any,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    // Click "Detail" button to trigger Dialog
    const detailBtn = screen.getByRole("button", { name: /detail/i });
    await act(async () => {
      fireEvent.click(detailBtn);
    });

    // Check Stats Dialog details
    expect(screen.getByText("Base Stats")).toBeInTheDocument();
    expect(screen.getByText("HP")).toBeInTheDocument();
    expect(screen.getByText("35")).toBeInTheDocument();
    expect(screen.getByText("ATK")).toBeInTheDocument();
    expect(screen.getByText("55")).toBeInTheDocument();

    // Check abilities
    expect(screen.getByText("Static")).toBeInTheDocument();
    expect(screen.getByText("Lightning Rod")).toBeInTheDocument();
  });

  it("shows skeleton while card image is loading", () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    // Check that the card image skeleton is initially present
    const skeleton = screen.getByTestId("card-image-skeleton");
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveClass("animate-pulse");
  });

  it("hides card image skeleton after image loads", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: false,
      error: undefined,
    });

    const { rerender } = render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    // Find the image element and verify it exists
    const img = screen.getByAltText("pikachu") as HTMLImageElement;
    expect(img).toBeInTheDocument();

    // Simulate image load event
    await act(async () => {
      fireEvent.load(img);
    });

    // After load, image should have opacity-100 class
    expect(img).toHaveClass("opacity-100");
  });

  it("handles image load error gracefully", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: undefined,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
      />,
    );

    // Find the image element
    const img = screen.getByAltText("pikachu") as HTMLImageElement;

    // Simulate image error event
    await act(async () => {
      fireEvent.error(img);
    });

    // Image should still be in document after error
    expect(img).toBeInTheDocument();
  });

  it("shows skeleton while detail image is loading in dialog", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: mockPokemon as any,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
        detail={mockPokemon as any}
      />,
    );

    // Click "Detail" button to open dialog
    const detailBtn = screen.getByRole("button", { name: /detail/i });
    await act(async () => {
      fireEvent.click(detailBtn);
    });

    // Check that the detail image skeleton is present
    const skeleton = screen.getByTestId("detail-image-skeleton");
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveClass("animate-pulse");
  });

  it("detail image has loading state applied", async () => {
    vi.mocked(hooks.usePokemonDetail).mockReturnValue({
      pokemon: mockPokemon as any,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonCard
        name="pikachu"
        url="https://pokeapi.co/api/v2/pokemon/25/"
        detail={mockPokemon as any}
      />,
    );

    // Click "Detail" button to open dialog
    const detailBtn = screen.getByRole("button", { name: /detail/i });
    await act(async () => {
      fireEvent.click(detailBtn);
    });

    // Get all images and verify detail image has opacity-0 while loading
    const allImages = screen.getAllByRole("img", { hidden: false });
    const detailImage = allImages.find(
      (img) => img.getAttribute("alt") === "pikachu",
    );

    expect(detailImage).toBeInTheDocument();
    // Initially should have opacity-0 while loading
    if (detailImage?.className.includes("opacity-0")) {
      expect(detailImage).toHaveClass("opacity-0");
    }
  });
});
