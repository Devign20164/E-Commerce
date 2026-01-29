import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/store/Header";
import Footer from "@/components/store/Footer";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate("/products")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 hover:bg-transparent hover:text-primary p-0"
          onClick={() => navigate("/products")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
        </Button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {/* Image Section */}
          <div className="relative aspect-[3/4] md:aspect-square overflow-hidden rounded-xl bg-secondary/20">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover animate-fade-in"
            />
            {product.isFeatured && (
              <Badge className="absolute top-4 left-4 bg-gradient-gold text-primary-foreground">
                Featured
              </Badge>
            )}
            {product.originalPrice && (
              <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                Sale
              </Badge>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-center animate-fade-up">
            <div className="mb-2">
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {product.brand}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-primary">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-primary text-primary"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="text-3xl font-semibold mb-8 flex items-center gap-4">
              <span>${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
              <div className="p-4 rounded-lg bg-secondary/50">
                <span className="font-semibold block mb-1">Size</span>
                {product.size}
              </div>
              <div className="p-4 rounded-lg bg-secondary/50">
                <span className="font-semibold block mb-1">Category</span>
                <span className="capitalize">{product.category.replace(/-/g, " ")}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {product.scent.map((s) => (
                <Badge key={s} variant="outline" className="px-3 py-1 text-sm border-primary/20">
                  {s}
                </Badge>
              ))}
            </div>

            <div className="flex flex-col gap-4 mb-8">
              <Button
                size="lg"
                className="w-full bg-gradient-gold text-primary-foreground font-semibold h-14 text-lg"
                onClick={handleAddToCart}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Add to Cart - ${product.price}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                <span>Free shipping over $100</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                <span>Authenticity Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviewItems && product.reviewItems.length > 0 && (
          <div className="mt-24 max-w-4xl mx-auto animate-fade-up">
            <h2 className="text-3xl font-serif font-bold mb-8 text-center">Customer Reviews</h2>
            <div className="grid gap-6">
              {product.reviewItems.map((review) => (
                <div key={review.id} className="bg-card p-6 rounded-xl border border-border">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="font-semibold block mb-1">{review.author}</span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-primary text-primary"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetails;
