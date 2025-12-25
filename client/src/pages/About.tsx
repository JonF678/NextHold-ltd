import { Layout } from "@/components/layout/Layout";
import { Check } from "lucide-react";
import teamImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_08_42_PM_1766693336065.png"; 
import energyImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_25_33_PM_1766694343880.png";
import communityImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_31_09_PM_1766694677343.png";

export default function About() {
  return (
    <Layout>
      <div className="bg-slate-50 py-20 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-serif font-medium mb-8">
            Ghana’s most trusted facilities management partner.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            At NEXHOLD Facilities, we believe that a well-managed building does more than just function—it elevates the experience of everyone inside it.
          </p>
        </div>
      </div>

      {/* Mission / Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-10">
              <div>
                <h3 className="text-primary font-semibold uppercase tracking-wider mb-2">Our Vision</h3>
                <p className="text-3xl font-serif text-foreground">
                  To be the most trusted and innovative facilities management partner in Ghana.
                </p>
              </div>
              <div>
                <h3 className="text-primary font-semibold uppercase tracking-wider mb-2">Our Mission</h3>
                <p className="text-3xl font-serif text-foreground">
                  Delivering smart, efficient, and sustainable FM solutions that keep properties safe, functional, and profitable.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-slate-200 overflow-hidden">
                <img src={communityImg} alt="Residential Community" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-xl max-w-xs border border-border hidden md:block">
                <p className="font-serif italic text-lg text-slate-600">
                  "Excellence is not an act, but a habit. We bring that habit to your facility every single day."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech & Innovation */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-last lg:order-first aspect-video overflow-hidden border border-slate-700">
              <img src={energyImg} alt="Energy Monitoring Dashboard" className="w-full h-full object-cover opacity-90" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Driven by Technology</h2>
              <p className="text-slate-400 text-lg mb-8">
                We leverage real-time monitoring and energy management dashboards to optimize your facility's performance. Our data-driven approach reduces utility costs and extends the lifespan of your MEP assets.
              </p>
              <ul className="space-y-4">
                {[
                  "Real-time Energy Monitoring",
                  "Predictive Asset Maintenance",
                  "Digital Service Reporting",
                  "Utility Optimization Dashboards"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Our Approach</h2>
            <p className="text-muted-foreground text-lg">
              We combine proactive management with deep technical expertise to ensure your property remains an asset, not a liability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Assess", desc: "We begin with a thorough audit of your facility's current performance and safety status." },
              { title: "Optimize", desc: "Our team develops a custom management plan to improve efficiency and reduce costs." },
              { title: "Maintain", desc: "We execute ongoing preventive and corrective services with transparent reporting." }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-white border border-border">
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-sm mb-6 font-serif text-2xl font-bold">
                  {i + 1}
                </div>
                <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Why Choose NEXHOLD?</h2>
              <p className="text-slate-400 text-lg mb-8">
                In a market filled with generalists, we are specialists. We combine technical expertise with a service-first mindset.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Skilled & Vetted Team",
                  "24/7 Emergency Response",
                  "Transparent Reporting",
                  "Safety & Compliance Focused",
                  "Tech-Driven Monitoring",
                  "Cost-Effective Solutions"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-full min-h-[400px] bg-slate-800 relative overflow-hidden">
               <img src={teamImg} alt="Our Team" className="w-full h-full object-cover opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 p-8">
                 <h3 className="text-2xl font-serif text-white mb-2">People First</h3>
                 <p className="text-slate-400">Our staff are our greatest asset. We invest in their training and safety so they can take better care of your property.</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
