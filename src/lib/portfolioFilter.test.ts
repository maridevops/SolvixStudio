import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_ITEMS } from '../config/portfolio';
import { clampComparisonPercent, filterPortfolioItems } from './portfolioFilter';

test('filterPortfolioItems returns all items for All and exact matches for specific categories', () => {
  assert.equal(filterPortfolioItems(PORTFOLIO_ITEMS, 'All').length, PORTFOLIO_ITEMS.length);
  const food = filterPortfolioItems(PORTFOLIO_ITEMS, 'Food & Restaurants');
  assert.equal(food.length, 1);
  assert.equal(food[0].category, 'Food & Restaurants');

  const landingPages = filterPortfolioItems(PORTFOLIO_ITEMS, 'Landing Pages');
  assert.equal(landingPages.length, 2);
  assert.ok(landingPages.every((item) => item.category === 'Landing Pages'));
});

test('clampComparisonPercent constrains slider bounds safely', () => {
  assert.equal(clampComparisonPercent(0), 4);
  assert.equal(clampComparisonPercent(100), 96);
  assert.equal(clampComparisonPercent(52.6), 53);
  assert.equal(clampComparisonPercent(Number.NaN), 50);
});
