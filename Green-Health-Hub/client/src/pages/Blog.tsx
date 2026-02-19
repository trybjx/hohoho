import { useBlogPosts } from "@/hooks/use-blog";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Blog() {
  const { data: posts, isLoading } = useBlogPosts();

  const categoryColors: Record<string, string> = {
    nutrition: "bg-blue-100 text-blue-700 hover:bg-blue-200",
    shopping: "bg-green-100 text-green-700 hover:bg-green-200",
    substitutions: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  };

  const categoryLabels: Record<string, string> = {
    nutrition: "Nutrición",
    shopping: "Compras",
    substitutions: "Sustituciones",
  };

  return (
    <div className="min-h-screen py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">Consejos y Bienestar</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pequeños cambios hacen grandes diferencias. Aprende cómo mejorar tus hábitos día a día.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))
          ) : (
            posts?.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${categoryColors[post.category]} border-none px-3 py-1 text-xs uppercase tracking-wider`}>
                        {categoryLabels[post.category]}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <h3 className="font-display font-bold text-xl leading-tight">{post.title}</h3>
                  </CardHeader>
                  
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {post.summary}
                    </p>
                    {/* Simplified for now - ideally would link to full blog post */}
                    <div className="pt-4 border-t mt-auto">
                      <p className="text-sm font-medium text-primary">Lectura de 3 min</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
