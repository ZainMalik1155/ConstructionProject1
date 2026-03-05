import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const CATEGORIES = ["All", "Kitchen", "Bathroom", "Backyard", "Pool", "Construction", "Solar", "Roofing"];

const PROJECTS = [
  { title: "Modern Kitchen Renovation", category: "Kitchen", location: "Los Angeles, CA", before: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80", after: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80" },
  { title: "Luxury Bathroom Remodel", category: "Bathroom", location: "San Diego, CA", before: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&q=80", after: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80" },
  { title: "Backyard Paradise", category: "Backyard", location: "Orange County, CA", before: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
  { title: "Infinity Pool Build", category: "Pool", location: "Riverside, CA", before: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80", after: "https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=600&q=80" },
  { title: "Custom Home Construction", category: "Construction", location: "Ventura, CA", before: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", after: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80" },
  { title: "Solar Panel Installation", category: "Solar", location: "Los Angeles, CA", before: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", after: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80" },
  { title: "Complete Roof Replacement", category: "Roofing", location: "San Diego, CA", before: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", after: "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=600&q=80" },
  { title: "Chef's Kitchen Upgrade", category: "Kitchen", location: "Riverside, CA", before: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80", after: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80" },
];

const ProjectsPage = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary-foreground mb-4">Our Projects</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">Browse our portfolio of completed construction and remodeling projects.</p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === c ? "gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.title + i} delay={i * 0.1}>
                <div className="bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="grid grid-cols-2">
                    <div className="relative img-zoom">
                      <img src={p.before} alt="Before" className="w-full h-40 object-cover" />
                      <span className="absolute bottom-2 left-2 bg-foreground/80 text-primary-foreground text-[10px] px-2 py-0.5 rounded">Before</span>
                    </div>
                    <div className="relative img-zoom">
                      <img src={p.after} alt="After" className="w-full h-40 object-cover" />
                      <span className="absolute bottom-2 right-2 bg-accent text-foreground text-[10px] px-2 py-0.5 rounded font-semibold">After</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="text-accent text-xs font-semibold uppercase">{p.category}</span>
                    <h3 className="font-heading font-bold text-foreground mt-1">{p.title}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
                      <MapPin className="w-3 h-3" /> {p.location}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-center">
        <div className="container-max">
          <h2 className="font-heading font-bold text-3xl text-primary-foreground mb-4">Ready to Start Your Project?</h2>
          <Link to="/about#contact" className="gradient-accent text-foreground px-8 py-3.5 rounded-lg font-heading font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            Get Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
