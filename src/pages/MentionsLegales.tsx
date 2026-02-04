import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { siteConfig } from "@/config/siteConfig";

const MentionsLegales = () => {
  return (
    <>
      <Helmet>
        <title>Mentions Légales | {siteConfig.businessName} {siteConfig.serviceArea.main}</title>
        <meta name="description" content={`Mentions légales de ${siteConfig.businessName} - ${siteConfig.legal.companyType} - SIRET ${siteConfig.legal.siret}`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-slate">
              <h1 className="text-3xl md:text-4xl font-bold mb-8">Mentions Légales</h1>

              <h2 className="text-xl font-bold mt-8 mb-4">1. Informations légales</h2>
              
              <h3 className="text-lg font-semibold mt-6 mb-2">Éditeur du site</h3>
              <p>
                <strong>Raison sociale :</strong> {siteConfig.legal.companyType} {siteConfig.businessName.toUpperCase()}<br />
                <strong>Capital social :</strong> {siteConfig.legal.capital}<br />
                <strong>Siège social :</strong> {siteConfig.address.full}<br />
                <strong>SIRET :</strong> {siteConfig.legal.siret}<br />
                <strong>N° TVA Intracommunautaire :</strong> {siteConfig.legal.tva}<br />
                <strong>Code APE :</strong> {siteConfig.legal.ape} (Travaux d'installation d'eau et de gaz)<br />
                <strong>Date de création :</strong> {siteConfig.legal.creationDate}
              </p>

              <h3 className="text-lg font-semibold mt-6 mb-2">Directeur de la publication</h3>
              <p>
                <strong>Nom :</strong> {siteConfig.owner.name}<br />
                <strong>Qualité :</strong> Gérant / Président<br />
                <strong>Contact :</strong> {siteConfig.phone}
              </p>

              <h3 className="text-lg font-semibold mt-6 mb-2">Hébergeur</h3>
              <p>
                <strong>Nom :</strong> [À compléter]<br />
                <strong>Adresse :</strong> [À compléter]<br />
                <strong>Téléphone :</strong> [À compléter]
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">2. Propriété intellectuelle</h2>
              <p>
                L'ensemble du contenu de ce site (textes, images, vidéos, graphismes, logo, icônes) 
                est la propriété exclusive de {siteConfig.legal.companyType} {siteConfig.businessName.toUpperCase()}, à l'exception des 
                marques, logos ou contenus appartenant à d'autres sociétés partenaires ou auteurs.
              </p>
              <p>
                Toute reproduction, représentation, modification, publication, adaptation de tout 
                ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, 
                est interdite, sauf autorisation écrite préalable.
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">3. Responsabilité</h2>
              <p>
                {siteConfig.legal.companyType} {siteConfig.businessName.toUpperCase()} s'efforce d'assurer au mieux l'exactitude et la 
                mise à jour des informations diffusées sur ce site. Toutefois, elle ne peut 
                garantir l'exactitude, la précision ou l'exhaustivité des informations mises 
                à disposition.
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">4. Liens hypertextes</h2>
              <p>
                Le site peut contenir des liens hypertextes vers d'autres sites. {siteConfig.legal.companyType} {siteConfig.businessName.toUpperCase()} n'exerce aucun contrôle sur ces sites et décline toute 
                responsabilité quant à leur contenu.
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">5. Médiation de la consommation</h2>
              <p>
                Conformément aux dispositions du Code de la consommation concernant le règlement 
                amiable des litiges, le client peut recourir au service de médiation proposé par 
                [Nom du médiateur à compléter].
              </p>

              <h2 className="text-xl font-bold mt-8 mb-4">6. Droit applicable</h2>
              <p>
                Le présent site et les présentes mentions légales sont soumis au droit français. 
                En cas de litige, les tribunaux français seront seuls compétents.
              </p>

              <p className="mt-8 text-sm text-muted-foreground">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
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

export default MentionsLegales;
