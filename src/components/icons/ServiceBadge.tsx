import type { CSSProperties } from 'react';
import type { ServiceIconName } from '@/content/services';
import { ServiceIcon } from './ServiceIcon';

// One colour per service, used everywhere the service appears.
// Each passes 3:1 contrast for the white icon (WCAG non-text contrast).
export const serviceColors: Record<ServiceIconName, string> = {
  code: '#2563eb', // Website design & development: blue
  search: '#15803d', // SEO: green
  megaphone: '#ea580c', // PPC / Google Ads: orange
  share: '#db2777', // Social media: pink
  'file-text': '#7c3aed', // Content marketing: violet
  headphones: '#0e7490', // Virtual assistant: cyan
  grid: '#004a63', // All services: brand teal
};

type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

const sizes: Record<BadgeSize, { box: number; icon: number; radius: number }> = {
  xs: { box: 22, icon: 13, radius: 6 },
  sm: { box: 30, icon: 16, radius: 8 },
  md: { box: 48, icon: 22, radius: 12 },
  lg: { box: 56, icon: 26, radius: 14 },
};

interface ServiceBadgeProps {
  name: ServiceIconName;
  size?: BadgeSize;
  className?: string;
}

/** Coloured rounded tile with a white service icon. Decorative: always hidden from screen readers. */
export function ServiceBadge({ name, size = 'md', className }: ServiceBadgeProps) {
  const dims = sizes[size];
  const color = serviceColors[name];
  const style: CSSProperties = {
    display: 'inline-grid',
    flexShrink: 0,
    placeItems: 'center',
    width: dims.box,
    height: dims.box,
    color: '#ffffff',
    background: `linear-gradient(135deg, ${color} 0%, color-mix(in srgb, ${color} 78%, #000) 100%)`,
    borderRadius: dims.radius,
    boxShadow: `0 4px 12px -4px color-mix(in srgb, ${color} 55%, transparent)`,
  };

  return (
    <span className={className} style={style} aria-hidden="true">
      <ServiceIcon name={name} size={dims.icon} />
    </span>
  );
}
