import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AlertTriangle, Search, Activity, Clock3 } from 'lucide-react'
import { type AppDispatch, type RootState } from '../store/store'
import { getMonitoredAPI } from '../store/apiMoniter'

const formatDate = (value: Date | string | undefined) => {
    if (!value) return 'Time unavailable'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? 'Time unavailable' : date.toLocaleString()
}

const Error = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)
    const [search, setSearch] = useState('')
    const [method, setMethod] = useState('')

    useEffect(() => { dispatch(getMonitoredAPI()) }, [dispatch])

    const failures = useMemo(() => monitoredAPI
        .filter((api) => !api.is_success)
        .filter((api) => `${api.name} ${api.url} ${api.error_message}`.toLowerCase().includes(search.toLowerCase()))
        .filter((api) => !method || api.method === method)
        .toReversed(), [monitoredAPI, search, method])
    const allFailures = monitoredAPI.filter((api) => !api.is_success)
    const methods = [...new Set(monitoredAPI.map((api) => api.method))]

    return <div className="space-y-6 pb-8">
        <header>
            <h1 className="text-2xl font-semibold text-gray-900">Errors & incidents</h1>
            <p className="mt-1 text-sm text-gray-500">Review failed API checks and their recorded response details.</p>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><p className="text-sm text-gray-500">Failed checks</p><span className="rounded-xl bg-red-50 p-2 text-red-600"><AlertTriangle size={18} /></span></div>
                <p className="mt-3 text-3xl font-semibold text-gray-900">{allFailures.length}</p>
                <p className="mt-1 text-xs text-gray-500">Across recorded monitoring history</p>
            </div>
            <div className="rounded-2xl border border-[#E2E4EC] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><p className="text-sm text-gray-500">Affected endpoints</p><span className="rounded-xl bg-amber-50 p-2 text-amber-600"><Activity size={18} /></span></div>
                <p className="mt-3 text-3xl font-semibold text-gray-900">{new Set(allFailures.map((api) => api.url)).size}</p>
                <p className="mt-1 text-xs text-gray-500">Unique endpoints with a failed check</p>
            </div>
            <div className="rounded-2xl border border-[#E2E4EC] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><p className="text-sm text-gray-500">Latest failure</p><span className="rounded-xl bg-gray-100 p-2 text-gray-600"><Clock3 size={18} /></span></div>
                <p className="mt-3 text-sm font-semibold text-gray-900">{allFailures.length ? formatDate([...allFailures].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0].created_at) : 'No failures recorded'}</p>
                <p className="mt-2 text-xs text-gray-500">Based on the latest recorded check</p>
            </div>
        </section>

        <section className="rounded-2xl border border-[#E2E4EC] bg-white p-5 shadow-sm">
            <div className="mb-4"><h2 className="font-semibold text-gray-900">Incident timeline</h2><p className="mt-1 text-xs text-gray-500">Recent service disruptions across monitored endpoints</p></div>
            {allFailures.length ? <div className="space-y-2">{[...allFailures].toReversed().slice(0, 3).map((api) => <article key={api.id} className="rounded-xl border border-[#E2E4EC] bg-[#F3F4F8] p-4"><div className="mb-2 flex flex-wrap items-center gap-3"><span className="flex items-center gap-2 rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700"><span className="h-2 w-2 rounded-full bg-red-700" />{api.status_code || 'Failed'}</span><span className="text-sm font-medium text-gray-800">{api.name}</span><span className="text-xs text-gray-500">{formatDate(api.created_at)}</span></div><p className="truncate text-xs text-gray-600" title={api.error_message || api.url}>{api.error_message || api.url}</p></article>)}</div> : <div className="rounded-xl bg-green-50 px-4 py-6 text-center text-sm text-green-800">No incidents to report. All recorded checks are successful.</div>}
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#E2E4EC] bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-[#E2E4EC] p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
                <div><h2 className="font-semibold text-gray-900">Failed requests</h2><p className="mt-1 text-xs text-gray-500">{failures.length} matching {failures.length === 1 ? 'record' : 'records'}</p></div>
                <div className="flex flex-col sm:flex-row gap-2">
                    <label className="flex min-w-0 flex-1 sm:min-w-52 items-center gap-2 rounded-lg border border-[#E2E4EC] px-3 text-sm text-gray-400"><Search size={16} className="shrink-0" /><input aria-label="Search failed requests" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search errors or endpoints" className="h-10 w-full min-w-0 outline-none text-gray-700" /></label>
                    <select aria-label="Filter by method" value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 sm:h-auto shrink-0 rounded-lg border border-[#E2E4EC] bg-white px-3 text-sm text-gray-700 outline-none"><option value="">All methods</option>{methods.map((item) => <option key={item} value={item}>{item}</option>)}</select>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">
                    <thead className="bg-[#F6F7FA] text-xs font-medium uppercase tracking-wide text-gray-500"><tr><th className="px-5 py-3">Endpoint</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Result</th><th className="px-4 py-3">Latency</th><th className="px-4 py-3">Recorded</th><th className="px-5 py-3">Error details</th></tr></thead>
                    <tbody className="divide-y divide-[#E2E4EC] text-sm">
                        {failures.length ? failures.map((api) => <tr key={api.id} className="align-top hover:bg-gray-50"><td className="px-5 py-4"><p className="font-medium text-gray-900">{api.name}</p><p className="mt-1 max-w-xs truncate text-xs text-gray-500" title={api.url}>{api.url}</p></td><td className="px-4 py-4"><span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">{api.method}</span></td><td className="px-4 py-4"><span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">{api.status_code || 'Failed'}</span></td><td className="px-4 py-4 text-gray-600">{Number(api.response_time || 0).toFixed(0)} ms</td><td className="px-4 py-4 text-xs text-gray-500">{formatDate(api.created_at)}</td><td className="max-w-sm px-5 py-4 text-xs text-red-700 break-words">{api.error_message || 'Request failed without an error message.'}</td></tr>) : <tr><td colSpan={6} className="px-5 py-14 text-center"><div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600"><Activity size={19} /></div><p className="font-medium text-gray-800">{allFailures.length ? 'No matching failures' : 'All clear'}</p><p className="mt-1 text-sm text-gray-500">{allFailures.length ? 'Try adjusting the search or method filter.' : 'No failed API checks have been recorded.'}</p></td></tr>}
                    </tbody>
                </table>
            </div>
        </section>
    </div>
}

export default Error
