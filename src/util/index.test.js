import { getNISCeiling, getNISContribution } from './index';

const beforeMonthly = Date.parse('2027-01-01T03:59:59.999Z');
const monthlyStart = Date.parse('2027-01-01T04:00:00Z');
const beforeWeekly = Date.parse('2027-01-04T03:59:59.999Z');
const weeklyStart = Date.parse('2027-01-04T04:00:00Z');

it('switches monthly and twice-monthly ceilings at Barbados midnight on January 1', () => {
  expect(getNISCeiling('monthly', beforeMonthly)).toBe(5360);
  expect(getNISCeiling('monthly', monthlyStart)).toBe(5450);
  expect(getNISCeiling('bimonthly', beforeMonthly)).toBe(2680);
  expect(getNISCeiling('bimonthly', monthlyStart)).toBe(2725);
});

it('keeps the 2026 weekly ceiling until Barbados midnight on January 4', () => {
  expect(getNISCeiling('weekly', monthlyStart)).toBe(1238);
  expect(getNISCeiling('weekly', beforeWeekly)).toBe(1238);
  expect(getNISCeiling('weekly', weeklyStart)).toBe(1258);
});

it('caps only the 11% contribution and charges the 0.25% levy on all gross pay', () => {
  expect(getNISContribution(8000, 'monthly', beforeMonthly)).toBeCloseTo(609.6);
  expect(getNISContribution(8000, 'monthly', monthlyStart)).toBeCloseTo(619.5);
  expect(getNISContribution(4000, 'bimonthly', monthlyStart)).toBeCloseTo(309.75);
  expect(getNISContribution(2000, 'weekly', beforeWeekly)).toBeCloseTo(141.18);
  expect(getNISContribution(2000, 'weekly', weeklyStart)).toBeCloseTo(143.38);
  expect(getNISContribution(9000, 'monthly', monthlyStart)).toBeCloseTo(622);
});

it('handles zero, below-ceiling, and exactly-at-ceiling earnings', () => {
  expect(getNISContribution(0, 'monthly', monthlyStart)).toBe(0);
  expect(getNISContribution(1000, 'monthly', monthlyStart)).toBeCloseTo(112.5);
  expect(getNISContribution(5450, 'monthly', monthlyStart)).toBeCloseTo(613.125);
  expect(getNISContribution(1258, 'weekly', weeklyStart)).toBeCloseTo(141.525);
});
