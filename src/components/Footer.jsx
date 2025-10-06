"use client";

import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Instagram,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gradient-to-br from-beige-900 to-beige-800 dark:from-gray-950 dark:to-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-beige-100 flex items-center justify-center">
                <span className="text-2xl font-bold text-beige-800">A</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Arrowhead Hospice</h3>
                <p className="text-xs text-beige-300">Agency</p>
              </div>
            </div>
            <p className="text-beige-200 text-sm">
              © All Rights Reserved {currentYear}.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-beige-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-beige-300 flex-shrink-0 mt-0.5" />
                <p className="text-beige-200 text-sm">
                  303 N Glenoaks Blvd #224
                  <br />
                  Burbank, CA 91502
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-beige-300 flex-shrink-0" />
                <a
                  href="tel:747-609-3201"
                  className="text-beige-200 hover:text-white transition-colors text-sm"
                >
                  747-609-3201
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-beige-300 flex-shrink-0" />
                <a
                  href="mailto:businessrelations@newsunrisestaffing.org"
                  className="text-beige-200 hover:text-white transition-colors text-sm break-all"
                >
                  businessrelations@newsunrisestaffing.org
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Disclaimer</h4>
            <p className="text-beige-200 text-sm leading-relaxed">
              The information is provided by Arrowhead Hospice Inc. and while we
              endeavour to keep the information up to date and correct, we make
              no representations or warranties of any kind, express or implied,
              about the completeness, accuracy, reliability, suitability or
              availability with respect to the website or the information.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-beige-700 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-beige-300 text-sm text-center md:text-left">
              Arrowhead Hospice Agency - Providing compassionate care with
              dignity and respect.
            </p>

            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-beige-800 dark:bg-gray-800 hover:bg-beige-700 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-5 h-5 text-beige-200" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
