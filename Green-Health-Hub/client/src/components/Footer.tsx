import { Leaf, Instagram, Facebook, Twitter } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-display font-bold text-xl text-primary">Vive Verde</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Inspirando una vida más saludable a través de la alimentación consciente y natural. Tu cuerpo es tu templo.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">Sobre Nosotros</Link></li>
              <li><Link href="/recipes" className="hover:text-primary transition-colors">Recetas Saludables</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog y Consejos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Categorías</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/recipes?category=breakfast" className="hover:text-primary transition-colors">Desayunos</Link></li>
              <li><Link href="/recipes?category=lunch" className="hover:text-primary transition-colors">Almuerzos</Link></li>
              <li><Link href="/recipes?category=dinner" className="hover:text-primary transition-colors">Cenas Ligeras</Link></li>
              <li><Link href="/recipes?category=smoothie" className="hover:text-primary transition-colors">Batidos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white rounded-full text-muted-foreground hover:text-primary hover:shadow-md transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-muted-foreground hover:text-primary hover:shadow-md transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-muted-foreground hover:text-primary hover:shadow-md transition-all">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2024 Vive Verde. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
