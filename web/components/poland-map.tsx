"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

const locations = [
  { id: 1, name: "Warszawa", x: 62, y: 42, volunteers: 180, seniors: 520 },
  { id: 2, name: "Kraków", x: 55, y: 72, volunteers: 120, seniors: 380 },
  { id: 3, name: "Poznań", x: 35, y: 40, volunteers: 95, seniors: 290 },
  { id: 4, name: "Wrocław", x: 35, y: 58, volunteers: 85, seniors: 240 },
  { id: 5, name: "Gdańsk", x: 48, y: 12, volunteers: 70, seniors: 210 },
  { id: 6, name: "Łódź", x: 52, y: 48, volunteers: 65, seniors: 195 },
  { id: 7, name: "Lublin", x: 75, y: 52, volunteers: 55, seniors: 165 },
  { id: 8, name: "Katowice", x: 50, y: 70, volunteers: 50, seniors: 150 },
  { id: 9, name: "Szczecin", x: 18, y: 22, volunteers: 45, seniors: 135 },
  { id: 10, name: "Bydgoszcz", x: 45, y: 28, volunteers: 40, seniors: 120 },
  { id: 11, name: "Białystok", x: 78, y: 28, volunteers: 30, seniors: 95 },
  { id: 12, name: "Rzeszów", x: 75, y: 68, volunteers: 25, seniors: 80 },
];

export function PolandMap() {
  const [activeLocation, setActiveLocation] = useState<number | null>(null);
  const activeData = locations.find((l) => l.id === activeLocation);

  return (
    <div className="relative w-full aspect-[4/5] md:aspect-[3/2] max-w-4xl mx-auto">
      {/* Map background */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/10 border border-border overflow-hidden">
        {/* Poland outline - simplified */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Simplified Poland shape */}
          <path
            d="M15,25 Q18,20 25,18 L35,15 Q45,8 55,10 L65,12 Q75,15 82,22 L85,30 Q88,40 85,50 L82,60 Q78,70 72,75 L60,80 Q50,82 40,78 L30,72 Q22,68 18,60 L15,50 Q12,40 15,30 Z"
            className="fill-primary/10 stroke-primary/30"
            strokeWidth="0.5"
          />
          
          {/* Location markers */}
          {locations.map((location) => (
            <g key={location.id}>
              <circle
                cx={location.x}
                cy={location.y}
                r={activeLocation === location.id ? 4 : 3}
                className={`cursor-pointer transition-all duration-200 ${
                  activeLocation === location.id
                    ? "fill-primary"
                    : "fill-primary/70 hover:fill-primary"
                }`}
                onClick={() => setActiveLocation(location.id)}
                onMouseEnter={() => setActiveLocation(location.id)}
              />
              {activeLocation === location.id && (
                <circle
                  cx={location.x}
                  cy={location.y}
                  r={6}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-primary/50 animate-ping"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Info panel */}
      <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:w-72">
        <div className="bg-card/95 backdrop-blur-sm rounded-xl border border-border p-4 shadow-lg">
          {activeData ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg text-foreground">
                  {activeData.name}
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-primary">
                    {activeData.volunteers}
                  </p>
                  <p className="text-sm text-muted-foreground">Wolontariuszy</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-secondary">
                    {activeData.seniors}
                  </p>
                  <p className="text-sm text-muted-foreground">Seniorów</p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground text-sm">
              Kliknij na znacznik, aby zobaczyć szczegóły działalności
            </p>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6">
        <div className="bg-card/95 backdrop-blur-sm rounded-lg border border-border px-3 py-2 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">12 miast</span>
          </div>
        </div>
      </div>
    </div>
  );
}
