import Header from "@/components/store/Header";
import Hero from "@/components/store/Hero";
import FeaturedProducts from "@/components/store/FeaturedProducts";
import Footer from "@/components/store/Footer";
import ChatWidget from "@/components/store/ChatWidget";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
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
