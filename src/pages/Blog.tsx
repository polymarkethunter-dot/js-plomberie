import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";

// Import des images
import fuiteEau from "@/assets/blog/fuite-eau.jpg";
import purgerRadiateur from "@/assets/blog/purger-radiateur.jpg";
import adoucisseur from "@/assets/blog/adoucisseur.jpg";
import vieilleChaudiere from "@/assets/blog/vieille-chaudiere.jpg";
import detectionFuite from "@/assets/blog/detection-fuite.jpg";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
  image: string;
}

const Blog = () => {
  const posts: BlogPost[] = [
    {
      id: "1",
      title: "Que faire en cas de fuite d'eau chez vous ?",
      excerpt: "Une fuite d'eau peut vite devenir un cauchemar. Découvrez les premiers gestes à adopter et quand appeler un professionnel.",
      date: "15 janvier 2026",
      readTime: "5 min",
      category: "Conseils",
      slug: "que-faire-fuite-eau",
      image: fuiteEau
    },
    {
      id: "2",
      title: "Comment purger vos radiateurs avant l'hiver",
      excerpt: "La purge des radiateurs est essentielle pour un chauffage efficace. Suivez notre guide étape par étape.",
      date: "10 janvier 2026",
      readTime: "4 min",
      category: "Tutoriel",
      slug: "purger-radiateurs-hiver",
      image: purgerRadiateur
    },
    {
      id: "3",
      title: "Pourquoi installer un adoucisseur d'eau à Amiens ?",
      excerpt: "L'eau à Amiens est particulièrement calcaire. Découvrez les avantages d'un adoucisseur pour votre maison.",
      date: "5 janvier 2026",
      readTime: "6 min",
      category: "Conseils",
      slug: "adoucisseur-eau-amiens",
      image: adoucisseur
    },
    {
      id: "4",
      title: "Les signes qu'il faut remplacer votre chaudière",
      excerpt: "Votre chaudière montre des signes de fatigue ? Voici comment savoir s'il est temps de la changer.",
      date: "28 décembre 2025",
      readTime: "5 min",
      category: "Conseils",
      slug: "remplacer-chaudiere-signes",
      image: vieilleChaudiere
    },
    {
      id: "5",
      title: "Recherche de fuite : pourquoi choisir la détection non destructive ?",
      excerpt: "La technologie moderne permet de trouver les fuites sans casser. Découvrez les avantages de cette méthode.",
      date: "20 décembre 2025",
      readTime: "7 min",
      category: "Expertise",
      slug: "detection-fuite-non-destructive",
      image: detectionFuite
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Blog Plomberie Chauffage | Conseils & Astuces | H2eau Amiens</title>
        <meta name="description" content="Conseils plomberie et chauffage par un expert. Astuces, tutoriels, guides pratiques pour entretenir votre maison. Blog H2eau Plomberie Amiens." />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/90 py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white/20 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Blog & Conseils
              </h1>
              <p className="text-xl text-primary-foreground/90">
                Astuces, tutoriels et conseils d'expert pour votre plomberie et chauffage
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {posts.map((post) => (
                  <motion.article 
                    key={post.id}
                    variants={itemVariants}
                    className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-border"
                    whileHover={{ y: -5 }}
                  >
                    {/* Image */}
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-lg">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <h2 className="text-xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors leading-tight">
                        {post.title}
                      </h2>
                      
                      <p className="text-muted-foreground mb-4 line-clamp-3 text-sm leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <Link 
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                      >
                        Lire l'article
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <motion.div 
              className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Restez Informé
              </h2>
              <p className="text-muted-foreground mb-8">
                Recevez nos conseils et astuces directement dans votre boîte mail
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 rounded-full border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-md"
                >
                  S'inscrire
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default Blog;
