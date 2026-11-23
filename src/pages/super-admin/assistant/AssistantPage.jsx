import { useMemo, useState } from 'react'
import { Bot, Send } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { assistantAPI } from '@/services/api'
import { Button, PageHeader, Panel } from '../components/SimpleAdminUI'

const SUGGESTIONS = [
  'Summarise platform performance.',
  'How many stores are active, pending, or blocked?',
  'What are total sales, refunds, and net sales?',
  'Which stores have the strongest sales performance?',
]

const AssistantPage = () => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const conversation = useMemo(() => messages.slice(-10).map(({ role, content }) => ({ role, content })), [messages])

  const sendMessage = async (text = input) => {
    const question = text.trim()
    if (!question || loading) return
    setMessages((current) => [...current, { role: 'user', content: question }])
    setInput('')
    setLoading(true)
    try {
      const response = await assistantAPI.systemChat({ message: question, conversation })
      setMessages((current) => [...current, { role: 'assistant', content: response.answer || 'No answer was returned.' }])
    } catch (error) {
      setMessages((current) => [...current, { role: 'assistant', content: error.message || 'The assistant is unavailable.', error: true }])
    } finally {
      setLoading(false)
    }
  }

  const submit = (event) => { event.preventDefault(); sendMessage() }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <PageHeader title="Bilix Copilot" description="Ask about platform sales, stores, users, refunds, and moderation" />
      <Panel title="Platform Assistant">
        <div className="mb-4 h-[460px] space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
          {messages.length === 0 && <div className="mx-auto max-w-xl py-8 text-center">
            <Bot className="mx-auto mb-3 size-8 text-blue-600" />
            <p className="mb-5 font-semibold">What would you like to know?</p>
            <div className="grid gap-2 sm:grid-cols-2">{SUGGESTIONS.map((suggestion) => <button key={suggestion} onClick={() => sendMessage(suggestion)} className="rounded-lg border border-slate-200 bg-white p-3 text-left text-sm hover:border-blue-500 dark:border-white/10 dark:bg-slate-900">{suggestion}</button>)}</div>
          </div>}
          {messages.map((message, index) => <div key={index} className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${message.role === 'user' ? 'ml-auto bg-blue-600 text-white' : message.error ? 'bg-red-50 text-red-700' : 'bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200'}`}>
            {message.role === 'assistant' && !message.error ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown> : message.content}
          </div>)}
          {loading && <p className="text-sm text-slate-500">Copilot is checking the platform data…</p>}
        </div>
        <form onSubmit={submit} className="flex gap-3">
          <textarea value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a platform question" className="min-h-11 flex-1 resize-none rounded-md border border-slate-300 px-3 py-2 dark:border-white/15 dark:bg-slate-950" />
          <Button type="submit" disabled={!input.trim() || loading}><Send className="size-4" />Send</Button>
        </form>
        <p className="mt-2 text-center text-xs text-slate-400">AI-generated answers can be wrong. Verify important business decisions.</p>
      </Panel>
    </div>
  )
}

export default AssistantPage
