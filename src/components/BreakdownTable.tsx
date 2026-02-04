import { SavingsGoalResult, SavingsGoalInput } from '../logic/savingsGoalCalculations';
interface Props { result: SavingsGoalResult; inputs: SavingsGoalInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const rateLabels = { none: 'None', small: 'Small (2–4%)', moderate: 'Moderate (4–8%)' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Savings Goal</td><td style={{ textAlign: 'right' }}>{fmt(inputs.goalAmount)}</td></tr>
        <tr><td>Current Savings</td><td style={{ textAlign: 'right' }}>{fmt(inputs.currentSavings)}</td></tr>
        <tr><td>Monthly Contribution</td><td style={{ textAlign: 'right' }}>{fmt(inputs.monthlyContribution)}</td></tr>
        <tr><td>Annual Increase</td><td style={{ textAlign: 'right' }}>{rateLabels[inputs.increaseRate]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Total Contributions</td><td style={{ textAlign: 'right' }}>{fmt(result.totalContributionsLow)} &ndash; {fmt(result.totalContributionsHigh)}</td></tr>
        <tr><td>25% Milestone</td><td style={{ textAlign: 'right' }}>{result.milestone25} months</td></tr>
        <tr><td>50% Milestone</td><td style={{ textAlign: 'right' }}>{result.milestone50} months</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Time to Goal</td><td style={{ textAlign: 'right' }}>{result.monthsLow} &ndash; {result.monthsHigh} months</td></tr>
        </tbody></table></div>);
}
