import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <div className="bg-slate-50 py-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground">Get in touch for a site visit or service consultation.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-serif mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Phone</p>
                    <a href="tel:+233248526794" className="text-lg font-medium hover:text-primary transition-colors">
                      +233 (0)248 526 794
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Email</p>
                    <a href="mailto:info@nexhold-facilities.com" className="text-lg font-medium hover:text-primary transition-colors">
                      info@nexhold-facilities.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Office</p>
                    <p className="text-lg font-medium">
                      #7 Oshimpa Street,<br />North-Kaneshie, Accra
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm shrink-0 text-primary">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Working Hours</p>
                    <p className="text-lg font-medium">Mon - Fri: 8am - 5pm</p>
                    <p className="text-sm text-muted-foreground">24/7 Response for Contracted Clients</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-6 bg-slate-900 text-slate-300 border-none">
              <h3 className="text-white font-serif text-xl mb-2">Emergency Service?</h3>
              <p className="mb-4 text-sm">Existing clients with SLAs can reach our 24/7 command center.</p>
              <div className="p-4 border border-slate-700 bg-slate-800 text-center">
                <p className="text-xs uppercase tracking-widest text-teal-500 font-bold mb-1">Emergency Line</p>
                <a href="tel:+233248526794" className="text-2xl font-bold text-white hover:text-teal-400 transition-colors">
                  +233 (0)248 526 794
                </a>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 md:p-10 border-border shadow-sm">
              <h2 className="text-2xl font-serif mb-6">Send us a Message</h2>
              <form className="space-y-6" action="mailto:info@nexhold-facilities.com" method="post" encType="text/plain">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                    <Input id="name" name="name" placeholder="John Doe" required className="h-12 bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                    <Input id="email" name="email" type="email" placeholder="john@company.com" required className="h-12 bg-slate-50" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                    <Input id="phone" name="phone" type="tel" placeholder="+233..." className="h-12 bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="type" className="text-sm font-medium">Property Type</label>
                    <Select name="property_type">
                      <SelectTrigger className="h-12 bg-slate-50">
                        <SelectValue placeholder="Select property type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="office">Corporate Office</SelectItem>
                        <SelectItem value="residential">Residential Estate</SelectItem>
                        <SelectItem value="retail">Retail / Mall</SelectItem>
                        <SelectItem value="industrial">Industrial / Warehouse</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">How can we help?</label>
                  <Textarea id="message" name="message" placeholder="Tell us about your facility management needs..." className="min-h-[150px] bg-slate-50 resize-none" required />
                </div>

                <Button type="submit" size="lg" className="w-full h-12 text-base rounded-none">
                  Send Message
                </Button>
                <p className="text-xs text-muted-foreground text-center pt-2">
                  Note: This form will open your default email client.
                </p>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
