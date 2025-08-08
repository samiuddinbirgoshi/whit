'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Footer() {
  const router = useRouter()
  const currentYear = new Date().getFullYear()

  const navigateTo = (path: string) => {
    router.push(path)
  }

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-6">WHITFIELDS HOLDING'S</h3>
              <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
                A Canadian holding company specializing in real estate and energy investments.
                We own and manage a diverse portfolio of hotels, apartment buildings, and gas
                stations across Canada.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-medium mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => navigateTo('/')}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-left"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('/about')}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('/portfolio')}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-left"
                  >
                    Portfolio
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateTo('/contact')}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-left"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-medium mb-6">Contact Information</h4>
              <div className="space-y-3 text-slate-300">
                <div>
                  <p className="font-medium text-white mb-1">Head Office</p>
                  <p className="text-sm">
                    1200 Bay Street, Suite 800<br />
                    Toronto, ON M5R 2A5<br />
                    Canada
                  </p>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Phone</p>
                  <p className="text-sm">+1 (416) 555-0123</p>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Email</p>
                  <p className="text-sm">
                    <a 
                      href="mailto:info@whitfieldsholdings.com" 
                      className="hover:text-white transition-colors duration-200"
                    >
                      info@whitfieldsholdings.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-slate-400 mb-4 md:mb-0">
              © {currentYear} Whitfield's Holdings. All rights reserved.
            </div>

            <div className="flex space-x-6 text-sm text-slate-400">
              <Link href="/privacy" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="/legal" className="hover:text-white transition-colors duration-200">
                Legal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}