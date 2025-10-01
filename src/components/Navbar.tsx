import { ShoppingCart, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

const Navbar = ({ cartItemsCount, onCartClick }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center">
            <UtensilsCrossed className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-foreground">Urban Fork</h1>
            <p className="text-sm text-muted-foreground">& Meals</p>
          </div>
        </div>

        <Button 
          onClick={onCartClick}
          variant="outline"
          size="lg"
          className="relative hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Cart
          {cartItemsCount > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground rounded-full text-xs font-bold flex items-center justify-center animate-scale-in">
              {cartItemsCount}
            </span>
          )}
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
