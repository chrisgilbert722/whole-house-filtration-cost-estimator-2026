import { FiltrationInput } from '../logic/filtrationCalculations';

interface InputCardProps {
    values: FiltrationInput;
    onChange: (values: FiltrationInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="systemType">Filtration System Type</label>
                    <select
                        id="systemType"
                        value={values.systemType}
                        onChange={(e) => onChange({ ...values, systemType: e.target.value as FiltrationInput['systemType'] })}
                    >
                        <option value="sediment">Sediment Filter</option>
                        <option value="carbon">Carbon Filter</option>
                        <option value="multi-stage">Multi-Stage Filtration</option>
                        <option value="uv">UV Purification</option>
                        <option value="reverse-osmosis">Whole-House Reverse Osmosis</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="waterSource">Water Source</label>
                    <select
                        id="waterSource"
                        value={values.waterSource}
                        onChange={(e) => onChange({ ...values, waterSource: e.target.value as FiltrationInput['waterSource'] })}
                    >
                        <option value="municipal">Municipal Water</option>
                        <option value="well">Private Well</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="homeSize">Home Size</label>
                    <select
                        id="homeSize"
                        value={values.homeSize}
                        onChange={(e) => onChange({ ...values, homeSize: e.target.value as FiltrationInput['homeSize'] })}
                    >
                        <option value="small">Small (1–2 Bathrooms)</option>
                        <option value="medium">Medium (2–3 Bathrooms)</option>
                        <option value="large">Large (4+ Bathrooms)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="installComplexity">Installation Complexity</label>
                    <select
                        id="installComplexity"
                        value={values.installComplexity}
                        onChange={(e) => onChange({ ...values, installComplexity: e.target.value as FiltrationInput['installComplexity'] })}
                    >
                        <option value="retrofit">Retrofit (Existing Plumbing)</option>
                        <option value="minor">New Install (Minor Plumbing)</option>
                        <option value="major">New Install (Major Plumbing)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="electricalRequired">Electrical Requirement</label>
                    <select
                        id="electricalRequired"
                        value={values.electricalRequired ? 'yes' : 'no'}
                        onChange={(e) => onChange({ ...values, electricalRequired: e.target.value === 'yes' })}
                    >
                        <option value="no">Not Required</option>
                        <option value="yes">Required (UV / RO)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="permit">Permit / Inspection</label>
                    <select
                        id="permit"
                        value={values.permit}
                        onChange={(e) => onChange({ ...values, permit: e.target.value as FiltrationInput['permit'] })}
                    >
                        <option value="not-required">Not Required / Unknown</option>
                        <option value="required">Required</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="region">Region / Labor Cost</label>
                    <select
                        id="region"
                        value={values.region}
                        onChange={(e) => onChange({ ...values, region: e.target.value as FiltrationInput['region'] })}
                    >
                        <option value="low">Low Cost Area</option>
                        <option value="average">Average Cost Area</option>
                        <option value="high">High Cost Area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
