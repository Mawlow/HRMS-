export type Document = {
  id: string
  name: string
  category: 'policy' | 'template' | 'report' | 'personal'
  uploadedBy: string
  uploadDate: string
  fileSize: string
  version: string
}

export const documents: Document[] = [
  { id: 'DOC-001', name: 'Employee Handbook 2025', category: 'policy', uploadedBy: 'Maria Santos', uploadDate: '2025-01-02', fileSize: '2.4 MB', version: 'v3.0' },
  { id: 'DOC-002', name: 'Leave Policy', category: 'policy', uploadedBy: 'Maria Santos', uploadDate: '2025-01-02', fileSize: '540 KB', version: 'v2.1' },
  { id: 'DOC-003', name: 'Performance Review Template', category: 'template', uploadedBy: 'Maria Santos', uploadDate: '2024-12-15', fileSize: '320 KB', version: 'v1.0' },
  { id: 'DOC-004', name: 'Payroll Summary - Feb 2025', category: 'report', uploadedBy: 'Jose Reyes', uploadDate: '2025-03-01', fileSize: '1.1 MB', version: 'v1.0' },
  { id: 'DOC-005', name: 'Onboarding Checklist', category: 'template', uploadedBy: 'Sofia Cruz', uploadDate: '2025-02-10', fileSize: '180 KB', version: 'v1.2' },
  { id: 'DOC-006', name: 'Code of Conduct', category: 'policy', uploadedBy: 'Maria Santos', uploadDate: '2024-06-20', fileSize: '890 KB', version: 'v2.0' },
  { id: 'DOC-007', name: 'IT Equipment Request Form', category: 'template', uploadedBy: 'Roberto Tan', uploadDate: '2025-01-15', fileSize: '95 KB', version: 'v1.0' },
  { id: 'DOC-008', name: 'Annual Report 2024', category: 'report', uploadedBy: 'Elena Rivera', uploadDate: '2025-02-28', fileSize: '4.2 MB', version: 'v1.0' },
]
