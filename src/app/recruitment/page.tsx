'use client'

import { useState, useMemo } from 'react'
import { jobPostings as initialJobPostings, applicants as initialApplicants, type JobPosting, type Applicant } from '@/data/recruitment'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useNotifications } from '@/context/NotificationContext'
import { formatDate } from '@/utils/formatters'

const PIPELINE_STAGES: Applicant['stage'][] = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected']

const STAGE_COLORS: Record<Applicant['stage'], string> = {
  applied: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  screening: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  interview: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  offer: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  hired: 'bg-black text-white border-neutral-800',
  rejected: 'bg-red-100 text-red-700 border-red-200',
}

const STAGE_BADGE_VARIANT: Record<Applicant['stage'], 'gray' | 'blue' | 'yellow' | 'purple' | 'green' | 'red'> = {
  applied: 'gray',
  screening: 'blue',
  interview: 'yellow',
  offer: 'purple',
  hired: 'green',
  rejected: 'red',
}

const DEPARTMENTS = ['Engineering', 'Human Resources', 'Marketing', 'Finance', 'Operations']

export default function RecruitmentPage() {
  const { showToast } = useNotifications()
  const [jobPostings, setJobPostings] = useState<JobPosting[]>(initialJobPostings)
  const [applicants, setApplicants] = useState<Applicant[]>(initialApplicants)
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null)
  const [applicantModalOpen, setApplicantModalOpen] = useState(false)
  const [postJobModalOpen, setPostJobModalOpen] = useState(false)

  const pipelineCounts = useMemo(() => {
    const counts: Record<Applicant['stage'], number> = {
      applied: 0,
      screening: 0,
      interview: 0,
      offer: 0,
      hired: 0,
      rejected: 0,
    }
    applicants.forEach((a) => {
      counts[a.stage]++
    })
    return counts
  }, [applicants])

  const openApplicantModal = (applicant: Applicant) => {
    setSelectedApplicant(applicant)
    setApplicantModalOpen(true)
  }

  const closeApplicantModal = () => {
    setApplicantModalOpen(false)
    setSelectedApplicant(null)
  }

  const handleStageChange = (applicantId: string, newStage: Applicant['stage']) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, stage: newStage } : a))
    )
    if (selectedApplicant?.id === applicantId) {
      setSelectedApplicant((prev) => (prev ? { ...prev, stage: newStage } : null))
    }
    showToast(`Applicant stage updated to ${newStage}`, 'success')
  }

  const handlePostJob = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const title = formData.get('title') as string
    const department = formData.get('department') as string
    const type = formData.get('type') as JobPosting['type']
    const location = formData.get('location') as string

    const newJob: JobPosting = {
      id: `JOB-${String(jobPostings.length + 1).padStart(3, '0')}`,
      title,
      department,
      type,
      location,
      postedDate: new Date().toISOString().split('T')[0],
      status: 'open',
      applicants: 0,
    }
    setJobPostings((prev) => [...prev, newJob])
    showToast('Job posted successfully', 'success')
    setPostJobModalOpen(false)
    form.reset()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Recruitment / ATS</h1>
        <button
          onClick={() => setPostJobModalOpen(true)}
          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          Post New Job
        </button>
      </div>

      {/* Hiring Pipeline */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Hiring Pipeline</h2>
        <div className="flex flex-wrap items-center gap-2">
          {PIPELINE_STAGES.map((stage, i) => (
            <div key={stage} className="flex items-center gap-2">
              <div
                className={`${STAGE_COLORS[stage]} px-4 py-2 rounded-lg border font-medium text-sm capitalize min-w-[100px] text-center`}
              >
                {stage}
                <span className="ml-2 font-bold">{pipelineCounts[stage]}</span>
              </div>
              {i < PIPELINE_STAGES.length - 1 && (
                <span className="text-gray-300 text-lg hidden sm:inline">→</span>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Job Postings */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Postings</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {jobPostings.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <Badge variant={job.status === 'open' ? 'green' : 'gray'}>
                    {job.status}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{job.department}</p>
                  <p className="capitalize">{job.type.replace('-', ' ')} · {job.location}</p>
                  <p className="text-gray-500">Posted {formatDate(job.postedDate)}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-sm text-gray-600">{job.applicants} applicants</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Applicant List */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Applicants</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Email</th>
                <th className="pb-3 pr-4">Job Title</th>
                <th className="pb-3 pr-4">Stage</th>
                <th className="pb-3 pr-4">Applied Date</th>
                <th className="pb-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map((applicant) => (
                <tr
                  key={applicant.id}
                  onClick={() => openApplicantModal(applicant)}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-4 pr-4 text-sm font-medium text-gray-900">{applicant.name}</td>
                  <td className="py-4 pr-4 text-sm text-gray-600">{applicant.email}</td>
                  <td className="py-4 pr-4 text-sm text-gray-600">{applicant.jobTitle}</td>
                  <td className="py-4 pr-4">
                    <Badge variant={STAGE_BADGE_VARIANT[applicant.stage]}>
                      {applicant.stage}
                    </Badge>
                  </td>
                  <td className="py-4 pr-4 text-sm text-gray-600">{formatDate(applicant.appliedDate)}</td>
                  <td className="py-4 text-sm text-gray-500 max-w-[200px] truncate">{applicant.notes || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {applicants.length === 0 && (
          <p className="py-12 text-center text-gray-500">No applicants yet.</p>
        )}
      </Card>

      {/* Applicant Stage Modal */}
      <Modal
        open={applicantModalOpen}
        onClose={closeApplicantModal}
        title={selectedApplicant ? selectedApplicant.name : 'Applicant Details'}
        size="md"
      >
        {selectedApplicant && (
          <div className="space-y-4">
            <div className="text-sm text-gray-600 space-y-1">
              <p><span className="font-medium text-gray-700">Email:</span> {selectedApplicant.email}</p>
              <p><span className="font-medium text-gray-700">Job:</span> {selectedApplicant.jobTitle}</p>
              <p><span className="font-medium text-gray-700">Applied:</span> {formatDate(selectedApplicant.appliedDate)}</p>
              {selectedApplicant.notes && (
                <p><span className="font-medium text-gray-700">Notes:</span> {selectedApplicant.notes}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stage</label>
              <select
                value={selectedApplicant.stage}
                onChange={(e) => handleStageChange(selectedApplicant.id, e.target.value as Applicant['stage'])}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
              >
                {PIPELINE_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage.charAt(0).toUpperCase() + stage.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </Modal>

      {/* Post New Job Modal */}
      <Modal
        open={postJobModalOpen}
        onClose={() => setPostJobModalOpen(false)}
        title="Post New Job"
        size="md"
      >
        <form onSubmit={handlePostJob} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              name="title"
              type="text"
              required
              placeholder="e.g. Senior Developer"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              name="department"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              name="type"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              name="location"
              type="text"
              required
              placeholder="e.g. Makati City, Remote"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPostJobModalOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Post Job
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
