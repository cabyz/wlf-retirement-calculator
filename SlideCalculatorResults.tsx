/**
 * SlideCalculatorResults.tsx
 * @description Results display overlay showing retirement projections
 * Displays output from financial-engine calculations
 */

'use client'

import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, TrendingUp, Wallet, Calendar, Award, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils'
import type { ProjectionResult } from '../../lib/financial-engine'
import { formatMXN, formatPercent } from '../../lib/financial-engine'

export interface SlideCalculatorResultsProps {
    isOpen: boolean
    results: ProjectionResult | null
    onClose: () => void
    onReset: () => void
    accentColor?: string
}

export function SlideCalculatorResults({
    isOpen,
    results,
    onClose,
    onReset,
    accentColor = '#0065B3'
}: SlideCalculatorResultsProps) {
    if (!results) return null

    const tierColors = {
        Standard: '#3B82F6',
        Gold: '#F59E0B',
        Elite: '#8B5CF6',
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div
                            className="p-6 md:p-8 text-white sticky top-0 z-10"
                            style={{ background: `linear-gradient(135deg, ${accentColor} 0%, #0F9AF0 100%)` }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    <TrendingUp className="w-7 h-7" />
                                    <h2 className="text-2xl md:text-3xl font-bold">
                                        Tu Proyección, {results.name}
                                    </h2>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                                    aria-label="Cerrar"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            <p className="text-white/90">
                                Ahorrando {formatMXN(results.monthlySavings)}/mes durante {results.yearsToRetirement} años hasta los {results.targetAge} años
                            </p>
                        </div>

                        {/* Results Content */}
                        <div className="p-6 md:p-8 space-y-8">

                            {/* WLF Tier Badge */}
                            <div className="flex items-center justify-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: 'spring' }}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-bold"
                                    style={{ backgroundColor: tierColors[results.wlfTier as keyof typeof tierColors] }}
                                >
                                    <Award className="w-5 h-5" />
                                    Tier {results.wlfTier} • {formatPercent(results.wlfAnnualRate)} anual
                                </motion.div>
                            </div>

                            {/* Comparison Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Conservative */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="p-5 rounded-2xl bg-gray-100 border border-gray-200"
                                >
                                    <div className="text-sm font-medium text-gray-500 mb-1">Banco Tradicional</div>
                                    <div className="text-2xl font-black text-gray-700">
                                        {formatMXN(results.futureValueConservative)}
                                    </div>
                                    <div className="text-sm text-gray-500 mt-2">
                                        {formatPercent(0.08)} anual
                                    </div>
                                    <div className="text-xs text-gray-400 mt-1">
                                        Ingreso mensual: {formatMXN(results.monthlyIncomeConservative)}
                                    </div>
                                </motion.div>

                                {/* Moderate */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="p-5 rounded-2xl bg-blue-50 border border-blue-200"
                                >
                                    <div className="text-sm font-medium text-blue-600 mb-1">Mercado Promedio</div>
                                    <div className="text-2xl font-black text-blue-700">
                                        {formatMXN(results.futureValueModerate)}
                                    </div>
                                    <div className="text-sm text-blue-500 mt-2">
                                        {formatPercent(0.12)} anual
                                    </div>
                                    <div className="text-xs text-blue-400 mt-1">
                                        Ingreso mensual: {formatMXN(results.monthlyIncomeModerate)}
                                    </div>
                                </motion.div>

                                {/* WLF */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300 relative overflow-hidden"
                                >
                                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-500 text-white text-xs font-bold rounded">
                                        RECOMENDADO
                                    </div>
                                    <div className="text-sm font-medium text-emerald-600 mb-1">Con WLF Capital</div>
                                    <div className="text-3xl font-black text-emerald-700">
                                        {formatMXN(results.futureValueWLF)}
                                    </div>
                                    <div className="text-sm text-emerald-600 mt-2">
                                        {formatPercent(results.wlfAnnualRate)} anual
                                    </div>
                                    <div className="text-xs text-emerald-500 mt-1 font-semibold">
                                        Ingreso mensual: {formatMXN(results.monthlyIncomeWLF)}
                                    </div>
                                </motion.div>
                            </div>

                            {/* Key Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-4 rounded-xl bg-gray-50">
                                    <Wallet className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                                    <div className="text-xs text-gray-500">Total Aportaciones</div>
                                    <div className="text-lg font-bold text-gray-800">
                                        {formatMXN(results.totalContributions)}
                                    </div>
                                </div>
                                <div className="text-center p-4 rounded-xl bg-gray-50">
                                    <Calendar className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                                    <div className="text-xs text-gray-500">Años para Retiro</div>
                                    <div className="text-lg font-bold text-gray-800">
                                        {results.yearsToRetirement} años
                                    </div>
                                </div>
                                <div className="text-center p-4 rounded-xl bg-emerald-50">
                                    <TrendingUp className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                                    <div className="text-xs text-emerald-600">Ganancia WLF</div>
                                    <div className="text-lg font-bold text-emerald-700">
                                        {formatMXN(results.futureValueWLF - results.totalContributions)}
                                    </div>
                                </div>
                                <div className="text-center p-4 rounded-xl bg-blue-50">
                                    <Award className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                                    <div className="text-xs text-blue-600">Ventaja vs Banco</div>
                                    <div className="text-lg font-bold text-blue-700">
                                        +{formatMXN(results.futureValueWLF - results.futureValueConservative)}
                                    </div>
                                </div>
                            </div>

                            {/* Lost Opportunity (if applicable) */}
                            {results.lostOpportunity && results.yearsAlreadySaving && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="p-4 rounded-xl bg-amber-50 border border-amber-200"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 bg-amber-100 rounded-lg">
                                            <Calendar className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-amber-800">
                                                Costo de Oportunidad
                                            </div>
                                            <p className="text-sm text-amber-700 mt-1">
                                                Has ahorrado {results.yearsAlreadySaving} años a una tasa menor.
                                                Si hubieras empezado con WLF, tendrías aproximadamente{' '}
                                                <strong>{formatMXN(results.lostOpportunity)}</strong> adicionales hoy.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* CTA */}
                            <div className="flex items-center justify-center gap-4 pt-4">
                                <Button
                                    variant="outline"
                                    onClick={onReset}
                                    className="px-6"
                                >
                                    Nuevo Cálculo
                                </Button>
                                <Button
                                    onClick={onClose}
                                    className="px-8 gap-2"
                                    style={{ background: accentColor }}
                                >
                                    Agendar Consulta
                                    <ArrowRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
