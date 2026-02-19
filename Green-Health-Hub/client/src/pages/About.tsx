import { motion } from "framer-motion";
import { PieChart, Activity, Droplets } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-5xl font-bold mb-6 text-foreground">¿Qué es Alimentación Saludable?</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              No se trata de dietas estrictas ni de privarse de los alimentos que amas. 
              Se trata de sentirse bien, tener más energía, mejorar tu salud y nutrir tu cuerpo con lo que realmente necesita.
            </p>
          </motion.div>
        </div>

        {/* The Healthy Plate Concept */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Using an Unsplash image representing a balanced plate */}
            <div className="rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1760&auto=format&fit=crop" 
                alt="Plato saludable balanceado" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl z-0" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl z-0" />
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl font-bold mb-6 text-foreground">El Plato Saludable</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-full mr-4 text-green-700">
                  <span className="font-bold text-lg">50%</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Vegetales y Frutas</h3>
                  <p className="text-muted-foreground">La mitad de tu plato debe ser colorida. Cuanta más variedad, mejor.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-yellow-100 p-3 rounded-full mr-4 text-yellow-700">
                  <span className="font-bold text-lg">25%</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Carbohidratos Integrales</h3>
                  <p className="text-muted-foreground">Avena, quinoa, arroz integral, pan integral. Energía duradera.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-red-100 p-3 rounded-full mr-4 text-red-700">
                  <span className="font-bold text-lg">25%</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Proteínas Saludables</h3>
                  <p className="text-muted-foreground">Pescado, pollo, legumbres, nueces. Limita las carnes rojas y procesadas.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Macronutrients Cards */}
        <h2 className="font-display text-3xl font-bold text-center mb-12">Los 3 Pilares (Macronutrientes)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-lg hover:shadow-xl transition-all">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Proteínas</h3>
              <p className="text-muted-foreground mb-4">
                Esenciales para construir y reparar tejidos. Son los "ladrillos" de tu cuerpo.
              </p>
              <ul className="text-sm text-left list-disc list-inside space-y-2 text-muted-foreground bg-secondary/30 p-4 rounded-xl">
                <li>Huevos y lácteos</li>
                <li>Legumbres y frijoles</li>
                <li>Pescado y aves</li>
                <li>Tofu y tempeh</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-all">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 mx-auto bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-6">
                <PieChart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Carbohidratos</h3>
              <p className="text-muted-foreground mb-4">
                La principal fuente de energía. Elige los complejos que se digieren lentamente.
              </p>
              <ul className="text-sm text-left list-disc list-inside space-y-2 text-muted-foreground bg-secondary/30 p-4 rounded-xl">
                <li>Granos enteros</li>
                <li>Frutas frescas</li>
                <li>Verduras con almidón</li>
                <li>Legumbres</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-all">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 mx-auto bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Grasas Saludables</h3>
              <p className="text-muted-foreground mb-4">
                Vitales para el cerebro y absorción de vitaminas. No todas las grasas son malas.
              </p>
              <ul className="text-sm text-left list-disc list-inside space-y-2 text-muted-foreground bg-secondary/30 p-4 rounded-xl">
                <li>Aguacate</li>
                <li>Aceite de oliva extra virgen</li>
                <li>Nueces y semillas</li>
                <li>Pescados grasos (salmón)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
