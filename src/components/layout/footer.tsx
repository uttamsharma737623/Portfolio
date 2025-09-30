import { Button } from '@/components/ui/button';
import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  {
    href: 'https://github.com',
    icon: Github,
    label: 'GitHub',
  },
  {
    href: 'https://linkedin.com',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'https://twitter.com',
    icon: Twitter,
    label: 'Twitter',
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <p className="text-center text-sm leading-loose md:text-left text-muted-foreground">
            © {currentYear} Portfolio Pulse. All rights reserved.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <Button key={href} variant="ghost" size="icon" asChild>
              <Link href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="h-5 w-5" />
                <span className="sr-only">{label}</span>
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
