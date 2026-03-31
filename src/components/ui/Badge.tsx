type BadgeProps = {
  children: React.ReactNode
  variant?: 'green' | 'red' | 'yellow' | 'blue' | 'gray' | 'purple'
}

const colors = {
  // Theme: red, white, black (use neutral tones for non-red variants)
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  red: 'bg-red-50 text-red-700 ring-red-600/10',
  yellow: 'bg-neutral-100 text-neutral-700 ring-neutral-600/10',
  blue: 'bg-neutral-100 text-neutral-700 ring-neutral-600/10',
  gray: 'bg-neutral-100 text-neutral-700 ring-neutral-600/10',
  purple: 'bg-neutral-100 text-neutral-700 ring-neutral-600/10',
}

export default function Badge({ children, variant = 'gray' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${colors[variant]}`}>
      {children}
    </span>
  )
}
