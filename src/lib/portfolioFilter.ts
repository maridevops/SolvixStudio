import type { PortfolioCategory, PortfolioItem } from '../config/portfolio';

export function filterPortfolioItems(
  items: PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function clampComparisonPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(96, Math.max(4, Math.round(value)));
}
