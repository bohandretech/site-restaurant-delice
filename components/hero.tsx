import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-restaurant.jpg"
          alt="Restaurant Le Délice - Intérieur chaleureux"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A0E]/90 via-[#2C1A0E]/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-2xl">
          <p className="text-secondary font-medium mb-4 tracking-wider uppercase">
            Restaurant Ivoirien à Abidjan
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-[#FAF7F2] mb-6 leading-tight text-balance">
            Les Saveurs Authentiques de la Côte d&apos;Ivoire
          </h1>
          <p className="text-[#FAF7F2]/90 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
            Découvrez une cuisine traditionnelle ivoirienne préparée avec passion 
            et des ingrédients frais du marché. Une expérience culinaire unique 
            dans une ambiance chaleureuse et conviviale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8"
            >
              <Link href="#reservation">
                Réserver une table
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="bg-white border-white text-[#2C1A0E] hover:bg-white hover:text-[#D4A017] font-semibold px-8"
            >
              <Link href="#menu">
                Voir le menu
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#FAF7F2]/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#FAF7F2]/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
