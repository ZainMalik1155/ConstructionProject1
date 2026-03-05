import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Star, Phone, Mail, MapPin, Send, ChevronDown, ChevronUp, Users, Target, Eye, Award } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useState } from "react";

const TEAM = [
  { name: "James Walker", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
  { name: "Maria Garcia", role: "Project Manager", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80" },
  { name: "Robert Chen", role: "Lead Architect", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80" },
  { name: "Lisa Thompson", role: "Interior Designer", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80" },
];

const BLOGS = [
  { title: "Top Kitchen Remodeling Ideas for 2024", content: "Discover the latest trends in kitchen design including open shelving, waterfall islands, smart appliances, and bold backsplash choices that can transform your cooking space into a modern masterpiece.", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", date: "Jan 15, 2024" },
  { title: "Bathroom Renovation Tips & Tricks", content: "Expert advice on maximizing space with floating vanities, choosing the right tile patterns, creating a spa-like atmosphere with rain showers, and budgeting for your bathroom renovation project.", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", date: "Feb 8, 2024" },
  { title: "Best Backyard Design Trends", content: "Turn your outdoor space into a beautiful retreat with fire pits, pergolas, outdoor kitchens, native plant gardens, and smart landscape lighting for year-round enjoyment.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", date: "Mar 1, 2024" },
  { title: "Pool Maintenance Guide", content: "Keep your pool crystal clear with our guide on pH balance, seasonal maintenance schedules, equipment care, and when to call a professional for repairs.", img: "https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=600&q=80", date: "Mar 20, 2024" },
  { title: "Modern Home Renovation Trends", content: "Explore the hottest trends in home renovation, from sustainable materials and smart home integration to multi-functional spaces and energy-efficient upgrades.", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80", date: "Apr 5, 2024" },
];

const FAQS = [
  { q: "How long does a typical remodeling project take?", a: "Project timelines vary by scope. Kitchen remodels typically take 4-8 weeks, bathrooms 2-4 weeks, and full home construction 6-12 months. We provide detailed timelines during the consultation." },
  { q: "What is the average cost of a renovation?", a: "Costs depend on the project type, materials, and scope. We offer free estimates to give you an accurate quote. Kitchen remodels range from $15K-$80K, and bathroom renovations from $8K-$40K." },
  { q: "Do you provide warranty on your work?", a: "Yes! We offer a comprehensive warranty on all our projects. Workmanship is covered for 2 years, and many of our material suppliers provide additional manufacturer warranties." },
  { q: "How can I request a free quote?", a: "Simply fill out our contact form, call us at (123) 456-7890, or email info@buildcraft.com. We'll schedule a free in-home consultation at your convenience." },
  { q: "Are you licensed and insured?", a: "Absolutely. BuildCraft is fully licensed, bonded, and insured in the state of California. We carry general liability and workers' compensation coverage for your protection." },
];

const SERVICES_LIST = [
  "House Construction", "Kitchen Remodeling", "Bathroom Remodeling", "Pool Construction",
  "Backyard Remodeling", "Landscaping", "Solar Installation", "Roofing Services",
];

const AboutPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary-foreground mb-4">About BuildCraft</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">Learn about our story, team, blog, and how to get in touch.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-accent" /> Our Story
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">Building Dreams Since <span className="text-primary">2012</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded by James Walker, BuildCraft began with a simple mission: to deliver exceptional construction and remodeling services that transform houses into dream homes. What started as a small team of passionate builders has grown into one of Southern California's most trusted contractors.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              With over 12 years of experience, 150+ completed projects, and 400+ satisfied clients, we take pride in our commitment to quality craftsmanship, transparent communication, and on-time delivery.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, title: "Mission", desc: "Deliver outstanding construction services that exceed expectations." },
                { icon: Eye, title: "Vision", desc: "Be the most trusted contractor in Southern California." },
              ].map(item => (
                <div key={item.title} className="bg-secondary rounded-xl p-4">
                  <item.icon className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-heading font-bold text-foreground text-sm mb-1">{item.title}</h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="img-zoom rounded-2xl overflow-hidden card-shadow">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80" alt="BuildCraft team" className="w-full h-[400px] object-cover" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-secondary">
        <div className="container-max grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={150} suffix="+" label="Projects Completed" />
          <AnimatedCounter end={12} suffix="+" label="Years Experience" />
          <AnimatedCounter end={400} suffix="+" label="Happy Clients" />
          <AnimatedCounter end={25} suffix="+" label="Team Members" />
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Meet Our <span className="text-primary">Team</span></h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.1}>
                <div className="bg-card rounded-xl overflow-hidden card-shadow text-center group hover:-translate-y-1 transition-all duration-300">
                  <div className="img-zoom h-64">
                    <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-foreground">{m.name}</h3>
                    <p className="text-accent text-sm font-medium">{m.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section-padding bg-secondary" id="blog">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Our <span className="text-primary">Blog</span></h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOGS.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 0.1}>
                <div className="bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="img-zoom h-48">
                    <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <span className="text-accent text-xs font-semibold">{b.date}</span>
                    <h3 className="font-heading font-bold text-foreground mt-1 mb-2">{b.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">{b.content.substring(0, 120)}...</p>
                    <span className="text-primary text-sm font-semibold inline-flex items-center gap-1 cursor-pointer">Read More <ArrowRight className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-max max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Frequently Asked <span className="text-primary">Questions</span></h2>
          </AnimatedSection>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="bg-card rounded-xl card-shadow overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-foreground pr-4">{faq.q}</span>
                    {openFaq === i ? <ChevronUp className="w-5 h-5 text-primary shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5">
                      <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Elements */}
      <section className="section-padding bg-secondary">
        <div className="container-max text-center">
          <AnimatedSection>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-8">Why Trust <span className="text-primary">BuildCraft</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Award, label: "Licensed & Insured" },
              { icon: Star, label: "5-Star Reviews" },
              { icon: CheckCircle, label: "Satisfaction Guaranteed" },
              { icon: Users, label: "400+ Happy Clients" },
            ].map((t, i) => (
              <AnimatedSection key={t.label} delay={i * 0.1}>
                <div className="bg-card rounded-xl p-6 card-shadow">
                  <t.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="font-heading font-bold text-foreground text-sm">{t.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section-padding" id="contact">
        <div className="container-max grid md:grid-cols-2 gap-12">
          <AnimatedSection direction="left">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">Contact <span className="text-primary">Us</span></h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><Phone className="w-5 h-5 text-primary" /></div>
                <div><div className="text-sm text-muted-foreground">Phone</div><div className="font-semibold text-foreground">(123) 456-7890</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><Mail className="w-5 h-5 text-primary" /></div>
                <div><div className="text-sm text-muted-foreground">Email</div><div className="font-semibold text-foreground">info@buildcraft.com</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><MapPin className="w-5 h-5 text-primary" /></div>
                <div><div className="text-sm text-muted-foreground">Office</div><div className="font-semibold text-foreground">1234 Construction Ave, Los Angeles, CA 90001</div></div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-56">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27404345275!2d-118.69192047471653!3d34.02016130653294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1"
                className="w-full h-full border-0"
                loading="lazy"
                title="Office Location"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <form className="bg-card rounded-2xl p-6 md:p-8 card-shadow space-y-4" onSubmit={e => e.preventDefault()}>
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">Request a Free Quote</h3>
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <select className="w-full px-4 py-3 rounded-lg border border-border bg-background text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Select Service Needed</option>
                {SERVICES_LIST.map(s => <option key={s}>{s}</option>)}
              </select>
              <textarea rows={4} placeholder="Tell us about your project" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-heading font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Submit Request
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
