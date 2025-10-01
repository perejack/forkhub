import { useState } from "react";
import MenuItem, { MenuItemType } from "./MenuItem";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import appetizerImg from "@/assets/appetizer.jpg";
import steakImg from "@/assets/main-steak.jpg";
import salmonImg from "@/assets/main-salmon.jpg";
import dessertImg from "@/assets/dessert-cake.jpg";
import beverageImg from "@/assets/beverage.jpg";

interface MenuSectionProps {
  onAddToCart: (item: MenuItemType) => void;
}

const menuItems: MenuItemType[] = [
  {
    id: "1",
    name: "Mediterranean Bruschetta",
    description: "Fresh tomatoes, basil, and mozzarella on artisan bread with balsamic glaze",
    price: 850,
    image: appetizerImg,
    category: "appetizers"
  },
  {
    id: "2",
    name: "Truffle Mushroom Soup",
    description: "Creamy wild mushroom soup infused with black truffle oil",
    price: 950,
    image: appetizerImg,
    category: "appetizers"
  },
  {
    id: "3",
    name: "Prime Ribeye Steak",
    description: "Premium aged beef with roasted vegetables and herb butter",
    price: 2850,
    image: steakImg,
    category: "mains"
  },
  {
    id: "4",
    name: "Atlantic Salmon",
    description: "Pan-seared salmon with lemon butter sauce and seasonal greens",
    price: 2450,
    image: salmonImg,
    category: "mains"
  },
  {
    id: "5",
    name: "Wagyu Beef Burger",
    description: "Premium wagyu patty with aged cheddar and truffle aioli",
    price: 1950,
    image: steakImg,
    category: "mains"
  },
  {
    id: "6",
    name: "Molten Chocolate Lava",
    description: "Warm chocolate cake with liquid center, served with vanilla ice cream",
    price: 750,
    image: dessertImg,
    category: "desserts"
  },
  {
    id: "7",
    name: "Classic Tiramisu",
    description: "Italian layered dessert with espresso-soaked ladyfingers",
    price: 650,
    image: dessertImg,
    category: "desserts"
  },
  {
    id: "8",
    name: "Tropical Paradise Smoothie",
    description: "Mango, pineapple, and passion fruit blend",
    price: 550,
    image: beverageImg,
    category: "beverages"
  },
  {
    id: "9",
    name: "Fresh Mint Lemonade",
    description: "Refreshing lemonade with fresh mint leaves",
    price: 450,
    image: beverageImg,
    category: "beverages"
  }
];

const MenuSection = ({ onAddToCart }: MenuSectionProps) => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredItems = activeTab === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Crafted with passion, served with excellence
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-12 h-14 bg-card shadow-card-hover">
            <TabsTrigger value="all" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All
            </TabsTrigger>
            <TabsTrigger value="appetizers" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Appetizers
            </TabsTrigger>
            <TabsTrigger value="mains" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Mains
            </TabsTrigger>
            <TabsTrigger value="desserts" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Desserts
            </TabsTrigger>
            <TabsTrigger value="beverages" className="text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Beverages
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <MenuItem key={item.id} item={item} onAddToCart={onAddToCart} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default MenuSection;
