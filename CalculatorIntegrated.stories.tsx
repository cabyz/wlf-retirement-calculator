import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { SlideCalculatorInput, type CalculatorInputData } from './SlideCalculatorInput'
import { SlideCalculatorResults } from './SlideCalculatorResults'
import { calculateRetirementProjection, type ProjectionResult } from '../../lib/financial-engine'

/**
 * Integrated Calculator Demo
 * Shows end-to-end flow from input → calculation → results
 */
const meta: Meta = {
    title: 'Deck/Blocks/CalculatorIntegrated',
    parameters: {
        layout: 'centered',
        backgrounds: {
            default: 'dark',
            values: [{ name: 'dark', value: '#1a1a2e' }],
        },
    },
}

export default meta

/**
 * Full integrated flow demonstrating:
 * 1. Input collection via SlideCalculatorInput
 * 2. Calculation via financial-engine
 * 3. Results display via SlideCalculatorResults
 */
export const FullFlow: StoryObj = {
    render: function IntegratedCalculator() {
        const [showInput, setShowInput] = useState(false)
        const [showResults, setShowResults] = useState(false)
        const [results, setResults] = useState<ProjectionResult | null>(null)

        const handleSubmit = (data: CalculatorInputData) => {
            // Run the calculation
            const projection = calculateRetirementProjection({
                name: data.name,
                age: data.age,
                monthlySavings: data.monthlySavings,
                yearsWithCurrentSavings: data.yearsWithCurrentSavings,
            })

            setResults(projection)
            setShowInput(false)
            setShowResults(true)
        }

        const handleReset = () => {
            setResults(null)
            setShowResults(false)
            setShowInput(true)
        }

        return (
            <div className="p-8">
                <button
                    onClick={() => setShowInput(true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
                >
                    Abrir Calculadora de Retiro
                </button>

                <SlideCalculatorInput
                    isOpen={showInput}
                    onSubmit={handleSubmit}
                    onClose={() => setShowInput(false)}
                />

                <SlideCalculatorResults
                    isOpen={showResults}
                    results={results}
                    onClose={() => setShowResults(false)}
                    onReset={handleReset}
                />
            </div>
        )
    },
}

/**
 * Pre-populated results for testing visualization
 */
export const ResultsOnly: StoryObj = {
    render: function ResultsDemo() {
        const [isOpen, setIsOpen] = useState(true)

        const mockResults: ProjectionResult = {
            name: 'Carlos',
            currentAge: 35,
            targetAge: 65,
            yearsToRetirement: 30,
            monthlySavings: 5000,
            totalContributions: 1800000,
            futureValueConservative: 7451461,
            futureValueModerate: 17649556,
            futureValueWLF: 26167895,
            wlfAnnualRate: 0.14,
            wlfTier: 'Standard',
            monthlyIncomeConservative: 24838,
            monthlyIncomeModerate: 58832,
            monthlyIncomeWLF: 87226,
            lostOpportunity: 324000,
            yearsAlreadySaving: 5,
        }

        return (
            <div className="p-8">
                <button
                    onClick={() => setIsOpen(true)}
                    className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                >
                    Ver Resultados
                </button>

                <SlideCalculatorResults
                    isOpen={isOpen}
                    results={mockResults}
                    onClose={() => setIsOpen(false)}
                    onReset={() => setIsOpen(false)}
                />
            </div>
        )
    },
}

/**
 * Elite tier example with high savings
 */
export const EliteTier: StoryObj = {
    render: function EliteDemo() {
        const [isOpen, setIsOpen] = useState(true)

        const eliteResults: ProjectionResult = {
            name: 'Victoria',
            currentAge: 40,
            targetAge: 65,
            yearsToRetirement: 25,
            monthlySavings: 100000,
            totalContributions: 30000000,
            futureValueConservative: 95102923,
            futureValueModerate: 189883665,
            futureValueWLF: 266428732,
            wlfAnnualRate: 0.18,
            wlfTier: 'Elite',
            monthlyIncomeConservative: 317010,
            monthlyIncomeModerate: 632946,
            monthlyIncomeWLF: 888096,
        }

        return (
            <div className="p-8">
                <button
                    onClick={() => setIsOpen(true)}
                    className="px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors"
                >
                    Ver Resultados Elite
                </button>

                <SlideCalculatorResults
                    isOpen={isOpen}
                    results={eliteResults}
                    onClose={() => setIsOpen(false)}
                    onReset={() => setIsOpen(false)}
                    accentColor="#8B5CF6"
                />
            </div>
        )
    },
}
