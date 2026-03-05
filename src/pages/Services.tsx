import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Home, Wrench, Droplets, Trees, Waves, Sun, Hammer, Shield } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const SERVICES_DETAIL = [
  {
    id: "house-construction",
    title: "House Construction",
    icon: Home,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    desc: "We build custom homes from the ground up, tailored to your vision. Our team handles everything from foundation to finishing touches.",
    process: ["Initial Consultation", "Architectural Design", "Permits & Approvals", "Foundation & Framing", "Interior & Exterior Finishing", "Final Inspection"],
    benefits: ["Custom floor plans", "Premium materials", "Energy-efficient builds", "Full project management", "Warranty included"],
  },
  {
    id: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    icon: Wrench,
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    desc: "Transform your kitchen into a modern culinary masterpiece with custom cabinets, premium countertops, and state-of-the-art appliances.",
    process: ["Design Consultation", "Material Selection", "Demolition", "Installation", "Final Touches"],
    benefits: ["Custom cabinetry", "Granite & quartz countertops", "Modern lighting", "Open-concept layouts", "Smart storage solutions"],
  },
  {
    id: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    icon: Droplets,
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    desc: "Create a spa-like retreat with luxury tiles, modern showers, elegant vanities, and premium fixtures.",
    process: ["Consultation & Design", "Material Selection", "Plumbing Updates", "Tile & Fixture Installation", "Final Walkthrough"],
    benefits: ["Walk-in showers", "Heated flooring", "Custom vanities", "Luxury tile work", "ADA-compliant options"],
  },
  {
    id: "backyard-remodeling",
    title: "Backyard Remodeling",
    icon: Trees,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    desc: "Design stunning outdoor living spaces with patios, outdoor kitchens, fire pits, and beautiful landscaping.",
    process: ["Site Assessment", "Landscape Design", "Hardscaping", "Planting & Softscaping", "Lighting & Final Details"],
    benefits: ["Custom patios & decks", "Outdoor kitchens", "Fire pits & fireplaces", "Water features", "Ambient lighting"],
  },
  {
    id: "pool-construction",
    title: "Pool Construction",
    icon: Waves,
    img: "https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=800&q=80",
    desc: "Custom pool design and construction to create your personal backyard oasis with spas, waterfalls, and more.",
    process: ["Design & Engineering", "Excavation", "Plumbing & Electrical", "Gunite & Tile", "Decking & Landscaping"],
    benefits: ["Infinity edge pools", "Spa integration", "Waterfalls & fountains", "LED lighting", "Automated systems"],
  },
  {
    id: "solar-installation",
    title: "Solar Installation",
    icon: Sun,
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    desc: "Reduce your energy bills with professional solar panel installation. We handle design, permits, and installation.",
    process: ["Energy Assessment", "System Design", "Permitting", "Installation", "Grid Connection"],
    benefits: ["Lower energy bills", "Tax incentives", "Increased home value", "25-year warranty", "Monitoring system"],
  },
  {
    id: "roofing",
    title: "Roofing Services",
    icon: Hammer,
    img: "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=800&q=80",
    desc: "Expert roofing installation, repair, and replacement for all types of roofs. Quality materials and workmanship guaranteed.",
    process: ["Roof Inspection", "Material Selection", "Tear-off (if needed)", "Installation", "Clean-up & Inspection"],
    benefits: ["Shingle, tile & metal roofs", "Storm damage repair", "Energy-efficient options", "Extended warranties", "Free inspections"],
  },
  {
    id: "landscaping",
    title: "Landscaping",
    icon: Trees,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    desc: "Professional landscape design and installation for stunning curb appeal and functional outdoor spaces.",
    process: ["Site Analysis", "Design Concept", "Material Selection", "Installation", "Ongoing Maintenance"],
    benefits: ["Drought-tolerant designs", "Irrigation systems", "Seasonal color", "Retaining walls", "Lawn installation"],
  },
];

const ServicesPage = () => (
  <div>
    {/* Hero */}
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary-foreground mb-4">Our Services</h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">Comprehensive construction and remodeling solutions for every area of your home.</p>
      </div>
    </section>

    {/* Services */}
    {SERVICES_DETAIL.map((s, i) => (
      <section key={s.id} id={s.id} className={`section-padding ${i % 2 === 0 ? "" : "bg-secondary"}`}>
        <div className={`container-max grid md:grid-cols-2 gap-12 items-center`}>
          <AnimatedSection direction={i % 2 === 0 ? "left" : "right"} className={i % 2 !== 0 ? "md:order-2" : ""}>
            <div className="img-zoom rounded-2xl overflow-hidden card-shadow">
              <img src={s.img} alt={s.title} className="w-full h-[350px] object-cover" />
            </div>
          </AnimatedSection>
          <AnimatedSection direction={i % 2 === 0 ? "right" : "left"} className={i % 2 !== 0 ? "md:order-1" : ""}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground">{s.title}</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
            <div className="mb-6">
              <h4 className="font-heading font-semibold text-foreground mb-3">Our Process</h4>
              <div className="space-y-2">
                {s.process.map((step, j) => (
                  <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-6 h-6 rounded-full gradient-accent flex items-center justify-center text-xs font-bold text-foreground shrink-0">{j + 1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <h4 className="font-heading font-semibold text-foreground mb-3">Key Benefits</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {s.benefits.map(b => (
                  <div key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0" /> {b}
                  </div>
                ))}
              </div>
            </div>
            <Link to="/about#contact" className="gradient-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
              Get Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    ))}
  </div>
);

export default ServicesPage;
