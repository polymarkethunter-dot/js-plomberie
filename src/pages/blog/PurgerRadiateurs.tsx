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
  Flame,
  Thermometer,
  Wrench,
  Shield,
  Star,
  ArrowLeft,
  Calendar,
  Euro
} from "lucide-react";
import { Button } from "@/components/ui/button";
import purgerRadiateur from "@/assets/blog/purger-radiateur.jpg";
import purgeRadiateurCle from "@/assets/blog/purge-radiateur-cle.jpg";
import pressionChaudiere from "@/assets/blog/pression-chaudiere.jpg";
import desembouage from "@/assets/blog/desembouage.jpg";

const PurgerRadiateurs = () => {
  return (
    <>
      <Helmet>
        <title>Comment purger vos radiateurs avant l'hiver à Amiens ? Guide 2026 | H2eau</title>
        <meta name="description" content="Purger vos radiateurs à Amiens : guide complet étape par étape. Économisez jusqu'à 12% sur votre chauffage dans la Somme. Conseils de votre plombier local H2eau." />
        <meta name="keywords" content="purger radiateur Amiens, chauffagiste Amiens, entretien chauffage Somme, désembouage radiateur, plombier chauffagiste Amiens" />
        <link rel="canonical" href="https://h2eau-plomberie.fr/blog/purger-radiateurs-hiver" />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Article */}
        <section className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-orange-600/90 py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={purgerRadiateur} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-600/80 to-orange-600/60" />
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link 
                to="/blog" 
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au blog
              </Link>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-orange-600">
                  Tutoriel
                </span>
                <span className="text-white/80 text-sm flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Janvier 2026
                </span>
                <span className="text-white/80 text-sm flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  7 min de lecture
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                Comment purger vos radiateurs avant l'hiver à Amiens ?
              </h1>
              
              <p className="text-xl text-white/90 leading-relaxed">
                Avec les hivers picards rigoureux, des radiateurs performants sont essentiels à Amiens. 
                Découvrez comment purger vos radiateurs vous-même et économiser jusqu'à 12% sur votre facture de chauffage.
              </p>
              
              <p className="text-white/70 mt-4 text-sm">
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
                  L'hiver dans la Somme peut être rude, et les habitants d'Amiens, Longueau, Camon ou Rivery le savent bien : 
                  un système de chauffage performant est indispensable de novembre à mars. Si vous constatez que vos radiateurs 
                  chauffent mal, font du bruit, ou que certaines zones restent froides alors que votre chaudière tourne à plein régime, 
                  il est temps de les purger.
                </p>
                
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg my-8">
                  <p className="text-foreground font-medium mb-0">
                    <strong>Giovanni Vicini</strong>, plombier chauffagiste expert basé Rue de l'Étoile à Amiens, 
                    vous explique comment purger efficacement vos radiateurs avant l'hiver picard.
                  </p>
                </div>
              </motion.div>

              {/* Section 1 - Pourquoi purger */}
              <motion.section 
                className="mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <Flame className="w-6 h-6 text-orange-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Pourquoi purger vos radiateurs à Amiens ?
                  </h2>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-card-foreground mb-4">
                    Le problème de l'air dans le circuit de chauffage
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Avec l'eau calcaire de la Somme (dureté 25-35°f à Amiens), vos installations de chauffage subissent une usure accélérée. 
                    De l'air s'accumule naturellement dans vos radiateurs au fil des mois.
                  </p>
                  
                  <h4 className="font-semibold text-foreground mb-3">D'où vient cet air ?</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    {[
                      "Remplissage du circuit après travaux",
                      "Micro-fuites qui aspirent de l'air",
                      "Dégagement naturel : l'eau chaude libère de l'oxygène",
                      "Eau calcaire d'Amiens : favorise les micro-bulles"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Conséquences */}
                <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Si vous ne purgez pas vos radiateurs :
                  </h3>
                  <ul className="space-y-3">
                    {[
                      { text: "Chauffage inégal : le haut du radiateur reste froid", icon: "❌" },
                      { text: "Surconsommation d'énergie : chaudière qui tourne plus", icon: "❌" },
                      { text: "Facture de gaz gonflée : jusqu'à 12% de surconsommation", icon: "❌" },
                      { text: "Bruit de gargouillis dans les radiateurs", icon: "❌" },
                      { text: "Usure prématurée de la chaudière", icon: "❌" }
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <span className="shrink-0">{item.icon}</span>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="bg-card border border-border rounded-lg p-4 mt-4">
                    <p className="text-sm text-foreground">
                      <strong>💡 Calcul pour Amiens</strong> : Si vous chauffez un appartement de 70m² avec une facture annuelle de 1 200€, 
                      purger vos radiateurs peut vous faire économiser environ <strong className="text-orange-600">144€ par an</strong> !
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Section 2 - Quand purger */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Quand purger vos radiateurs dans la Somme ?
                  </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                    <div className="text-green-600 font-bold mb-2">✅ IDÉAL</div>
                    <h4 className="font-bold text-foreground mb-2">Fin septembre - Début octobre</h4>
                    <p className="text-sm text-muted-foreground">Avant la remise en route du chauffage et les premiers froids picards</p>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">
                    <div className="text-yellow-600 font-bold mb-2">⚠️ POSSIBLE</div>
                    <h4 className="font-bold text-foreground mb-2">Mi-octobre - Novembre</h4>
                    <p className="text-sm text-muted-foreground">Les premiers froids arrivent, nécessite d'éteindre la chaudière</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                    <div className="text-red-600 font-bold mb-2">❌ À ÉVITER</div>
                    <h4 className="font-bold text-foreground mb-2">En plein hiver</h4>
                    <p className="text-sm text-muted-foreground">Maison qui refroidit, circuit sous pression, eau brûlante</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Fréquence de purge recommandée</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-card border border-border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Logement neuf</h4>
                      <p className="text-sm text-muted-foreground">Longueau, Camon, Rivery</p>
                      <p className="text-primary font-medium mt-2">1 fois par an avant l'hiver</p>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">Logement ancien</h4>
                      <p className="text-sm text-muted-foreground">Saint-Leu, Henriville, centre Amiens</p>
                      <p className="text-primary font-medium mt-2">2 fois par an (septembre + février)</p>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Section 3 - Matériel */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Le matériel nécessaire
                  </h2>
                </div>

                {/* Image clé de purge */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={purgeRadiateurCle} 
                    alt="Utilisation d'une clé de purge sur un radiateur" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    La purge se fait avec une clé spéciale ou un tournevis plat
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: "Clé de purge", desc: "Ou tournevis plat", price: "2-5€", where: "Leroy Merlin Amiens, Mr Bricolage Longueau" },
                    { name: "Récipient plat", desc: "Bassine, tupperware", price: "-", where: "Chez vous" },
                    { name: "Chiffons / serpillières", desc: "Protection du sol", price: "-", where: "Chez vous" },
                    { name: "Gants de protection", desc: "Recommandé", price: "3-5€", where: "Grande surface" }
                  ].map((item, i) => (
                    <div key={i} className="bg-card border border-border rounded-xl p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-card-foreground">{item.name}</h4>
                        {item.price !== "-" && (
                          <span className="text-sm text-primary font-medium">{item.price}</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{item.desc}</p>
                      <p className="text-xs text-muted-foreground italic">{item.where}</p>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Section 4 - Guide étape par étape */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Guide étape par étape
                  </h2>
                </div>

                {/* Étape 1 */}
                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">1</span>
                    <h3 className="text-xl font-bold text-card-foreground">Préparation du système</h3>
                  </div>
                  
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span><strong className="text-foreground">Éteignez votre chaudière</strong> complètement via l'interrupteur</span>
                    </li>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span><strong className="text-foreground">Attendez 30 minutes</strong> que l'eau refroidisse</span>
                    </li>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span><strong className="text-foreground">Vérifiez la pression</strong> sur le manomètre (1-1.5 bar idéal)</span>
                    </li>
                  </ul>
                  
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mt-4">
                    <p className="text-sm text-foreground">
                      ⚠️ <strong>Ne JAMAIS purger avec la chaudière allumée</strong> - Risque de brûlure !
                    </p>
                  </div>
                </div>

                {/* Image pression */}
                <div className="rounded-xl overflow-hidden mb-6">
                  <img 
                    src={pressionChaudiere} 
                    alt="Manomètre de chaudière indiquant la pression du circuit" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Vérifiez que la pression est entre 1 et 1.5 bar avant de commencer
                  </p>
                </div>

                {/* Étape 2 */}
                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">2</span>
                    <h3 className="text-xl font-bold text-card-foreground">Ordre de purge (crucial !)</h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">
                    L'ordre compte énormément pour une purge efficace :
                  </p>
                  
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">1</span>
                      <span>Commencez par les radiateurs <strong className="text-foreground">les plus proches de la chaudière</strong></span>
                    </li>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">2</span>
                      <span>Progressez vers <strong className="text-foreground">les plus éloignés</strong></span>
                    </li>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">3</span>
                      <span>Terminez par le <strong className="text-foreground">dernier radiateur du circuit</strong></span>
                    </li>
                  </ol>
                </div>

                {/* Étape 3 */}
                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">3</span>
                    <h3 className="text-xl font-bold text-card-foreground">La purge radiateur par radiateur</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { step: "Localisez la vis de purge", desc: "En haut du radiateur, sur le côté (petite vis carrée ou hexagonale)" },
                      { step: "Ouvrez le robinet à fond", desc: "Le robinet thermostatique doit être en position max (5)" },
                      { step: "Placez votre récipient", desc: "Sous la vis de purge pour récupérer l'eau" },
                      { step: "Dévissez DOUCEMENT", desc: "Tournez d'1/4 de tour - NE PAS dévisser complètement !" },
                      { step: "Écoutez et observez", desc: "'Psssshhh' (air) → crachottements → filet d'eau continu = terminé" },
                      { step: "Refermez la vis", desc: "Dès que l'eau coule sans air, serrez fermement sans forcer" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-sm font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{item.step}</p>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Étape 4 */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">4</span>
                    <h3 className="text-xl font-bold text-card-foreground">Vérification et remise en pression</h3>
                  </div>
                  
                  <ul className="space-y-3">
                    {[
                      "Vérifiez la pression de la chaudière (probablement en baisse)",
                      "Si < 1 bar : remettez de l'eau via le robinet de remplissage",
                      "Rallumez la chaudière et montez les radiateurs à fond",
                      "Laissez tourner 1-2 heures puis vérifiez chaque radiateur"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.section>

              {/* Section 5 - Désembouage */}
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
                    Désembouage : la solution pour radiateurs très encrassés
                  </h2>
                </div>

                {/* Image désembouage */}
                <div className="rounded-xl overflow-hidden mb-8">
                  <img 
                    src={desembouage} 
                    alt="Technicien effectuant un désembouage de circuit de chauffage" 
                    className="w-full h-64 object-cover"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    Le désembouage professionnel nettoie l'ensemble du circuit de chauffage
                  </p>
                </div>

                <div className="bg-muted/50 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Avec l'eau calcaire d'Amiens, le désembouage est souvent nécessaire
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Au fil des années, calcaire, oxyde de fer et boues se déposent au fond de vos radiateurs et dans les tuyauteries.
                  </p>
                  
                  <h4 className="font-semibold text-foreground mb-3">Signes qu'un désembouage est nécessaire :</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {[
                      "Radiateurs tièdes malgré purges",
                      "Eau très sale en purgeant",
                      "Chaudière qui s'encrasse vite",
                      "Facture de chauffage qui augmente",
                      "Bruits importants",
                      "Température inégale"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                        <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Résultats après désembouage H2eau
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Radiateurs qui chauffent uniformément",
                      "Économie d'énergie jusqu'à 15%",
                      "Durée de vie de la chaudière prolongée",
                      "Moins de pannes et d'entretiens",
                      "Confort thermique optimal"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.section>

              {/* Section Tarifs */}
              <motion.section 
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Euro className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Tarifs et services H2eau
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-card border border-border rounded-xl p-5">
                    <h4 className="font-bold text-card-foreground mb-2">Forfait purge radiateurs</h4>
                    <p className="text-2xl font-bold text-primary mb-2">À partir de 80€ <span className="text-sm font-normal">TTC</span></p>
                    <p className="text-sm text-muted-foreground">Jusqu'à 10 radiateurs, déplacement inclus</p>
                  </div>
                  <div className="bg-card border border-border rounded-xl p-5">
                    <h4 className="font-bold text-card-foreground mb-2">Désembouage circuit</h4>
                    <p className="text-2xl font-bold text-primary mb-2">À partir de 300€ <span className="text-sm font-normal">TTC</span></p>
                    <p className="text-sm text-muted-foreground">Selon surface et complexité</p>
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    💡 Forfait Hiver Amiens
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Entretien chaudière + purge radiateurs + vérification VMC = Devis personnalisé avec économie par rapport aux interventions séparées
                  </p>
                  <Button asChild>
                    <a href="tel:+33745185282" className="inline-flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Demander un devis : 07 45 18 52 82
                    </a>
                  </Button>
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
                  ✅ Checklist : Préparer son chauffage pour l'hiver
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-bold text-card-foreground mb-4">Septembre - Avant l'hiver</h3>
                    <ul className="space-y-2">
                      {[
                        "Purger tous les radiateurs",
                        "Vérifier la pression chaudière (1-1.5 bar)",
                        "Faire l'entretien annuel obligatoire",
                        "Tester le thermostat d'ambiance",
                        "Vérifier les vannes thermostatiques"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-bold text-card-foreground mb-4">En cas de problème</h3>
                    <ul className="space-y-2">
                      {[
                        "Radiateurs froids malgré purge",
                        "Chaudière qui s'arrête souvent",
                        "Pression qui chute rapidement",
                        "Eau noire en purgeant",
                        "Facture de gaz qui explose"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm font-medium text-foreground mt-4">
                      👉 Appelez H2eau : 07 45 18 52 82
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Author box */}
              <motion.div 
                className="mt-16 bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200 rounded-2xl p-6 md:p-8"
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
                  H2eau Plomberie : Votre chauffagiste de confiance à Amiens
                </h3>
                <p className="text-muted-foreground mb-4">
                  Entreprise locale - 71 Rue de l'Étoile, 80090 Amiens
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {[
                    "Plombier chauffagiste local",
                    "Solutions adaptées au calcaire",
                    "Transparence tarifaire",
                    "Dépannage prioritaire",
                    "Contrats d'entretien",
                    "Clients satisfaits"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-orange-500 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground border-t border-orange-200 pt-4">
                  <strong>Article rédigé par Giovanni Vicini</strong> — Plombier chauffagiste à Amiens<br />
                  SASU H2eau Plomberie - SIRET 950 780 981 00011 — Dernière mise à jour : Janvier 2026
                </p>
              </motion.div>

            </div>
          </div>
        </article>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 relative overflow-hidden">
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
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Besoin d'aide pour votre chauffage à Amiens ?
              </h2>
              <p className="text-white/90 mb-8">
                Purge, désembouage, entretien chaudière - H2eau intervient sur toute la métropole
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-white/90 shadow-lg">
                  <a href="tel:+33745185282" className="inline-flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    07 45 18 52 82
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Demander un devis
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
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
                📚 Autres guides chauffage pour Amiens
              </h2>
              <div className="grid gap-3">
                {[
                  { title: "Que faire en cas de fuite d'eau ?", slug: "que-faire-fuite-eau" },
                  { title: "Pourquoi installer un adoucisseur d'eau à Amiens ?", slug: "adoucisseur-eau-amiens" },
                  { title: "Les signes qu'il faut remplacer votre chaudière", slug: "remplacer-chaudiere-signes" },
                  { title: "Recherche de fuite : la technologie sans casse", slug: "detection-fuite-non-destructive" }
                ].map((article, i) => (
                  <Link 
                    key={i}
                    to={`/blog/${article.slug}`}
                    className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
                  >
                    <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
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

export default PurgerRadiateurs;
