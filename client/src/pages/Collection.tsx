import { useDispatch, useSelector } from "react-redux"
import { type AppDispatch, type RootState } from "../store/store"
import { useEffect, useState } from "react"
import { getMonitoredAPI } from "../store/apiMoniter"
import { Link } from "react-router-dom"

const Collection = () => {

    const dispatch = useDispatch<AppDispatch>()
    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)

    const [search , setSearch] = useState('')

    useEffect(() => {
        dispatch(getMonitoredAPI())
    }, [dispatch])

    const collection = monitoredAPI.filter((API, index, self) =>
        index === self.findIndex((item) => item.name === API.name)
    );

    const searchResult = collection.filter((api)=> api.name.toLowerCase().includes(search))

    return (
        <div>
            <div className="w-full pt-4 rounded-2xl bg-white border-[#E2E4EC] shadow overflow-hidden">

                <div className="mt-2 px-4 w-full flex flex-col sm:flex-row justify-between mb-3 items-stretch sm:items-center gap-3">
                    <div>
                        <h1 className='text-2xl text-gray-800 font-semibold mb-1'>API's Endpoints</h1>
                        <p className='text-gray-500 text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam dolor sunt nihil repellendus quam odit.</p>
                    </div>
                    <div className='h-10 lg:h-[5vh] mb-1 sm:mb-3 w-full sm:w-1/2 lg:w-1/3 flex gap-3 justify-start sm:justify-end items-center reddit text-sm'>
                        <input onChange={(e)=>setSearch(e.target.value)} type="text" placeholder="Search URL ......" className='px-4 text-gray-700 bg-[#FFFFFF]  outline-none border border-[#E2E4EC] rounded-sm w-full lg:w-7/10 h-full' />

                        {/* <select name="" id="" className='rounded-sm reddit  h-full w-3/10 bg-white border border-[#E2E4EC]'>
                            <option value="">METHOD</option>
                            {
                                methods.map((method, index) => (
                                    <option key={index} value={method} >{method}</option>
                                ))
                            }
                        </select> */}
                    </div>

                </div>

                <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] reddit">
                    <thead className="h-[5vh] bg-[#F3F4F8]">
                        <tr>
                            <th className="p-2 text-gray-600 text-sm font-medium">Name</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Method</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Result</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Latency</th>
                            <th className="p-2 text-gray-600 text-sm font-medium">Inspect</th>
                        </tr>
                    </thead>


                    <tbody>
                    {collection.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="text-center p-4 text-gray-600">
                                No Data To show
                            </td>
                        </tr>
                    ) : (
                        searchResult.length === 0 ? (<tr>
                            <td colSpan={5} className="text-center text-gray-700 py-10">No result Found</td>
                        </tr>) : 
                        (
                            searchResult.map((API, index) => (
                            <tr
                                key={index}
                                className="h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center hover:bg-gray-50"
                            >
                                <td className="p-2 text-gray-900 font-semibold">{API.name}</td>

                                <td className="p-2">
                                    <div className="flex flex-wrap justify-center items-center gap-2">
                                        <div className="text-green-800 bg-green-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap">GET</div>
                                        <div className="text-orange-800 bg-orange-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap">POST</div>
                                        <div className="text-purple-800 bg-purple-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap">PUT</div>
                                        <div className="text-blue-800 bg-blue-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap">PATCH</div>
                                        <div className="text-red-800 bg-red-100 font-semibold rounded-2xl text-[10px] px-3 py-1 whitespace-nowrap">DELETE</div>
                                    </div>
                                </td>

                                <td className="p-2">
                                    <div className="text-green-800 bg-green-100 w-fit rounded-2xl text-[10px] px-2 py-1 mx-auto">
                                        200 OK
                                    </div>
                                </td>

                                <td className="p-2">{API.response_time} ms</td>

                                <td className="p-2"><Link to={`/api-moniter/collection/${API.name}`}>Instect</Link></td>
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

export default Collection