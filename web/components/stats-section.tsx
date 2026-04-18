import { Calendar, Clock, Heart, MapPin, TrendingUp, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    icon: MapPin,
    value: "12",
    label: "Miast",
    description: "Obecność w całej Polsce",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Users,
    value: "850+",
    label: "Wolontariuszy",
    description: "Aktywnych członków",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
  },
  {
    icon: Heart,
    value: "3000+",
    label: "Seniorów",
    description: "Objętych wsparciem",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Calendar,
    value: "25000+",
    label: "Wizyt",
    description: "Rocznie u seniorów",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
  },
  {
    icon: Clock,
    value: "40000+",
    label: "Godzin",
    description: "Wolontariatu rocznie",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    value: "30+",
    label: "Lat",
    description: "Doświadczenia",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
  },
];

export function StatsSection() {
  return (
    <section id="statystyki" className="py-20 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-wide uppercase mb-4">
            Nasze działania
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance">
            Statystyki działalności
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Liczby, które pokazują skalę naszego zaangażowania w pomoc seniorom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="border-border bg-card hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                      <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
