'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'AutoFlow',
  companyDescription:
    'Streamline your workflow with intelligent automation and seamless team collaboration',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  socialLinks: [
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  ],
  copyrightText: '© 2024 AutoFlow. All rights reserved.',
  bottomText: 'Built with precision for modern teams',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Github className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold mb-4">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                <span data-editable="companyDescription">{config.companyDescription}</span>
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="icon"
                    onClick={() => handleLinkClick(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    className="hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label={social.label}
                  >
                    {renderSocialIcon(social.icon)}
                  </Button>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <nav className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    className="h-auto p-0 font-normal text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                ))}
              </nav>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <nav className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    className="h-auto p-0 font-normal text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              <span data-editable="bottomText">{config.bottomText}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
