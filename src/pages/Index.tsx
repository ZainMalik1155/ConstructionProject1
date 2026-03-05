import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, ArrowRight, Star, ChevronLeft, ChevronRight, CheckCircle, MapPin, Phone, Mail, Send, Home, Wrench, Droplets, Trees, Waves, Sun, Hammer, ShieldCheck } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import HouseModelSection from "../components/houseModel";
import { useState } from "react";



const SERVICES = [
  { title: "House Construction", desc: "Custom-built homes from the ground up with premium materials and expert craftsmanship.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", icon: Home },
  { title: "Kitchen Remodeling", desc: "Transform your kitchen with modern cabinets, countertops, and stunning layouts.", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", icon: Wrench },
  { title: "Bathroom Remodeling", desc: "Luxury bathroom renovations featuring modern showers, tiles, and vanities.", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80", icon: Droplets },
  { title: "Backyard Remodeling", desc: "Create beautiful outdoor living spaces with patios, kitchens, and landscaping.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", icon: Trees },
  { title: "Pool Construction", desc: "Custom pool design and construction to create your personal oasis.", img: "https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=600&q=80", icon: Waves },
  { title: "Solar Installation", desc: "Energy-efficient solar panel installation to reduce your energy costs.", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", icon: Sun },
  { title: "Roofing Services", desc: "Expert roofing installation, repair, and replacement services.", img: "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=600&q=80", icon: Hammer },
  { title: "Landscaping", desc: "Professional landscaping design and maintenance for stunning curb appeal.", img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", icon: Trees },
];

const TESTIMONIALS = [
  { name: "Sarah Johnson", role: "Homeowner, Los Angeles", rating: 5, text: "Excellent remodeling work! The team renovated our kitchen beautifully and completed the project on time. Highly recommend BuildCraft!" },
  { name: "Michael Rodriguez", role: "Homeowner, San Diego", rating: 5, text: "They built our dream pool and transformed our backyard into a stunning oasis. Professional, reliable, and outstanding quality." },
  { name: "Emily Chen", role: "Homeowner, Orange County", rating: 5, text: "From start to finish, the bathroom renovation was seamless. The attention to detail and craftsmanship exceeded our expectations." },
  { name: "David Thompson", role: "Homeowner, Riverside", rating: 5, text: "BuildCraft constructed our custom home perfectly. The team was communicative, professional, and delivered exactly what we envisioned." },
];

const BLOGS = [
  { title: "Top Kitchen Remodeling Ideas for 2024", preview: "Discover the latest trends in kitchen design that can transform your cooking space into a modern masterpiece.", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80", date: "Jan 15, 2024" },
  { title: "Bathroom Renovation Tips & Tricks", preview: "Expert advice on maximizing space, choosing materials, and creating a spa-like bathroom experience.", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&q=80", date: "Feb 8, 2024" },
  { title: "Best Backyard Design Trends", preview: "Turn your outdoor space into a beautiful retreat with these trending backyard design ideas.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80", date: "Mar 1, 2024" },
  { title: "Pool Maintenance Guide", preview: "Keep your pool crystal clear all year round with our comprehensive maintenance tips.", img: "https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=400&q=80", date: "Mar 20, 2024" },
];

const BEFORE_AFTER = [
  { before: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500&q=80", after: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80", label: "Kitchen Remodeling" },
  { before: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80", after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80", label: "Backyard Transformation" },
];

const STEPS = [
  { num: "01", title: "Consultation", desc: "Free in-home consultation to discuss your vision and project requirements." },
  { num: "02", title: "Planning & Design", desc: "Detailed project plans, 3D renders, material selection, and timeline." },
  { num: "03", title: "Construction", desc: "Expert execution with quality materials and skilled craftsmanship." },
  { num: "04", title: "Final Delivery", desc: "Thorough inspection, walkthrough, and complete satisfaction guarantee." },
];

const AREAS = ["Los Angeles", "San Diego", "Orange County", "Riverside", "San Bernardino", "Ventura County"];

const IndexPage = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay muted loop playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          >
            <source src="https://videos.pexels.com/video-files/2835509/2835509-hd_1920_1080_24fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-20 right-20 w-16 h-16 border-2 border-accent/30 rounded-lg floating-element hidden lg:block" />
        <div className="absolute bottom-32 right-40 w-8 h-8 bg-accent/20 rounded-full floating-element-slow hidden lg:block" />
        <div className="absolute top-40 right-60 w-4 h-4 bg-primary-foreground/20 rounded-full floating-element-fast hidden lg:block" />

        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4" /> Licensed & Insured Contractor
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6" style={{ color: "white" }}>
              Transforming Homes With Expert{" "}
              <span className="text-accent">Construction</span> &{" "}
              <span className="text-accent">Remodeling</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              From house construction to kitchen, bathroom, backyard, and pool remodeling — we help homeowners turn their vision into reality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/about#contact" className="gradient-accent text-foreground px-8 py-3.5 rounded-lg font-heading font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
                Get Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/projects" className="border-2 px-8 py-3.5 rounded-lg font-heading font-semibold text-sm hover:bg-primary-foreground/10 transition-colors inline-flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>
                <Play className="w-4 h-4" /> View Our Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-padding bg-secondary">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-accent" /> About Us
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6 leading-tight">
              Building Excellence Since <span className="text-primary">2012</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We are a professional construction and remodeling company specializing in high-quality residential projects. With years of experience and skilled craftsmanship, we transform homes through expert construction, modern design, and reliable project management.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {["Expert Craftsmanship", "On-Time Delivery", "Quality Materials", "Licensed & Insured"].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" /> {item}
                </div>
              ))}
            </div>
            <Link to="/about" className="gradient-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
              Learn More About Us <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="relative">
              <div className="img-zoom rounded-2xl overflow-hidden card-shadow">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80" alt="Construction team" className="w-full h-[400px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 card-shadow hidden md:block">
                <div className="font-heading font-bold text-2xl text-primary">12+</div>
                <div className="text-xs text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-accent" /> Our Services <span className="w-8 h-0.5 bg-accent" />
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              What We <span className="text-primary">Offer</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Complete construction and remodeling solutions for your home.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <Link to="/services" className="group block bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="img-zoom h-48">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <s.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className="font-heading font-bold text-foreground mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">{s.desc}</p>
                    <span className="text-primary text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section className="section-padding bg-secondary">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-accent" /> Before & After
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              See The <span className="text-primary">Transformation</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {BEFORE_AFTER.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.2}>
                <div className="bg-card rounded-xl overflow-hidden card-shadow">
                  <div className="grid grid-cols-2">
                    <div className="relative img-zoom">
                      <img src={item.before} alt="Before" className="w-full h-56 object-cover" />
                      <span className="absolute bottom-2 left-2 bg-foreground/80 text-primary-foreground text-xs px-2 py-1 rounded">Before</span>
                    </div>
                    <div className="relative img-zoom">
                      <img src={item.after} alt="After" className="w-full h-56 object-cover" />
                      <span className="absolute bottom-2 right-2 bg-accent text-foreground text-xs px-2 py-1 rounded font-semibold">After</span>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-heading font-bold text-foreground">{item.label}</h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/projects" className="gradient-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section-padding">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              How We <span className="text-primary">Work</span>
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <AnimatedSection key={s.num} delay={i * 0.15}>
                <div className="text-center group">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <span className="font-heading font-bold text-primary-foreground text-lg">{s.num}</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

   {/* HOUSE MODEL SHOWCASE */}
<AnimatedSection direction="up">
  <HouseModelSection />
</AnimatedSection>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-secondary">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
          </AnimatedSection>
          <div className="relative max-w-3xl mx-auto">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-card rounded-2xl p-8 md:p-12 card-shadow text-center"
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: TESTIMONIALS[testimonialIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg text-foreground leading-relaxed mb-6 italic">"{TESTIMONIALS[testimonialIdx].text}"</p>
              <div className="font-heading font-bold text-foreground">{TESTIMONIALS[testimonialIdx].name}</div>
              <div className="text-muted-foreground text-sm">{TESTIMONIALS[testimonialIdx].role}</div>
            </motion.div>
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={() => setTestimonialIdx(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => setTestimonialIdx(p => (p + 1) % TESTIMONIALS.length)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={150} suffix="+" label="Projects Completed" />
          <AnimatedCounter end={12} suffix="+" label="Years Experience" />
          <AnimatedCounter end={400} suffix="+" label="Happy Clients" />
          <AnimatedCounter end={25} suffix="+" label="Expert Team Members" />
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section-padding bg-secondary">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Latest From Our <span className="text-primary">Blog</span>
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOGS.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 0.1}>
                <Link to="/about#blog" className="group block bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="img-zoom h-44">
                    <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <span className="text-accent text-xs font-semibold">{b.date}</span>
                    <h3 className="font-heading font-bold text-foreground mt-1 mb-2 text-sm leading-snug">{b.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed mb-2">{b.preview}</p>
                    <span className="text-primary text-xs font-semibold inline-flex items-center gap-1">Read More <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FREE ESTIMATE CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="relative z-10 container-max text-center">
          <AnimatedSection>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-4">
              Get Your Free Home Remodeling Estimate
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Ready to transform your home? Contact us today for a free, no-obligation estimate.
            </p>
            <Link to="/about#contact" className="gradient-accent text-foreground px-8 py-4 rounded-lg font-heading font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
              Request Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="section-padding">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Service <span className="text-primary">Areas</span>
            </h2>
            <p className="text-muted-foreground">Proudly serving communities across Southern California.</p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {AREAS.map((area, i) => (
              <AnimatedSection key={area} delay={i * 0.1}>
                <div className="bg-secondary rounded-xl p-4 text-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-default group">
                  <MapPin className="w-5 h-5 mx-auto mb-2 text-accent group-hover:text-primary-foreground transition-colors" />
                  <span className="font-heading font-semibold text-sm">{area}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section-padding bg-secondary" id="contact">
        <div className="container-max grid md:grid-cols-2 gap-12">
          <AnimatedSection direction="left">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
              Get In <span className="text-primary">Touch</span>
            </h2>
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
                <div><div className="text-sm text-muted-foreground">Office</div><div className="font-semibold text-foreground">1234 Construction Ave, Los Angeles, CA</div></div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-48">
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
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">Send Us a Message</h3>
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <select className="w-full px-4 py-3 rounded-lg border border-border bg-background text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Select Service Needed</option>
                {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
              </select>
              <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-heading font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default IndexPage;
