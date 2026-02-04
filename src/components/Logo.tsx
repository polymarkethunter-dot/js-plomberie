import { Link } from "react-router-dom";
import { Droplets } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface LogoProps {
  variant?: "default" | "footer";
  className?: string;
}

const Logo = ({ variant = "default", className = "" }: LogoProps) => {
  const isFooter = variant === "footer";
  
  // Si une image de logo est configurée, l'utiliser
  if (siteConfig.logo.imageUrl) {
    return (
      <Link to="/" className={`flex items-center group ${className}`}>
        <img 
          src={siteConfig.logo.imageUrl} 
          alt={`Logo ${siteConfig.businessName}`}
          style={{ 
            width: siteConfig.logo.width, 
            height: siteConfig.logo.height,
            objectFit: "contain"
          }}
          className="transition-transform group-hover:scale-105"
        />
      </Link>
    );
  }
  
  // Sinon, utiliser le logo texte par défaut
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <div className="relative">
        <Droplets className={`${isFooter ? "h-8 w-8 text-secondary" : "h-9 w-9 text-primary"} transition-transform group-hover:scale-110`} />
        {!isFooter && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full animate-pulse" />
        )}
      </div>
      <div className="flex flex-col">
        <span className={`${isFooter ? "text-xl" : "text-2xl"} font-bold tracking-tight`}>
          {siteConfig.businessName}
        </span>
        <span className={`text-[${isFooter ? "9px" : "10px"}] ${isFooter ? "text-background/60" : "text-muted-foreground"} -mt-1 tracking-wide`}>
          {siteConfig.tagline}
        </span>
      </div>
    </Link>
  );
};

export default Logo;
