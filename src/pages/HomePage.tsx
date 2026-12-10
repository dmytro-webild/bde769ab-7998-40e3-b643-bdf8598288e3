import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { CheckCircle2, Home, Sparkles, Star } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="Flores Cleaning Company"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Google",
            text: "4.8 stars from 111 Google reviews.",
            href: "#testimonial"
          }}
          title="A clean home, down to the details."
          description="Family-owned house cleaning in Lago Vista, Leander, and nearby communities."
          primaryButton={{
            text: "Book a Cleaning",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/large-couch-with-cushions-glass-table_1203-441.jpg",
              imageAlt: "modern living room with orange pillows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/white-sofa-with-orange-cushions_1122-1474.jpg",
              imageAlt: "modern living room sofa"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/minimalist-dining-room-with-white-furniture-natural-light_23-2151983255.jpg",
              imageAlt: "minimalist dining room"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/couch-with-cushions_1203-449.jpg",
              imageAlt: "modern living room with couch and cushions"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sofa_1203-3069.jpg",
              imageAlt: "modern living room with orange pillows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-modern-plants-deco_23-2149198550.jpg",
              imageAlt: "potted plants on wooden chair"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/small-stool_1203-505.jpg",
              imageAlt: "Small stool"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-pregnant-woman-working-laptop_23-2149144871.jpg",
              imageAlt: "Close up on young pregnant woman working on laptop"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Services"
          title="Care for every corner"
          titleMuted="of your home."
          items={[
            {
              title: "Standard House Cleaning",
              description: "Routine upkeep to keep your home smelling fresh and looking its best every single week.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-modern-plants-deco_23-2149198542.jpg",
              imageAlt: "Beautiful and modern plants deco",
              button: {
                text: "Book a Cleaning",
                href: "#contact"
              }
            },
            {
              title: "Deep Cleaning",
              description: "A comprehensive, detail-oriented scrub that tackles hidden dust and persistent grime.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-playing-with-spray-bottle_23-2148541321.jpg",
              imageAlt: "Side view woman playing with a spray bottle",
              button: {
                text: "Book a Cleaning",
                href: "#contact"
              }
            },
            {
              title: "Move-In & Move-Out Cleaning",
              description: "Full-scale cleaning service to ensure your transition is seamless and stress-free.",
              imageSrc: "https://img.b2bpic.net/free-photo/various-cleaning-products-basket-black-surface_23-2147860479.jpg",
              imageAlt: "Various cleaning products in basket over black surface",
              button: {
                text: "Book a Cleaning",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Clear Rates"
          title="Simple pricing,"
          titleMuted="tailored for you."
          primaryButton={{
            text: "Book a Cleaning",
            href: "#about"
          }}
          items={[
            {
              title: "Standard Clean",
              price: "By Quote",
              unit: "per visit",
              description: "Routine upkeep to keep your kitchen, bathrooms, and living spaces spotless.",
              features: [
                "Dusting and wiping surfaces",
                "Vacuuming and mopping floors",
                "Bathroom and kitchen care",
                "Trash removal and tidy up"
              ]
            },
            {
              title: "Deep Clean",
              price: "By Quote",
              unit: "one-time",
              description: "Detailed top-to-bottom cleaning for homes needing extra care and attention.",
              features: [
                "Includes standard clean tasks",
                "Baseboards and window sills",
                "Deep kitchen appliance wiping",
                "Detailed bathroom scrubbing"
              ]
            },
            {
              title: "Move Clean",
              price: "By Quote",
              unit: "per move",
              description: "Thorough cleaning for empty residences moving in or out near Lago Vista.",
              features: [
                "Inside cabinets and drawers",
                "Interior glass and fixtures",
                "Full floor and trim sanitizing",
                "Move in or move out ready"
              ]
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Tell us about"
          titleMuted="your home."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Phone or email",
            company: "ZIP & home size",
            message: "Cleaning type & details"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            email: "Phone or email address",
            company: "78645, 3 bed / 2 bath",
            message: "Specify cleaning type, preferred date, or special requests."
          }}
          primaryButton={{
            text: "Send Quote Request"
          }}
          note="We review your home details and deliver a custom estimate quickly."
          successText="Thank you! We received your request and will contact you shortly."
          imageSrc="https://img.b2bpic.net/free-photo/modern-interior-design-interior_23-2151929558.jpg"
          imageAlt="Modern interior design interior"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Why Choose Flores"
          title="House cleaning made simple."
          titleMuted="Experience the Flores family standard."
          otherTitle="Ordinary Cleaners"
          otherItems={[
            "Inconsistent crews and missed room details",
            "Hidden charges and unclear quote estimates",
            "Rushed visits with unpredictable arrival times",
            "Difficult booking with slow response times",
            "Lack of personal local accountability"
          ]}
          brandName="Flores Cleaning"
          brandIcon={Sparkles}
          items={[
            "Dedicated family team on every visit",
            "Clear quotes with no hidden fees",
            "Punctual arrival windows for every job",
            "Fast online booking and quote requests",
            "Trusted local team in Lago Vista"
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Client Reviews"
          title="What our clients say"
          titleMuted="about our work."
          secondaryButton={{
            text: "Book a Cleaning",
            href: "#about"
          }}
          testimonials={[
            {
              quote: "My home always smells fresh and she pays attention to special detail.",
              name: "Holly Brooks",
              role: "Homeowner",
              company: "Lago Vista",
              icon: Sparkles
            },
            {
              quote: "They brought our living room back to life after our move. Timely, thorough, and extremely trustworthy.",
              name: "Caleb Coleman",
              role: "Homeowner",
              company: "Leander",
              icon: Home
            },
            {
              quote: "Reliable weekly house cleaning. Walking into a sparkling clean kitchen every Friday afternoon is absolute bliss.",
              name: "Imogen Walsh",
              role: "Homeowner",
              company: "Lago Vista",
              icon: CheckCircle2
            },
            {
              quote: "Moving out was stress-free because Flores Cleaning handled every nook and cranny. Passed inspection easily!",
              name: "Jordan Graham",
              role: "Homeowner",
              company: "Leander",
              icon: Star
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>
    </>
  );
}
