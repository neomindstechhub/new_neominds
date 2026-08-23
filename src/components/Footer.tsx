import { Link } from "react-router-dom";

// X (Twitter) SVG Icon
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", link: "/about" },
      { name: "Placements", link: "/placements" },
      { name: "Partners", link: "/partners" },
      { name: "Contact", link: "/contact" },
    ],
    services: [
      { name: "Corporate Training", link: "/custom-training" },
      { name: "AI Solutions", link: "/services" },
      { name: "Custom Projects", link: "/services#custom-ai-projects" },
      { name: "Certifications", link: "/certifications" },
    ],
    resources: [
      { name: "Blog", link: "/blog" },
      { name: "Success Stories", link: "/#success-stories" },
      { name: "FAQ", link: "/faq" },
    ],
  };

  const socialLinks = [
    { name: "LinkedIn", icon: "/social-media/linkedin.png", link: "https://www.linkedin.com/company/neomindstechhub/", isImage: true },
    { name: "Instagram", icon: "/social-media/instagram.png", link: "https://www.instagram.com/neomindstechhub?igsh=eXl2MHJ6Zm0xdnJy&utm_source=qr", isImage: true },
    { name: "X (Twitter)", icon: null, link: "https://x.com/neomindstechhub?s=21&t=HaLOiLRi2Pa_gMxFsf6nhQ", isImage: false, CustomIcon: XIcon },
    { name: "WhatsApp", icon: "/social-media/whatsapp.png", link: "https://wa.me/message/66JOVUC6IVP3G1", isImage: true },
    { name: "Facebook", icon: "/social-media/facebook.png", link: "https://www.facebook.com/share/1ZwEum2jis/?mibextid=wwXIfr", isImage: true },
  ];

  return (
    <footer className="relative w-full bg-transparent border-t border-[#FF6B35]/20 mt-20">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:gap-10 mb-12">
          {/* Brand Section */}
          <div className="flex-[2]">
            <Link to="/" className="inline-block mb-4">
              <img 
                src="/images/neominds-logo.png" 
                alt="NeoMinds TechHub Logo" 
                className="h-16 sm:h-20 md:h-24 w-auto object-contain mb-4"
                width="200"
                height="200"
                loading="lazy"
                onError={(e) => {
                  // Fallback if image doesn't exist yet
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <h3 
                className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] hidden"
                style={{ display: 'none' }}
              >
                NeoMinds TechHub
              </h3>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 max-w-md">
              Learn. Teach. Grow Together. Join 5000+ community members at NeoMinds TechHub - where learning, teaching, and growing together happens. Master AI through real projects, peer-to-peer learning, and collaborative growth.
            </p>
            <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="text-[#FF6B35] flex-shrink-0 mt-0.5">📍</span>
                <span className="break-words hyphens-auto">Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building, Basheerbagh, Hyderabad-500001, Telangana State</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FF6B35] flex-shrink-0">📧</span>
                <span className="break-all">support@neomindstechhub.com</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FF6B35] flex-shrink-0">📱</span>
                <span className="break-words">+91 95156 54804</span>
              </p>
            </div>
          </div>

          {/* Services, Company, Resources */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 flex-1">
            {/* Services */}
            <div>
              <h4 className="text-sm md:text-base font-semibold text-white mb-3 md:mb-4">Services</h4>
              <ul className="space-y-2 md:space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.link}
                      className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors leading-relaxed block py-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm md:text-base font-semibold text-white mb-3 md:mb-4">Company</h4>
              <ul className="space-y-2 md:space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.link}
                      className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors leading-relaxed block py-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-sm md:text-base font-semibold text-white mb-3 md:mb-4">Resources</h4>
              <ul className="space-y-2 md:space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.link}
                      className="text-sm text-muted-foreground hover:text-[#FF6B35] transition-colors leading-relaxed block py-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Social Links & Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target={social.link.startsWith('http') ? "_blank" : undefined}
                  rel={social.link.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/5 flex items-center justify-center hover:border-[#FF6B35] hover:bg-[#FF6B35]/10 hover:shadow-[0_0_15px_rgba(255,107,53,0.4)] transition-all duration-300 overflow-hidden text-white/80 hover:text-white"
                  aria-label={social.name}
                >
                  {social.isImage ? (
                    <img
                      src={social.icon!}
                      alt={`${social.name} icon`}
                      className="w-6 h-6 object-contain"
                      width="24"
                      height="24"
                      loading="lazy"
                    />
                  ) : social.CustomIcon ? (
                    <social.CustomIcon />
                  ) : null}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-sm text-muted-foreground text-center sm:text-right">
              <p>© {currentYear} NeoMinds TechHub. All rights reserved.</p>
              <p className="mt-1 text-xs">
                Built with ❤️ for the TechHub community - Learn. Teach. Grow Together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

