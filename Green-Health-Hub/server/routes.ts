import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Recipes
  app.get(api.recipes.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const recipes = await storage.getRecipes(category);
    res.json(recipes);
  });

  app.get(api.recipes.get.path, async (req, res) => {
    const recipe = await storage.getRecipe(req.params.slug);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    res.json(recipe);
  });

  // Blog
  app.get(api.blog.list.path, async (req, res) => {
    const posts = await storage.getBlogPosts();
    res.json(posts);
  });

  app.get(api.blog.get.path, async (req, res) => {
    const post = await storage.getBlogPost(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  });

  // Contact
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const recipes = await storage.getRecipes();
  if (recipes.length === 0) {
    console.log("Seeding recipes...");
    await storage.createRecipe({
      title: "Batido Verde Energizante",
      slug: "batido-verde-energizante",
      category: "smoothie",
      description: "Un batido lleno de nutrientes para empezar el día con energía.",
      imageUrl: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&q=80",
      ingredients: ["1 taza de espinacas frescas", "1 manzana verde", "1/2 pepino", "Jugo de 1 limón", "1 vaso de agua"],
      steps: ["Lavar bien todos los ingredientes.", "Cortar la manzana y el pepino en trozos.", "Colocar todo en la licuadora.", "Licuar hasta obtener una mezcla homogénea.", "Servir frío."]
    });
    
    await storage.createRecipe({
      title: "Ensalada de Quinoa y Aguacate",
      slug: "ensalada-quinoa-aguacate",
      category: "lunch",
      description: "Una ensalada fresca, ligera y llena de proteínas vegetales.",
      imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
      ingredients: ["1 taza de quinoa cocida", "1 aguacate maduro", "Tomates cherry", "Pepino", "Aderezo de limón y aceite de oliva"],
      steps: ["Cocinar la quinoa según las instrucciones del paquete.", "Cortar el aguacate, tomates y pepino en cubos.", "Mezclar todo en un bowl grande.", "Añadir el aderezo y mezclar suavemente."]
    });

    await storage.createRecipe({
      title: "Tostadas de Aguacate y Huevo",
      slug: "tostadas-aguacate-huevo",
      category: "breakfast",
      description: "El desayuno clásico saludable, rico en grasas buenas y proteína.",
      imageUrl: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800&q=80",
      ingredients: ["2 rebanadas de pan integral", "1 aguacate", "2 huevos", "Sal y pimienta", "Copos de chili (opcional)"],
      steps: ["Tostar el pan.", "Machacar el aguacate y untarlo en las tostadas.", "Cocinar los huevos al gusto (pochados o fritos).", "Colocar el huevo sobre la tostada.", "Sazonar con sal, pimienta y chili."]
    });

    await storage.createRecipe({
      title: "Salmón al Horno con Espárragos",
      slug: "salmon-horno-esparragos",
      category: "dinner",
      description: "Una cena ligera rica en Omega-3.",
      imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=800&q=80",
      ingredients: ["2 filetes de salmón", "1 manojo de espárragos", "Aceite de oliva", "Ajo en polvo", "Limón"],
      steps: ["Precalentar el horno a 200°C.", "Colocar el salmón y los espárragos en una bandeja.", "Rociar con aceite de oliva y especias.", "Hornear por 12-15 minutos."]
    });
  }

  const posts = await storage.getBlogPosts();
  if (posts.length === 0) {
    console.log("Seeding blog posts...");
    await storage.createBlogPost({
      title: "Cómo Leer Etiquetas Nutricionales",
      slug: "como-leer-etiquetas",
      category: "nutrition",
      summary: "Aprende a identificar lo que realmente estás comiendo con esta guía rápida.",
      content: "Leer las etiquetas nutricionales es clave para una alimentación consciente. Primero, fíjate en el tamaño de la porción. Muchos productos parecen bajos en calorías, pero el envase contiene varias porciones. Luego, revisa la cantidad de azúcar añadido y grasas saturadas. Intenta evitar productos con largas listas de ingredientes impronunciables.",
      imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80"
    });

    await storage.createBlogPost({
      title: "Ideas de Compra Inteligente",
      slug: "compra-inteligente",
      category: "shopping",
      summary: "Consejos para llenar tu carrito de salud sin vaciar tu bolsillo.",
      content: "Planifica tus comidas antes de ir al supermercado. Compra frutas y verduras de temporada, suelen ser más baratas y frescas. No vayas a comprar con hambre. Compra a granel cuando sea posible (arroz, legumbres, frutos secos) para ahorrar dinero y reducir plásticos.",
      imageUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&q=80"
    });

    await storage.createBlogPost({
      title: "Sustituciones Saludables",
      slug: "sustituciones-saludables",
      category: "substitutions",
      summary: "Pequeños cambios que hacen una gran diferencia en tu salud.",
      content: "Sustituye la sal por especias para dar sabor. Usa yogur griego en lugar de crema agria. Prueba pasta integral o de legumbres en lugar de pasta blanca refinada. Usa aceite de oliva en lugar de mantequilla para cocinar. Cambia los refrescos por agua con gas y una rodaja de limón.",
      imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
    });
  }
}
