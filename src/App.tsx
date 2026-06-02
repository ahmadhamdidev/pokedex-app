import React from "react";
import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Pokemon from "./modules/pokemon";

const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/20 transition-colors duration-300">
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
        <div className="flex h-16 max-w-7xl mx-auto items-center justify-between px-6">
          <div className="flex items-center gap-2.5 group">
            <div className="relative h-9 w-9 rounded-full border-4 border-foreground overflow-hidden flex flex-col justify-between transition-transform duration-500 group-hover:rotate-180 bg-background shadow-md">
              <div className="h-1/2 bg-red-500 border-b-2 border-foreground" />
              <div className="absolute inset-0 m-auto h-3.5 w-3.5 rounded-full border-2 border-foreground bg-background z-10" />
              <div className="h-1/2 bg-white" />
            </div>

            <h1 className="text-xl font-black tracking-tighter bg-linear-to-r from-red-500 to-amber-500 bg-clip-text text-transparent group-hover:from-rose-500 group-hover:to-orange-500 transition-all select-none">
              POKÉDEX
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-xl border-border bg-card/40 backdrop-blur-xs cursor-pointer select-none"
              onClick={toggleTheme}
              title={
                theme === "light"
                  ? "Switch to Dark Mode"
                  : "Switch to Light Mode"
              }
            >
              {theme === "light" ? (
                <Moon className="h-[1.2rem] w-[1.2rem] text-slate-700 animate-in spin-in-45" />
              ) : (
                <Sun className="h-[1.2rem] w-[1.2rem] text-yellow-400 animate-in spin-in-45" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="py-8">
        <section className="text-center max-w-2xl mx-auto px-6 mb-10 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Explore the Pokémon Universe
          </h2>
        </section>
        <Pokemon />
      </main>
    </div>
  );
};

export default App;
