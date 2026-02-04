import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";

const PolitiqueConfidentialite = () => {
  return (
    <>
      <Helmet>
        <title>Politique de Confidentialité | H2eau Plomberie Chauffage Amiens</title>
        <meta name="description" content="Politique de confidentialité et protection des données personnelles - H2eau Plomberie Chauffage Amiens - RGPD" />
      </Helmet>

      <Header />

      <main className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-slate">
              <h1 className="text-3xl md:text-4xl font-bold mb-8">Politique de Confidentialité</h1>

              <p className="lead">
                La protection de vos données personnelles est une priorité pour SASU H2EAU PLOMBERIE 
                CHAUFFAGE. Cette politique de confidentialité vous informe sur la façon dont nous 
                collectons, utilisons et protégeons vos données.
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">1. Responsable du traitement</h2>
              <p>
                <strong>SASU H2EAU PLOMBERIE CHAUFFAGE</strong><br />
                71 Rue de l'Étoile, 80090 Amiens<br />
                Téléphone : 07 45 18 52 82<br />
                Email : contact@h2eau-plomberie.fr
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">2. Données collectées</h2>
              <p>Nous collectons les données suivantes :</p>
              <ul>
                <li><strong>Données d'identification :</strong> nom, prénom, adresse, téléphone, email</li>
                <li><strong>Données de localisation :</strong> ville, code postal (pour vérifier la zone d'intervention)</li>
                <li><strong>Données relatives à votre demande :</strong> type de prestation, description du projet</li>
                <li><strong>Photos :</strong> si vous choisissez d'en joindre à votre demande</li>
              </ul>

              <h2 className="text-xl font-bold mt-8 mb-4">3. Finalités du traitement</h2>
              <p>Vos données sont collectées pour :</p>
              <ul>
                <li>Répondre à vos demandes de devis</li>
                <li>Vous recontacter pour planifier une intervention</li>
                <li>Établir des factures et suivre nos prestations</li>
                <li>Vous informer de nos services (si vous y avez consenti)</li>
              </ul>

              <h2 className="text-xl font-bold mt-8 mb-4">4. Base légale</h2>
              <p>
                Le traitement de vos données est fondé sur :
              </p>
              <ul>
                <li>L'exécution d'un contrat ou de mesures précontractuelles (demande de devis)</li>
                <li>Votre consentement (newsletter, communications commerciales)</li>
                <li>Nos obligations légales (facturation, comptabilité)</li>
              </ul>

              <h2 className="text-xl font-bold mt-8 mb-4">5. Durée de conservation</h2>
              <ul>
                <li><strong>Données clients :</strong> 5 ans après la fin de la relation commerciale</li>
                <li><strong>Demandes de devis non suivies :</strong> 3 ans</li>
                <li><strong>Factures :</strong> 10 ans (obligation légale)</li>
              </ul>

              <h2 className="text-xl font-bold mt-8 mb-4">6. Destinataires des données</h2>
              <p>
                Vos données sont traitées uniquement par SASU H2EAU PLOMBERIE CHAUFFAGE. 
                Elles ne sont pas transmises à des tiers, sauf :
              </p>
              <ul>
                <li>Obligations légales (administration fiscale, autorités judiciaires)</li>
                <li>Prestataires techniques (hébergement) sous contrat de confidentialité</li>
              </ul>

              <h2 className="text-xl font-bold mt-8 mb-4">7. Vos droits</h2>
              <p>Conformément au RGPD, vous disposez des droits suivants :</p>
              <ul>
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger des données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                <li><strong>Droit à la portabilité :</strong> récupérer vos données dans un format structuré</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit à la limitation :</strong> restreindre le traitement</li>
              </ul>
              
              <p>
                Pour exercer ces droits, contactez-nous à :<br />
                <strong>Email :</strong> contact@h2eau-plomberie.fr<br />
                <strong>Courrier :</strong> 71 Rue de l'Étoile, 80090 Amiens
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">8. Réclamation</h2>
              <p>
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire 
                une réclamation auprès de la CNIL :<br />
                <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-h2eau-blue hover:underline">
                  www.cnil.fr
                </a>
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">9. Cookies</h2>
              <p>
                Ce site utilise des cookies strictement nécessaires à son fonctionnement. 
                Aucun cookie publicitaire ou de suivi n'est utilisé sans votre consentement.
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">10. Sécurité</h2>
              <p>
                Nous mettons en œuvre des mesures techniques et organisationnelles pour 
                protéger vos données contre tout accès non autorisé, modification, 
                divulgation ou destruction.
              </p>

              <p className="mt-8 text-sm text-muted-foreground">
                Dernière mise à jour : Janvier 2026
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default PolitiqueConfidentialite;
