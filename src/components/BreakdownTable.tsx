import { FiltrationResult } from '../logic/filtrationCalculations';

interface BreakdownTableProps {
    result: FiltrationResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Equipment</td>
                        <td>{formatCurrency(result.equipmentLow)}</td>
                        <td>{formatCurrency(result.equipmentHigh)}</td>
                    </tr>
                    <tr>
                        <td>Installation Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    {(result.electricalLow > 0 || result.electricalHigh > 0) && (
                        <tr>
                            <td>Electrical Work</td>
                            <td>{formatCurrency(result.electricalLow)}</td>
                            <td>{formatCurrency(result.electricalHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
