import { useEffect, useState } from 'react'
import { Check, Edit, Plus, RefreshCw, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { subscriptionPlanAPI } from '@/services/api'
import { useConfirm } from '@/contexts/ConfirmContext'
import { Button, Empty, Field, Loading, Modal, PageHeader, Panel } from '../components/SimpleAdminUI'

const EMPTY_FORM = { name: '', price: '', maxBranches: '', maxUsers: '', maxProducts: '', features: '', active: true }

const planToForm = (plan) => ({
  name: plan.name || '', price: String(plan.price || ''), maxBranches: String(plan.maxBranches || ''),
  maxUsers: String(plan.maxUsers || ''), maxProducts: String(plan.maxProducts || ''),
  features: plan.features || '', active: Boolean(plan.active),
})

const formToPlan = (form) => ({
  name: form.name.trim(), price: Number(form.price) || 0,
  maxBranches: Number(form.maxBranches) || 0, maxUsers: Number(form.maxUsers) || 0,
  maxProducts: Number(form.maxProducts) || 0, features: form.features.trim(), active: form.active,
})

const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0)

const PlanForm = ({ form, setForm, saving, onSave }) => {
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  return (
    <form onSubmit={onSave} className="space-y-4">
      <Field label="Plan name *" value={form.name} onChange={(event) => update('name', event.target.value)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Monthly price (₹) *" type="number" value={form.price} onChange={(event) => update('price', event.target.value)} />
        <Field label="Maximum branches" type="number" value={form.maxBranches} onChange={(event) => update('maxBranches', event.target.value)} />
        <Field label="Maximum users" type="number" value={form.maxUsers} onChange={(event) => update('maxUsers', event.target.value)} />
        <Field label="Maximum products" type="number" value={form.maxProducts} onChange={(event) => update('maxProducts', event.target.value)} />
      </div>
      <Field label="Features (comma-separated)" value={form.features} onChange={(event) => update('features', event.target.value)} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(event) => update('active', event.target.checked)} />Active plan</label>
      <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Plan'}</Button>
    </form>
  )
}

const SubscriptionPlansPage = () => {
  const confirm = useConfirm()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editingPlan, setEditingPlan] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [showForm, setShowForm] = useState(false)

  const loadPlans = async () => {
    try {
      setLoading(true)
      setPlans((await subscriptionPlanAPI.getAll()) || [])
    } catch (error) {
      console.error('Error fetching plans:', error)
      toast.error('Could not load subscription plans')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPlans() }, [])

  const openAdd = () => { setEditingPlan(null); setForm(EMPTY_FORM); setShowForm(true) }
  const openEdit = (plan) => { setEditingPlan(plan); setForm(planToForm(plan)); setShowForm(true) }

  const savePlan = async (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.price) return toast.error('Plan name and price are required')
    try {
      setSaving(true)
      const payload = formToPlan(form)
      if (editingPlan) await subscriptionPlanAPI.update(editingPlan.id, payload)
      else await subscriptionPlanAPI.create(payload)
      await loadPlans()
      setShowForm(false)
      toast.success(editingPlan ? 'Plan updated' : 'Plan created')
    } catch (error) {
      console.error('Error saving plan:', error)
      toast.error('Failed to save plan')
    } finally {
      setSaving(false)
    }
  }

  const deletePlan = async (plan) => {
    const accepted = await confirm({ title: 'Delete this plan?', description: `Delete ${plan.name}?`, confirmLabel: 'Delete', variant: 'destructive' })
    if (!accepted) return
    try {
      await subscriptionPlanAPI.delete(plan.id)
      setPlans((current) => current.filter((item) => item.id !== plan.id))
      toast.success('Plan deleted')
    } catch (error) {
      console.error('Error deleting plan:', error)
      toast.error('Failed to delete plan')
    }
  }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Subscription Plans" description="Manage plans available to stores">
        <Button variant="secondary" onClick={loadPlans}><RefreshCw className="size-4" />Refresh</Button>
        <Button onClick={openAdd}><Plus className="size-4" />Add Plan</Button>
      </PageHeader>

      {loading ? <Loading /> : plans.length === 0 ? <Panel><Empty>No subscription plans</Empty></Panel> : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => {
            const features = (plan.features || '').split(',').map((item) => item.trim()).filter(Boolean)
            return <Panel key={plan.id} title={plan.name}>
              <p className="mb-4 text-3xl font-black text-blue-700 dark:text-blue-300">{formatCurrency(plan.price)}<span className="text-sm font-normal text-slate-500"> / month</span></p>
              <div className="mb-4 grid grid-cols-3 gap-2 text-center text-sm"><p><strong>{plan.maxBranches || 0}</strong><br />Branches</p><p><strong>{plan.maxUsers || 0}</strong><br />Users</p><p><strong>{plan.maxProducts || 0}</strong><br />Products</p></div>
              <ul className="mb-5 space-y-2">{features.map((feature) => <li key={feature} className="flex gap-2 text-sm"><Check className="size-4 shrink-0 text-blue-600" />{feature}</li>)}</ul>
              <p className="mb-4 text-sm font-semibold">Status: {plan.active ? 'Active' : 'Inactive'}</p>
              <div className="flex gap-2"><Button variant="secondary" onClick={() => openEdit(plan)}><Edit className="size-4" />Edit</Button><Button variant="danger" onClick={() => deletePlan(plan)}><Trash2 className="size-4" />Delete</Button></div>
            </Panel>
          })}
        </div>
      )}

      {showForm && <Modal title={editingPlan ? 'Edit Subscription Plan' : 'Add Subscription Plan'} onClose={() => setShowForm(false)}><PlanForm form={form} setForm={setForm} saving={saving} onSave={savePlan} /></Modal>}
    </div>
  )
}

export default SubscriptionPlansPage
