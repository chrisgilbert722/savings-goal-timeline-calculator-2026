export interface SavingsGoalInput {
    goalAmount: number;
    currentSavings: number;
    monthlyContribution: number;
    increaseRate: 'none' | 'small' | 'moderate';
}

export interface SavingsGoalResult {
    monthsLow: number;
    monthsHigh: number;
    totalContributionsLow: number;
    totalContributionsHigh: number;
    milestone25: number;
    milestone50: number;
    milestone75: number;
    avgMonths: number;
}

export function calculateSavingsGoal(input: SavingsGoalInput): SavingsGoalResult {
    const increaseRates = {
        none: { low: 0, high: 0 },
        small: { low: 0.02, high: 0.04 },
        moderate: { low: 0.04, high: 0.08 },
    } as const;

    const remaining = Math.max(0, input.goalAmount - input.currentSavings);

    function simulateSavings(monthly: number, annualIncrease: number): { months: number; totalContributions: number } {
        let saved = 0;
        let currentMonthly = monthly;
        let total = 0;
        let months = 0;
        const maxMonths = 600;
        while (saved < remaining && months < maxMonths) {
            saved += currentMonthly;
            total += currentMonthly;
            months++;
            if (months % 12 === 0) {
                currentMonthly = Math.round(currentMonthly * (1 + annualIncrease));
            }
        }
        return { months, totalContributions: Math.round(total) };
    }

    const rates = increaseRates[input.increaseRate];
    const fast = simulateSavings(input.monthlyContribution, rates.high);
    const slow = simulateSavings(input.monthlyContribution, rates.low);

    const monthsLow = fast.months;
    const monthsHigh = slow.months;

    const avgMonths = Math.round((monthsLow + monthsHigh) / 2);

    const milestone25 = Math.round(monthsLow * 0.25);
    const milestone50 = Math.round(avgMonths * 0.5);
    const milestone75 = Math.round(monthsHigh * 0.75);

    return {
        monthsLow,
        monthsHigh,
        totalContributionsLow: fast.totalContributions,
        totalContributionsHigh: slow.totalContributions,
        milestone25,
        milestone50,
        milestone75,
        avgMonths,
    };
}
