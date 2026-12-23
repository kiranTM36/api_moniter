import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Activity, CheckCircle2, Clock3, XCircle } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../store/store'
import { getMonitoredAPI } from '../store/apiMoniter'

const dateLabel = (value: Date | string | undefined) => {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

const Dashboard = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)

    useEffect(() => { dispatch(getMonitoredAPI()) }, [dispatch])

    const stats = useMemo(() => {
        const total = monitoredAPI.length
        const passed = monitoredAPI.filter((api) => api.is_success).length
        const average = total ? monitoredAPI.reduce((sum, api) => sum + Number(api.response_time || 0), 0) / total : 0
        return [
            { title: 'Total requests', value: total.toLocaleString(), note: 'Recorded checks', icon: Activity, tone: 'text-indigo-600 bg-indigo-50' },
            { title: 'Success rate', value: `${total ? (passed / total * 100).toFixed(1) : '0.0'}%`, note: `${passed} successful checks`, icon: CheckCircle2, tone: 'text-green-600 bg-green-50' },
            { title: 'Average latency', value: `${average.toFixed(0)} ms`, note: 'Across recorded checks', icon: Clock3, tone: 'text-blue-600 bg-blue-50' },
            { title: 'Failed requests', value: (total - passed).toLocaleString(), note: 'Checks that need attention', icon: XCircle, tone: 'text-red-600 bg-red-50' },
        ]
    }, [monitoredAPI])

    const statusData = useMemo(() => [
        { name: 'Successful', value: monitoredAPI.filter((api) => api.is_success).length, color: '#16A34A' },
        { name: 'Failed', value: monitoredAPI.filter((api) => !api.is_success).length, color: '#DC2626' },
    ], [monitoredAPI])

    const trendData = useMemo(() => {
        const ordered = [...monitoredAPI].filter((api) => api.created_at && !Number.isNaN(new Date(api.created_at).getTime())).sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()).slice(-12)
        return ordered.map((api) => ({ time: dateLabel(api.created_at), latency: Number(api.response_time || 0), name: api.name }))
    }, [monitoredAPI])
    const recent = [...monitoredAPI].toReversed().slice(0, 6)

    return <div className="space-y-6 pb-8">
        <header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-2xl font-semibold text-gray-900">Dashboard overview</h1><p className="mt-1 text-sm text-gray-500">A live summary of your monitored API activity.</p></div><Link to="/api-moniter/moniter" className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700">Send a request</Link></header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ title, value, note, icon: Icon, tone }) => <article key={title} className="rounded-2xl border border-[#E2E4EC] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-gray-500">{title}</p><span className={`rounded-xl p-2 ${tone}`}><Icon size={18} /></span></div><p className="mt-4 text-3xl font-semibold tracking-tight text-gray-900">{value}</p><p className="mt-1 text-xs text-gray-500">{note}</p></article>)}
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
            <article className="min-w-0 rounded-2xl border border-[#E2E4EC] bg-white p-4 sm:p-5 shadow-sm"><div className="mb-5"><h2 className="font-semibold text-gray-900">Response time</h2><p className="mt-1 text-xs text-gray-500">Latency for the latest recorded checks</p></div>{trendData.length ? <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}><defs><linearGradient id="latencyFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366F1" stopOpacity={0.22} /><stop offset="95%" stopColor="#6366F1" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#EEF0F4" vertical={false} /><XAxis dataKey="time" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} minTickGap={28} /><YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} unit=" ms" /><Tooltip formatter={(value) => [`${value} ms`, 'Latency']} labelFormatter={(_, payload) => payload?.[0]?.payload?.name || ''} /><Area type="monotone" dataKey="latency" stroke="#6366F1" strokeWidth={2} fill="url(#latencyFill)" /></AreaChart></ResponsiveContainer></div> : <div className="flex h-64 items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500">Response time history will appear after your first check.</div>}</article>

            <article className="min-w-0 rounded-2xl border border-[#E2E4EC] bg-white p-4 sm:p-5 shadow-sm"><div><h2 className="font-semibold text-gray-900">Request health</h2><p className="mt-1 text-xs text-gray-500">Successful and failed checks</p></div>{monitoredAPI.length ? <><div className="relative h-52"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={83} paddingAngle={statusData.every((item) => item.value > 0) ? 4 : 0} stroke="none">{statusData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-2xl font-semibold text-gray-900">{monitoredAPI.length}</span><span className="text-xs text-gray-500">checks</span></div></div><div className="space-y-3">{statusData.map((item) => <div key={item.name} className="flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-gray-600"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />{item.name}</span><span className="font-medium text-gray-900">{item.value}</span></div>)}</div></> : <div className="flex h-64 items-center justify-center text-sm text-gray-500">No checks recorded yet.</div>}</article>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#E2E4EC] bg-white shadow-sm"><div className="flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5"><div><h2 className="font-semibold text-gray-900">Recent API checks</h2><p className="mt-1 text-xs text-gray-500">Latest monitoring results</p></div><Link to="/api-moniter/history" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 whitespace-nowrap">View history</Link></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead className="bg-[#F6F7FA] text-xs font-medium uppercase tracking-wide text-gray-500"><tr><th className="px-5 py-3">API</th><th className="px-4 py-3">Endpoint</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Latency</th><th className="px-5 py-3">Time</th></tr></thead><tbody className="divide-y divide-[#E2E4EC] text-sm">{recent.length ? recent.map((api) => <tr key={api.id} className="hover:bg-gray-50"><td className="px-5 py-3 font-medium text-gray-900">{api.name}</td><td className="max-w-xs truncate px-4 py-3 text-xs text-gray-500" title={api.url}>{api.url}</td><td className="px-4 py-3"><span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">{api.method}</span></td><td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${api.is_success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{api.status_code || (api.is_success ? 'Success' : 'Failed')}</span></td><td className="px-4 py-3 text-gray-600">{Number(api.response_time || 0).toFixed(0)} ms</td><td className="px-5 py-3 text-xs text-gray-500">{dateLabel(api.created_at)}</td></tr>) : <tr><td colSpan={6} className="px-5 py-12 text-center text-sm text-gray-500">No API checks yet. Send a request to see your activity here.</td></tr>}</tbody></table></div></section>
    </div>
}

export default Dashboard
