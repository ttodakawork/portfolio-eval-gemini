'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Experience', href: '/experience' },
  { name: 'Skills', href: '/skills' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="container-padding container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter">
          Project A
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`hover:text-primary-500 relative text-sm font-medium transition-colors ${
                  isActive ? 'text-primary-600' : 'text-muted'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="underline"
                    className="bg-primary-600 absolute top-full left-0 h-[2px] w-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
