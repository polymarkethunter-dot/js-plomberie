import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Info, Phone } from "lucide-react";

const Tarifs = () => {
  const pricingCategories = [
    {
      title: "Déplacement",
      items: [
        { service: "Déplacement Amiens intra-muros", price: "À définir", note: "" },
        { service: "Déplacement hors Amiens", price: "À définir", note: "Selon distance" }
      ]
    },
    {
      title: "Main d'œuvre",
      items: [
        { service: "Tarif horaire", price: "À définir", note: "/heure" },
        { service: "Tarif horaire urgence", price: "À définir", note: "Soir, week-end" }
      ]
    },
    {
      title: "Recherche de Fuite",
      items: [
        { service: "Recherche de fuite simple", price: "À partir de XXX€", note: "" },
        { service: "Recherche fuite enterrée", price: "Sur devis", note: "Selon complexité" },
        { service: "Rapport pour assurance", price: "Inclus", note: "" }
      ]
    },
    {
      title: "Entretien Chauffage",
      items: [
        { service: "Entretien chaudière gaz", price: "À définir", note: "/an" },
        { service: "Entretien pompe à chaleur", price: "À définir", note: "/an" },
        { service: "Désembouage radiateurs", price: "Sur devis", note: "Selon installation" }
      ]
    },
    {
      title: "Plomberie",
      items: [
        { service: "Débouchage canalisation", price: "À partir de XXX€", note: "" },
        { service: "Remplacement robinet", price: "À partir de XXX€", note: "Hors fourniture" },
        { service: "Installation WC", price: "Sur devis", note: "" }
      ]
    }
  ];

  const guarantees = [
    "Devis gratuit et détaillé avant intervention",
    "Pas de surprise sur la facture finale",
    "Paiement par CB, chèque ou virement",
    "Facture conforme pour assurance"
  ];

  return (
    <>
      <Helmet>
        <title>Tarifs Plomberie Chauffage Amiens | Devis Gratuit | H2eau</title>
        <meta name="description" content="Consultez nos tarifs plomberie et chauffage à Amiens. Transparence totale, devis gratuit. Déplacement, main d'œuvre, forfaits entretien. ☎ 07 45 18 52 82" />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-[hsl(217,91%,35%)] py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Nos Tarifs
              </h1>
              <p className="text-xl text-primary-foreground/80 mb-8">
                Transparence totale sur nos prix. Devis gratuit et détaillé avant toute intervention.
              </p>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-primary-foreground">
                <Info className="w-5 h-5" />
                <span>Les tarifs ci-dessous sont donnés à titre indicatif</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Tables */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              {pricingCategories.map((category, index) => (
                <div 
                  key={index}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-card"
                >
                  <div className="bg-primary text-primary-foreground px-6 py-4">
                    <h2 className="text-xl font-bold">{category.title}</h2>
                  </div>
                  <div className="divide-y divide-border">
                    {category.items.map((item, i) => (
                      <div 
                        key={i}
                        className="px-6 py-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-medium text-foreground">{item.service}</p>
                          {item.note && (
                            <p className="text-sm text-muted-foreground">{item.note}</p>
                          )}
                        </div>
                        <span className="font-bold text-primary whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                Nos Engagements Tarifaires
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {guarantees.map((guarantee, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-xl p-6 flex items-center gap-4 shadow-soft"
                  >
                    <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
                    <p className="font-medium text-foreground">{guarantee}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Note Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-amber-800 mb-2">Important</h3>
                    <p className="text-amber-700">
                      Les tarifs affichés sont indicatifs et peuvent varier selon la complexité 
                      de l'intervention, les pièces nécessaires et les conditions d'accès. 
                      Un devis précis vous sera toujours remis avant le début des travaux.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-[hsl(217,91%,35%)]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Besoin d'un Devis Précis ?
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Contactez-nous pour un devis gratuit et personnalisé
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+33745185282"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                07 45 18 52 82
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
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

export default Tarifs;
