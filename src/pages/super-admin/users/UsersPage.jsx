import { useEffect, useState } from 'react'
import { RefreshCw, Search } from 'lucide-react'
import { format } from 'date-fns'
import { userAPI } from '@/services/api'
import { Button, Empty, Loading, PageHeader, Panel, cellClass, headClass, rowClass, tableClass } from '../components/SimpleAdminUI'

const ROLE_LABELS = {
  ROLE_ADMIN: 'Super Admin', ROLE_STORE_ADMIN: 'Store Admin', ROLE_STORE_MANAGER: 'Store Manager',
  ROLE_BRANCH_MANAGER: 'Branch Manager', ROLE_BRANCH_CASHIER: 'Cashier', ROLE_CASHIER: 'Cashier (Legacy)',
  ROLE_STORE_EMPLOYEE: 'Store Employee', ROLE_USER: 'User',
}

const UsersPage = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [totalUsers, setTotalUsers] = useState(0)

  const loadUsers = async () => {
    try {
      setLoading(true)
      const result = await userAPI.getPaged({ page, size: 10, sortBy: 'createdAt', direction: 'desc', search, role: role === 'all' ? '' : role })
      setUsers(result?.content || [])
      setTotalPages(result?.totalPages || 0)
      setTotalUsers(result?.totalElements || 0)
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadUsers() }, [page, search, role])

  const submitSearch = (event) => {
    event.preventDefault()
    setPage(0)
    setSearch(searchInput.trim())
  }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Users" description="Every user account across all stores">
        <Button variant="secondary" onClick={loadUsers}><RefreshCw className="size-4" />Refresh</Button>
      </PageHeader>
      <div className="mb-6"><Panel><form onSubmit={submitSearch} className="flex flex-col gap-3 sm:flex-row">
        <input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search by name or email" className="flex-1 rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950" />
        <select value={role} onChange={(event) => { setRole(event.target.value); setPage(0) }} className="rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950"><option value="all">All Roles</option>{Object.entries(ROLE_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
        <Button type="submit"><Search className="size-4" />Search</Button>
      </form></Panel></div>
      <Panel title={`All Users (${totalUsers})`}>
        {loading ? <Loading /> : users.length === 0 ? <Empty>No users found</Empty> : (
          <div className="overflow-x-auto"><table className={tableClass}>
            <thead className={headClass}><tr>{['Name', 'Contact', 'Role', 'Store / Branch', 'Joined'].map((label) => <th key={label} className={cellClass}>{label}</th>)}</tr></thead>
            <tbody>{users.map((user) => <tr key={user.id} className={rowClass}>
              <td className={cellClass}><strong>{user.fullName || 'N/A'}</strong></td>
              <td className={cellClass}><p>{user.email}</p><p className="text-slate-500">{user.phone}</p></td>
              <td className={cellClass}>{ROLE_LABELS[user.role] || user.role}</td>
              <td className={cellClass}>{user.storeId ? `Store #${user.storeId}` : '—'}{user.branchId ? ` / Branch #${user.branchId}` : ''}</td>
              <td className={cellClass}>{user.createdAt ? format(new Date(user.createdAt), 'MMM d, yyyy') : 'N/A'}</td>
            </tr>)}</tbody>
          </table></div>
        )}
        {totalPages > 1 && <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-white/10"><span className="text-sm text-slate-500">Page {page + 1} of {totalPages}</span><div className="flex gap-2"><Button variant="secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button><Button variant="secondary" disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>Next</Button></div></div>}
      </Panel>
    </div>
  )
}

export default UsersPage
