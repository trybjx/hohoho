import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useRecipes(category?: string) {
  return useQuery({
    queryKey: [api.recipes.list.path, category],
    queryFn: async () => {
      const url = category 
        ? `${api.recipes.list.path}?category=${category}` 
        : api.recipes.list.path;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch recipes");
      return api.recipes.list.responses[200].parse(await res.json());
    },
  });
}

export function useRecipe(slug: string) {
  return useQuery({
    queryKey: [api.recipes.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.recipes.get.path, { slug });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch recipe");
      return api.recipes.get.responses[200].parse(await res.json());
    },
    enabled: !!slug,
  });
}
