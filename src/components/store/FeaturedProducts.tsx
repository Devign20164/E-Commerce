import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

interface FeaturedProductsProps {
  title: string;
  filterKey: "isFeatured" | "isTopSelling";
}

const FeaturedProducts = ({ title, filterKey }: FeaturedProductsProps) => {
  const filteredProducts = products.filter((p) => p[filterKey]).slice(0, 4);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">{title}</h2>
            <p className="text-muted-foreground mt-2">
              Handpicked selections for the discerning gentleman
            </p>
          </div>
          <Link to="/products" className="hidden md:block">
            <Button variant="link" className="text-primary gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/products">
            <Button variant="outline" className="border-primary/50">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
