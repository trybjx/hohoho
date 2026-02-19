import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRecipes } from "@/hooks/use-recipes";
import { RecipeCard } from "@/components/RecipeCard";

export default function Home() {
  const { data: recipes, isLoading } = useRecipes();

  // Show only first 3 recipes as featured
  const featuredRecipes = recipes?.slice(0, 3) || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Unsplash healthy food table spread */}
          <img 
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop"
            alt="Mesa con comida saludable"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Vive Verde,<br />
              <span className="text-primary-foreground/90">Come Saludable</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90 max-w-lg leading-relaxed">
              Descubre el poder de la alimentación natural. Recetas simples, ingredientes frescos y una vida llena de energía.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/recipes">
                <Button size="lg" className="text-lg px-8 py-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explorar Recetas
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-xl bg-white/10 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary">
                  Saber Más
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Por qué elegir saludable</span>
            <h2 className="font-display text-4xl font-bold mt-2 text-foreground">Beneficios para tu cuerpo y mente</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Heart,
                title: "Corazón Fuerte",
                description: "Una dieta balanceada reduce el riesgo de enfermedades cardíacas y mejora tu circulación."
              },
              {
                icon: Zap,
                title: "Más Energía",
                description: "Los alimentos naturales proporcionan energía sostenida durante todo el día sin caídas bruscas."
              },
              {
                icon: ShieldCheck,
                title: "Mejor Inmunidad",
                description: "Vitaminas y minerales esenciales fortalecen tus defensas naturales contra enfermedades."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm mb-6 text-primary">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground">Recetas Destacadas</h2>
              <p className="text-muted-foreground mt-2">Platos favoritos de nuestra comunidad esta semana.</p>
            </div>
            <Link href="/recipes">
              <Button variant="link" className="text-primary font-semibold hidden md:flex items-center">
                Ver todas <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-gray-100 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} {...recipe} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/recipes">
              <Button variant="outline" className="w-full">
                Ver todas las recetas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="leaf-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 0 C20 0 0 20 0 50 C0 80 20 100 50 100 C80 100 100 80 100 50 C100 20 80 0 50 0 Z" fill="currentColor"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#leaf-pattern)"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">¿Listo para cambiar tu vida?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Descubre nuestras recetas exclusivas y comienza tu viaje hacia una vida más saludable hoy mismo.
          </p>
          <Link href="/recipes">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 rounded-xl shadow-lg shadow-black/10">
              Ver Recetas
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
