import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  company: [
    { name: "O nas", href: "#o-nas" },
    { name: "Statystyki", href: "#statystyki" },
    { name: "Mapa działań", href: "#mapa" },
    { name: "Aktualności", href: "#" },
  ],
  support: [
    { name: "Zostań wolontariuszem", href: "#" },
    { name: "Wesprzyj nas", href: "#" },
    { name: "Zgłoś seniora", href: "#" },
    { name: "Kontakt", href: "#kontakt" },
  ],
  legal: [
    { name: "Polityka prywatności", href: "#" },
    { name: "Regulamin", href: "#" },
    { name: "RODO", href: "#" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer id="kontakt" className="bg-foreground text-background">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/logo-mbu.svg"
              alt="mali bracia Ubogich"
              width={180}
              height={44}
              className="h-11 w-auto"
            />
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              Stowarzyszenie mali bracia Ubogich - przyjaciele osób starszych. 
              Budujemy relacje z seniorami cierpiącymi z powodu samotności.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">O nas</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Działaj z nami</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-background/50 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/70">
                  ul. Przykładowa 123<br />
                  00-001 Warszawa
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-background/50 flex-shrink-0" />
                <span className="text-sm text-background/70">+48 22 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-background/50 flex-shrink-0" />
                <span className="text-sm text-background/70">kontakt@malibracia.org.pl</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Stowarzyszenie mali bracia Ubogich. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm text-background/50 hover:text-background/70 transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
