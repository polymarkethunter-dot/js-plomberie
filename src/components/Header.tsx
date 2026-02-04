import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { siteConfig } from "@/config/siteConfig";
import Logo from "@/components/Logo";

const services = [
  { name: "Recherche de Fuite", href: "/services/recherche-fuite", description: "Détection sans destruction" },
  { name: "Chauffage & PAC", href: "/services/chauffage", description: "Installation et entretien" },
  { name: "Plomberie Sanitaire", href: "/services/plomberie", description: "Rénovation et dépannage" },
  { name: "VMC & Ventilation", href: "/services/vmc", description: "Qualité de l'air" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
      <nav className="container-custom flex items-center justify-between h-20 px-4 md:px-8">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Accueil
          </Link>
          <Link
            to="/qui-sommes-nous"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/qui-sommes-nous") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Qui sommes-nous ?
          </Link>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-2 text-sm font-medium bg-transparent hover:bg-muted data-[state=open]:bg-muted">
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-2 p-4">
                    {services.map((service) => (
                      <li key={service.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={service.href}
                            className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                          >
                            <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                              {service.name}
                            </div>
                            <div className="text-sm text-muted-foreground">{service.description}</div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            to="/realisations"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/realisations") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Réalisations
          </Link>
          <Link
            to="/tarifs"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/tarifs") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Tarifs
          </Link>
          <Link
            to="/blog"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/blog") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              isActive("/contact") ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <Button asChild variant="emergency" size="lg">
            <a href={`tel:${siteConfig.phoneInternational}`} className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>{siteConfig.phone}</span>
            </a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <div className="container-custom py-4 px-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/qui-sommes-nous"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Qui sommes-nous ?
            </Link>
            
            {/* Services Dropdown Mobile */}
            <div>
              <button
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      to={service.href}
                      className="block px-4 py-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/realisations"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Réalisations
            </Link>
            <Link
              to="/tarifs"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tarifs
            </Link>
            <Link
              to="/blog"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-4">
              <Button asChild variant="emergency" size="lg" className="w-full">
                <a href={`tel:${siteConfig.phoneInternational}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  {siteConfig.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
