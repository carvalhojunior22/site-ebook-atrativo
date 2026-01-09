"use client"

import { ArrowRight, CheckCircle, Sparkles, TrendingUp, Zap, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  const scrollToCTA = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCTAClick = () => {
    window.open('https://pay.kirvano.com/1bb7e4f3-acdc-4548-a26a-539334b00ae6', '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2D2D2D] to-[#1a1a1a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-yellow-500/10" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="flex flex-col md:flex-row items-center gap-8 max-w-6xl mx-auto">
            {/* Imagem do Ebook - Lado Esquerdo */}
            <div className="w-full md:w-1/3 flex-shrink-0">
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/c8bd5ed7-318f-4f5d-a110-5a1c39bfdec4.jpg"
                alt="Como Criar Renda Extra com Inteligência Artificial - Capa do Ebook"
                width={400}
                height={400}
                className="w-full h-auto rounded-2xl shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>

            {/* Conteúdo - Lado Direito */}
            <div className="flex-1 text-center md:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/20 to-yellow-500/20 border border-emerald-500/30 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium text-emerald-400">Oportunidade 2026</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-white">Como Criar </span>
                <span className="bg-gradient-to-r from-emerald-400 to-yellow-400 bg-clip-text text-transparent">
                  Renda Extra
                </span>
                <span className="text-white"> com Inteligência Artificial</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Descubra como transformar ferramentas de IA em oportunidades reais de renda, 
                <span className="text-emerald-400 font-semibold"> mesmo sem experiência técnica</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center md:justify-start">
                <Button 
                  onClick={scrollToCTA}
                  size="lg" 
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold px-8 py-6 text-lg shadow-2xl shadow-emerald-500/50 transition-all duration-300 hover:scale-105"
                >
                  Quero Começar Agora
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  onClick={scrollToCTA}
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 px-8 py-6 text-lg backdrop-blur-sm"
                >
                  Ver Conteúdo Completo
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-2 text-sm text-gray-400 justify-center md:justify-start">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-yellow-400 border-2 border-[#2D2D2D]" />
                  ))}
                </div>
                <span>+2.847 pessoas já estão lucrando com IA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-[#1a1a1a]/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              A IA Está Mudando o <span className="text-yellow-400">Jogo Financeiro</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              2026 é o ano da democratização total da inteligência artificial
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: TrendingUp,
                title: "Democratização Total",
                description: "Ferramentas como ChatGPT, DALL-E e Google Gemini tornaram a IA acessível para todos em 2025"
              },
              {
                icon: Zap,
                title: "Sem Barreiras de Entrada",
                description: "Você não precisa ser programador nem investir alto para começar sua jornada lucrativa"
              },
              {
                icon: CheckCircle,
                title: "Resultados Comprovados",
                description: "Milhares já estão faturando com serviços simples e criativos usando ferramentas de IA"
              }
            ].map((benefit, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-[#2D2D2D] to-[#1a1a1a] border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/40 transition-all duration-300 hover:scale-105 group"
              >
                <div className="bg-gradient-to-br from-emerald-500/20 to-yellow-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Ways Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              5 Maneiras Práticas de <span className="text-yellow-400">Ganhar Dinheiro</span> com IA
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore estas oportunidades comprovadas que você pode começar hoje mesmo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                number: "01",
                title: "Conteúdo Escrito",
                description: "Crie textos profissionais para blogs, redes sociais e sites usando IA. Ganhe de R$50 a R$500 por projeto."
              },
              {
                number: "02",
                title: "Artes e Imagens",
                description: "Produza designs personalizados, logos e ilustrações com ferramentas de IA. Mercado em alta constante."
              },
              {
                number: "03",
                title: "Automação Inteligente",
                description: "Automatize tarefas repetitivas para empresas e profissionais. Serviço recorrente e lucrativo."
              },
              {
                number: "04",
                title: "Sites e Lojas",
                description: "Desenvolva presença digital completa usando IA para acelerar o processo. Alta demanda no mercado."
              },
              {
                number: "05",
                title: "Produtos Digitais",
                description: "Crie e-books, cursos online e infoprodutos com ajuda da IA. Renda passiva garantida."
              }
            ].map((way, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-[#2D2D2D] to-[#1a1a1a] border-t-4 border-yellow-400 rounded-2xl p-6 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-black font-bold text-xl w-12 h-12 rounded-full flex items-center justify-center">
                    {way.number}
                  </div>
                  <h3 className="text-xl font-bold text-white">{way.title}</h3>
                </div>
                <p className="text-gray-400">{way.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-500/10 to-yellow-500/10 border-y border-emerald-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-400">Oferta por Tempo Limitado</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              O Mercado de IA Está Crescendo <span className="text-yellow-400">300% ao Ano</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              Quem entrar agora terá vantagem competitiva. Não perca a janela de oportunidade de 2025.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { value: "R$ 2.500+", label: "Renda média mensal" },
                { value: "30 dias", label: "Para primeiros resultados" },
                { value: "Zero", label: "Investimento inicial" }
              ].map((stat, index) => (
                <div key={index} className="bg-[#2D2D2D]/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/20">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="cta-section" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-500/20 via-[#2D2D2D] to-yellow-500/20 border-2 border-emerald-500/30 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm">
              <DollarSign className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Comece Sua Jornada Lucrativa com IA <span className="text-emerald-400">Hoje Mesmo</span>
              </h2>
              
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Acesso imediato ao guia completo com estratégias práticas, ferramentas recomendadas e passo a passo detalhado.
              </p>

              {/* Price */}
              <div className="mb-8">
                <div className="text-gray-400 line-through text-xl mb-2">De R$ 97,00</div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                  R$ <span className="text-emerald-400">47</span>,00
                </div>
                <div className="text-yellow-400 font-semibold">Oferta especial de lançamento - 51% OFF</div>
              </div>

              {/* Benefits List */}
              <div className="bg-[#1a1a1a]/50 rounded-2xl p-6 mb-8 text-left max-w-md mx-auto">
                {[
                  "Acesso vitalício ao conteúdo",
                  "Atualizações gratuitas",
                  "Suporte por e-mail",
                  "Garantia de 7 dias"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 mb-3 last:mb-0">
                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                onClick={handleCTAClick}
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold px-12 py-8 text-xl shadow-2xl shadow-emerald-500/50 transition-all duration-300 hover:scale-105 w-full md:w-auto"
              >
                Garantir Minha Vaga Agora
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>

              <p className="text-gray-500 text-sm mt-6">
                🔒 Pagamento 100% seguro | ⚡ Acesso imediato após a compra
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2025 - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  )
}
