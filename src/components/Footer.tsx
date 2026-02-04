import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Star } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: About */}
          <div className="space-y-4">
            <Logo variant="footer" />
            <p className="text-background/70 text-sm leading-relaxed">
              Votre expert plomberie-chauffage à {siteConfig.serviceArea.main}. Recherche de fuite, dépannage et installation.
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
              ))}
              <span className="ml-2 text-sm text-background/70">{siteConfig.rating.value}/5</span>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/services/recherche-fuite" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Recherche de fuite
                </Link>
              </li>
              <li>
                <Link to="/services/chauffage" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Chauffage & PAC
                </Link>
              </li>
              <li>
                <Link to="/services/plomberie" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Plomberie sanitaire
                </Link>
              </li>
              <li>
                <Link to="/services/vmc" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  VMC & Ventilation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Dépannage urgence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Zones */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Zones d'intervention</h4>
            <ul className="space-y-2 text-sm text-background/70">
              {siteConfig.serviceArea.cities.slice(0, 6).map((city) => (
                <li key={city}>{city}</li>
              ))}
              <li className="text-secondary">Tout le département ({siteConfig.serviceArea.departmentCode})</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm text-background/70">
                  {siteConfig.address.street}<br />{siteConfig.address.postalCode} {siteConfig.address.city}
                </span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneInternational}`} className="flex items-center gap-3 text-background/70 hover:text-secondary transition-colors">
                  <Phone className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-background/70 hover:text-secondary transition-colors">
                  <Mail className="h-5 w-5 text-secondary" />
                  <span className="text-sm">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-secondary" />
                <span className="text-sm text-background/70">{siteConfig.hours.weekdays}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-background/50">
              <Link to="/mentions-legales" className="hover:text-secondary transition-colors">
                Mentions légales
              </Link>
              <span>|</span>
              <Link to="/politique-confidentialite" className="hover:text-secondary transition-colors">
                Politique de confidentialité
              </Link>
            </div>
            <p className="text-sm text-background/50">
              © {new Date().getFullYear()} {siteConfig.businessName} - Tous droits réservés
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
