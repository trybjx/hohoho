import { useState } from "react";
import { useRecipes } from "@/hooks/use-recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";

export default function Recipes() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { data: recipes, isLoading } = useRecipes(activeCategory === "all" ? undefined : activeCategory);

  const categories = [
    { id: "all", label: "Todas" },
    { id: "breakfast", label: "Desayunos" },
    { id: "lunch", label: "Almuerzos" },
    { id: "dinner", label: "Cenas" },
    { id: "smoothie", label: "Batidos" },
  ];

  return (
    <div className="min-h-screen py-12 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">Recetas Saludables</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explora nuestra colección de recetas nutritivas y deliciosas, diseñadas para nutrir tu cuerpo sin sacrificar el sabor.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              variant={activeCategory === cat.id ? "default" : "outline"}
              className={`rounded-full px-6 transition-all ${
                activeCategory === cat.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-white text-muted-foreground hover:text-primary hover:border-primary/50"
              }`}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : recipes && recipes.length > 0 ? (
            <AnimatePresence mode="wait">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} {...recipe} />
              ))}
            </AnimatePresence>
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-muted-foreground text-lg">No se encontraron recetas en esta categoría.</p>
              <Button 
                variant="link" 
                onClick={() => setActiveCategory("all")}
                className="text-primary mt-2"
              >
                Ver todas las recetas
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
