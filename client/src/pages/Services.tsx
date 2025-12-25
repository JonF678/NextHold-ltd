import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Wrench, Sparkles, ShieldCheck, Zap, Flower, Trash2, HardHat, Check } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "maintenance",
      icon: Wrench,
      title: "Building Maintenance & Repairs",
      outcome: "Ensuring all mechanical, electrical, and plumbing systems function at peak efficiency.",
      includes: [
        "Preventive MEP maintenance",
        "HVAC system servicing",
        "Plumbing & drainage repairs",
        "Electrical system monitoring",
        "Painting & fabric maintenance"
      ],
      bestFor: "Commercial offices, Residential complexes"
    },
    {
      id: "cleaning",
      icon: Sparkles,
      title: "Cleaning & Janitorial Services",
      outcome: "Creating pristine, hygienic environments that enhance occupant wellbeing.",
      includes: [
        "Daily office cleaning",
        "Deep carpet & upholstery cleaning",
        "Facade & window cleaning",
        "Post-construction cleaning",
        "Washroom hygiene services"
      ],
      bestFor: "Corporate HQs, Retail spaces, Hospitals"
    },
    {
      id: "security",
      icon: ShieldCheck,
      title: "Security & Access Management",
      outcome: "Protecting assets and people with integrated manned and electronic security.",
      includes: [
        "Manned guarding (24/7)",
        "CCTV monitoring systems",
        "Access control management",
        "Visitor management",
        "Emergency response protocols"
      ],
      bestFor: "Gated communities, High-value assets"
    },
    {
      id: "energy",
      icon: Zap,
      title: "Energy & Utility Management",
      outcome: "Reducing operational costs through smart consumption monitoring and optimization.",
      includes: [
        "Energy audits & reporting",
        "Generator maintenance & fueling",
        "Water resource management",
        "Sustainable retrofit consulting"
      ],
      bestFor: "Large industrial facilities, Office towers"
    },
    {
      id: "landscaping",
      icon: Flower,
      title: "Landscaping & Groundskeeping",
      outcome: "Maintaining beautiful, healthy exterior spaces that impress visitors.",
      includes: [
        "Lawn care & mowing",
        "Planting & pruning",
        "Irrigation system maintenance",
        "Pest control (fumigation)",
        "Hardscape cleaning"
      ],
      bestFor: "Residential estates, Corporate campuses"
    },
    {
      id: "waste",
      icon: Trash2,
      title: "Waste Management",
      outcome: "Responsible disposal and recycling in compliance with environmental standards.",
      includes: [
        "Daily waste collection",
        "Recycling segregation",
        "Hazardous waste handling",
        "Sewage treatment plant maintenance"
      ],
      bestFor: "All property types"
    },
    {
      id: "project",
      icon: HardHat,
      title: "Project & Renovation Support",
      outcome: "Delivering capital projects on time, within budget, and to quality standards.",
      includes: [
        "Office fit-outs",
        "Refurbishment supervision",
        "Space planning",
        "Vendor management"
      ],
      bestFor: "Clients expanding or renovating"
    }
  ];

  return (
    <Layout>
      <div className="bg-slate-50 border-b border-border py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            We offer a full spectrum of facilities management services designed to keep your property safe, functional, and profitable.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid grid-cols-1 gap-16">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-b border-border pb-16 last:border-0 last:pb-0">
              <div className="md:col-span-4">
                <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-sm mb-6 text-primary">
                  <service.icon size={32} />
                </div>
                <h2 className="text-3xl font-serif mb-4">{service.title}</h2>
                <div className="inline-block bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">
                  Best for: {service.bestFor}
                </div>
              </div>
              
              <div className="md:col-span-8 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Outcome</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {service.outcome}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">What's Included</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link href="/contact">
                    <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white">
                      Request Quote for {service.title}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif mb-6">Need a custom solution?</h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            We understand every property is unique. Contact us to discuss a tailored facilities management plan that fits your specific requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-none bg-white text-primary hover:bg-white/90">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
