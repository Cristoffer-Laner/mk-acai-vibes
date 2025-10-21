import { ShoppingBag, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import heroImage from "@/assets/hero-acai.jpg";
import acaiSizes from "@/assets/acai-sizes.jpg";
import toppingsBanner from "@/assets/toppings-banner.jpg";

const Index = () => {
  const sizes = [
    {
      name: "Pequeno",
      size: "300ml",
      price: "R$ 17,90",
      toppings: "2 acompanhamentos",
    },
    {
      name: "Médio",
      size: "500ml",
      price: "R$ 25,90",
      toppings: "3 acompanhamentos",
    },
    {
      name: "Grande",
      size: "700ml",
      price: "R$ 31,90",
      toppings: "4 acompanhamentos",
    },
    {
      name: "Família",
      size: "1 litro",
      price: "R$ 44,50",
      toppings: "5 acompanhamentos",
    },
  ];

  const toppings = [
    "Paçoca",
    "Banana",
    "Granola",
    "Morango",
    "Stikadinho",
    "Bis",
    "Bala Fini Dentadura",
    "Disquete",
    "Cobertura de Chocolate",
    "Cobertura de Morango",
    "Creme de Avelã",
    "Creme de Chocolate ao Leite",
    "Bala Fini Beijo",
    "Leite Condensado",
    "Leite em Pó",
    "Creme de Leitinho",
    "Kit Kat",
  ];

  const handleIfoodClick = () => {
    // Replace with your iFood restaurant URL
    window.open("https://www.ifood.com.br/delivery/", "_blank");
  };

  return (
    <>
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-background" />
        </div>

        {/* Decorative Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-gradient-radial from-primary-glow/30 to-transparent animate-glow-pulse" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            MK Açaíteria
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            O melhor açaí da região, feito com amor e ingredientes de qualidade
          </p>
          <Button
            onClick={handleIfoodClick}
            size="lg"
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-lg px-8 py-6"
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Peça no iFood
          </Button>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Açaí de Verdade
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Na MK Açaíteria, servimos açaí puro e cremoso, direto da
                Amazônia para sua mesa. Cada tigela é preparada na hora, com
                ingredientes frescos e selecionados.
              </p>
              <p className="text-lg text-muted-foreground">
                Tradição, qualidade e sabor em cada colherada!
              </p>
            </div>
            <div className="relative animate-scale-in">
              <img
                src={acaiSizes}
                alt="Açaí sizes"
                className="rounded-2xl shadow-2xl"
                style={{ boxShadow: "var(--shadow-card)" }}
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full opacity-20 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Cardápio
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Escolha o tamanho perfeito para você
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {sizes.map((size, index) => (
              <Card
                key={index}
                className="animate-fade-in border-2 hover:border-primary transition-all transform hover:scale-105 hover:shadow-lg"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold mb-2 text-primary">
                    {size.name}
                  </h3>
                  <p className="text-muted-foreground mb-1">{size.size}</p>
                  <p className="text-3xl font-bold mb-2 text-foreground">
                    {size.price}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {size.toppings}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Toppings Section */}
          <div className="space-y-8">
            <div className="relative rounded-2xl overflow-hidden h-64">
              <img
                src={toppingsBanner}
                alt="Acompanhamentos"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary/90 flex items-center justify-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  Acompanhamentos
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {toppings.map((topping, index) => (
                <div
                  key={index}
                  className="bg-card p-4 rounded-xl text-center border-2 border-border hover:border-primary hover:shadow-md transition-all transform hover:scale-105 animate-scale-in"
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  <p className="text-card-foreground font-medium text-sm">
                    {topping}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Onde Estamos
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Venha nos visitar!
          </p>

          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
              <CardContent className="p-0">
                <div className="aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0977!2d-46.65443!3d-23.56168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzQyLjAiUyA0NsKwMzknMTUuOSJX!5e0!3m2!1sen!2sbr!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="MK Açaíteria Location"
                  />
                </div>
                <div className="p-6 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-6 w-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Endereço:</p>
                      <p>Rua Exemplo, 123 - Centro</p>
                      <p>São Paulo - SP</p>
                      <p className="mt-2">Horário: Seg-Dom, 10h às 22h</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">MK Açaíteria</h3>
          <p className="mb-4">O melhor açaí da região</p>
          <p className="text-sm opacity-80">
            © 2025 MK Açaíteria. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Index;
