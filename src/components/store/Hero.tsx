import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-dark">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-block text-primary text-sm font-medium tracking-widest uppercase mb-4">
            Luxury Fragrances
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
            Discover Your
            <span className="block text-gradient-gold">Signature Scent</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Explore our curated collection of the world's finest colognes and
            perfumes. From timeless classics to modern masterpieces.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <Button
                size="lg"
                className="bg-gradient-gold text-primary-foreground font-semibold px-8 hover:opacity-90 transition-opacity"
              >
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10"
            >
              View Best Sellers
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
