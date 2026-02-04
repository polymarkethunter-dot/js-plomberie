import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

const serviceTypes = [
  { value: "urgence-fuite", label: "Urgence - Fuite d'eau" },
  { value: "urgence-chaudiere", label: "Urgence - Panne chaudière" },
  { value: "recherche-fuite", label: "Recherche de fuite enterrée" },
  { value: "renovation-sdb", label: "Rénovation salle de bain" },
  { value: "chauffage", label: "Installation chauffage/PAC" },
  { value: "entretien", label: "Entretien annuel" },
  { value: "vmc", label: "VMC & Ventilation" },
  { value: "autre", label: "Autre demande" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    serviceType: "",
    message: "",
    consent: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast({
        title: "Consentement requis",
        description: "Veuillez accepter la politique de confidentialité.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Demande envoyée !",
      description: "Nous vous recontactons dans les 2 heures ouvrées.",
    });
    
    setFormData({
      name: "",
      phone: "",
      email: "",
      city: "",
      serviceType: "",
      message: "",
      consent: false,
    });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Demandez votre <span className="gradient-text">Devis Gratuit</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Réponse garantie sous 2 heures ouvrées
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-xl font-semibold mb-6 text-foreground">Contactez-nous directement</h3>
              
              <div className="space-y-4">
                <motion.a
                  href={`tel:${siteConfig.phoneInternational}`}
                  className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-foreground">{siteConfig.phone}</p>
                    <p className="text-sm text-muted-foreground">Appel direct</p>
                  </div>
                </motion.a>

                <motion.a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{siteConfig.email}</p>
                    <p className="text-sm text-muted-foreground">Email</p>
                  </div>
                </motion.a>

                <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{siteConfig.address.street}</p>
                    <p className="text-sm text-muted-foreground">{siteConfig.address.postalCode} {siteConfig.address.city}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Lundi - Vendredi</p>
                    <p className="text-sm text-muted-foreground">8h00 - 18h00</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">Nom *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">Téléphone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="06 XX XX XX XX"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="votre@email.fr"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city" className="text-foreground">Ville / Code postal *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Votre ville"
                    required
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="serviceType" className="text-foreground">Type de demande *</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un service" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="message" className="text-foreground">Description du projet *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre problème ou votre projet..."
                    rows={4}
                    required
                  />
                </div>

                <div className="md:col-span-2 flex items-start gap-3">
                  <Checkbox
                    id="consent"
                    checked={formData.consent}
                    onCheckedChange={(checked) => setFormData({ ...formData, consent: checked as boolean })}
                  />
                  <Label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    J'accepte que mes données soient utilisées pour traiter ma demande conformément à la{" "}
                    <a href="/politique-confidentialite" className="text-primary hover:underline">
                      politique de confidentialité
                    </a>
                    .
                  </Label>
                </div>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full mt-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Envoyer ma demande
                    </>
                  )}
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
