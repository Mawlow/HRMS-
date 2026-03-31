'use client'

import { useState, useMemo } from 'react'
import { documents as initialDocuments, type Document } from '@/data/documents'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useNotifications } from '@/context/NotificationContext'
import { formatDate } from '@/utils/formatters'

type CategoryFilter = 'all' | 'policy' | 'template' | 'report' | 'personal'

const CATEGORY_BADGE: Record<Document['category'], 'blue' | 'purple' | 'green' | 'gray'> = {
  policy: 'blue',
  template: 'purple',
  report: 'green',
  personal: 'gray',
}

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'policy', label: 'Policy' },
  { value: 'template', label: 'Template' },
  { value: 'report', label: 'Report' },
  { value: 'personal', label: 'Personal' },
]

function getNextDocId(docs: Document[]): string {
  const max = docs.reduce((acc, d) => {
    const num = parseInt(d.id.replace('DOC-', ''), 10)
    return isNaN(num) ? acc : Math.max(acc, num)
  }, 0)
  return `DOC-${String(max + 1).padStart(3, '0')}`
}

export default function DocumentsPage() {
  const { showToast } = useNotifications()
  const [documents, setDocuments] = useState<Document[]>(initialDocuments)
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    category: 'policy' as Document['category'],
    fileName: '',
  })

  const filteredDocuments = useMemo(() => {
    let list = documents
    if (categoryFilter !== 'all') {
      list = list.filter((d) => d.category === categoryFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter((d) => d.name.toLowerCase().includes(q))
    }
    return list
  }, [documents, categoryFilter, searchQuery])

  const openModal = () => {
    setForm({ name: '', category: 'policy', fileName: '' })
    setModalOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      showToast('Please enter a document name', 'error')
      return
    }
    const newDoc: Document = {
      id: getNextDocId(documents),
      name: form.name.trim(),
      category: form.category,
      uploadedBy: 'Current User',
      uploadDate: new Date().toISOString().slice(0, 10),
      fileSize: '0 KB',
      version: 'v1.0',
    }
    setDocuments((prev) => [newDoc, ...prev])
    showToast(`Document "${form.name}" uploaded successfully`, 'success')
    setModalOpen(false)
  }

  const handleDownload = (doc: Document) => {
    showToast(`Downloading "${doc.name}"...`, 'info')
  }

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Document Management</h1>
          <button
            onClick={openModal}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Upload Document
          </button>
        </div>

        <Card>
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setCategoryFilter(value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    categoryFilter === value
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              type="search"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full max-w-xs rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Uploaded By</th>
                  <th className="pb-3 font-medium">Upload Date</th>
                  <th className="pb-3 font-medium">File Size</th>
                  <th className="pb-3 font-medium">Version</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="border-b border-gray-100 text-sm">
                    <td className="py-4 font-medium text-gray-900">{doc.name}</td>
                    <td className="py-4">
                      <Badge variant={CATEGORY_BADGE[doc.category]}>
                        {doc.category.charAt(0).toUpperCase() + doc.category.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 text-gray-600">{doc.uploadedBy}</td>
                    <td className="py-4 text-gray-600">{formatDate(doc.uploadDate)}</td>
                    <td className="py-4 text-gray-600">{doc.fileSize}</td>
                    <td className="py-4 text-gray-600">{doc.version}</td>
                    <td className="py-4">
                      <button
                        onClick={() => handleDownload(doc)}
                        className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDocuments.length === 0 && (
            <p className="py-12 text-center text-gray-500">No documents found.</p>
          )}
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Upload Document">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Document name"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value as Document['category'] }))
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option value="policy">Policy</option>
              <option value="template">Template</option>
              <option value="report">Report</option>
              <option value="personal">Personal</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">File</label>
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-3 py-4">
              <input
                type="file"
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    fileName: e.target.files?.[0]?.name ?? '',
                  }))
                }
                className="block w-full text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-red-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-red-700 hover:file:bg-red-100"
              />
            </div>
            {form.fileName && (
              <p className="mt-1 text-xs text-gray-500">Selected: {form.fileName}</p>
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Upload
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
