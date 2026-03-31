type StatCardProps = {
  title: string
  value: string | number
  icon: React.ReactNode
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  color?: string
}

export default function StatCard({ title, value, icon, change, changeType = 'neutral', color = 'bg-red-600' }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-neutral-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
          {change && (
            <p
              className={`text-sm mt-1 ${
                changeType === 'up'
                  ? 'text-emerald-600'
                  : changeType === 'down'
                    ? 'text-red-600'
                    : 'text-neutral-500'
              }`}
            >
              {changeType === 'up' && '↑ '}
              {changeType === 'down' && '↓ '}
              {change}
            </p>
          )}
        </div>
        {/* Minimal icon-only block (no background) */}
        <div className="p-0 text-neutral-900">
          {icon}
        </div>
      </div>
    </div>
  )
}
