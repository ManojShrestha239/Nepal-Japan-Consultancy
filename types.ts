import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  colorClass?: string;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColorClass: string;
  iconBgClass: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  colorClass: string;
  bgHoverClass: string;
}

export interface StepItem {
  icon: LucideIcon;
  title: string;
  description: string;
  stepNumber: number;
}

export interface TestimonialItem {
  name: string;
  role: string;
  image: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
