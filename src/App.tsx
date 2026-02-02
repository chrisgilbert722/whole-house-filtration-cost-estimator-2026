import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { FiltrationInput, calculateFiltrationCost } from './logic/filtrationCalculations';

const defaultValues: FiltrationInput = {
    systemType: 'multi-stage',
    waterSource: 'municipal',
    homeSize: 'medium',
    installComplexity: 'minor',
    electricalRequired: false,
    permit: 'not-required',
    region: 'average'
};

export default function App() {
    const [values, setValues] = useState<FiltrationInput>(defaultValues);
    const result = calculateFiltrationCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
