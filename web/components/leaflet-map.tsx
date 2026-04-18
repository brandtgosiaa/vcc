"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons (webpack asset issue)
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const cities = [
  { name: "Warszawa",  lat: 52.2297, lng: 21.0122, volunteers: 180, seniors: 167 },
  { name: "Poznań",    lat: 52.4064, lng: 16.9252, volunteers: 95,  seniors: 89  },
  { name: "Wrocław",   lat: 51.1079, lng: 17.0385, volunteers: 85,  seniors: 79  },
  { name: "Kraków",    lat: 50.0647, lng: 19.9450, volunteers: 120, seniors: 112 },
  { name: "Łódź",     lat: 51.7592, lng: 19.4560, volunteers: 65,  seniors: 60  },
  { name: "Lublin",   lat: 51.2465, lng: 22.5684, volunteers: 55,  seniors: 51  },
  { name: "Katowice", lat: 50.2649, lng: 19.0238, volunteers: 50,  seniors: 47  },
  { name: "Gniezno",  lat: 52.5348, lng: 17.5828, volunteers: 40,  seniors: 37  },
  { name: "Legionowo",lat: 52.4003, lng: 20.9275, volunteers: 35,  seniors: 32  },
  { name: "Pruszków", lat: 52.1707, lng: 20.8040, volunteers: 30,  seniors: 28  },
  { name: "Pabianice",lat: 51.6643, lng: 19.3548, volunteers: 25,  seniors: 23  },
  { name: "Świdnik",  lat: 51.2198, lng: 22.6951, volunteers: 22,  seniors: 20  },
  { name: "Tarnów",   lat: 50.0121, lng: 20.9858, volunteers: 45,  seniors: 42  },
  { name: "Wałbrzych",lat: 50.7714, lng: 16.2844, volunteers: 28,  seniors: 26  },
];

export function LeafletMap() {
  useEffect(() => {
    // Ensure Leaflet container height is set
  }, []);

  return (
    <MapContainer
      center={[52.0, 19.5]}
      zoom={6}
      style={{ height: "520px", width: "100%", borderRadius: "12px" }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {cities.map((city) => (
        <Marker key={city.name} position={[city.lat, city.lng]} icon={icon}>
          <Popup>
            <div className="text-sm min-w-[160px]">
              <p className="font-bold text-base mb-2">{city.name}</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-xl font-bold text-[#8B1538]">{city.volunteers}</p>
                  <p className="text-xs text-gray-500">Wolontariuszy</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-[#1a5276]">{city.seniors}</p>
                  <p className="text-xs text-gray-500">Seniorów</p>
                </div>
              </div>
              <a
                href="mailto:info@malibracia.org.pl"
                className="mt-2 block text-xs text-[#8B1538] hover:underline"
              >
                info@malibracia.org.pl
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
