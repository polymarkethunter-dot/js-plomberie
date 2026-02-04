import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import ServiceHero from "@/components/ServiceHero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Wind, 
  Leaf,
  Home,
  CheckCircle,
  ArrowRight,
  Phone,
  Droplets,
  ThermometerSun,
  Shield
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/services/vmc-hero.jpg";

const VMC = () => {
  const vmcTypes = [
    {
      title: "VMC Simple Flux",
      description: "Solution économique pour renouveler l'air intérieur. Extraction de l'air vicié par les pièces humides.",
      features: [
        "Installation simple",
        "Coût réduit",
        "Entretien facile",
        "Idéal rénovation"
      ]
    },
    {
      title: "VMC Double Flux",
      description: "Système haute performance avec récupération de chaleur. Économies d'énergie maximales.",
      features: [
        "Récupération chaleur 90%",
        "Filtration de l'air",
        "Économies énergie",
        "Confort optimal"
      ]
    }
  ];

  const benefits = [
    {
      icon: Droplets,
      title: "Anti-Humidité",
      description: "Évacue l'excès d'humidité et prévient les moisissures"
    },
    {
      icon: Leaf,
      title: "Air Sain",
      description: "Renouvelle l'air intérieur et élimine les polluants"
    },
    {
      icon: ThermometerSun,
      title: "Économies",
      description: "Réduit les pertes de chaleur avec le double flux"
    },
    {
      icon: Shield,
      title: "Protection",
      description: "Préserve votre habitation et votre santé"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Installation VMC {siteConfig.serviceArea.main} | Simple Flux, Double Flux, Entretien | {siteConfig.businessName}</title>
        <meta name="description" content={`Installation et entretien VMC à ${siteConfig.serviceArea.main}. VMC simple flux et double flux. Qualité de l'air, anti-humidité. Devis gratuit ☎ ${siteConfig.phone}`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        <ServiceHero
          backgroundImage={heroImage}
          icon={Wind}
          iconLabel="Ventilation"
          title="Ventilation VMC"
          subtitle="Qualité de l'Air & Anti-Humidité"
          description="Une ventilation efficace pour un air sain et une maison protégée de l'humidité."
          primaryButtonText="Nous Contacter"
          gradientFrom="from-green-500"
          gradientVia="via-teal-500"
          gradientTo="to-teal-600"
        />

        {/* Why VMC Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Pourquoi Installer une VMC ?
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  La ventilation est essentielle pour votre santé et la préservation de votre habitat
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="bg-muted/30 rounded-xl p-6 text-center hover:shadow-elegant transition-all group"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <benefit.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VMC Types Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Nos Solutions VMC
                </h2>
                <p className="text-muted-foreground text-lg">
                  Choisissez la solution adaptée à votre logement et vos besoins
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {vmcTypes.map((type, index) => (
                  <div 
                    key={index}
                    className="bg-background rounded-2xl p-8 shadow-soft hover:shadow-elegant transition-all"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
                        <Wind className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">{type.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-6">{type.description}</p>
                    
                    <ul className="space-y-3">
                      {type.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Maintenance Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 md:p-12 border border-green-200">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <Home className="w-12 h-12 text-green-600 mb-4" />
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                      Entretien VMC
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Une VMC mal entretenue perd en efficacité et peut devenir bruyante. 
                      Nous assurons l'entretien régulier de votre installation.
                    </p>
                    <ul className="space-y-3 mb-6">
                      {[
                        "Nettoyage des bouches d'extraction",
                        "Vérification du moteur",
                        "Contrôle des gaines",
                        "Remplacement des filtres"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-foreground">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-center">
                    <Button asChild variant="gradient" size="lg" className="bg-gradient-to-r from-green-500 to-teal-500">
                      <Link to="/contact">
                        Planifier un Entretien
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-500 to-teal-500">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Améliorez la Qualité de l'Air de Votre Maison
            </h2>
            <p className="text-green-100 mb-8 text-lg">
              Contactez-nous pour un diagnostic gratuit
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-teal-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
              >
                Demander un Devis
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default VMC;
