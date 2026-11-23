import { useState } from 'react'
import { Download } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { branchAPI, orderAPI, storeAPI, userAPI } from '@/services/api'
import { exportTabularReportPDF } from '@/utils/reportPdfGenerator'
import { Button, Field, PageHeader, Panel } from '../components/SimpleAdminUI'

const EXPORTS = {
  stores: { title: 'Stores Directory', columns: ['ID', 'Store', 'Status', 'Type', 'Created'], row: (item) => [item.id, item.brand || 'N/A', item.storeStatus || 'N/A', item.storeType || 'N/A', item.createdAt || 'N/A'] },
  users: { title: 'Users Directory', columns: ['ID', 'Name', 'Email', 'Role', 'Store', 'Branch'], row: (item) => [item.id, item.fullName || 'N/A', item.email || 'N/A', item.role || 'N/A', item.storeId || '—', item.branchId || '—'] },
  orders: { title: 'Orders Report', columns: ['ID', 'Date', 'Customer', 'Payment', 'Status', 'Amount'], row: (item) => [item.id, item.createdAt || 'N/A', item.customer?.name || 'Walk-in Customer', item.paymentType || 'CASH', item.status || 'N/A', item.totalAmount || 0] },
  branches: { title: 'Branches Directory', columns: ['ID', 'Branch', 'Email', 'Phone', 'Address', 'Store ID'], row: (item) => [item.id, item.name || 'N/A', item.email || 'N/A', item.phone || 'N/A', item.address || 'N/A', item.storeId || '—'] },
}

const getDateRange = (choice, startDate, endDate) => {
  if (choice === 'all') return null
  if (choice === 'custom') return startDate && endDate ? [new Date(startDate), new Date(`${endDate}T23:59:59`)] : undefined
  const end = new Date()
  const start = new Date()
  if (choice === 'today') start.setHours(0, 0, 0, 0)
  if (choice === 'week') start.setDate(start.getDate() - 7)
  if (choice === 'month') start.setDate(start.getDate() - 30)
  if (choice === 'year') start.setFullYear(start.getFullYear() - 1)
  return [start, end]
}

const filterByDate = (items, range) => !range ? items : items.filter((item) => item.createdAt && new Date(item.createdAt) >= range[0] && new Date(item.createdAt) <= range[1])

const downloadBlob = (content, type, filename) => {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

const ExportsPage = () => {
  const [dataType, setDataType] = useState('stores')
  const [dateChoice, setDateChoice] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [fileType, setFileType] = useState('csv')
  const [exporting, setExporting] = useState(false)

  const loadAllOrders = async () => {
    const first = await orderAPI.getSystemPaged({ page: 0, size: 100 })
    const orders = [...(first?.content || [])]
    for (let page = 1; page < (first?.totalPages || 0); page += 1) {
      const next = await orderAPI.getSystemPaged({ page, size: 100 })
      orders.push(...(next?.content || []))
    }
    return orders
  }

  const loadAllBranches = async () => {
    const stores = await storeAPI.getAll()
    const groups = await Promise.all(stores.map((store) => branchAPI.getByStoreId(store.id).catch(() => [])))
    return groups.flat()
  }

  const loadData = () => {
    if (dataType === 'stores') return storeAPI.getAll()
    if (dataType === 'users') return userAPI.getAll()
    if (dataType === 'orders') return loadAllOrders()
    return loadAllBranches()
  }

  const exportData = async () => {
    const range = getDateRange(dateChoice, startDate, endDate)
    if (dateChoice === 'custom' && !range) return toast.error('Choose both custom dates')
    try {
      setExporting(true)
      const data = filterByDate(await loadData(), range)
      if (!data.length) return toast.error('No data found for this selection')

      const config = EXPORTS[dataType]
      const rows = data.map(config.row)
      const filename = `${dataType}-export-${format(new Date(), 'yyyy-MM-dd')}`

      if (fileType === 'json') downloadBlob(JSON.stringify(data, null, 2), 'application/json', `${filename}.json`)
      if (fileType === 'csv') {
        const escape = (value) => `"${String(value).replaceAll('"', '""')}"`
        const csv = [config.columns, ...rows].map((row) => row.map(escape).join(',')).join('\n')
        downloadBlob(csv, 'text/csv;charset=utf-8', `${filename}.csv`)
      }
      if (fileType === 'pdf') {
        const columns = config.columns.map((header, index) => ({ header, key: String(index), width: 25 }))
        const pdfRows = rows.map((row) => Object.fromEntries(row.map((value, index) => [String(index), value])))
        exportTabularReportPDF({ title: config.title, subtitle: `${data.length} records`, columns, rows: pdfRows, filename })
      }
      toast.success(`${data.length} records exported`)
    } catch (error) {
      console.error('Export failed:', error)
      toast.error('Failed to export data')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Exports" description="Download system reports as CSV, JSON, or PDF" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Export Configuration">
          <div className="space-y-4">
            <label className="block text-sm font-medium">Data to export<select value={dataType} onChange={(event) => setDataType(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950">{Object.keys(EXPORTS).map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}</select></label>
            <label className="block text-sm font-medium">Date range<select value={dateChoice} onChange={(event) => setDateChoice(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950"><option value="all">All time</option><option value="today">Today</option><option value="week">Last 7 days</option><option value="month">Last 30 days</option><option value="year">Last year</option><option value="custom">Custom range</option></select></label>
            {dateChoice === 'custom' && <div className="grid gap-3 sm:grid-cols-2"><Field label="Start date" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /><Field label="End date" type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} /></div>}
            <label className="block text-sm font-medium">File format<select value={fileType} onChange={(event) => setFileType(event.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950"><option value="csv">CSV</option><option value="json">JSON</option><option value="pdf">PDF</option></select></label>
            <Button onClick={exportData} disabled={exporting} className="w-full"><Download className="size-4" />{exporting ? 'Preparing…' : `Download ${fileType.toUpperCase()}`}</Button>
          </div>
        </Panel>

        <Panel title="What gets exported">
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300"><li><strong>Stores:</strong> directory, type, status, and creation date</li><li><strong>Users:</strong> account, role, store, and branch information</li><li><strong>Orders:</strong> customer, payment, status, and amount</li><li><strong>Branches:</strong> contact, address, and parent store</li></ul>
          <hr className="my-5 border-slate-200 dark:border-white/10" />
          <p className="text-sm text-slate-500">CSV works well in spreadsheets, JSON preserves complete API objects, and PDF creates a formatted report.</p>
        </Panel>
      </div>
    </div>
  )
}

export default ExportsPage
