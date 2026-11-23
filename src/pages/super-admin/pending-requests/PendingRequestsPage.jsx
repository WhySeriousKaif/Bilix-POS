import { useEffect, useState } from 'react'
import { Check, RefreshCw, X } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { storeAPI } from '@/services/api'
import { useConfirm } from '@/contexts/ConfirmContext'
import { Button, Empty, Loading, PageHeader, Panel, cellClass, headClass, rowClass, tableClass } from '../components/SimpleAdminUI'

const PendingRequestsPage = () => {
  const confirm = useConfirm()
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)

  const loadRequests = async () => {
    try {
      setLoading(true)
      const allStores = await storeAPI.getAll()
      setStores((allStores || []).filter((store) => store.storeStatus === 'PENDING'))
    } catch (error) {
      console.error('Error fetching pending requests:', error)
      setStores([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadRequests() }, [])

  const updateStatus = async (store, status) => {
    if (status === 'BLOCKED') {
      const accepted = await confirm({ title: 'Reject this store request?', description: `Reject ${store.brand || 'this store'}?`, confirmLabel: 'Reject', variant: 'destructive' })
      if (!accepted) return
    }
    try {
      await storeAPI.moderate(store.id, status)
      setStores((current) => current.filter((item) => item.id !== store.id))
      toast.success(status === 'ACTIVE' ? 'Store approved successfully' : 'Store request rejected')
    } catch (error) {
      console.error('Error updating request:', error)
      toast.error('Failed to update store request')
    }
  }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Pending Requests" description="Review store registration requests">
        <Button variant="secondary" onClick={loadRequests}><RefreshCw className="size-4" />Refresh</Button>
      </PageHeader>
      <Panel title={`Pending Store Requests (${stores.length})`}>
        {loading ? <Loading /> : stores.length === 0 ? <Empty>No pending requests</Empty> : (
          <div className="overflow-x-auto">
            <table className={tableClass}>
              <thead className={headClass}><tr>{['Store', 'Type', 'Contact', 'Requested', 'Actions'].map((label) => <th key={label} className={cellClass}>{label}</th>)}</tr></thead>
              <tbody>
                {stores.map((store) => (
                  <tr key={store.id} className={rowClass}>
                    <td className={cellClass}><strong>{store.brand || 'N/A'}</strong><p className="max-w-60 truncate text-slate-500">{store.description}</p></td>
                    <td className={cellClass}>{store.storeType || 'N/A'}</td>
                    <td className={cellClass}><p>{store.contact?.email || 'N/A'}</p><p>{store.contact?.phone || ''}</p></td>
                    <td className={cellClass}>{store.createdAt ? format(new Date(store.createdAt), 'MMM d, yyyy') : 'N/A'}</td>
                    <td className={cellClass}><div className="flex gap-2"><Button variant="success" onClick={() => updateStatus(store, 'ACTIVE')}><Check className="size-4" />Approve</Button><Button variant="danger" onClick={() => updateStatus(store, 'BLOCKED')}><X className="size-4" />Reject</Button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  )
}

export default PendingRequestsPage
