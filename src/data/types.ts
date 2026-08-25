export interface RoutePage {
  slug: string;

  title: string;
  description: string;

  badge: string;
  heroTitle: string;
  heroDescription: string;

  from?: string;
  to?: string;

  routeLabel: string;
  routeTitle: string;
  routeDescription: string;

  price: string;
  priceDescription: string;

  destinationTitle: string;
  destinationDescription: string;

  icon?: string;

  steps: {
    title: string;
    description: string;
  }[];

  service: {
    title: string;
    description: string;
  }[];

  ctaTitle: string;
  ctaDescription: string;

  seoTitle: string;
  seoDescription: string;
}
