import { ShoppingBag, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import heroImage from "@/assets/hero-acai-new.jpg";
import acaiSizes from "@/assets/acai-variety.jpg";
import acaiTexture from "@/assets/acai-texture.jpg";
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
          <div className="inline-block mb-4 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <p className="text-white font-semibold text-sm">🏆 Melhor Açaí de Pelotas</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            MK Açaíteria Pelotas
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-white/90 max-w-2xl mx-auto">
            O açaí mais <span className="font-bold text-white">cremoso e irresistível</span> de Pelotas!
          </p>
          <p className="text-lg md:text-xl mb-8 text-white/80 max-w-xl mx-auto">
            ✨ Açaí puro da Amazônia • 🚀 Entrega rápida • 💜 Feito com amor
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleIfoodClick}
              size="lg"
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-lg px-8 py-6 w-full sm:w-auto"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Peça Agora no iFood
            </Button>
            <div className="text-white/90 text-sm">
              <p className="font-semibold">⚡ Promoção: Frete Grátis hoje!</p>
            </div>
          </div>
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
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-fade-in">
              <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
                <p className="text-primary font-semibold text-sm">🌟 A Melhor Açaíteria de Pelotas</p>
              </div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Açaí Puro, Cremoso e Irresistível
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                <span className="font-semibold text-foreground">Mais de 5.000 clientes satisfeitos</span> em Pelotas provam: 
                nosso açaí é o mais cremoso da cidade! 💜
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Servimos açaí <span className="font-semibold text-foreground">100% puro</span>, direto da
                Amazônia para sua mesa. Cada tigela é preparada na hora, com
                ingredientes frescos, selecionados e de altíssima qualidade.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary mb-1">100%</p>
                  <p className="text-sm text-muted-foreground">Açaí Puro</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary mb-1">30min</p>
                  <p className="text-sm text-muted-foreground">Entrega Rápida</p>
                </div>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <img
                src={acaiSizes}
                alt="Variedade de tamanhos de açaí cremoso em Pelotas"
                className="rounded-2xl shadow-2xl"
                style={{ boxShadow: "var(--shadow-card)" }}
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full opacity-20 blur-2xl" />
            </div>
          </div>

          {/* Texture Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative animate-scale-in order-2 md:order-1">
              <img
                src={acaiTexture}
                alt="Textura cremosa do açaí"
                className="rounded-2xl shadow-2xl"
                style={{ boxShadow: "var(--shadow-card)" }}
              />
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-secondary to-primary rounded-full opacity-20 blur-2xl" />
            </div>
            <div className="animate-fade-in order-1 md:order-2">
              <h3 className="text-3xl font-bold mb-4 text-foreground">
                Textura Perfeita, Sabor Incomparável
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                Nosso açaí tem a <span className="font-semibold text-foreground">cremosidade perfeita</span> - 
                nem muito líquido, nem muito duro. Exatamente como deve ser!
              </p>
              <p className="text-lg text-muted-foreground">
                Experimente e descubra por que somos a <span className="font-semibold text-foreground">açaíteria favorita de Pelotas</span>! 🏆
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-2 bg-primary/10 rounded-full">
              <p className="text-primary font-semibold">💰 Preços Especiais</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Cardápio Completo
            </h2>
            <p className="text-center text-muted-foreground mb-2 text-lg">
              Escolha o tamanho perfeito para você
            </p>
            <p className="text-center text-primary font-semibold text-sm">
              ⚡ Peça agora e ganhe frete grátis na primeira compra!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {sizes.map((size, index) => (
              <Card
                key={index}
                className="animate-fade-in border-2 hover:border-primary transition-all transform hover:scale-105 hover:shadow-lg relative overflow-hidden"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {index === 1 && (
                  <div className="absolute top-0 right-0 bg-destructive text-destructive-foreground px-3 py-1 text-xs font-bold rounded-bl-lg">
                    MAIS VENDIDO
                  </div>
                )}
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold mb-2 text-primary">
                    {size.name}
                  </h3>
                  <p className="text-muted-foreground mb-1">{size.size}</p>
                  <p className="text-3xl font-bold mb-2 text-foreground">
                    {size.price}
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    {size.toppings}
                  </p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-primary font-semibold">
                      ⭐ Açaí cremoso incluso
                    </p>
                  </div>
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
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-2 bg-primary/10 rounded-full">
              <p className="text-primary font-semibold">📍 Pelotas - RS</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Visite Nossa Açaíteria
            </h2>
            <p className="text-center text-muted-foreground mb-2 text-lg">
              Estamos esperando você em Pelotas!
            </p>
            <p className="text-center text-primary font-semibold">
              🚗 Estacionamento disponível • 🏪 Retire no balcão
            </p>
          </div>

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
                      <p className="font-semibold mb-1">📍 MK Açaíteria - Pelotas/RS</p>
                      <p>Rua Exemplo, 123 - Centro</p>
                      <p>Pelotas - RS</p>
                      <p className="mt-3 font-semibold">🕐 Horário de Funcionamento:</p>
                      <p>Segunda a Domingo: 10h às 22h</p>
                      <p className="mt-2 text-sm opacity-90">💜 Delivery disponível via iFood</p>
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
          <h3 className="text-2xl font-bold mb-2">MK Açaíteria Pelotas</h3>
          <p className="mb-4 text-lg">🏆 O melhor açaí de Pelotas/RS</p>
          <p className="mb-4 opacity-90">Açaí cremoso • Delivery rápido • Ingredientes de qualidade</p>
          <div className="flex justify-center gap-4 mb-6 text-sm">
            <span>📍 Pelotas - RS</span>
            <span>•</span>
            <span>📱 WhatsApp</span>
            <span>•</span>
            <span>🚚 iFood</span>
          </div>
          <p className="text-sm opacity-80">
            © 2025 MK Açaíteria Pelotas. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Index;
