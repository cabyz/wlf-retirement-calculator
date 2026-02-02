'use client'

/**
 * SlideCalculatorInput
 * @description Interactive calculator input overlay for Slide 11B
 * Allows live personalization during sales presentations
 */

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Calculator, X, ArrowRight, User, DollarSign, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils'

export interface CalculatorInputData {
  name: string
  age: number
  monthlySavings: number
  yearsWithCurrentSavings: number
}

export interface SlideCalculatorInputProps {
  isOpen: boolean
  onSubmit: (data: CalculatorInputData) => void
  onClose: () => void
  accentColor?: string
}

export function SlideCalculatorInput({
  isOpen,
  onSubmit,
  onClose,
  accentColor = '#0065B3'
}: SlideCalculatorInputProps) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [monthlySavings, setMonthlySavings] = useState('')
  const [yearsWithCurrentSavings, setYearsWithCurrentSavings] = useState('')
  const [step, setStep] = useState(1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const data: CalculatorInputData = {
      name,
      age: parseInt(age),
      monthlySavings: parseInt(monthlySavings),
      yearsWithCurrentSavings: parseInt(yearsWithCurrentSavings) || 0
    }

    onSubmit(data)
  }

  const handleNext = () => {
    if (step === 1 && name) setStep(2)
    else if (step === 2 && age) setStep(3)
    else if (step === 3 && monthlySavings) setStep(4)
  }

  const canProceed = () => {
    if (step === 1) return name.length >= 2
    if (step === 2) return age && parseInt(age) >= 18 && parseInt(age) <= 70
    if (step === 3) return monthlySavings && parseInt(monthlySavings) >= 1000
    if (step === 4) return true // Years is optional
    return false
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
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div
              className="p-6 md:p-8 text-white"
              style={{ background: `linear-gradient(135deg, ${accentColor} 0%, #0F9AF0 100%)` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Calculator className="w-7 h-7" />
                  <h2 className="text-2xl md:text-3xl font-bold">Cálculo Personalizado</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Cerrar"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-white/90 text-base">
                Ingresa tus datos para ver tu proyección exacta
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              {/* Progress indicator */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={cn(
                      "h-2 flex-1 rounded-full transition-all",
                      s <= step ? "bg-[#0065B3]" : "bg-gray-200"
                    )}
                  />
                ))}
              </div>

              {/* Step 1: Name */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <User className="w-6 h-6 text-[#0065B3]" />
                      <Label className="text-xl font-bold text-gray-900">¿Cómo te llamas?</Label>
                    </div>
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="text-lg p-6 border-2 focus:border-[#0065B3]"
                      autoFocus
                      onKeyDown={(e) => e.key === 'Enter' && canProceed() && handleNext()}
                    />
                  </motion.div>
                )}

                {/* Step 2: Age */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-6 h-6 text-[#0065B3]" />
                      <Label className="text-xl font-bold text-gray-900">¿Cuántos años tienes?</Label>
                    </div>
                    <Input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Edad"
                      min="18"
                      max="70"
                      className="text-lg p-6 border-2 focus:border-[#0065B3]"
                      autoFocus
                      onKeyDown={(e) => e.key === 'Enter' && canProceed() && handleNext()}
                    />
                    <p className="text-sm text-gray-600">Entre 18 y 70 años</p>
                  </motion.div>
                )}

                {/* Step 3: Monthly Savings */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <DollarSign className="w-6 h-6 text-[#0065B3]" />
                      <Label className="text-xl font-bold text-gray-900">¿Cuánto ahorras al mes?</Label>
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-500">$</span>
                      <Input
                        type="number"
                        value={monthlySavings}
                        onChange={(e) => setMonthlySavings(e.target.value)}
                        placeholder="2,000"
                        min="1000"
                        className="text-lg p-6 pl-10 border-2 focus:border-[#0065B3]"
                        autoFocus
                        onKeyDown={(e) => e.key === 'Enter' && canProceed() && handleNext()}
                      />
                    </div>
                    <p className="text-sm text-gray-600">Mínimo $1,000 MXN/mes</p>
                  </motion.div>
                )}

                {/* Step 4: Years Saving (Optional) */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-6 h-6 text-[#0065B3]" />
                      <Label className="text-xl font-bold text-gray-900">
                        ¿Hace cuántos años ahorras esta cantidad?
                      </Label>
                    </div>
                    <Input
                      type="number"
                      value={yearsWithCurrentSavings}
                      onChange={(e) => setYearsWithCurrentSavings(e.target.value)}
                      placeholder="0"
                      min="0"
                      max="30"
                      className="text-lg p-6 border-2 focus:border-[#0065B3]"
                      autoFocus
                    />
                    <p className="text-sm text-gray-600 italic">
                      Opcional - Necesario para mostrar "oportunidad perdida"
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between gap-4 pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="px-6"
                  >
                    Atrás
                  </Button>
                )}

                {step < 4 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="ml-auto px-8 gap-2"
                    style={{ background: canProceed() ? accentColor : undefined }}
                  >
                    Siguiente
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="ml-auto px-8 gap-2"
                    style={{ background: accentColor }}
                  >
                    Calcular Proyección
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
