import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { toast } from 'sonner'
import { settingsAPI, userAPI } from '@/services/api'
import { Button, Field, Loading, PageHeader, Panel } from '../components/SimpleAdminUI'

const DEFAULT_SETTINGS = {
  systemName: '', systemEmail: '', systemPhone: '', maxStoresPerAdmin: 1,
  sessionTimeoutMinutes: 30, maintenanceMode: false, allowRegistration: true,
  emailNotifications: true,
}

const Toggle = ({ label, description, checked, onChange }) => (
  <label className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-0 dark:border-white/10">
    <span><strong className="block text-sm">{label}</strong><span className="text-sm text-slate-500">{description}</span></span>
    <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-5" />
  </label>
)

const SettingsPage = () => {
  const [profile, setProfile] = useState(null)
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const update = (field, value) => setSettings((current) => ({ ...current, [field]: value }))

  const loadSettings = async () => {
    try {
      setLoading(true)
      const [user, savedSettings] = await Promise.all([userAPI.getProfile(), settingsAPI.get()])
      setProfile(user)
      setSettings({ ...DEFAULT_SETTINGS, ...savedSettings })
    } catch (error) {
      console.error('Error loading settings:', error)
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadSettings() }, [])

  const saveSettings = async () => {
    try {
      setSaving(true)
      const saved = await settingsAPI.update(settings)
      setSettings((current) => ({ ...current, ...saved }))
      toast.success('Settings saved successfully')
    } catch (error) {
      console.error('Error saving settings:', error)
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loading />

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Settings" description="Manage system-wide configuration">
        <Button onClick={saveSettings} disabled={saving}><Save className="size-4" />{saving ? 'Saving…' : 'Save Settings'}</Button>
      </PageHeader>

      <div className="space-y-6">
        <Panel title="Account Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" value={profile?.fullName || ''} disabled />
            <Field label="Email" value={profile?.email || ''} disabled />
          </div>
          <p className="mt-3 text-sm text-slate-500">Account information is read-only on this page.</p>
        </Panel>

        <Panel title="System Configuration">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="System name" value={settings.systemName} onChange={(event) => update('systemName', event.target.value)} />
            <Field label="System email" type="email" value={settings.systemEmail} onChange={(event) => update('systemEmail', event.target.value)} />
            <Field label="System phone" value={settings.systemPhone} onChange={(event) => update('systemPhone', event.target.value)} />
            <Field label="Maximum stores per admin" type="number" value={settings.maxStoresPerAdmin} onChange={(event) => update('maxStoresPerAdmin', Number(event.target.value) || 1)} />
            <Field label="Session timeout (minutes)" type="number" value={settings.sessionTimeoutMinutes} onChange={(event) => update('sessionTimeoutMinutes', Number(event.target.value) || 30)} />
          </div>
        </Panel>

        <Panel title="Feature Toggles">
          <Toggle label="Maintenance Mode" description="Put the system in maintenance mode" checked={settings.maintenanceMode} onChange={(value) => update('maintenanceMode', value)} />
          <Toggle label="Allow Registration" description="Allow new users to register" checked={settings.allowRegistration} onChange={(value) => update('allowRegistration', value)} />
          <Toggle label="Email Notifications" description="Send system and welcome emails" checked={settings.emailNotifications} onChange={(value) => update('emailNotifications', value)} />
        </Panel>

        <Panel title="Security and Database">
          <p className="text-sm text-slate-500">Security policies, backups, and database maintenance options will appear here when those features are available.</p>
        </Panel>
      </div>
    </div>
  )
}

export default SettingsPage
