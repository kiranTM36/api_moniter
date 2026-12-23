import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../store/store";
import { useEffect, useState } from "react";
import { getMonitoredAPI } from "../store/apiMoniter";

const History = () => {

    const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
    const dispatch = useDispatch<AppDispatch>()

    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)

    useEffect(() => {
        dispatch(getMonitoredAPI())
    }, [dispatch])

    const [search , setSearch] = useState('')
    const [method , setMethod] = useState('')

   const searchedAPI = monitoredAPI.filter((API)=>API.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()) && (method === "" || API.method === method))

    return (
        <div>

            <div className="w-full pt-4 rounded-2xl bg-white border-[#E2E4EC] shadow overflow-hidden">

                <div className="mt-2 px-4 w-full flex flex-col lg:flex-row justify-between mb-3 items-stretch lg:items-center gap-3">
                    <div>
                        <h1 className='text-2xl text-gray-800 font-semibold mb-1'>API's Endpoints</h1>
                        <p className='text-gray-500 text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam dolor sunt nihil repellendus quam odit.</p>
                    </div>
                    <div className='mb-1 lg:mb-3 w-full lg:w-1/3 flex flex-col sm:flex-row gap-2 sm:gap-3 justify-start items-stretch sm:items-center reddit text-sm'>
                        <input onChange={e => setSearch(e.target.value)} type="text" placeholder="Search URL ......" className='h-10 lg:h-[5vh] px-4 text-gray-700 bg-[#FFFFFF]  outline-none border border-[#E2E4EC] rounded-sm w-full sm:flex-1 lg:w-7/10 min-w-0' />

                        <select onChange={(e) => setMethod(e.target.value)} name="" id="" className='h-10 lg:h-[5vh] rounded-sm reddit w-full sm:w-32 lg:w-3/10 shrink-0 px-2 bg-white border border-[#E2E4EC]'>
                            <option value="">METHOD</option>
                            {
                                methods.map((method, index) => (
                                    <option key={index} value={method} >{method}</option>
                                ))
                            }
                        </select>
                    </div>

                </div>

                <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] reddit">
                    <thead className="h-[5vh] bg-[#F3F4F8]">
                        <tr>
                            <th className="p-2 text-gray-600 text-sm font-medium">Name</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Method</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">API & Endpoint</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Result</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Latency</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Inspect</th>
                        </tr>
                    </thead>

                    <tbody>
                        {monitoredAPI.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center p-4 text-gray-600">
                                    No Data To show
                                </td>
                            </tr>
                        ) : (
                            searchedAPI.length === 0 ? (
                                <tr>
                                <td colSpan={6} className="text-center p-4 text-gray-600">
                                    No Data To show
                                </td>
                            </tr>
                            ) :(
                            searchedAPI.map((API, index) => (
                                <tr
                                    key={index}
                                    className="h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center hover:bg-gray-50"
                                >
                                    <td className="p-2 text-gray-900 font-semibold">{API.name}</td>

                                    <td className="p-2 flex justify-center items-center h-full">
                                        { API.method === 'GET' && <div className="text-green-800 bg-green-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap w-fit">GET</div>    }
                                        { API.method === 'POST' && <div className="text-orange-800 bg-orange-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap w-fit">POST</div>    }
                                        { API.method === 'PUT' && <div className="text-purple-800 bg-purple-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap w-fit">PUT</div>    }
                                        { API.method === 'PATCH' && <div className="text-blue-800 bg-blue-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap w-fit">PATCH</div>  }
                                        { API.method === 'DELETE' && <div className="text-red-800 bg-red-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap w-fit">DELETE</div>   }
                                    </td>

                                    <td className="p-2 max-w-xs truncate" title={API.url}>{API.url}</td>

                                    <td className="p-2">
                                        <div className="text-green-800 bg-green-100 w-fit rounded-2xl text-[10px] px-2 py-1 mx-auto">
                                            200 OK
                                        </div>
                                    </td>

                                    <td className="p-2">{API.response_time} ms</td>

                                    <td className="p-2">Inspect</td>
                                </tr>
                            ))
                            )
                        )}
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    )
}

export default History