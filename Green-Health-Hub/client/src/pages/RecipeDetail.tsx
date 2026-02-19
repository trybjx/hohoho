import { useRoute, Link } from "wouter";
import { useRecipe } from "@/hooks/use-recipes";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Users, ChefHat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function RecipeDetail() {
  const [, params] = useRoute("/recipes/:slug");
  const slug = params?.slug || "";
  const { data: recipe, isLoading, error } = useRecipe(slug);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="h-10 w-32 mb-8" />
        <Skeleton className="h-[400px] w-full rounded-3xl mb-8" />
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Receta no encontrada</h2>
        <Link href="/recipes">
          <Button>Volver a Recetas</Button>
        </Link>
      </div>
    );
  }

  const categoryLabels: Record<string, string> = {
    breakfast: "Desayuno",
    lunch: "Almuerzo",
    dinner: "Cena",
    smoothie: "Batido",
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image Header */}
      <div className="relative h-[400px] md:h-[500px]">
        <img 
          src={recipe.imageUrl} 
          alt={recipe.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute top-8 left-4 md:left-8">
          <Link href="/recipes">
            <Button variant="secondary" className="bg-white/90 hover:bg-white backdrop-blur-sm rounded-full">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Button>
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
          <div className="container mx-auto">
            <Badge className="bg-primary hover:bg-primary/90 text-white mb-4 border-none text-base px-4 py-1">
              {categoryLabels[recipe.category]}
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">{recipe.title}</h1>
            <div className="flex flex-wrap gap-6 text-sm md:text-base font-medium text-white/90">
              <div className="flex items-center">
                <Clock className="mr-2 h-5 w-5" /> 20 min prep
              </div>
              <div className="flex items-center">
                <Users className="mr-2 h-5 w-5" /> 2 porciones
              </div>
              <div className="flex items-center">
                <ChefHat className="mr-2 h-5 w-5" /> Fácil
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="md:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="prose prose-lg max-w-none text-muted-foreground mb-12"
            >
              <p className="text-xl leading-relaxed">{recipe.description}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="font-display text-3xl font-bold text-foreground mb-8 pb-4 border-b">Instrucciones</h2>
              <div className="space-y-8">
                {recipe.steps.map((step, index) => (
                  <div key={index} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary text-primary font-bold text-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-foreground">Paso {index + 1}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar Ingredients */}
          <div className="md:col-span-4">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-secondary/30 rounded-3xl p-8"
              >
                <h3 className="font-display text-2xl font-bold mb-6 text-foreground">Ingredientes</h3>
                <ul className="space-y-4">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start pb-4 border-b border-black/5 last:border-0 last:pb-0">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground font-medium">{ingredient}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-black/5">
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <p className="text-sm text-center font-medium text-muted-foreground">
                      💡 Tip: Usa ingredientes frescos y orgánicos siempre que sea posible para maximizar nutrientes.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
