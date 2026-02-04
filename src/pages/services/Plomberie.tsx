import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import ServiceHero from "@/components/ServiceHero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Droplets, 
  ShowerHead, 
  Wrench, 
  Waves,
  CheckCircle,
  ArrowRight,
  Phone,
  Home,
  Sparkles
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/services/plomberie-hero.jpg";

const Plomberie = () => {
  const services = [
    {
      icon: ShowerHead,
      title: "Rénovation Salle de Bain",
      description: "Transformation complète de votre salle de bain : douche à l'italienne, baignoire, mobilier"
    },
    {
      icon: Home,
      title: "Douche PMR / Seniors",
      description: "Aménagement adapté pour personnes à mobilité réduite, sécurisé et confortable"
    },
    {
      icon: Droplets,
      title: "Adoucisseur d'Eau",
      description: "Installation d'adoucisseur pour protéger vos canalisations et équipements du calcaire"
    },
    {
      icon: Wrench,
      title: "Réparation & Dépannage",
      description: "Fuites, robinetterie, WC, chauffe-eau : intervention rapide sur tous problèmes"
    },
    {
      icon: Waves,
      title: "Débouchage Canalisation",
      description: "Débouchage professionnel de vos canalisations bouchées (évier, WC, douche)"
    },
    {
      icon: Sparkles,
      title: "Remplacement Robinetterie",
      description: "Installation de robinets, mitigeurs, douchettes de qualité"
    }
  ];

  const bathroomFeatures = [
    "Étude personnalisée de votre projet",
    "Plans et visualisation 3D",
    "Démolition et évacuation",
    "Plomberie et raccordements",
    "Pose carrelage et faïence",
    "Installation sanitaires et meubles",
    "Finitions soignées",
    "Garantie décennale"
  ];

  return (
    <>
      <Helmet>
        <title>Plomberie Sanitaire {siteConfig.serviceArea.main} | Salle de Bain, Adoucisseur, Dépannage | {siteConfig.businessName}</title>
        <meta name="description" content={`Plombier sanitaire à ${siteConfig.serviceArea.main}. Rénovation salle de bain, adoucisseur d'eau, débouchage, dépannage. Travail soigné, devis gratuit ☎ ${siteConfig.phone}`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        <ServiceHero
          backgroundImage={heroImage}
          icon={Droplets}
          iconLabel="Plomberie Sanitaire"
          title="Plomberie & Sanitaire"
          subtitle="Rénovation • Installation • Dépannage"
          description="De la rénovation complète de salle de bain au simple dépannage, nous réalisons tous vos travaux de plomberie avec soin."
          primaryButtonText="Urgence Plomberie"
          gradientFrom="from-secondary"
          gradientVia="via-primary"
          gradientTo="to-foreground"
        />

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Nos Prestations Plomberie
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Un service complet pour tous vos besoins en plomberie sanitaire
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <div 
                    key={index}
                    className="bg-muted/30 rounded-xl p-6 hover:shadow-elegant transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bathroom Renovation Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Rénovation Salle de Bain Complète
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    Transformez votre salle de bain en un espace moderne et fonctionnel. 
                    Nous gérons votre projet de A à Z, de la conception à la réalisation.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {bathroomFeatures.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button asChild variant="gradient" size="lg">
                    <Link to="/contact">
                      Étude Gratuite de Votre Projet
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
                
                {/* Placeholder for before/after images */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-[3/4] bg-gradient-to-br from-muted to-muted/70 rounded-xl flex items-center justify-center">
                    <div className="text-center p-4">
                      <p className="text-muted-foreground font-medium">Photo Avant</p>
                      <p className="text-muted-foreground/70 text-sm">À fournir</p>
                    </div>
                  </div>
                  <div className="aspect-[3/4] bg-gradient-to-br from-secondary/20 to-primary/20 rounded-xl flex items-center justify-center">
                    <div className="text-center p-4">
                      <p className="text-primary font-medium">Photo Après</p>
                      <p className="text-primary/70 text-sm">À fournir</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Adoucisseur Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 border border-primary/20">
                <div className="text-center mb-8">
                  <Waves className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Adoucisseur d'Eau
                  </h2>
                  <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    L'eau dans votre région peut être calcaire. Un adoucisseur protège 
                    vos installations et améliore votre confort au quotidien.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {[
                    { title: "Protection", desc: "Prolonge la durée de vie de vos équipements" },
                    { title: "Économies", desc: "Réduit la consommation de savon et détergents" },
                    { title: "Confort", desc: "Peau plus douce, linge plus souple" }
                  ].map((item, i) => (
                    <div key={i} className="text-center">
                      <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <Button asChild variant="gradient" size="lg">
                    <Link to="/contact">
                      Demander un Devis Adoucisseur
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-secondary to-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Un Projet de Plomberie ?
            </h2>
            <p className="text-primary-foreground/85 mb-8 text-lg">
              Contactez-nous pour un devis gratuit et personnalisé
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-foreground/95 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-primary-foreground text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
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

export default Plomberie;
