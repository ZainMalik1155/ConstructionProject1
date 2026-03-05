import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const services = [
  "House Construction",
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Pool Construction",
  "Backyard Remodeling",
  "Landscaping",
  "Solar Installation",
  "Roofing Services",
];

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container-max section-padding pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 gradient-accent rounded-lg flex items-center justify-center">
              <span className="font-heading font-bold text-lg text-foreground">BC</span>
            </div>
            <span className="font-heading font-bold text-xl">BuildCraft</span>
          </div>
          <p className="text-sm opacity-70 leading-relaxed mb-4">
            Professional construction & remodeling services. Transforming homes with expert craftsmanship since 2012.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-foreground transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-70">
            {["Home", "Services", "Projects", "About Us", "Blog", "Contact"].map(item => (
              <li key={item}>
                <Link to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} className="hover:text-accent transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm opacity-70">
            {services.map(s => (
              <li key={s}>
                <Link to="/services" className="hover:text-accent transition-colors">{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm opacity-70">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>1234 Construction Ave, Los Angeles, CA 90001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" />
              <a href="tel:+1234567890" className="hover:text-accent transition-colors">(123) 456-7890</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" />
              <a href="mailto:info@buildcraft.com" className="hover:text-accent transition-colors">info@buildcraft.com</a>
            </li>
          </ul>
          <div className="mt-4 flex gap-2">
            <div className="bg-accent/20 text-accent text-xs px-3 py-1.5 rounded-full font-medium">Licensed</div>
            <div className="bg-accent/20 text-accent text-xs px-3 py-1.5 rounded-full font-medium">Insured</div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs opacity-50">
        <p>&copy; {new Date().getFullYear()} BuildCraft Construction & Remodeling. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
