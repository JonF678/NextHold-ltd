import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Shield, Leaf, Wrench, BarChart3, Clock, Users, Phone, UserCheck, Wallet, ClipboardCheck } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_08_42_PM_1766693336065.png";
import cleaningImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_10_37_PM_1766693482933.png";
import hvacImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_14_57_PM_1766693717475.png";
import securityImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_20_09_PM_1766694021620.png";
import landscapingImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_21_02_PM_1766694073441.png";
import energyImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_25_33_PM_1766694343880.png";
import wasteImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_25_29_PM_1766694343881.png";
import communityImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_31_09_PM_1766694677343.png";
import communityTalkImg from "@assets/ChatGPT_Image_Dec_25,_2025,_08_32_36_PM_1766694765158.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase">
                Facilities Management Ghana
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-foreground">
                Total Asset Management. <br />
                <span className="text-primary italic">Unrivaled Expertise.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Optimizing performance, safety, and sustainability for commercial and residential properties across Accra and beyond.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact">
                  <Button size="lg" className="rounded-none h-14 px-8 text-base bg-foreground text-background hover:bg-primary hover:text-white transition-colors">
                    Get a Quote
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="rounded-none h-14 px-8 text-base border-foreground/20 hover:bg-foreground/5">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <div className="aspect-[4/5] bg-slate-100 overflow-hidden relative group">
                    <img src={heroImg} alt="Our Team" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="aspect-square bg-slate-100 overflow-hidden relative group">
                    <img src={energyImg} alt="Energy Monitoring" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square bg-slate-100 overflow-hidden relative group">
                    <img src={cleaningImg} alt="Cleaning Services" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="aspect-[4/5] overflow-hidden relative group">
                    <img src={hvacImg} alt="HVAC Maintenance" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 border border-primary/20 rounded-full" />
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-sand via-transparent to-transparent opacity-50 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Property Management Section */}
      <section className="py-24 bg-slate-50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeIn} className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">Property Management, <br/><span className="text-primary">handled properly.</span></h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              From finding tenants to collecting rent and coordinating maintenance, we keep your property performing — with clear reporting and fast response.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: UserCheck, 
                title: "Tenant Sourcing & Screening", 
                desc: "We find and vet high-quality tenants through rigorous background and reference checks, ensuring long-term stability for your asset." 
              },
              { 
                icon: Wallet, 
                title: "Rent Collection & Reporting", 
                desc: "Automated rent collection and transparent financial reporting so you stay informed about your property's performance in real-time." 
              },
              { 
                icon: ClipboardCheck, 
                title: "Inspections & Maintenance Coordination", 
                desc: "Regular site inspections and immediate coordination of repairs using our in-house technical teams to preserve your property's value." 
              }
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-10 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300" />
                <card.icon className="w-12 h-12 text-primary mb-8" />
                <h3 className="text-2xl font-serif font-medium mb-4">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage Strip */}
      <div className="bg-slate-900 text-slate-300 py-12 border-b border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-800 rounded-sm text-primary">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-medium">Safety First</h4>
                <p className="text-sm text-slate-500">ISO Standards</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-800 rounded-sm text-primary">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-medium">Sustainability</h4>
                <p className="text-sm text-slate-500">Green Practices</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-800 rounded-sm text-primary">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-medium">Transparent</h4>
                <p className="text-sm text-slate-500">Real-time Reporting</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-800 rounded-sm text-primary">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-medium">Expert Team</h4>
                <p className="text-sm text-slate-500">Vetted Professionals</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Integrated Management Solutions</h2>
            <p className="text-muted-foreground text-lg">
              We provide comprehensive facilities management services tailored to the unique needs of Ghanaian properties.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Wrench, title: "Maintenance & Repairs", desc: "Preventive and corrective MEP maintenance keeping systems running." },
              { icon: CheckCircle2, title: "Cleaning & Janitorial", desc: "High-standard cleaning for corporate and residential spaces." },
              { icon: Shield, title: "Security & Access", desc: "Manned guarding and electronic access control systems." },
              { icon: BarChart3, title: "Energy Management", desc: "Utility monitoring and optimization to reduce costs." },
              { icon: Leaf, title: "Landscaping", desc: "Groundskeeping and aesthetic maintenance for exteriors." },
              { icon: Users, title: "Waste Management", desc: "Efficient collection and eco-friendly disposal solutions." }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <service.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-serif font-medium mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.desc}</p>
                <Link href="/services">
                  <span className="inline-flex items-center text-sm font-semibold text-foreground group-hover:text-primary cursor-pointer">
                    Learn more <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Focus Section */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                Safety and Security <br/><span className="text-primary">Without Compromise</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our manned guarding and electronic security solutions provide peace of mind for residential estates and corporate facilities across Accra.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Professional Manned Guarding",
                  "24/7 Access Control Monitoring",
                  "Integrated Emergency Response",
                  "Patrol Management Systems"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/services">
                <Button className="rounded-none px-8">View Security Solutions</Button>
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video bg-slate-200 overflow-hidden shadow-xl"
            >
              <img src={securityImg} alt="Security Services" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Landscaping & Environment Section */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 order-last lg:order-first"
            >
              <div className="aspect-[3/4] overflow-hidden shadow-lg">
                <img src={landscapingImg} alt="Landscaping Team" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[3/4] overflow-hidden mt-8 shadow-lg">
                <img src={wasteImg} alt="Waste Management" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                Sustainable <br/><span className="text-primary">Groundskeeping</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our landscaping team ensures your property's exterior is as impressive as its interior, using sustainable practices to maintain lush, professional environments.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-50 border border-border">
                  <h4 className="font-bold text-primary mb-1">Waste Management</h4>
                  <p className="text-sm text-muted-foreground">Eco-friendly disposal and recycling.</p>
                </div>
                <div className="p-4 bg-slate-50 border border-border">
                  <h4 className="font-bold text-primary mb-1">Precision Care</h4>
                  <p className="text-sm text-muted-foreground">Expert grounds maintenance.</p>
                </div>
              </div>
              <Link href="/services">
                <Button className="rounded-none px-8">View All Services</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Residential Community Focus */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video bg-slate-100 overflow-hidden shadow-xl"
            >
              <img src={communityTalkImg} alt="Community Management" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                Empowering <br/><span className="text-primary">Residential Communities</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We provide a safe and serene environment for families to thrive. Our residential facilities management focuses on community safety, cleanliness, and proactive care.
              </p>
              <div className="aspect-video w-full overflow-hidden mb-8 border border-border shadow-lg">
                 <img src={communityImg} alt="Family in community" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Work / Pillars */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3 sticky top-24">
              <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                Our Approach to <br/><span className="text-primary">Excellence</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We don't just fix problems; we prevent them. Our proactive methodology ensures your asset value is preserved.
              </p>
              <Link href="/about">
                <Button variant="outline" className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-white">
                  More About Us
                </Button>
              </Link>
            </div>

            <div className="lg:w-2/3 space-y-12">
              {[
                { 
                  step: "01", 
                  title: "Proactive Management", 
                  desc: "We implement scheduled preventive maintenance to catch issues before they become costly repairs. Our data-driven approach predicts failures and optimizes asset lifecycles." 
                },
                { 
                  step: "02", 
                  title: "Sustainability Focus", 
                  desc: "Every operation is analyzed for environmental impact. From eco-friendly cleaning agents to energy-efficient lighting retrofits, we help you lower your carbon footprint." 
                },
                { 
                  step: "03", 
                  title: "Partnership Model", 
                  desc: "We act as an extension of your team, not just a vendor. We align our KPIs with your business goals, ensuring our services directly contribute to your bottom line." 
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 border-b border-border pb-12 last:border-0">
                  <span className="text-5xl font-serif text-slate-200 font-bold">{item.step}</span>
                  <div>
                    <h3 className="text-2xl font-medium mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Ready to elevate your facility management?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Contact NEXHOLD today for a comprehensive assessment and tailored proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/contact">
               <Button size="lg" className="rounded-none h-14 px-10 bg-primary text-white hover:bg-primary/90 text-lg">
                 Get in Touch
               </Button>
             </Link>
             <a href="tel:+233248526794">
                <Button variant="outline" size="lg" className="rounded-none h-14 px-10 border-slate-700 text-white hover:bg-slate-800 text-lg">
                  <Phone className="mr-2 w-5 h-5" /> Call Now
                </Button>
             </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
