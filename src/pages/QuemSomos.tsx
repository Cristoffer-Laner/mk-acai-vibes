import { Heart, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-acai.jpg";

const QuemSomos = () => {
  const values = [
    {
      icon: Heart,
      title: "Paixão",
      description: "Amamos o que fazemos e colocamos o coração em cada tigela",
    },
    {
      icon: Users,
      title: "Comunidade",
      description: "Construímos relacionamentos duradouros com nossos clientes",
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Compromisso com ingredientes frescos e selecionados",
    },
  ];

  return (
    <>
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-primary/70" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            Quem Somos
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Conheça a história por trás da MK Açaíteria
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="animate-fade-in">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Nossa História
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6 text-lg">
                A MK Açaíteria nasceu do sonho de compartilhar o verdadeiro
                sabor do açaí amazônico com nossa comunidade. Fundada em 2020,
                nossa jornada começou com a missão simples, mas poderosa: servir
                açaí autêntico, cremoso e delicioso.
              </p>
              <p className="mb-6 text-lg">
                Cada tigela que preparamos conta uma história de tradição,
                qualidade e amor pelo que fazemos. Nosso açaí vem diretamente
                da Amazônia, garantindo a pureza e o sabor incomparável que só
                o verdadeiro açaí pode oferecer.
              </p>
              <p className="text-lg">
                Ao longo dos anos, nos tornamos mais do que uma açaíteria –
                somos um ponto de encontro, um lugar onde amigos se reúnem,
                famílias celebram e todos podem desfrutar de momentos especiais
                com nosso açaí artesanal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Nossos Valores
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            O que nos move todos os dias
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center animate-scale-in hover:shadow-lg transition-all"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mb-4">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-foreground">
            Faça Parte da Nossa História
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Venha experimentar o verdadeiro açaí e descubra por que somos a
            escolha favorita da região
          </p>
          <Link to="/">
            <Button
              size="lg"
              variant="secondary"
              className="shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Ver Cardápio
            </Button>
          </Link>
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

export default QuemSomos;
