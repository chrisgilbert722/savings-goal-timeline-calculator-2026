import { SavingsGoalResult } from '../logic/savingsGoalCalculations';
interface Props { result: SavingsGoalResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Time to Reach Goal</h2>
        <div className="hero-number">{result.monthsLow} &ndash; {result.monthsHigh} mo</div>
        <div className="hero-label">Estimated months to reach your savings goal</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.totalContributionsLow)}</div><div className="stat-label">Contributions Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{result.avgMonths} mo</div><div className="stat-label">Midpoint</div></div>
            <div className="secondary-stat"><div className="stat-value">{result.milestone50} mo</div><div className="stat-label">50% Milestone</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not financial advice.</p>
    </div>);
}
