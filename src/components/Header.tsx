export default function Header() {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Whole House Filtration Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
                Calculate water filtration system costs by type, water source, and installation complexity
            </p>
        </header>
    );
}
