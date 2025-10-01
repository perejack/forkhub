import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export interface MenuItemType {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface MenuItemProps {
  item: MenuItemType;
  onAddToCart: (item: MenuItemType) => void;
}

const MenuItem = ({ item, onAddToCart }: MenuItemProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-elegant transition-all duration-300 animate-fade-in">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
            {item.name}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-accent">
            KSh {item.price.toLocaleString()}
          </span>
          <Button 
            onClick={() => onAddToCart(item)}
            size="lg"
            className="bg-primary hover:bg-primary-glow text-primary-foreground hover:shadow-elegant transition-all duration-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MenuItem;
