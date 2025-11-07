"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: "Products",
      links: ["All Flavors", "Nutrition Info", "Where to Buy", "Recipes"],
    },
    {
      title: "Company",
      links: ["About Us", "Our Story", "Quality Standards", "Sustainability"],
    },
    {
      title: "Support",
      links: ["Contact Us", "FAQ", "Returns Policy", "Feedback"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Allergen Info", "Sitemap"],
    },
  ]

  return (
    <footer className="bg-card border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        {/* Main footer content */}
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <img
                  src="/images/design-mode/logo1-removebg-preview%20%281%29.png"
                  alt="Yovena Hub"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-sm">Yovena Hub</p>
                <p className="text-xs text-muted-foreground">Premium Food</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Yovena hub - Crafting premium yogurt and dairy products with natural ingredients and quality assurance.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-colors text-sm"
              >
                f
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-colors text-sm"
              >
                𝕏
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-colors text-sm"
              >
                in
              </a>
            </div>
          </div>

          {/* Links sections */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Contact info */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="text-xs font-semibold text-primary mb-1">ADDRESS</p>
            <p className="text-sm text-muted-foreground">17, Adaramodu Street, Enterprise District</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-primary mb-1">PHONE</p>
            <p className="text-sm text-muted-foreground">
              <a href="tel:07014591929" className="hover:text-primary transition-colors">
                07014591929
              </a>
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-primary mb-1">EMAIL</p>
            <p className="text-sm text-muted-foreground">
              <a href="mailto:yovenahub@gmail.com" className="hover:text-primary transition-colors">
                yovenahub@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} Yo And More Enterprises. All rights reserved. Yovena Hub Premium Food Products.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Cookies
            </a>
          </div>
        </div>

        {/* Logo at bottom */}
        <div className="pt-8 border-t border-border flex justify-center">
          <img
            src="/images/design-mode/logo1-removebg-preview%20%281%29.png"
            alt="Yovena Hub Footer Logo"
            className="h-16 object-contain opacity-50 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </footer>
  )
}
