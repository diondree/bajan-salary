const ALLOWANCE = 25000;

// Official NIS contribution rates and earnings ceilings:
// https://www.nis.gov.bb/contribution-rates/
// https://www.nis.gov.bb/increase-in-earnings-ceiling-2027/
const NIS_RATE = 11 / 100;
const RESILIENCE_RATE = 0.25 / 100;
const NIS_CEILINGS = {
  2026: { monthly: 5360, weekly: 1238 },
  2027: { monthly: 5450, weekly: 1258 },
};

// Use Barbados midnight (UTC-4), regardless of the browser's time zone.
const MONTHLY_2027_START = Date.parse('2027-01-01T00:00:00-04:00');
const WEEKLY_2027_START = Date.parse('2027-01-04T00:00:00-04:00');

const PAY_FREQUENCIES = {
  bimonthly: 24,
  weekly: 52,
  monthly: 12,
};

function roundTo2(num) {
  return (Math.round(num * 100) / 100).toFixed(2);
}

function getYearlySalary(salary, frequency) {
  // Calculate Yearly Salary
  return PAY_FREQUENCIES[frequency] * salary;
}

function returnToFrequency(amount, frequency) {
  return amount / PAY_FREQUENCIES[frequency];
}

function getNISCeiling(frequency, date = Date.now()) {
  if (frequency === 'weekly') {
    return NIS_CEILINGS[date >= WEEKLY_2027_START ? 2027 : 2026].weekly;
  }
  const monthly = NIS_CEILINGS[date >= MONTHLY_2027_START ? 2027 : 2026].monthly;
  // Twice-monthly estimates assume two equal payments in each month.
  return frequency === 'bimonthly' ? monthly / 2 : monthly;
}

function getNISContribution(salary, frequency, date = Date.now()) {
  const ceiling = getNISCeiling(frequency, date);
  return Math.min(salary, ceiling) * NIS_RATE + salary * RESILIENCE_RATE;
}

function getTax(salary) {
  const taxable = salary - ALLOWANCE;

  if (taxable < 0) {
    return 0;
  }

  // if amount is 35000 or under then income tax is 16%
  if (taxable <= 50000) {
    return (taxable * 12.5) / 100;
  }

  // if amount is over 35000 and less than or equal to 50 000
  // then the 35000 is done at 16% and the remainder is done at 33.5%

  const bracket = (50000 * 12.5) / 100;
  const remainder = ((taxable - 50000) * 28.5) / 100;

  return bracket + remainder;
}

export { getTax, getNISContribution, getNISCeiling, getYearlySalary, returnToFrequency, roundTo2 };
