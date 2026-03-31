'use client'

import { useState } from 'react'
import { kpis, evaluations, type KPI, type Evaluation } from '@/data/performance'
import { employees } from '@/data/employees'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useNotifications } from '@/context/NotificationContext'

const RATING_CATEGORIES = ['quality', 'productivity', 'teamwork', 'communication', 'initiative'] as const

function getRatingColor(rating: number): 'green' | 'blue' | 'yellow' {
  if (rating >= 4.5) return 'green'
  if (rating >= 3.5) return 'blue'
  return 'yellow'
}

function formatKpiValue(value: number, unit: string): string {
  if (unit === '₱') return `₱${value.toLocaleString()}`
  return `${value}${unit}`
}

function RatingDisplay({ rating }: { rating: number }) {
  const color = getRatingColor(rating)
  const colorClass = {
    green: 'text-neutral-900 bg-neutral-100',
    blue: 'text-neutral-900 bg-neutral-100',
    yellow: 'text-red-700 bg-red-50',
  }[color]
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-sm font-medium ${colorClass}`}>
      {rating.toFixed(1)}
    </span>
  )
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="inline-flex items-center gap-0.5" title={rating.toFixed(1)}>
      {Array.from({ length: full }, (_, i) => (
        <span key={`f-${i}`} className="text-red-500">★</span>
      ))}
      {half && <span className="text-red-500">★</span>}
      {Array.from({ length: empty }, (_, i) => (
        <span key={`e-${i}`} className="text-gray-300">★</span>
      ))}
    </span>
  )
}

const STATUS_BADGE: Record<Evaluation['status'], 'gray' | 'blue' | 'green'> = {
  draft: 'gray',
  submitted: 'blue',
  acknowledged: 'green',
}

export default function PerformancePage() {
  const { showToast } = useNotifications()
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [newEvalModalOpen, setNewEvalModalOpen] = useState(false)
  const [selectedEval, setSelectedEval] = useState<Evaluation | null>(null)
  const [evalList, setEvalList] = useState<Evaluation[]>(evaluations)
  const [form, setForm] = useState({
    employeeId: '',
    quality: 3,
    productivity: 3,
    teamwork: 3,
    communication: 3,
    initiative: 3,
    comments: '',
  })

  const openDetail = (evaluation: Evaluation) => {
    setSelectedEval(evaluation)
    setDetailModalOpen(true)
  }

  const openNewEval = () => {
    setForm({
      employeeId: '',
      quality: 3,
      productivity: 3,
      teamwork: 3,
      communication: 3,
      initiative: 3,
      comments: '',
    })
    setNewEvalModalOpen(true)
  }

  const handleNewEvalSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.employeeId) {
      showToast('Please select an employee', 'error')
      return
    }
    const emp = employees.find((e) => e.id === form.employeeId)
    const employeeName = emp ? `${emp.firstName} ${emp.lastName}` : ''
    const ratings = {
      quality: form.quality,
      productivity: form.productivity,
      teamwork: form.teamwork,
      communication: form.communication,
      initiative: form.initiative,
    }
    const overall = (form.quality + form.productivity + form.teamwork + form.communication + form.initiative) / 5
    const newEval: Evaluation = {
      id: `EVAL-${String(evalList.length + 1).padStart(3, '0')}`,
      employeeId: form.employeeId,
      employeeName,
      reviewerId: 'EMP-008',
      reviewerName: 'Elena Rivera',
      period: 'Q1 2025',
      ratings,
      overallRating: Math.round(overall * 10) / 10,
      comments: form.comments,
      status: 'draft',
    }
    setEvalList((prev) => [newEval, ...prev])
    showToast('Evaluation saved as draft', 'success')
    setNewEvalModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Performance Management</h1>
        <button
          onClick={openNewEval}
          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          New Evaluation
        </button>
      </div>

      {/* KPI Dashboard */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">KPI Dashboard</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <KPICard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </div>

      {/* Evaluations table */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Evaluations</h2>
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Reviewer</th>
                  <th className="px-6 py-4">Period</th>
                  <th className="px-6 py-4">Overall Rating</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {evalList.map((evalItem) => (
                  <tr
                    key={evalItem.id}
                    className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors cursor-pointer"
                    onClick={() => openDetail(evalItem)}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{evalItem.employeeName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{evalItem.reviewerName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{evalItem.period}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <StarRating rating={evalItem.overallRating} />
                        <RatingDisplay rating={evalItem.overallRating} />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={STATUS_BADGE[evalItem.status]}>{evalItem.status}</Badge>
                    </td>
                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => openDetail(evalItem)}
                        className="text-sm font-medium text-red-600 hover:text-red-700"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {evalList.length === 0 && (
            <p className="py-12 text-center text-gray-500">No evaluations yet.</p>
          )}
        </Card>
      </div>

      {/* Evaluation detail modal */}
      <Modal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        title="Evaluation Details"
        size="lg"
      >
        {selectedEval && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Employee</p>
                <p className="font-medium text-gray-900">{selectedEval.employeeName}</p>
              </div>
              <div>
                <p className="text-gray-500">Reviewer</p>
                <p className="font-medium text-gray-900">{selectedEval.reviewerName}</p>
              </div>
              <div>
                <p className="text-gray-500">Period</p>
                <p className="font-medium text-gray-900">{selectedEval.period}</p>
              </div>
              <div>
                <p className="text-gray-500">Overall Rating</p>
                <p className="font-medium">
                  <StarRating rating={selectedEval.overallRating} />
                  <span className="ml-2">
                    <RatingDisplay rating={selectedEval.overallRating} />
                  </span>
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Category Ratings</p>
              <div className="space-y-3">
                {RATING_CATEGORIES.map((cat) => (
                  <div key={cat} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <span className="text-sm text-gray-600 capitalize w-full sm:w-32">{cat}</span>
                    <RatingDisplay rating={selectedEval.ratings[cat]} />
                  </div>
                ))}
              </div>
            </div>

            {selectedEval.comments && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Comments</p>
                <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{selectedEval.comments}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* New evaluation modal */}
      <Modal
        open={newEvalModalOpen}
        onClose={() => setNewEvalModalOpen(false)}
        title="New Evaluation"
        size="lg"
      >
        <form onSubmit={handleNewEvalSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select
              value={form.employeeId}
              onChange={(e) => setForm((f) => ({ ...f, employeeId: e.target.value }))}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="">Select employee</option>
              {employees.filter((e) => e.status === 'active').map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.firstName} {emp.lastName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Ratings (1–5)</p>
            <div className="space-y-3">
              {RATING_CATEGORIES.map((cat) => (
                <div key={cat} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                  <label className="text-sm text-gray-600 capitalize w-full sm:w-32">{cat}</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    step={0.5}
                    value={form[cat]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [cat]: Math.min(5, Math.max(1, parseFloat(e.target.value) || 1)) }))
                    }
                    className="w-full sm:w-20 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none text-center"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comments</label>
            <textarea
              value={form.comments}
              onChange={(e) => setForm((f) => ({ ...f, comments: e.target.value }))}
              rows={3}
              placeholder="Additional comments..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setNewEvalModalOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Submit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

function KPICard({ kpi }: { kpi: KPI }) {
  const progress = kpi.target > 0 ? Math.min(100, (kpi.actual / kpi.target) * 100) : 0
  const metTarget = kpi.actual >= kpi.target

  return (
    <Card>
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi.employeeName}</p>
        <p className="text-sm font-semibold text-gray-900">{kpi.category}</p>
        <p className="text-lg font-bold text-gray-900">
          {formatKpiValue(kpi.actual, kpi.unit)}{' '}
          <span className="text-gray-400 font-normal text-sm">/ {formatKpiValue(kpi.target, kpi.unit)}</span>
        </p>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              metTarget ? 'bg-black' : 'bg-red-600'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500">{kpi.period}</p>
      </div>
    </Card>
  )
}
