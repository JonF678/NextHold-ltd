import { Layout } from "@/components/layout/Layout";
import { Building2, Home, ShoppingBag, Landmark } from "lucide-react";

export default function Clients() {
  const industries = [
    {
      icon: Building2,
      title: "Corporate Offices",
      desc: "Creating productive, safe, and impressive workspaces for businesses. We handle everything from daily cleaning to HVAC maintenance so you can focus on your core business.",
      services: ["Janitorial", "Access Control", "HVAC Maintenance"]
    },
    {
      icon: Home,
      title: "Residential Estates",
      desc: "Comprehensive management for gated communities and apartment complexes. We ensure residents enjoy a hassle-free living environment with well-maintained grounds and reliable utilities.",
      services: ["Landscaping", "Security", "Waste Management"]
    },
    {
      icon: ShoppingBag,
      title: "Retail & Mixed-Use",
      desc: "High-traffic environments require rapid response and immaculate presentation. We keep shopping centers and mixed-use developments clean, safe, and fully operational.",
      services: ["Deep Cleaning", "Maintenance", "Customer Safety"]
    },
    {
      icon: Landmark,
      title: "Institutions & Public Facilities",
      desc: "Serving schools, hospitals, and public buildings with rigorous adherence to safety and hygiene standards.",
      services: ["Hygiene Services", "Compliance", "Asset Management"]
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-6">Who We Serve</h1>
          <p className="text-xl text-muted-foreground">
            We partner with diverse sectors across Ghana, delivering tailored facilities management solutions that respect the unique demands of each industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <div key={index} className="bg-white border border-border p-8 hover:border-primary/50 transition-colors group">
              <industry.icon className="w-12 h-12 text-slate-300 group-hover:text-primary transition-colors mb-6" />
              <h2 className="text-2xl font-serif mb-4">{industry.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {industry.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {industry.services.map((tag, i) => (
                  <span key={i} className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
