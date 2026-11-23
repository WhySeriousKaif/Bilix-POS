import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser, clearError } from '@/store/slices/authSlice'
import { shiftReportAPI } from '@/services/api'

const panelByRole = {
  ROLE_ADMIN: '/super-admin',
  ROLE_STORE_ADMIN: '/store',
  ROLE_BRANCH_MANAGER: '/branch',
  ROLE_STORE_MANAGER: '/branch',
  ROLE_BRANCH_CASHIER: '/cashier',
  ROLE_CASHIER: '/cashier',
}

function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [startingShift, setStartingShift] = useState(false)
  const busy = loading || startingShift

  useEffect(() => {
    return () => dispatch(clearError())
  }, [dispatch])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))

    if (error) dispatch(clearError())
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return

    const result = await dispatch(loginUser(formData))
    if (!loginUser.fulfilled.match(result)) return

    const user = result.payload.user
    const role = user?.role || user?.authorities?.[0]?.authority
    if (!role) return

    if (role === 'ROLE_BRANCH_CASHIER' || role === 'ROLE_CASHIER') {
      setStartingShift(true)
      try {
        await shiftReportAPI.startShift(user.id, user.branchId)
      } catch (error) {
        console.error('Failed to start cashier shift:', error)
      } finally {
        setStartingShift(false)
      }
    }

    navigate(panelByRole[role] || '/cashier')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-slate-950">
      <div className="w-full max-w-sm rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <Link to="/" className="mb-5 flex items-center gap-2 font-bold">
          <img src="/bilix_logo.png" alt="" className="h-8 w-8 rounded-md" />
          Bilix
        </Link>

        <h1 className="mb-4 text-2xl font-bold">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="text-sm text-primary hover:underline"
              >
                {showPassword ? 'Hide password' : 'Show password'}
              </button>
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-60"
          >
            {startingShift ? 'Starting shift…' : loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link to="/auth/register" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Login