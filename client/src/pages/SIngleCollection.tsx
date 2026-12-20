import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { getAPIByName } from "../store/apiMoniter"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"

const SIngleCollection = () => {
    const {name} = useParams()

    const dispatch = useDispatch<AppDispatch>()

    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)

    useEffect(() => {
        if (name) {
            dispatch(getAPIByName(name))
        }
    }, [dispatch , name])

    console.log(monitoredAPI);

  return (
    <div>
    
    <div className="w-full pt-4 rounded-2xl bg-white border-[#E2E4EC] shadow">

                <div className="mt-2 px-4 w-full flex justify-between mb-3 items-center">
                    <div>
                        <h1 className='text-2xl text-gray-800 font-semibold mb-1'>API's Endpoints</h1>
                        <p className='text-gray-500 text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam dolor sunt nihil repellendus quam odit.</p>
                    </div>
                    <div className='h-[5vh] mb-3 w-1/3 flex gap-3 justify-start items-center reddit text-sm'>
                        <input type="text" placeholder="Search URL ......" className='px-4 text-gray-700 bg-[#FFFFFF]  outline-none border border-[#E2E4EC] rounded-sm w-7/10 h-full' />

                        <select name="" id="" className='rounded-sm reddit  h-full w-3/10 bg-white border border-[#E2E4EC]'>
                            {/* <option value="">METHOD</option>
                            {
                                methods.map((method, index) => (
                                    <option key={index} value={method} >{method}</option>
                                ))
                            } */}
                        </select>
                    </div>

                </div>

                <table className="w-full reddit">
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
                            monitoredAPI.map((API, index) => (
                                <tr
                                    key={index}
                                    className="h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center hover:bg-gray-50"
                                >
                                    <td className="p-2 text-gray-900 font-semibold">{API.name}</td>

                                    <td className="p-2">
                                        <div className="text-gray-800 bg-gray-100 w-fit rounded-2xl text-[10px] px-2 py-1 mx-auto">
                                            {API.method}
                                        </div>
                                    </td>

                                    <td className="p-2">{API.url}</td>

                                    <td className="p-2">
                                        <div className="text-green-800 bg-green-100 w-fit rounded-2xl text-[10px] px-2 py-1 mx-auto">
                                            200 OK
                                        </div>
                                    </td>

                                    <td className="p-2">{API.response_time} ms</td>

                                    <td className="p-2">Inspect</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
    </div>
  )
}

export default SIngleCollection