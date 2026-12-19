
import {
  Pie,
  PieChart,
  Tooltip,
  ResponsiveContainer,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';

const statusData = [
  { name: 'Success', value: 75, color: '#22C55E' },
  { name: 'Failed', value: 15, color: '#EF4444' },
  { name: 'Timeout', value: 10, color: '#F59E0B' },
];

const latencyData = [
  { name: 'Auth API', latency: 120 },
  { name: 'User API', latency: 210 },
  { name: 'Product API', latency: 85 },
  { name: 'Payment API', latency: 320 },
  { name: 'Order API', latency: 175 },
];

const trafficData = [
  { time: '08:00', requests: 120 },
  { time: '09:00', requests: 180 },
  { time: '10:00', requests: 150 },
  { time: '11:00', requests: 280 },
  { time: '12:00', requests: 220 },
  { time: '13:00', requests: 350 },
  { time: '14:00', requests: 300 },
  { time: '15:00', requests: 420 },
];

// const recentResults = [
//   { name: 'Auth API', method: 'GET', status: 'Success', latency: '120ms', time: '10:42 AM' },
//   { name: 'Payment API', method: 'POST', status: 'Failed', latency: '520ms', time: '10:38 AM' },
//   { name: 'Product API', method: 'GET', status: 'Success', latency: '85ms', time: '10:35 AM' },
//   { name: 'Order API', method: 'GET', status: 'Success', latency: '175ms', time: '10:30 AM' },
//   { name: 'User API', method: 'POST', status: 'Timeout', latency: '3000ms', time: '10:25 AM' },
// ];

const stats = [
  { title: 'Total Requests', value: '24,850', change: '+12.5%', color: 'text-blue-600' },
  { title: 'Success Rate', value: '96.8%', change: '+2.4%', color: 'text-green-600' },
  { title: 'Average Latency', value: '185ms', change: '-8.2%', color: 'text-purple-600' },
  { title: 'Failed Requests', value: '795', change: '+3.1%', color: 'text-red-600' },
];

const Analyze = () => {
  return (
    <div className="space-y-7 pb-8">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            API Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor and analyze your API performance.
          </p>
        </div>

        <select className="border border-[#E2E4EC] rounded-lg px-4 py-2 bg-white text-sm outline-none">
          <option>Last 24 hours</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-5">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-[#E2E4EC] shadow rounded-2xl p-5"
          >
            <p className="text-sm text-gray-500">{item.title}</p>

            <div className="flex justify-between items-end mt-4">
              <h2 className="text-2xl font-semibold text-gray-800">
                {item.value}
              </h2>

              <span className={`text-xs font-medium ${item.color}`}>
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Traffic and API Status */}
      <div className="grid grid-cols-3 gap-5 h-95">

        {/* Traffic */}
        <div className="col-span-2 bg-white border border-[#E2E4EC] shadow rounded-2xl p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Request Traffic
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              API requests throughout the day
            </p>
          </div>

          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="trafficColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E4EC" />
              <XAxis dataKey="time" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="requests"
                stroke="#6366F1"
                strokeWidth={2}
                fill="url(#trafficColor)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white border border-[#E2E4EC] shadow rounded-2xl p-5">
          <h2 className="font-semibold text-gray-800">
            Request Status
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Distribution of API responses
          </p>

          <div className="h-55 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="60%"
                  outerRadius="85%"
                  paddingAngle={4}
                  stroke="none"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-semibold">100%</span>
              <span className="text-xs text-gray-500">Requests</span>
            </div>
          </div>

          <div className="space-y-3">
            {statusData.map((item) => (
              <div key={item.name} className="flex justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latency Chart */}
      <div className="bg-white border border-[#E2E4EC] shadow rounded-2xl p-5 h-95">
        <div className="mb-5">
          <h2 className="font-semibold text-gray-800">
            API Response Time
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Average response latency for each monitored API
          </p>
        </div>

        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={latencyData} barSize={38}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E4EC" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis unit="ms" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="latency" fill="#6366F1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Monitoring Results */}
      <div className="bg-white border border-[#E2E4EC] shadow rounded-2xl">

        <div className="flex justify-between items-center p-5">
          <div>
            <h2 className="font-semibold text-gray-800">
              Recent Monitoring Results
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Latest API health check records
            </p>
          </div>

          <button className="text-sm text-indigo-600 font-medium">
            View all
          </button>
        </div>

        
<div className="overflow-x-auto reddit">
  <table className="w-full border-collapse">
    <thead className="h-[5vh] bg-[#F3F4F8]">
      <tr>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">API Name</th>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">API & Endpoint</th>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">Method</th>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">Result</th>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">Latency</th>
        <th className="p-2 text-gray-600 text-sm font-medium text-center">Time</th>
      </tr>
    </thead>

    <tbody>
      {Array.from({ length: 5 }).map((_, index) => (
        <tr
          key={index}
          className="h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center hover:bg-gray-50"
        >
          <td className="p-2 text-gray-800 font-medium">
            User API
          </td>

          <td className="p-2">
            /api/users
          </td>

          <td className="p-2">
            <span className="bg-gray-100 text-gray-800 rounded-2xl text-[10px] px-2 py-1">
              GET
            </span>
          </td>

          <td className="p-2">
            <span className="bg-green-100 text-green-800 rounded-2xl text-[10px] px-2 py-1">
              200 OK
            </span>
          </td>

          <td className="p-2">
            120ms
          </td>

          <td className="p-2">
            <span className="text-indigo-600 hover:underline">
              12:02:01
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      </div>

    </div>
  );
};

export default Analyze;
