import Image from "next/image"
import { Utensils, Heart, Users } from "lucide-react"

const features = [
  {
    icon: Utensils,
    title: "Cuisine Authentique",
    description: "Des recettes traditionnelles ivoiriennes préparées avec passion et savoir-faire.",
  },
  {
    icon: Heart,
    title: "Ingrédients Frais",
    description: "Nous sélectionnons quotidiennement les meilleurs produits du marché local.",
  },
  {
    icon: Users,
    title: "Ambiance Conviviale",
    description: "Un cadre chaleureux où se mêlent tradition et modernité pour des moments inoubliables.",
  },
]

export function AboutSection() {
  return (
    <section id="apropos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/chef-cooking.jpg"
                alt="Notre chef en cuisine"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-secondary font-medium mb-2 tracking-wider uppercase">
              À Propos
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Notre Histoire
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Fondé en 2010 au cœur d&apos;Abidjan, <strong className="text-foreground">Le Délice</strong> est 
                né de la passion d&apos;une famille ivoirienne pour la gastronomie traditionnelle de 
                la Côte d&apos;Ivoire.
              </p>
              <p>
                Notre mission est de faire découvrir les richesses culinaires de notre pays 
                à travers des plats authentiques, préparés selon les recettes transmises 
                de génération en génération par nos grands-mères.
              </p>
              <p>
                Chaque jour, notre équipe de chefs talentueux sélectionne les meilleurs 
                ingrédients frais du marché pour vous offrir une expérience gustative 
                exceptionnelle dans une ambiance chaleureuse et familiale.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto sm:mx-0 mb-3">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
