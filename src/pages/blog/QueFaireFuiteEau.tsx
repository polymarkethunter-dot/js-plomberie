import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { Link } from "react-router-dom";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Droplets,
  Thermometer,
  Search,
  Shield,
  Star,
  ArrowLeft,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import fuiteEau from "@/assets/blog/fuite-eau.jpg";
import robinetArret from "@/assets/blog/robinet-arret.jpg";
import degatEauxPlafond from "@/assets/blog/degat-eaux-plafond.jpg";
import assuranceDegatEaux from "@/assets/blog/assurance-degat-eaux.jpg";
import detectionFuite from "@/assets/blog/detection-fuite.jpg";

const QueFaireFuiteEau = () => {
  return (
    <>
      <Helmet>
        <title>Que faire en cas de fuite d'eau à Amiens ? Guide Complet 2026 | H2eau</title>
        <meta name="description" content="Fuite d'eau à Amiens ? Découvrez les premiers gestes à adopter et quand appeler votre plombier local H2eau. Guide complet pour Amiens, Longueau, Camon et la Somme." />
        <meta name="keywords" content="fuite eau Amiens, plombier Amiens, urgence fuite eau Somme, recherche fuite Amiens, dégât des eaux Amiens" />
        <link rel="canonical" href="https://h2eau-plomberie.fr/blog/que-faire-fuite-eau" />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Article */}
        <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={fuiteEau} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/60" />
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link 
                to="/blog" 
                className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au blog
              </Link>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground">
                  Conseils
                </span>
                <span className="text-primary-foreground/80 text-sm flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Janvier 2026
                </span>
                <span className="text-primary-foreground/80 text-sm flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  8 min de lecture
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-primary-foreground leading-tight">
                Que faire en cas de fuite d'eau à Amiens ? Guide Complet 2026
              </h1>
              
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                Une fuite d'eau dans votre logement à Amiens, Longueau ou Camon peut vite devenir un cauchemar. 
                Découvrez les premiers gestes à adopter et quand appeler votre plombier local H2eau.
              </p>
              
              <p className="text-primary-foreground/70 mt-4 text-sm">
                Zone : Amiens et Somme (80)
              </p>
            </motion.div>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              
              {/* Introduction */}
              <motion.div 
                className="prose prose-lg max-w-none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Les habitants d'Amiens et de la métropole amiénoise le savent : avec l'eau calcaire de la Somme 
                  et les variations climatiques de nos hivers picards, les fuites d'eau sont malheureusement fréquentes. 
                  Que vous viviez dans le quartier Saint-Leu, à Henriville, à Longueau ou à Camon, une fuite non traitée 
                  peut rapidement causer des dégâts considérables : inondation, moisissures, facture d'eau qui explose, 
                  voire dommages structurels dans votre maison amiénoise.
                </p>
                
                <div className="bg-muted/50 border-l-4 border-primary p-6 rounded-r-lg my-8">
                  <p className="text-foreground font-medium mb-0">
                    <strong>Giovanni Vicini</strong>, plombier expert basé Rue de l'Étoile à Amiens depuis 2023, 
                    partage son expertise pour vous aider à réagir efficacement face à une fuite d'eau dans la Somme.
                  </p>
                </div>
              </motion.div>

              {/* Section 1 - Réflexes immédiats */}
              <motion.section 
                className="mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Fuite d'eau à Amiens : Les réflexes immédiats
                  </h2>
                </div>

                {/* Image robinet arrêt */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={robinetArret} 
                    alt="Fermer le robinet d'arrêt d'eau en cas de fuite" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Le robinet d'arrêt : votre premier réflexe en cas de fuite
                  </p>
                </div>

                <div className="space-y-8">
                  {/* Réflexe 1 */}
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="text-xl font-bold text-card-foreground mb-4">
                      1. Coupez l'arrivée d'eau
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      C'est le <strong className="text-foreground">geste le plus important</strong> à effectuer en priorité, 
                      que vous soyez à Amiens centre, à Rivery, à Salouël ou dans n'importe quelle commune de la métropole.
                    </p>
                    
                    <h4 className="font-semibold text-foreground mb-3">Comment faire dans un logement amiénois ?</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">Maisons anciennes</strong> (Saint-Leu, Saint-Maurice) : souvent en cave ou près du compteur</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">Appartements Amiens</strong> : sous l'évier de cuisine ou dans la salle de bain</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <span><strong className="text-foreground">Pavillons Longueau/Camon</strong> : parfois à l'extérieur, près du compteur Véolia</span>
                      </li>
                    </ul>
                    
                    <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 mt-4">
                      <p className="text-sm text-foreground">
                        <strong>💡 Spécificité locale Amiens</strong> : Si vous êtes locataire dans un immeuble amiénois 
                        (nombreux dans le centre-ville), le robinet d'arrêt général peut être dans les parties communes. 
                        Prévenez immédiatement votre syndic ou votre bailleur.
                      </p>
                    </div>
                  </div>

                  {/* Réflexe 2 */}
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="text-xl font-bold text-card-foreground mb-4">
                      2. Coupez l'électricité si l'eau se propage
                    </h3>
                    <p className="text-muted-foreground">
                      Si l'eau se propage près de prises électriques ou atteint votre tableau, 
                      <strong className="text-foreground"> coupez immédiatement le disjoncteur</strong>. 
                      Dans les vieilles maisons du centre d'Amiens, l'installation électrique peut être ancienne : 
                      soyez particulièrement vigilant.
                    </p>
                  </div>

                  {/* Réflexe 3 */}
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="text-xl font-bold text-card-foreground mb-4">
                      3. Protégez vos biens et prévenez vos voisins
                    </h3>
                    <p className="text-muted-foreground">
                      À Amiens, de nombreux logements sont en immeubles (quartiers Henriville, Saint-Acheul, Vallée des Vignes). 
                      Si vous habitez en étage, <strong className="text-foreground">prévenez rapidement vos voisins du dessous</strong> pour qu'ils protègent leurs biens.
                    </p>
                  </div>
                </div>

                {/* CTA Urgence */}
                <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 mt-8">
                  <p className="text-foreground font-semibold text-lg mb-4">
                    📞 Besoin d'un plombier d'urgence à Amiens ?
                  </p>
                  <p className="text-muted-foreground mb-4">
                    H2eau Plomberie intervient rapidement sur Amiens et toute la métropole.
                  </p>
                  <Button asChild size="lg" variant="destructive">
                    <a href="tel:+33745185282" className="inline-flex items-center gap-2">
                      <Phone className="w-5 h-5" />
                      Appeler le 07 45 18 52 82
                    </a>
                  </Button>
                </div>
              </motion.section>

              {/* Section 2 - Types de fuites */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Search className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Types de fuites fréquentes à Amiens
                  </h2>
                </div>

                {/* Eau calcaire */}
                <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <Droplets className="w-6 h-6 text-secondary" />
                    Pourquoi l'eau calcaire d'Amiens aggrave les fuites ?
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    <strong className="text-foreground">La Somme est connue pour son eau très calcaire</strong> (dureté moyenne : 25-35°f). 
                    À Amiens, Longueau, Camon et dans toute la métropole, ce calcaire accélère l'usure de vos installations :
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      "Entartrage des chauffe-eau (problème n°1)",
                      "Corrosion prématurée des robinets",
                      "Obstruction progressive des canalisations",
                      "Joints de robinetterie qui lâchent"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Fuites visibles */}
                <h3 className="text-xl font-bold text-foreground mb-4">Fuites visibles courantes</h3>
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {[
                    { title: "Sous l'évier", desc: "Joint de siphon défectueux, flexible percé par le calcaire" },
                    { title: "Chauffe-eau", desc: "Souffrent du calcaire amiénois - intervention fréquente" },
                    { title: "Toilettes", desc: "WC qui coule = jusqu'à 600L/jour perdus" }
                  ].map((item, i) => (
                    <div key={i} className="bg-card border border-border rounded-xl p-5">
                      <h4 className="font-bold text-card-foreground mb-2">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Image dégât des eaux */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={degatEauxPlafond} 
                    alt="Tache d'humidité au plafond causée par une fuite d'eau cachée" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Les taches d'humidité au plafond : signe d'une fuite cachée
                  </p>
                </div>

                {/* Fuites cachées */}
                <div className="bg-muted/50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    Les fuites cachées : le fléau des maisons amiénoises
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Les quartiers historiques d'Amiens (Saint-Leu, Henriville, Saint-Jacques) comptent de nombreuses 
                    maisons anciennes avec des canalisations vieillissantes. Les fuites cachées y sont fréquentes.
                  </p>
                  
                  <h4 className="font-semibold text-foreground mb-3">Comment détecter une fuite cachée ?</h4>
                  <ul className="space-y-2">
                    {[
                      "Votre facture Véolia augmente sans raison",
                      "Vous entendez un bruit d'eau même la nuit",
                      "Des taches d'humidité apparaissent",
                      "Votre compteur d'eau tourne même tout fermé"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="bg-card border border-border rounded-lg p-4 mt-4">
                    <p className="text-sm text-foreground">
                      <strong>⚠️ Test du compteur pour les Amiénois</strong> : Fermez tous les robinets, notez l'index de votre 
                      compteur Véolia. Attendez 2h sans utiliser d'eau. Si le compteur a bougé, vous avez une fuite cachée.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Section 3 - Quand appeler */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Quand appeler H2eau pour une fuite ?
                  </h2>
                </div>

                <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Appelez immédiatement H2eau au 07 45 18 52 82 si :
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "La fuite inonde votre logement à Amiens",
                      "Vous ne trouvez pas le robinet d'arrêt",
                      "La fuite provient d'un mur ou du plafond",
                      "Votre chauffe-eau fuit abondamment",
                      "Vous suspectez une fuite de gaz"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Zone d'intervention */}
                <div className="bg-card border border-border rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-card-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Zone d'intervention H2eau Plomberie
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Amiens (tous quartiers)",
                      "Longueau",
                      "Camon",
                      "Rivery",
                      "Salouël",
                      "Corbie",
                      "Dury",
                      "Boves",
                      "Glisy",
                      "Toute la Somme (80)"
                    ].map((zone, i) => (
                      <span key={i} className="px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full font-medium">
                        ✅ {zone}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image détection fuite */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={detectionFuite} 
                    alt="Technicien H2eau utilisant une caméra thermique pour détecter une fuite" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Détection de fuite par caméra thermique : précis et sans casse
                  </p>
                </div>

                {/* Spécialité détection */}
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Recherche de fuite enterrée : La spécialité H2eau
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    H2eau Plomberie est <strong className="text-foreground">spécialisé dans la détection de fuite non destructive</strong> sur Amiens et la Somme.
                  </p>
                  
                  <h4 className="font-semibold text-foreground mb-3">Technologies professionnelles :</h4>
                  <div className="grid md:grid-cols-2 gap-3 mb-4">
                    {[
                      { icon: Thermometer, text: "Caméra thermique" },
                      { icon: Droplets, text: "Gaz traceur" },
                      { icon: Search, text: "Écoute électro-acoustique" },
                      { icon: Search, text: "Inspection vidéo" }
                    ].map((tech, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <tech.icon className="w-5 h-5 text-primary" />
                        {tech.text}
                      </div>
                    ))}
                  </div>

                  <h4 className="font-semibold text-foreground mb-3">Avantages :</h4>
                  <ul className="space-y-2">
                    {[
                      "Pas de démolition de votre carrelage ou murs",
                      "Économie de milliers d'euros vs recherche \"à l'aveugle\"",
                      "Rapport officiel fourni pour votre assurance",
                      "Intervention rapide sur toute la métropole"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.section>

              {/* Section 4 - Assurance */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Fuite d'eau : Qui paie ? Assurance et démarches
                  </h2>
                </div>

                {/* Image assurance */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={assuranceDegatEaux} 
                    alt="Documents d'assurance pour déclaration de dégât des eaux" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Déclarez votre sinistre dans les 5 jours pour être indemnisé
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-card-foreground mb-4">
                    Ce qui est pris en charge à Amiens :
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Frais de recherche de fuite (avec rapport H2eau)",
                      "Réparation de la fuite par votre plombier",
                      "Séchage et remise en état",
                      "Dommages aux voisins (si immeuble)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">
                    <strong className="text-foreground">Franchise habituelle</strong> : 150 à 500 € selon votre contrat
                  </p>
                </div>

                <div className="bg-muted/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Démarches dégât des eaux à Amiens
                  </h3>
                  <ol className="space-y-3">
                    {[
                      "Prévenez votre assurance dans les 5 jours (délai légal)",
                      "Faites intervenir H2eau Plomberie pour constat + réparation",
                      "Demandez un rapport de recherche de fuite",
                      "Prenez des photos des dégâts",
                      "Conservez toutes les factures"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.section>

              {/* Section 5 - Prévention */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-secondary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Prévenir les fuites : Conseils spécial eau calcaire
                  </h2>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    L'adoucisseur d'eau : L'investissement malin à Amiens
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Avec la dureté de l'eau dans la Somme (25-35°f), installer un adoucisseur protège toutes vos installations :
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      "Votre chauffe-eau dure 2x plus longtemps",
                      "Vos robinets ne s'entartrent plus",
                      "Votre chaudière consomme moins",
                      "Moins de fuites liées au calcaire"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold text-card-foreground mb-4">
                    Entretien annuel recommandé
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Tous les ans :</h4>
                      <ul className="space-y-2">
                        {[
                          "Entretien chaudière (obligatoire)",
                          "Vidange chauffe-eau",
                          "Vérification joints robinetterie"
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Tous les 5 ans :</h4>
                      <ul className="space-y-2">
                        {[
                          "Contrôle général plomberie",
                          "Remplacement flexibles",
                          "Détartrage circuit chauffage"
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Checklist */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  ✅ Checklist : Fuite d'eau - Les bons réflexes
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-bold text-card-foreground mb-4">Fuite visible</h3>
                    <ul className="space-y-2">
                      {[
                        "Couper l'eau (robinet général)",
                        "Couper l'électricité si nécessaire",
                        "Protéger vos biens",
                        "Prévenir les voisins",
                        "Prendre des photos",
                        "Appeler H2eau : 07 45 18 52 82",
                        "Déclarer à l'assurance (5 jours)"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-bold text-card-foreground mb-4">Fuite cachée suspectée</h3>
                    <ul className="space-y-2">
                      {[
                        "Vérifier le compteur Véolia",
                        "Surveiller la facture d'eau",
                        "Inspecter murs et plafonds",
                        "Appeler H2eau pour détection",
                        "Demander un rapport assurance"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.section>

              {/* Author box */}
              <motion.div 
                className="mt-16 bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-2xl p-6 md:p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">Note 5/5</span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-2">
                  H2eau Plomberie : Votre plombier de confiance à Amiens
                </h3>
                <p className="text-muted-foreground mb-4">
                  Entreprise locale basée au cœur d'Amiens (71 Rue de l'Étoile, 80090)
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {[
                    "Plombier local amiénois",
                    "Intervention rapide métropole",
                    "Spécialiste recherche de fuite",
                    "Tarifs transparents",
                    "Rapport pour assurance",
                    "Clients satisfaits"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground border-t border-border pt-4">
                  <strong>Article rédigé par Giovanni Vicini</strong> — Plombier chauffagiste à Amiens - Spécialiste recherche de fuite non destructive<br />
                  SASU H2eau Plomberie - SIRET 950 780 981 00011 - Capital 8 000 € — Dernière mise à jour : Janvier 2026
                </p>
              </motion.div>

            </div>
          </div>
        </article>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Fuite d'eau à Amiens ? Contactez H2eau maintenant
              </h2>
              <p className="text-primary-foreground/90 mb-8">
                Intervention rapide sur Amiens et toute la Somme (80)
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button asChild size="lg" variant="secondary" className="shadow-lg">
                  <a href="tel:+33745185282" className="inline-flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    07 45 18 52 82
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Demander un devis
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  71 Rue de l'Étoile, 80090 Amiens
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Lun-Ven : 8h - 18h
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-foreground mb-6">
                📚 Articles conseils plomberie Amiens
              </h2>
              <div className="grid gap-3">
                {[
                  { title: "Comment purger vos radiateurs avant l'hiver ?", slug: "purger-radiateurs-hiver" },
                  { title: "Pourquoi installer un adoucisseur d'eau à Amiens ?", slug: "adoucisseur-eau-amiens" },
                  { title: "Les signes qu'il faut remplacer votre chaudière", slug: "remplacer-chaudiere-signes" },
                  { title: "Recherche de fuite : la technologie sans casse", slug: "detection-fuite-non-destructive" }
                ].map((article, i) => (
                  <Link 
                    key={i}
                    to={`/blog/${article.slug}`}
                    className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-foreground group-hover:text-primary transition-colors">
                      {article.title}
                    </span>
                  </Link>
                ))}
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

export default QueFaireFuiteEau;
