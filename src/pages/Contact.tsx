import { Helmet } from "react-helmet-async";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  Upload,
  CheckCircle
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    ville: "",
    type: "",
    message: "",
    rgpd: false
  });

  const serviceTypes = [
    "Urgence - Fuite d'eau",
    "Urgence - Panne chaudière",
    "Recherche de fuite enterrée",
    "Rénovation salle de bain",
    "Installation chauffage/PAC",
    "Entretien annuel",
    "VMC",
    "Autre"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.rgpd) {
      toast({
        title: "Erreur",
        description: "Veuillez accepter la politique de confidentialité",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Demande envoyée !",
      description: "Nous vous recontactons dans les 2 heures ouvrées.",
    });
    
    setFormData({
      nom: "",
      prenom: "",
      telephone: "",
      email: "",
      ville: "",
      type: "",
      message: "",
      rgpd: false
    });
    
    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>Contact & Devis Gratuit | {siteConfig.businessName} {siteConfig.serviceArea.main} | {siteConfig.phone}</title>
        <meta name="description" content={`Contactez ${siteConfig.businessName} à ${siteConfig.serviceArea.main}. Devis gratuit sous 2h. Formulaire de contact, téléphone, adresse.`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-[hsl(217,91%,35%)] py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Contactez-Nous
              </h1>
              <p className="text-xl text-primary-foreground/80">
                Devis gratuit et réponse sous 2 heures ouvrées
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-12">
                {/* Contact Info */}
                <div className="lg:col-span-1 space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Nos Coordonnées</h2>
                  
                  <a 
                    href={`tel:${siteConfig.phoneInternational}`}
                    className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Téléphone</p>
                      <p className="text-primary font-bold text-lg">{siteConfig.phone}</p>
                    </div>
                  </a>
                  
                  <a 
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Email</p>
                      <p className="text-muted-foreground">{siteConfig.email}</p>
                    </div>
                  </a>
                  
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Adresse</p>
                      <p className="text-muted-foreground">{siteConfig.address.street}<br />{siteConfig.address.postalCode} {siteConfig.address.city}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Horaires</p>
                      <p className="text-muted-foreground">Lundi - Vendredi<br />8h00 - 18h00</p>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="aspect-video rounded-xl overflow-hidden bg-muted">
                    <iframe
                      src={siteConfig.googleMaps.embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Localisation ${siteConfig.businessName}`}
                    />
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card">
                    <h2 className="text-2xl font-bold mb-6">Demande de Devis</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Nom *</label>
                          <Input
                            required
                            value={formData.nom}
                            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                            placeholder="Votre nom"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Prénom</label>
                          <Input
                            value={formData.prenom}
                            onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                            placeholder="Votre prénom"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Téléphone *</label>
                          <Input
                            required
                            type="tel"
                            value={formData.telephone}
                            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                            placeholder="06 XX XX XX XX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Email *</label>
                          <Input
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="votre@email.fr"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Ville / Code Postal *</label>
                          <Input
                            required
                            value={formData.ville}
                            onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                            placeholder="Votre ville"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Type de demande *</label>
                          <select
                            required
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="w-full h-10 px-3 rounded-md border border-input bg-muted text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                          >
                            <option value="">Sélectionnez...</option>
                            {serviceTypes.map((type) => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Description du projet *</label>
                        <Textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Décrivez votre besoin en quelques mots..."
                          rows={5}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Photo (optionnel)</label>
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer bg-muted/50">
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground text-sm">
                            Cliquez ou glissez une photo ici
                          </p>
                          <p className="text-muted-foreground text-xs mt-1">
                            Max 5 Mo - JPG, PNG
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="rgpd"
                          checked={formData.rgpd}
                          onCheckedChange={(checked) => 
                            setFormData({ ...formData, rgpd: checked as boolean })
                          }
                        />
                        <label htmlFor="rgpd" className="text-sm text-muted-foreground">
                          J'accepte que mes données soient utilisées pour traiter ma demande 
                          conformément à la <a href="/politique-confidentialite" className="text-primary hover:underline">politique de confidentialité</a>. *
                        </label>
                      </div>

                      <Button 
                        type="submit" 
                        variant="gradient" 
                        size="lg"
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>Envoi en cours...</>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Envoyer ma Demande
                          </>
                        )}
                      </Button>
                    </form>

                    <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span>Réponse garantie sous 2 heures ouvrées</span>
                    </div>
                  </div>
                </div>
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

export default Contact;
