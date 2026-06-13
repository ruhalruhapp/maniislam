const FOOTER_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Use', href: '#' },
  { label: 'Contact Us', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Donate', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-emerald-700">
          {/* Brand */}
          <div>
            <h3 className="heading-md text-white mb-2">ABC of Islam</h3>
            <p className="text-emerald-100 text-sm">
              Made with ♥ for Muslim children everywhere
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-emerald-100 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <p className="text-emerald-100 text-sm mb-3">
              Have questions? We're here to help!
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Get in Touch
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-emerald-100 text-sm text-center md:text-left mb-4 md:mb-0">
            Built on Next.js 14 · Supabase · TypeScript · Free Forever
          </p>
          <p className="text-emerald-100 text-sm">
            © 2026 ABC of Islam. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
