# WLF Retirement Calculator Engine

A world-class retirement projection calculator built with TypeScript and React.

## Architecture Overview

```
├── financial-engine.ts          # Core calculation engine (pure TypeScript)
├── SlideCalculatorInput.tsx     # 4-step data collection wizard
├── SlideCalculatorResults.tsx   # Results display with 3-way comparison
└── CalculatorIntegrated.stories.tsx  # Storybook demo
```

## Core Features

### Financial Engine (`financial-engine.ts`)

- **Compound Interest Calculations** using the `financial` npm package
- **3-Tier Yield Structure**:
  - Standard: 14% (₱100k - ₱499k annual)
  - Gold: 16% (₱500k - ₱999k annual)
  - Elite: 18% (₱1M+ annual)
- **18% Ceiling Policy** - Maximum annual rate enforced
- **Strategic Regret** - Cost of waiting / lost opportunity calculation
- **4% Withdrawal Rule** - Monthly retirement income projections

### Key Functions

```typescript
// Main projection function
calculateRetirementProjection(input: RetirementInput): ProjectionResult

// Core utilities
futureValue(monthlyPayment, annualRate, years)
getYieldTier(annualInvestment)
calculateLostOpportunity(monthlySavings, yearsDelayed, annualRate)
formatMXN(amount)  // Mexican Peso formatting
```

### Data Collection (`SlideCalculatorInput.tsx`)

4-step wizard collecting:
1. Name (personalization)
2. Age (18-70)
3. Monthly Savings (min ₱1,000 MXN)
4. Years already saving (optional, for "lost opportunity" calc)

### Results Display (`SlideCalculatorResults.tsx`)

- 3-way comparison: Bank (8%) vs Market (12%) vs WLF (tier rate)
- Tier badge with color coding
- Key stats grid
- Lost opportunity messaging
- Monthly retirement income projections

## Dependencies

```json
{
  "financial": "^0.1.3",  // numpy-financial port for FV/PV/PMT
  "motion/react": "^11.x", // Framer Motion animations
  "lucide-react": "^0.x"  // Icons
}
```

## Usage Example

```tsx
import { 
  calculateRetirementProjection, 
  formatMXN 
} from './financial-engine'

const result = calculateRetirementProjection({
  name: 'Carlos',
  age: 35,
  monthlySavings: 5000,
  yearsWithCurrentSavings: 3,
})

console.log(formatMXN(result.futureValueWLF)) // $26,167,895
console.log(result.wlfTier) // "Standard"
console.log(result.wlfAnnualRate) // 0.14
```

## Migration Notes for involve.me

This calculator can be adapted to involve.me's quiz/calculator format by:

1. **Conditional Logic** - Map tier determination to outcome pages
2. **Score System** - Use savings rate as a score for personalized messaging
3. **Dynamic Variables** - Insert `{name}`, `{futureValue}` into result text
4. **Webhook** - POST results to CRM on completion

## License

Proprietary - WLF Capital
