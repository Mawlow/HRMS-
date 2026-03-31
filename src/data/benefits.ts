export type Benefit = {
  id: string
  name: string
  type: 'health' | 'financial' | 'lifestyle' | 'insurance'
  description: string
  coverage: string
  enrolled: boolean
}

export const benefits: Benefit[] = [
  { id: 'BEN-001', name: 'Health Insurance (HMO)', type: 'health', description: 'Comprehensive health coverage for employee and 2 dependents', coverage: 'Up to ₱200,000/year', enrolled: true },
  { id: 'BEN-002', name: 'Dental Plan', type: 'health', description: 'Annual dental check-up and basic procedures', coverage: 'Up to ₱15,000/year', enrolled: true },
  { id: 'BEN-003', name: 'Life Insurance', type: 'insurance', description: 'Group term life insurance', coverage: '2x annual salary', enrolled: true },
  { id: 'BEN-004', name: 'Rice Subsidy', type: 'financial', description: 'Monthly rice allowance', coverage: '₱2,000/month', enrolled: true },
  { id: 'BEN-005', name: 'Transportation Allowance', type: 'financial', description: 'Monthly transportation benefit', coverage: '₱3,000/month', enrolled: false },
  { id: 'BEN-006', name: 'Gym Membership', type: 'lifestyle', description: 'Subsidized gym membership at partner facilities', coverage: '50% discount', enrolled: false },
  { id: 'BEN-007', name: 'Emergency Loan', type: 'financial', description: 'Low-interest emergency loan facility', coverage: 'Up to 2x monthly salary', enrolled: false },
  { id: 'BEN-008', name: 'Mental Health Support', type: 'health', description: 'Access to counseling and mental health resources', coverage: '6 sessions/year', enrolled: true },
]
