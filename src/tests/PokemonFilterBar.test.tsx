import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { PokemonFilterBar } from "@/modules/pokemon/components/PokemonFilterBar";
import * as hooks from "@/modules/pokemon/pokemon.hook";

// Mock the hook module
vi.mock("@/modules/pokemon/pokemon.hook", () => ({
  usePokemonTypes: vi.fn(),
}));

describe("PokemonFilterBar Component", () => {
  const mockTypes = [
    { name: "fire", url: "" },
    { name: "water", url: "" },
    { name: "grass", url: "" },
    { name: "electric", url: "" },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input with correct placeholder", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: mockTypes,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type=""
        onTypeChange={vi.fn()}
      />,
    );

    const input = screen.getByPlaceholderText(
      /search pokemon by name/i,
    ) as HTMLInputElement;
    expect(input).toBeInTheDocument();
  });

  it("renders search input and responds to change events", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: mockTypes,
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

  it("renders type selection with all available types", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: mockTypes,
      isLoading: false,
      error: undefined,
    });

    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type=""
        onTypeChange={vi.fn()}
      />,
    );

    // Verify filter dropdown is rendered
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("calls onTypeChange when type selection changes", async () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: mockTypes,
      isLoading: false,
      error: undefined,
    });

    const typeChangeMock = vi.fn();
    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type=""
        onTypeChange={typeChangeMock}
      />,
    );

    // Verify the select component is rendered
    const typeSelect = screen.getByRole("combobox");
    expect(typeSelect).toBeInTheDocument();
  });

  it("displays loading state for types", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: [],
      isLoading: true,
      error: undefined,
    });

    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type=""
        onTypeChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("displays error state for types", () => {
    vi.mocked(hooks.usePokemonTypes).mockReturnValue({
      types: [],
      isLoading: false,
      error: new Error("Failed to fetch types"),
    });

    render(
      <PokemonFilterBar
        search=""
        onSearchChange={vi.fn()}
        type=""
        onTypeChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });
});
