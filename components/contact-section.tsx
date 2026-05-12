import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    details: ["Zone 4, Rue des Jardins", "Marcory, Abidjan", "Côte d'Ivoire"],
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: ["+225 07 00 00 00 00", "+225 05 00 00 00 00"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["contact@ledelice.ci", "reservation@ledelice.ci"],
  },
]

const hours = [
  { day: "Lundi - Vendredi", time: "11h30 - 15h00 / 18h30 - 23h00" },
  { day: "Samedi", time: "12h00 - 23h00" },
  { day: "Dimanche", time: "12h00 - 16h00" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-secondary font-medium mb-2 tracking-wider uppercase">
            Contact
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Venez Nous Voir
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Nous serions ravis de vous accueillir. N&apos;hésitez pas à nous contacter 
            pour toute question ou réservation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {info.title}
              </h3>
              {info.details.map((detail, idx) => (
                <p key={idx} className="text-muted-foreground">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Hours */}
        <div className="mt-12 bg-card rounded-xl p-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-primary" />
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              Horaires d&apos;Ouverture
            </h3>
          </div>
          <div className="space-y-4">
            {hours.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-3 border-b border-border last:border-0"
              >
                <span className="font-medium text-foreground">{item.day}</span>
                <span className="text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-12 rounded-xl overflow-hidden h-64 md:h-96 bg-card">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.5089668854377!2d-3.9954444!3d5.3262478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1eb7c55555555%3A0x5555555555555555!2sMarcory%2C%20Abidjan%2C%20C%C3%B4te%20d&#39;Ivoire!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localisation Le Délice"
          />
        </div>
      </div>
    </section>
  )
}
