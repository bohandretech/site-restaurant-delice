"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const categories = [
  { id: "entrees", label: "Entrées" },
  { id: "plats", label: "Plats Principaux" },
  { id: "accompagnements", label: "Accompagnements" },
  { id: "boissons", label: "Boissons" },
]

const menuItems = {
  entrees: [
    {
      name: "Salade Ivoirienne",
      description: "Mélange de légumes frais avec vinaigrette aux épices locales",
      price: "2 500",
      image: "/images/alloco.jpg",
    },
    {
      name: "Brochettes de Bœuf",
      description: "Tendres morceaux de bœuf grillés aux épices",
      price: "3 500",
      image: "/images/kedjenou.jpg",
    },
    {
      name: "Accras de Morue",
      description: "Beignets croustillants de morue aux herbes",
      price: "3 000",
      image: "/images/attieke-poisson.jpg",
    },
  ],
  plats: [
    {
      name: "Attiéké Poisson Braisé",
      description: "Semoule de manioc accompagnée de poisson braisé, tomates et oignons",
      price: "6 500",
      popular: true,
      image: "/images/attieke-poisson.jpg",
    },
    {
      name: "Kédjenou de Poulet",
      description: "Poulet mijoté aux légumes dans une sauce traditionnelle",
      price: "7 000",
      popular: true,
      image: "/images/kedjenou.jpg",
    },
    {
      name: "Sauce Graine",
      description: "Sauce à base de noix de palme avec viande ou poisson, servi avec foutou",
      price: "6 000",
      image: "/images/kedjenou.jpg",
    },
    {
      name: "Garba",
      description: "Attiéké avec thon frit, piment et oignons - le plat populaire d'Abidjan",
      price: "3 500",
      image: "/images/attieke-poisson.jpg",
    },
  ],
  accompagnements: [
    {
      name: "Alloco",
      description: "Bananes plantains frites dorées",
      price: "1 500",
      image: "/images/alloco.jpg",
    },
    {
      name: "Foutou Banane",
      description: "Purée de banane plantain traditionnelle",
      price: "1 500",
      image: "/images/alloco.jpg",
    },
    {
      name: "Attiéké Nature",
      description: "Semoule de manioc fraîche",
      price: "1 000",
      image: "/images/attieke-poisson.jpg",
    },
  ],
  boissons: [
    {
      name: "Bissap",
      description: "Jus d'hibiscus rafraîchissant",
      price: "1 000",
      image: "/images/hero-restaurant.jpg",
    },
    {
      name: "Gnamakoudji",
      description: "Jus de gingembre maison",
      price: "1 000",
      image: "/images/hero-restaurant.jpg",
    },
    {
      name: "Jus de Baobab",
      description: "Boisson onctueuse au fruit du baobab",
      price: "1 200",
      image: "/images/hero-restaurant.jpg",
    },
  ],
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("plats")

  return (
    <section id="menu" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-secondary font-medium mb-2 tracking-wider uppercase">
            Notre Menu
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Saveurs d&apos;Ivoire
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des plats traditionnels préparés avec des ingrédients frais et locaux, 
            selon les recettes transmises de génération en génération.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-primary/10"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {"popular" in item && item.popular && (
                  <span className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Populaire
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <span className="text-primary font-bold whitespace-nowrap ml-4">
                    {item.price} CFA
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground mt-8 text-sm">
          * Prix en Francs CFA. Service et taxes inclus.
        </p>
      </div>
    </section>
  )
}
