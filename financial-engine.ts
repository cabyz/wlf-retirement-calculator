/**
 * financial-engine.ts
 * @description Core financial calculation engine for retirement projections
 * Implements WLF business logic with 18% ceiling policy and 3-tier yield structure
 */

import * as financial from 'financial'

// ================================================================
// Types
// ================================================================

export interface RetirementInput {
    name: string
    age: number
    monthlySavings: number
    yearsWithCurrentSavings?: number
    targetAge?: number // defaults to 65
}

export interface ProjectionResult {
    name: string
    currentAge: number
    targetAge: number
    yearsToRetirement: number
    monthlySavings: number

    // Core projections
    totalContributions: number
    futureValueConservative: number // 8% annual
    futureValueModerate: number     // 12% annual
    futureValueWLF: number          // WLF tier rate

    // WLF-specific
    wlfAnnualRate: number
    wlfTier: 'Standard' | 'Gold' | 'Elite'

    // Strategic Regret (cost of waiting)
    lostOpportunity?: number
    yearsAlreadySaving?: number

    // Monthly income at retirement (4% withdrawal rule)
    monthlyIncomeConservative: number
    monthlyIncomeModerate: number
    monthlyIncomeWLF: number
}

export interface YieldTier {
    name: 'Standard' | 'Gold' | 'Elite'
    minInvestment: number
    maxInvestment: number | null
    annualRate: number
}

// ================================================================
// Constants (from KI engine_standards.md)
// ================================================================

/** 18% annual ceiling policy - absolute maximum */
export const MAX_ANNUAL_RATE = 0.18

/** Conservative projection rate */
export const CONSERVATIVE_RATE = 0.08

/** Moderate projection rate */
export const MODERATE_RATE = 0.12

/** Default retirement age in Mexico */
export const DEFAULT_RETIREMENT_AGE = 65

/** Safe withdrawal rate for retirement income calculation */
export const WITHDRAWAL_RATE = 0.04

/** WLF Investment Yield Tiers (2026 Standard) */
export const YIELD_TIERS: YieldTier[] = [
    { name: 'Standard', minInvestment: 100_000, maxInvestment: 499_999, annualRate: 0.14 },
    { name: 'Gold', minInvestment: 500_000, maxInvestment: 999_999, annualRate: 0.16 },
    { name: 'Elite', minInvestment: 1_000_000, maxInvestment: null, annualRate: 0.18 },
]

// ================================================================
// Core Calculation Functions
// ================================================================

/**
 * Calculate future value with compound interest
 * Uses the financial library's fv function
 */
export function futureValue(
    monthlyPayment: number,
    annualRate: number,
    years: number,
    presentValue = 0
): number {
    const monthlyRate = annualRate / 12
    const periods = years * 12

    // financial.fv returns negative for outflows, we want positive
    const fv = financial.fv(monthlyRate, periods, -monthlyPayment, -presentValue)
    return Math.round(fv * 100) / 100
}

/**
 * Determine WLF yield tier based on annual investment amount
 */
export function getYieldTier(annualInvestment: number): YieldTier {
    // Find the highest tier the investor qualifies for
    for (let i = YIELD_TIERS.length - 1; i >= 0; i--) {
        const tier = YIELD_TIERS[i]
        if (annualInvestment >= tier.minInvestment) {
            return tier
        }
    }
    // Default to Standard tier for smaller investments (below $100k)
    return YIELD_TIERS[0]
}

/**
 * Calculate cost of waiting / lost opportunity
 * Shows how much they would have if they started earlier
 */
export function calculateLostOpportunity(
    monthlySavings: number,
    yearsDelayed: number,
    annualRate: number
): number {
    if (yearsDelayed <= 0) return 0

    const fvIfStartedEarlier = futureValue(monthlySavings, annualRate, yearsDelayed)
    return Math.round(fvIfStartedEarlier * 100) / 100
}

/**
 * Calculate monthly retirement income using 4% withdrawal rule
 */
export function calculateMonthlyIncome(futureValue: number): number {
    const annualIncome = futureValue * WITHDRAWAL_RATE
    return Math.round((annualIncome / 12) * 100) / 100
}

// ================================================================
// Main Projection Function
// ================================================================

/**
 * Generate complete retirement projection
 * This is the main function called by the UI
 */
export function calculateRetirementProjection(input: RetirementInput): ProjectionResult {
    const {
        name,
        age,
        monthlySavings,
        yearsWithCurrentSavings = 0,
        targetAge = DEFAULT_RETIREMENT_AGE,
    } = input

    const yearsToRetirement = Math.max(0, targetAge - age)
    const totalContributions = monthlySavings * 12 * yearsToRetirement

    // Calculate annual investment for tier determination
    const annualInvestment = monthlySavings * 12
    const tier = getYieldTier(annualInvestment)

    // Calculate future values with different rates
    const futureValueConservative = futureValue(monthlySavings, CONSERVATIVE_RATE, yearsToRetirement)
    const futureValueModerate = futureValue(monthlySavings, MODERATE_RATE, yearsToRetirement)
    const futureValueWLF = futureValue(monthlySavings, tier.annualRate, yearsToRetirement)

    // Calculate lost opportunity if they've been saving elsewhere
    const lostOpportunity = yearsWithCurrentSavings > 0
        ? calculateLostOpportunity(monthlySavings, yearsWithCurrentSavings, MODERATE_RATE - CONSERVATIVE_RATE)
        : undefined

    // Calculate monthly retirement income
    const monthlyIncomeConservative = calculateMonthlyIncome(futureValueConservative)
    const monthlyIncomeModerate = calculateMonthlyIncome(futureValueModerate)
    const monthlyIncomeWLF = calculateMonthlyIncome(futureValueWLF)

    return {
        name,
        currentAge: age,
        targetAge,
        yearsToRetirement,
        monthlySavings,
        totalContributions,
        futureValueConservative,
        futureValueModerate,
        futureValueWLF,
        wlfAnnualRate: tier.annualRate,
        wlfTier: tier.name,
        lostOpportunity,
        yearsAlreadySaving: yearsWithCurrentSavings > 0 ? yearsWithCurrentSavings : undefined,
        monthlyIncomeConservative,
        monthlyIncomeModerate,
        monthlyIncomeWLF,
    }
}

// ================================================================
// Formatting Utilities
// ================================================================

/**
 * Format number as MXN currency
 */
export function formatMXN(amount: number): string {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount)
}

/**
 * Format percentage
 */
export function formatPercent(rate: number): string {
    return `${(rate * 100).toFixed(0)}%`
}
