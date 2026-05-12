import Link from "next/link"
import { Facebook, Instagram } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#2C1A0E] text-[#FAF7F2]">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-3xl font-bold text-secondary">
                Le Délice
              </span>
            </Link>
            <p className="text-[#FAF7F2]/70 max-w-md leading-relaxed">
              Restaurant ivoirien authentique au cœur d&apos;Abidjan. 
              Découvrez les saveurs traditionnelles de la Côte d&apos;Ivoire 
              dans une ambiance chaleureuse et conviviale.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FAF7F2]/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-[#2C1A0E] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FAF7F2]/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-[#2C1A0E] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-secondary">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: "#accueil", label: "Accueil" },
                { href: "#menu", label: "Notre Menu" },
                { href: "#apropos", label: "À Propos" },
                { href: "#reservation", label: "Réservation" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#FAF7F2]/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-secondary">
              Contact
            </h4>
            <ul className="space-y-3 text-[#FAF7F2]/70">
              <li>Zone 4, Rue des Jardins</li>
              <li>Marcory, Abidjan</li>
              <li>+225 07 00 00 00 00</li>
              <li>contact@ledelice.ci</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#FAF7F2]/10 mt-12 pt-8 text-center text-[#FAF7F2]/50 text-sm">
          <p>
            © {currentYear} Le Délice. Tous droits réservés. 
            Fait avec amour à Abidjan.
          </p>
        </div>
      </div>
    </footer>
  )
}
