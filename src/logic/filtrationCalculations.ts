export interface FiltrationInput {
    systemType: 'sediment' | 'carbon' | 'multi-stage' | 'uv' | 'reverse-osmosis';
    waterSource: 'municipal' | 'well';
    homeSize: 'small' | 'medium' | 'large';
    installComplexity: 'retrofit' | 'minor' | 'major';
    electricalRequired: boolean;
    permit: 'not-required' | 'required';
    region: 'low' | 'average' | 'high';
}

export interface FiltrationResult {
    totalLow: number;
    totalHigh: number;
    equipmentLow: number;
    equipmentHigh: number;
    laborLow: number;
    laborHigh: number;
    electricalLow: number;
    electricalHigh: number;
    systemTypeLabel: string;
    installTime: string;
    annualMaintenance: string;
}

export function calculateFiltrationCost(input: FiltrationInput): FiltrationResult {
    // Base equipment costs by type
    const equipmentCosts: Record<string, { low: number; high: number; label: string; maintenance: string }> = {
        'sediment': { low: 200, high: 800, label: 'Sediment Filter', maintenance: '$50–$150/year' },
        'carbon': { low: 600, high: 2000, label: 'Carbon Filter', maintenance: '$100–$300/year' },
        'multi-stage': { low: 1200, high: 4000, label: 'Multi-Stage Filtration', maintenance: '$150–$400/year' },
        'uv': { low: 800, high: 2500, label: 'UV Purification System', maintenance: '$100–$250/year' },
        'reverse-osmosis': { low: 3000, high: 8000, label: 'Whole-House Reverse Osmosis', maintenance: '$300–$600/year' }
    };

    // Water source modifier
    const waterSourceModifiers: Record<string, { low: number; high: number }> = {
        'municipal': { low: 0, high: 0 },
        'well': { low: 400, high: 2000 }
    };

    // Home size multiplier
    const homeSizeMultipliers: Record<string, number> = {
        'small': 1.0,
        'medium': 1.2,
        'large': 1.4
    };

    // Installation labor costs
    const laborCosts: Record<string, { low: number; high: number; time: string }> = {
        'retrofit': { low: 400, high: 1000, time: '2–4 hours' },
        'minor': { low: 800, high: 2000, time: '4–6 hours' },
        'major': { low: 1500, high: 4000, time: '1–2 days' }
    };

    // Electrical costs
    const electricalCosts = { low: 250, high: 1200 };

    // Permit costs
    const permitCosts: Record<string, { low: number; high: number }> = {
        'not-required': { low: 0, high: 300 },
        'required': { low: 200, high: 1500 }
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 1.0,
        'average': 1.15,
        'high': 1.30
    };

    const equipment = equipmentCosts[input.systemType];
    const waterSource = waterSourceModifiers[input.waterSource];
    const sizeMult = homeSizeMultipliers[input.homeSize];
    const labor = laborCosts[input.installComplexity];
    const permit = permitCosts[input.permit];
    const regionMult = regionMultipliers[input.region];

    // Calculate equipment with size multiplier and water source modifier
    const equipmentLow = Math.round((equipment.low * sizeMult) + waterSource.low);
    const equipmentHigh = Math.round((equipment.high * sizeMult) + waterSource.high);

    // Labor costs
    const laborLow = labor.low;
    const laborHigh = labor.high;

    // Electrical costs (if required)
    const electricalLow = input.electricalRequired ? electricalCosts.low : 0;
    const electricalHigh = input.electricalRequired ? electricalCosts.high : 0;

    // Subtotal before region
    const subtotalLow = equipmentLow + laborLow + electricalLow + permit.low;
    const subtotalHigh = equipmentHigh + laborHigh + electricalHigh + permit.high;

    // Apply region multiplier
    const totalLow = Math.round(subtotalLow * regionMult);
    const totalHigh = Math.round(subtotalHigh * regionMult);

    return {
        totalLow,
        totalHigh,
        equipmentLow: Math.round(equipmentLow * regionMult),
        equipmentHigh: Math.round(equipmentHigh * regionMult),
        laborLow: Math.round(laborLow * regionMult),
        laborHigh: Math.round(laborHigh * regionMult),
        electricalLow: Math.round(electricalLow * regionMult),
        electricalHigh: Math.round(electricalHigh * regionMult),
        systemTypeLabel: equipment.label,
        installTime: labor.time,
        annualMaintenance: equipment.maintenance
    };
}
