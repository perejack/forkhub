import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dish.jpg";

interface HeroProps {
  onOrderClick: () => void;
}

const Hero = ({ onOrderClick }: HeroProps) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Premium gourmet dish"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-slide-up">
            <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary-foreground mb-6 leading-tight">
              Exquisite Dining,
              <span className="block text-accent">Delivered</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 font-light leading-relaxed">
              Experience the finest culinary craftsmanship from Urban Fork & Meals. 
              Order premium meals with seamless M-Pesa payment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={onOrderClick}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 shadow-glow hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                Order Now
              </Button>
              <Button 
                onClick={onOrderClick}
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 backdrop-blur-sm"
              >
                View Menu
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-8 h-8 text-primary-foreground" />
      </div>
    </section>
  );
};

export default Hero;
