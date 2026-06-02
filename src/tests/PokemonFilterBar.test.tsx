import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { PokemonFilterBar } from "@/modules/pokemon/components/PokemonFilterBar";
import * as hooks from "@/modules/pokemon/pokemon.hook";

// Mock the hook module
vi.mock("@/modules/pokemon/pokemon.hook", () => ({
  usePokemonTypes: vi.fn(),
}));

describe("PokemonFilterBar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input and responds to change events", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: [],
      isLoading: false,
      error: undefined,
    });

    const searchMock = vi.fn();
    render(
      <PokemonFilterBar
        search="pikachu"
        onSearchChange={searchMock}
        type=""
        onTypeChange={vi.fn()}
      />,
    );

    const input = screen.getByPlaceholderText(
      /search pokemon by name/i,
    ) as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.value).toBe("pikachu");

    fireEvent.change(input, { target: { value: "bulbasaur" } });
    expect(searchMock).toHaveBeenCalledWith("bulbasaur");
  });

  it("renders type selection option trigger correctly", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: [
        { name: "fire", url: "" },
        { name: "water", url: "" },
      ],
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type="fire"
        onTypeChange={vi.fn()}
      />,
    );

    // Verify filter dropdown is rendered
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });
});
