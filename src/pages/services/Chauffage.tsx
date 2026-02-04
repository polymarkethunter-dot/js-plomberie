import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import ServiceHero from "@/components/ServiceHero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Flame, 
  ThermometerSun, 
  Wrench, 
  Calendar,
  CheckCircle,
  ArrowRight,
  Phone,
  Shield,
  Zap,
  Leaf
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/services/chauffage-hero.jpg";

const Chauffage = () => {
  const services = [
    {
      icon: Flame,
      title: "Installation Chaudière",
      description: "Pose de chaudières gaz haute performance (Atlantic, Saunier Duval, Daikin, Viessmann)"
    },
    {
      icon: ThermometerSun,
      title: "Pompe à Chaleur Air/Eau",
      description: "Installation et mise en service de PAC pour un chauffage économique et écologique"
    },
    {
      icon: Calendar,
      title: "Entretien Annuel",
      description: "Contrat de maintenance obligatoire pour votre sécurité et vos économies d'énergie"
    },
    {
      icon: Wrench,
      title: "Dépannage Urgent",
      description: "Intervention rapide en cas de panne de chauffage, même en urgence"
    }
  ];

  const maintenanceAdvantages = [
    {
      icon: Shield,
      title: "Sécurité",
      description: "Vérification complète des dispositifs de sécurité (CO, gaz)"
    },
    {
      icon: Zap,
      title: "Économies",
      description: "Jusqu'à 12% d'économies sur votre facture de gaz"
    },
    {
      icon: Leaf,
      title: "Écologie",
      description: "Réduction des émissions polluantes"
    }
  ];

  const brands = [
    "Atlantic", "Saunier Duval", "Daikin", "Viessmann", 
    "De Dietrich", "Frisquet", "Chaffoteaux", "Elm Leblanc"
  ];

  return (
    <>
      <Helmet>
        <title>Chauffage & Pompe à Chaleur {siteConfig.serviceArea.main} | Installation, Entretien, Dépannage | {siteConfig.businessName}</title>
        <meta name="description" content={`Installation chaudière gaz et pompe à chaleur à ${siteConfig.serviceArea.main}. Entretien annuel obligatoire, dépannage urgent. Toutes marques. Devis gratuit ☎ ${siteConfig.phone}`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        <ServiceHero
          backgroundImage={heroImage}
          icon={Flame}
          iconLabel="Chauffage & PAC"
          title="Chauffage & Pompe à Chaleur"
          subtitle="Installation • Entretien • Dépannage"
          description="Expert toutes marques. Entretien annuel obligatoire, dépannage en urgence."
          primaryButtonText="Dépannage Urgent"
          gradientFrom="from-orange-500"
          gradientVia="via-red-500"
          gradientTo="to-red-600"
        />

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Nos Services Chauffage
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  De l'installation à la maintenance, nous vous accompagnons pour un confort thermique optimal
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <div 
                    key={index}
                    className="bg-muted/30 rounded-xl p-6 hover:shadow-elegant transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">{service.title}</h3>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Maintenance Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Contrat d'Entretien Annuel
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    L'entretien annuel de votre chaudière est <strong className="text-foreground">obligatoire par la loi</strong>. 
                    Au-delà de l'obligation, c'est un gage de sécurité et d'économies.
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    {[
                      "Vérification complète de l'appareil",
                      "Nettoyage du brûleur et du corps de chauffe",
                      "Contrôle des dispositifs de sécurité",
                      "Mesure des émissions (CO)",
                      "Attestation d'entretien fournie"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button asChild variant="gradient" size="lg">
                    <Link to="/contact">
                      Réserver mon Entretien
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  {maintenanceAdvantages.map((adv, index) => (
                    <div 
                      key={index}
                      className="bg-background rounded-xl p-6 shadow-soft"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                          <adv.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground">{adv.title}</h3>
                          <p className="text-muted-foreground text-sm">{adv.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brands Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Toutes Marques
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Nous intervenons sur toutes les marques de chaudières et pompes à chaleur
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {brands.map((brand, index) => (
                  <span 
                    key={index}
                    className="bg-muted/50 px-6 py-3 rounded-full font-medium text-foreground"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Besoin d'un Chauffagiste à {siteConfig.serviceArea.main} ?
            </h2>
            <p className="text-orange-100 mb-8 text-lg">
              Intervention rapide, devis gratuit et transparent
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg"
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

export default Chauffage;
