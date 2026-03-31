'use client'

import { useState, useMemo } from 'react'
import { benefits as initialBenefits, type Benefit } from '@/data/benefits'
import { useNotifications } from '@/context/NotificationContext'

const TYPE_ICONS: Record<Benefit['type'], string> = {
  health: '❤',
  financial: '₱',
  lifestyle: '◆',
  insurance: '◉',
}

const TYPE_LABELS: Record<Benefit['type'], string> = {
  health: 'Health',
  financial: 'Financial',
  lifestyle: 'Lifestyle',
  insurance: 'Insurance',
}

export default function BenefitsPage() {
  const { showToast } = useNotifications()
  const [benefits, setBenefits] = useState<Benefit[]>(initialBenefits)
  const [activeFilter, setActiveFilter] = useState<Benefit['type'] | 'all'>('all')

  const summary = useMemo(() => {
    const total = benefits.length
    const enrolled = benefits.filter((b) => b.enrolled).length
    return { total, enrolled, available: total - enrolled }
  }, [benefits])

  const filteredBenefits = useMemo(() => {
    if (activeFilter === 'all') return benefits
    return benefits.filter((b) => b.type === activeFilter)
  }, [benefits, activeFilter])

  const groupedByType = useMemo(() => {
    const order: Benefit['type'][] = ['health', 'financial', 'lifestyle', 'insurance']
    const groups: Record<Benefit['type'], Benefit[]> = {
      health: [],
      financial: [],
      lifestyle: [],
      insurance: [],
    }
    filteredBenefits.forEach((b) => groups[b.type].push(b))
    return order.map((type) => ({ type, items: groups[type] })).filter((g) => g.items.length > 0)
  }, [filteredBenefits])

  const toggleEnrollment = (id: string) => {
    setBenefits((prev) =>
      prev.map((b) => (b.id === id ? { ...b, enrolled: !b.enrolled } : b))
    )
    const benefit = benefits.find((b) => b.id === id)
    if (benefit) {
      const newStatus = !benefit.enrolled
      showToast(
        `${benefit.name} ${newStatus ? 'enrolled' : 'unenrolled'} successfully`,
        newStatus ? 'success' : 'info'
      )
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8 lg:mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black">
              Benefits
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Manage and track your employee benefits enrollment
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-neutral-400">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500" />
            {summary.enrolled} of {summary.total} enrolled
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 lg:mb-10">
          <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 transition-shadow hover:shadow-sm">
            <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-neutral-400">
              Total
            </p>
            <p className="mt-1 text-2xl sm:text-3xl font-bold text-black">
              {summary.total}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 transition-shadow hover:shadow-sm">
            <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-neutral-400">
              Enrolled
            </p>
            <p className="mt-1 text-2xl sm:text-3xl font-bold text-red-600">
              {summary.enrolled}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 transition-shadow hover:shadow-sm">
            <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-neutral-400">
              Available
            </p>
            <p className="mt-1 text-2xl sm:text-3xl font-bold text-black">
              {summary.available}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 lg:mb-8">
          {(['all', 'health', 'financial', 'lifestyle', 'insurance'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {filter === 'all' ? 'All' : TYPE_LABELS[filter]}
            </button>
          ))}
        </div>

        <div className="space-y-8 lg:space-y-10">
          {groupedByType.map(({ type, items }) => (
            <section key={type}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-red-500 text-base sm:text-lg">{TYPE_ICONS[type]}</span>
                <h2 className="text-sm sm:text-base font-semibold text-black tracking-tight">
                  {TYPE_LABELS[type]}
                </h2>
                <span className="text-xs text-neutral-400 ml-0.5">
                  ({items.length})
                </span>
              </div>

              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((benefit) => (
                  <div
                    key={benefit.id}
                    className={`group relative rounded-xl border p-4 sm:p-5 transition-all duration-200 hover:shadow-md ${
                      benefit.enrolled
                        ? 'border-red-200 bg-red-50/40'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    {benefit.enrolled && (
                      <div className="absolute top-0 right-4 sm:right-5 w-0.5 h-5 bg-red-500 rounded-b" />
                    )}

                    <div className="min-w-0">
                      <h3 className="font-semibold text-black text-sm sm:text-base leading-snug">
                        {benefit.name}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    <div className="mt-3">
                      <span className="inline-block rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] sm:text-xs font-medium text-neutral-600">
                        {benefit.coverage}
                      </span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <span
                        className={`text-xs font-medium ${
                          benefit.enrolled ? 'text-red-600' : 'text-neutral-400'
                        }`}
                      >
                        {benefit.enrolled ? '● Enrolled' : '○ Not enrolled'}
                      </span>
                      <button
                        onClick={() => toggleEnrollment(benefit.id)}
                        className={`rounded-lg px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          benefit.enrolled
                            ? 'border border-neutral-300 bg-white text-black hover:bg-neutral-50 active:bg-neutral-100'
                            : 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800'
                        }`}
                      >
                        {benefit.enrolled ? 'Unenroll' : 'Enroll'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {filteredBenefits.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
              <span className="text-neutral-400 text-xl">∅</span>
            </div>
            <p className="text-sm text-neutral-500">No benefits found in this category</p>
            <button
              onClick={() => setActiveFilter('all')}
              className="mt-3 text-xs font-medium text-red-600 hover:text-red-700 transition-colors"
            >
              View all benefits
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
