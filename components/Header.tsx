import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-deep-brown shadow-warm-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* Top Row: Logo + Brand Name */}
        <div className="flex items-center gap-4 mb-3">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-saffron flex-shrink-0 bg-white">
            <Image
              src="/logo.png"
              alt="Aakarshan Home Plus Logo"
              fill
              className="object-contain p-1"
              priority
            />
          </div>
          <div>
            <Link href="/">
              <h1 className="font-playfair text-2xl md:text-3xl font-bold text-saffron leading-tight hover:text-saffron-light transition-colors">
                Aakarshan Home Plus
              </h1>
            </Link>
            <p className="text-cream-dark text-xs font-lato tracking-widest uppercase mt-0.5">
              Measurement Saver
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-saffron/30 mb-3" />

        {/* Bottom Row: Contact Info */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-cream/80 font-lato">
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-4">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-saffron flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              8986655533 / 9334800533
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-saffron flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              aakarshanhomeplus@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3 text-saffron flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Maharaja Mansion, Kharkai Link Road, Bistupur - 831001
          </div>
        </div>
      </div>
    </header>
  );
}
