import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import ServiceHero from "@/components/ServiceHero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Search, 
  Thermometer, 
  Wind, 
  Ear, 
  Video, 
  CheckCircle, 
  ArrowRight,
  FileText,
  Clock,
  Banknote,
  Phone
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/services/recherche-fuite-hero.jpg";

const RechercheFuite = () => {
  const technologies = [
    {
      icon: Thermometer,
      title: "Caméra Thermique",
      description: "Visualisation des différences de température pour détecter les fuites cachées dans les murs ou sols"
    },
    {
      icon: Wind,
      title: "Gaz Traceur",
      description: "Injection d'azote ou d'hydrogène pour localiser avec précision les fuites sur canalisations enterrées"
    },
    {
      icon: Ear,
      title: "Écoute Électro-acoustique",
      description: "Microphones ultra-sensibles pour détecter le bruit de l'eau s'échappant sous pression"
    },
    {
      icon: Video,
      title: "Inspection Vidéo",
      description: "Caméra endoscopique pour inspecter l'intérieur des canalisations et identifier les obstructions"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Diagnostic Complet",
      description: "Analyse de la situation, relevé des compteurs, identification des zones suspectes"
    },
    {
      number: "02",
      title: "Localisation Précise",
      description: "Utilisation des technologies adaptées pour pinpoint la fuite au centimètre près"
    },
    {
      number: "03",
      title: "Réparation Ciblée",
      description: "Intervention minimale, pas de casse inutile, réparation durable"
    },
    {
      number: "04",
      title: "Rapport Détaillé",
      description: "Document complet pour votre assurance avec photos et constats"
    }
  ];

  const advantages = [
    {
      icon: Banknote,
      title: "Économies",
      description: "Évitez les travaux de démolition coûteux et inutiles"
    },
    {
      icon: Clock,
      title: "Rapidité",
      description: "Intervention en quelques heures, pas en plusieurs jours"
    },
    {
      icon: FileText,
      title: "Assurance",
      description: "Rapport professionnel pour remboursement par votre assurance"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Recherche de Fuite Enterrée {siteConfig.serviceArea.main} | Détection Sans Destruction | {siteConfig.businessName}</title>
        <meta name="description" content={`Recherche de fuite non destructive à ${siteConfig.serviceArea.main}. Caméra thermique, gaz traceur, écoute acoustique. Localisation précise sans casser. Devis gratuit ☎ ${siteConfig.phone}`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        <ServiceHero
          backgroundImage={heroImage}
          icon={Search}
          iconLabel="Spécialité Détection"
          title="Recherche de Fuite Enterrée"
          subtitle="Sans Destruction"
          description="Détection précise grâce à la technologie. Pas de casse inutile, pas de mauvaise surprise sur votre facture."
          primaryButtonText="Urgence Fuite"
          gradientFrom="from-primary"
          gradientVia="via-primary"
          gradientTo="to-foreground"
        />

        {/* Problem Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                Vous Suspectez une Fuite ?
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-700 mb-4">Les Signes d'Alerte</h3>
                  <ul className="space-y-3">
                    {[
                      "Facture d'eau anormalement élevée",
                      "Compteur qui tourne même robinets fermés",
                      "Traces d'humidité sur les murs ou sols",
                      "Baisse de pression inexpliquée",
                      "Zones toujours humides dans le jardin"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-red-700">
                        <span className="text-red-500 mt-1">⚠️</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-700 mb-4">Notre Solution</h3>
                  <ul className="space-y-3">
                    {[
                      "Détection sans aucune casse",
                      "Localisation au centimètre près",
                      "Intervention rapide (souvent le jour même)",
                      "Rapport pour votre assurance",
                      "Réparation incluse si souhaitée"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-green-700">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Technologies de Pointe
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Nous utilisons les équipements les plus avancés pour une détection précise et non invasive
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {technologies.map((tech, index) => (
                  <div 
                    key={index}
                    className="bg-background rounded-xl p-6 shadow-soft hover:shadow-elegant transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <tech.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">{tech.title}</h3>
                        <p className="text-muted-foreground">{tech.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Notre Processus en 4 Étapes
                </h2>
                <p className="text-muted-foreground text-lg">
                  Une méthode éprouvée pour résoudre votre problème efficacement
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="text-5xl font-bold text-primary/20 mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-foreground text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Pourquoi Choisir la Détection Non Destructive ?
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {advantages.map((adv, index) => (
                  <div 
                    key={index}
                    className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  >
                    <div className="w-16 h-16 bg-primary-foreground/15 rounded-full flex items-center justify-center mx-auto mb-4">
                      <adv.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{adv.title}</h3>
                    <p className="text-primary-foreground/85">{adv.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Détectez Votre Fuite Dès Aujourd'hui
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Intervention rapide sur {siteConfig.serviceArea.main} et ses environs. Devis gratuit et sans engagement.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="emergency" size="xl">
                  <a href={`tel:${siteConfig.phoneInternational}`}>
                    <Phone className="w-5 h-5 mr-2" />
                    {siteConfig.phone}
                  </a>
                </Button>
                <Button asChild variant="gradient" size="xl">
                  <Link to="/contact">
                    Demander un Devis Gratuit
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default RechercheFuite;
