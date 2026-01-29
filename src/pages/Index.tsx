import Header from "@/components/store/Header";
// import Hero from "@/components/store/Hero";
import ScrollAnimation from "@/components/store/ScrollAnimation";
import FeaturedProducts from "@/components/store/FeaturedProducts";
import Footer from "@/components/store/Footer";
import ChatWidget from "@/components/store/ChatWidget";
import { ShieldCheck, Truck, Globe } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ScrollAnimation />
      
      {/* About Aroma */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4">About Aroma</h2>
            <p className="text-muted-foreground">
              Your premier destination for luxury fragrances. We pride ourselves on providing 
              an exceptional shopping experience with guaranteed authenticity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Authentic Cologne Seller</h3>
              <p className="text-sm text-muted-foreground">
                100% genuine fragrances sourced directly from authorized distributors.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Nationwide Coverage</h3>
              <p className="text-sm text-muted-foreground">
                Delivering luxury scents to every corner of the country.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-card rounded-xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
              <p className="text-sm text-muted-foreground">
                Quick and secure delivery to ensure your fragrance arrives on time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts title="Featured Collection" filterKey="isFeatured" />
      <FeaturedProducts title="Top Sellers" filterKey="isTopSelling" />
      
      {/* Brand Banner */}
      <section className="py-16 bg-gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Experience <span className="text-gradient-gold">Luxury</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Each fragrance in our collection is carefully curated to offer an exceptional
            olfactory experience. Discover scents that define your presence.
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-60">
            <span className="text-2xl font-serif tracking-widest">MAISON LUXE</span>
            <span className="text-2xl font-serif tracking-widest">ROYAL ESSENCE</span>
            <span className="text-2xl font-serif tracking-widest">AQUA VITA</span>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Index;
