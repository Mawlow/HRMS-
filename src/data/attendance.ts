export type AttendanceRecord = {
  id: string
  employeeId: string
  employeeName: string
  date: string
  timeIn: string | null
  timeOut: string | null
  status: 'present' | 'absent' | 'late' | 'half-day'
  overtime: number
  notes: string
}

function buildRecords(): AttendanceRecord[] {
  const names: Record<string, string> = {
    'EMP-001': 'Juan Dela Cruz',
    'EMP-002': 'Maria Santos',
    'EMP-003': 'Jose Reyes',
    'EMP-004': 'Ana Garcia',
    'EMP-005': 'Carlos Mendoza',
    'EMP-006': 'Patricia Lim',
    'EMP-007': 'Roberto Tan',
    'EMP-008': 'Elena Rivera',
    'EMP-010': 'Sofia Cruz',
  }

  const records: AttendanceRecord[] = []
  let counter = 1

  const dates = [
    '2025-03-10', '2025-03-11', '2025-03-12', '2025-03-13', '2025-03-14',
    '2025-03-17', '2025-03-18',
  ]

  for (const date of dates) {
    for (const [empId, empName] of Object.entries(names)) {
      const rand = Math.random()
      let status: AttendanceRecord['status'] = 'present'
      let timeIn: string | null = '08:00'
      let timeOut: string | null = '17:00'
      let overtime = 0
      let notes = ''

      if (rand < 0.1) {
        status = 'absent'
        timeIn = null
        timeOut = null
        notes = 'No show'
      } else if (rand < 0.25) {
        status = 'late'
        timeIn = '09:' + String(Math.floor(Math.random() * 50 + 10)).padStart(2, '0')
        timeOut = '17:00'
        notes = 'Arrived late'
      } else if (rand < 0.35) {
        status = 'present'
        timeIn = '08:00'
        timeOut = '19:00'
        overtime = 2
        notes = 'OT approved'
      }

      records.push({
        id: `ATT-${String(counter++).padStart(3, '0')}`,
        employeeId: empId,
        employeeName: empName,
        date,
        timeIn,
        timeOut,
        status,
        overtime,
        notes,
      })
    }
  }

  return records
}

export const attendanceRecords: AttendanceRecord[] = buildRecords()
