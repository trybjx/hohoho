import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

interface RecipeCardProps {
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  prepTime?: string; // Optional for now
  servings?: number; // Optional for now
}

export function RecipeCard({ slug, title, category, imageUrl, description, prepTime = "20 min", servings = 2 }: RecipeCardProps) {
  const categoryLabels: Record<string, string> = {
    breakfast: "Desayuno",
    lunch: "Almuerzo",
    dinner: "Cena",
    smoothie: "Batido",
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow bg-white h-full flex flex-col group">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <Badge className="absolute top-4 right-4 bg-white/90 text-primary hover:bg-white backdrop-blur-sm font-semibold">
            {categoryLabels[category] || category}
          </Badge>
        </div>
        
        <CardHeader className="pb-2">
          <h3 className="font-display font-bold text-xl text-foreground line-clamp-1">{title}</h3>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {description}
          </p>
          
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center">
              <Clock className="h-3.5 w-3.5 mr-1" />
              {prepTime}
            </div>
            <div className="flex items-center">
              <Users className="h-3.5 w-3.5 mr-1" />
              {servings} pax
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0">
          <Link href={`/recipes/${slug}`} className="w-full">
            <Button className="w-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground group-hover:shadow-md transition-all">
              Ver Receta <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
