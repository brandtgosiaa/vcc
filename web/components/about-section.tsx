import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import Image from "next/image";

const features = [
  "Regularne odwiedziny i rozmowy z seniorami",
  "Pomoc w codziennych sprawach i zakupach",
  "Organizacja spotkań integracyjnych",
  "Wspólne świętowanie uroczystości",
  "Wsparcie emocjonalne i towarzystwo",
  "Budowanie relacji międzypokoleniowych",
];

export function AboutSection() {
  return (
    <section id="o-nas" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-medium text-primary tracking-wide uppercase mb-4">
              O stowarzyszeniu
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance">
              mali bracia Ubogich - przyjaciele osób starszych
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Od ponad 30 lat budujemy relacje z osobami starszymi, które cierpią z powodu samotności. 
              Nasi wolontariusze regularnie odwiedzają seniorów, tworząc prawdziwe więzi przyjaźni.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">
              Wierzymy, że każdy człowiek zasługuje na uwagę i towarzystwo. 
              Dlatego działamy w 12 miastach Polski, docierając do tych, którzy najbardziej potrzebują obecności drugiego człowieka.
            </p>

            <ul className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Zostań wolontariuszem
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="border-border hover:bg-accent">
                Dowiedz się więcej
              </Button>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 border border-border overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <Image
                  src="/images/logo.png"
                  alt="mali bracia Ubogich"
                  width={200}
                  height={80}
                  className="mx-auto mb-6 opacity-80"
                />
                <p className="text-muted-foreground italic text-lg">
                  &quot;Przyjaźń nie zna wieku&quot;
                </p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
