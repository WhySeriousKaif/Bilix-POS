import { useEffect, useState } from 'react'
import { Check, Eye, RefreshCw, Search, X } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { storeAPI } from '@/services/api'
import { Button, Empty, Loading, Modal, PageHeader, Panel, cellClass, headClass, rowClass, tableClass } from '../components/SimpleAdminUI'

const STATUS_STYLE = {
  PENDING: 'bg-amber-100 text-amber-800',
  ACTIVE: 'bg-blue-100 text-blue-800',
  BLOCKED: 'bg-red-100 text-red-800',
}

const StoresPage = () => {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedStore, setSelectedStore] = useState(null)

  const loadStores = async () => {
    try {
      setLoading(true)
      setStores((await storeAPI.getAll()) || [])
    } catch (error) {
      console.error('Error fetching stores:', error)
      setStores([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadStores() }, [])

  const changeStatus = async (storeId, status) => {
    try {
      await storeAPI.moderate(storeId, status)
      setStores((current) => current.map((store) => store.id === storeId ? { ...store, storeStatus: status } : store))
      toast.success(status === 'ACTIVE' ? 'Store activated' : 'Store blocked')
    } catch (error) {
      console.error('Error updating store:', error)
      toast.error('Failed to update store status')
    }
  }

  const query = search.trim().toLowerCase()
  const visibleStores = stores.filter((store) => !query || [store.brand, store.description, store.contact?.email, store.contact?.phone].some((value) => value?.toLowerCase().includes(query)))

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Stores" description="Manage all stores in the system">
        <Button variant="secondary" onClick={loadStores}><RefreshCw className="size-4" />Refresh</Button>
      </PageHeader>
      <div className="mb-6"><Panel><div className="relative"><Search className="absolute left-3 top-3 size-4 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search stores" className="w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 dark:border-white/15 dark:bg-slate-950" /></div></Panel></div>
      <Panel title={`All Stores (${visibleStores.length})`}>
        {loading ? <Loading /> : visibleStores.length === 0 ? <Empty>No stores found</Empty> : (
          <div className="overflow-x-auto"><table className={tableClass}>
            <thead className={headClass}><tr>{['Store', 'Type', 'Contact', 'Status', 'Created', 'Actions'].map((label) => <th key={label} className={cellClass}>{label}</th>)}</tr></thead>
            <tbody>{visibleStores.map((store) => <tr key={store.id} className={rowClass}>
              <td className={cellClass}><strong>{store.brand || 'N/A'}</strong><p className="max-w-52 truncate text-slate-500">{store.description}</p></td>
              <td className={cellClass}>{store.storeType || 'N/A'}</td>
              <td className={cellClass}><p>{store.contact?.email || 'N/A'}</p><p className="text-slate-500">{store.contact?.phone}</p></td>
              <td className={cellClass}><span className={`rounded px-2 py-1 text-xs font-semibold ${STATUS_STYLE[store.storeStatus] || ''}`}>{store.storeStatus}</span></td>
              <td className={cellClass}>{store.createdAt ? format(new Date(store.createdAt), 'MMM d, yyyy') : 'N/A'}</td>
              <td className={cellClass}><div className="flex gap-2">
                {store.storeStatus !== 'ACTIVE' && <Button variant="success" onClick={() => changeStatus(store.id, 'ACTIVE')} title="Activate"><Check className="size-4" /></Button>}
                {store.storeStatus !== 'BLOCKED' && <Button variant="danger" onClick={() => changeStatus(store.id, 'BLOCKED')} title="Block"><X className="size-4" /></Button>}
                <Button variant="secondary" onClick={() => setSelectedStore(store)} title="View details"><Eye className="size-4" /></Button>
              </div></td>
            </tr>)}</tbody>
          </table></div>
        )}
      </Panel>

      {selectedStore && <Modal title={selectedStore.brand || 'Store details'} onClose={() => setSelectedStore(null)}>
        <p className="mb-5 text-slate-600 dark:text-slate-300">{selectedStore.description || 'No description available.'}</p>
        <dl className="grid gap-4 rounded-xl bg-slate-50 p-4 text-sm dark:bg-white/5 sm:grid-cols-2">
          <div><dt className="text-slate-500">Status</dt><dd className="font-semibold">{selectedStore.storeStatus}</dd></div>
          <div><dt className="text-slate-500">Type</dt><dd className="font-semibold">{selectedStore.storeType || 'N/A'}</dd></div>
          <div><dt className="text-slate-500">Email</dt><dd className="font-semibold">{selectedStore.contact?.email || 'N/A'}</dd></div>
          <div><dt className="text-slate-500">Phone</dt><dd className="font-semibold">{selectedStore.contact?.phone || 'N/A'}</dd></div>
          <div className="sm:col-span-2"><dt className="text-slate-500">Address</dt><dd className="font-semibold">{selectedStore.contact?.address || 'N/A'}</dd></div>
        </dl>
      </Modal>}
    </div>
  )
}

export default StoresPage
