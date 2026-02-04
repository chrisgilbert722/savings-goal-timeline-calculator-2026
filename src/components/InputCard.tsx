import { SavingsGoalInput } from '../logic/savingsGoalCalculations';
interface Props { inputs: SavingsGoalInput; setInputs: (v: SavingsGoalInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'increaseRate' ? value : Number(value) });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Savings Goal ($)</label><input type="number" min="500" max="1000000" step="500" value={inputs.goalAmount} onChange={e => u('goalAmount', e.target.value)} /></div>
            <div className="input-group"><label>Current Savings ($)</label><input type="number" min="0" max="999000" step="500" value={inputs.currentSavings} onChange={e => u('currentSavings', e.target.value)} /></div>
            <div className="input-group"><label>Monthly Contribution ($)</label><input type="number" min="50" max="20000" step="50" value={inputs.monthlyContribution} onChange={e => u('monthlyContribution', e.target.value)} /></div>
            <div className="input-group"><label>Annual Contribution Increase</label><select value={inputs.increaseRate} onChange={e => u('increaseRate', e.target.value)}><option value="none">None</option><option value="small">Small (2–4%)</option><option value="moderate">Moderate (4–8%)</option></select></div>
        </div></div>);
}
