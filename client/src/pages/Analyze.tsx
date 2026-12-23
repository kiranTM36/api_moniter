
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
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
} from 'recharts';
import { type AppDispatch, type RootState } from '../store/store';
import { useEffect, useState } from 'react';
import { getMonitoredAPI } from '../store/apiMoniter';

const Analyze = () => {

  const dispatch = useDispatch<AppDispatch>();

  const [method, getMethod] = useState('');

  const { monitoredAPI } = useSelector(
    (state: RootState) => state.moniter
  );

  useEffect(() => {
    dispatch(getMonitoredAPI());
  }, [dispatch]);

  const collection = monitoredAPI.filter((API, index, self) =>
    index === self.findIndex((item) => item.name === API.name)
  );

  // Filter by API name
  const filteredAPI = monitoredAPI.filter(
    (API) => method === '' || API.name === method
  );

  const successCount = filteredAPI.filter(
    (API) => API.is_success === true
  ).length;

  const failedCount = filteredAPI.filter(
    (API) => API.is_success === false
  ).length;

  const successRate = filteredAPI.length > 0
    ? (successCount / filteredAPI.length) * 100
    : 0;

  const averageLatency = filteredAPI.length > 0
    ? filteredAPI.reduce(
        (total, API) => total + Number(API.response_time || 0), 0
      ) / filteredAPI.length
    : 0;

  const stats = [
    { title: 'Total Requests', value: filteredAPI.length },
    { title: 'Success Rate', value: `${successRate.toFixed(1)}%` },
    { title: 'Average Latency', value: `${averageLatency.toFixed(1)}ms` },
    { title: 'Failed Requests', value: failedCount },
  ];

  const statusData = [
    {
      name: 'Success',
      value: successCount,
      color: '#22C55E',
    },
    {
      name: 'Failed',
      value: failedCount,
      color: '#EF4444',
    },
  ];

  const latencyData = collection
    .filter((API) => method === '' || API.name === method)
    .map((API) => {

      const requests = filteredAPI.filter(
        (item) => item.name === API.name
      );

      return {
        name: API.name,
        latency: requests.reduce(
          (total, item) => total + Number(item.response_time || 0), 0
        ) / (requests.length || 1),
      };
    });

  return (
    <div className="space-y-7 pb-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            API Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor and analyze your API performance.
          </p>
        </div>

        <select
          value={method}
          onChange={(e) => getMethod(e.target.value)}
          className="w-full sm:w-auto border border-[#E2E4EC] rounded-lg px-4 py-2 bg-white text-sm outline-none"
        >
          <option value="">All</option>

          {collection.map((item, index) => (
            <option value={item.name} key={index}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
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
            </div>
          </div>
        ))}
      </div>

      {/* API Status and Response Time */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:h-95">

        {/* Status Distribution */}
        <div className="min-w-0 bg-white border border-[#E2E4EC] shadow rounded-2xl p-4 sm:p-5">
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
              <span className="text-2xl font-semibold">
                {filteredAPI.length > 0 ? '100%' : '0%'}
              </span>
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
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* API Response Time */}
        <div className="min-w-0 bg-white border border-[#E2E4EC] shadow rounded-2xl p-4 sm:p-5 flex flex-col">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              API Response Time
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Average response latency for each monitored API
            </p>
          </div>

          <div className="h-64 lg:h-auto lg:flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData} barSize={38}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E4EC" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis unit="ms" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="latency" fill="#6366F1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Monitoring Results */}
      <div className="bg-white border border-[#E2E4EC] shadow rounded-2xl overflow-hidden">

        <div className="flex flex-wrap justify-between items-center gap-2 p-4 sm:p-5">
          <div>
            <h2 className="font-semibold text-gray-800">
              Recent Monitoring Results
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Latest API health check records
            </p>
          </div>

          <Link to='/api-moniter/history'>
            <button className="text-sm cursor-pointer text-indigo-600 font-medium whitespace-nowrap">
              View all
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto reddit">
          <table className="w-full min-w-[640px] border-collapse">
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
              {filteredAPI.slice(0, 5).map((API, index) => (
                <tr
                  key={index}
                  className="h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center hover:bg-gray-50"
                >
                  <td className="p-2 text-gray-800 font-medium">
                    {API.name}
                  </td>

                  <td className="p-2">
                    {API.name}
                  </td>

                  <td className="p-2">
                    <span className="bg-gray-100 text-gray-800 rounded-2xl text-[10px] px-2 py-1">
                      {API.method}
                    </span>
                  </td>

                  <td className="p-2">
                    <span className={`rounded-2xl text-[10px] px-2 py-1 ${
                      API.is_success
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {API.is_success ? 'Success' : 'Failed'}
                    </span>
                  </td>

                  <td className="p-2">
                    {API.response_time}ms
                  </td>

                  <td className="p-2">
                    {API.created_at
                      ? new Date(API.created_at).toLocaleTimeString()
                      : '-'}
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
