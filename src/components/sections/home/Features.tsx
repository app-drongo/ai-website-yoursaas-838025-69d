'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Users, BarChart3, Clock, Workflow } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features for Modern Teams',
  subtitle: 'Everything you need to streamline your workflow and boost productivity',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Automation',
      description:
        'Automate repetitive tasks with our intelligent workflow engine. Save hours every week with smart triggers and actions.',
      badge: 'Popular',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level encryption and compliance with SOC 2, GDPR, and HIPAA. Your data is always protected and secure.',
      badge: 'Secure',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Real-time collaboration tools that keep your team in sync. Share, comment, and work together seamlessly.',
      badge: 'New',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Get deep insights into your workflow performance with detailed analytics and customizable dashboards.',
      badge: '',
    },
    {
      icon: 'Clock',
      title: 'Time Tracking',
      description:
        'Built-in time tracking helps you understand where time is spent and optimize your processes for maximum efficiency.',
      badge: '',
    },
    {
      icon: 'Workflow',
      title: 'Custom Workflows',
      description:
        'Create custom workflows that match your unique business processes. Drag-and-drop builder makes it easy.',
      badge: 'Pro',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const iconMap = {
      Zap,
      Shield,
      Users,
      BarChart3,
      Clock,
      Workflow,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Zap;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-2xl p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
              Ready to transform your workflow?
            </h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of teams already using our platform to streamline their processes and
              boost productivity.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
