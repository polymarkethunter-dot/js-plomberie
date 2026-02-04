import { Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const MobileCallButton = () => {
  return (
    <a
      href={`tel:${siteConfig.phoneInternational}`}
      className="fixed bottom-6 right-6 z-50 md:hidden flex items-center justify-center w-16 h-16 bg-emergency text-emergency-foreground rounded-full shadow-xl shadow-emergency/40 animate-pulse-glow"
      aria-label="Appeler maintenant"
    >
      <Phone className="h-7 w-7" />
    </a>
  );
};

export default MobileCallButton;
