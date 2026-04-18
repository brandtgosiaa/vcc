import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, MapPin, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-primary tracking-wide uppercase mb-4">
            Stowarzyszenie mali bracia Ubogich
          </p>
          
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Atlas Obecności
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Odkryj, gdzie działamy i jak pomagamy seniorom w całej Polsce. 
            Interaktywna mapa wolontariatu i wsparcia dla osób starszych.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2">
              Poznaj mapę
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-accent px-8">
              Dowiedz się więcej
            </Button>
          </div>
        </div>

        {/* Stats preview */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <span className="text-3xl font-bold text-foreground">12</span>
            <span className="text-sm text-muted-foreground mt-1">Miast w Polsce</span>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <span className="text-3xl font-bold text-foreground">850+</span>
            <span className="text-sm text-muted-foreground mt-1">Wolontariuszy</span>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <span className="text-3xl font-bold text-foreground">3000+</span>
            <span className="text-sm text-muted-foreground mt-1">Seniorów objętych opieką</span>
          </div>
        </div>
      </div>
    </section>
  );
}
