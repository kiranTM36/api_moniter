import { useDispatch, useSelector } from "react-redux"
import { type AppDispatch, type RootState } from "../store/store"
import { useEffect } from "react"
import { getMonitoredAPI } from "../store/apiMoniter"

const Error = () => {

    const dispatch = useDispatch<AppDispatch>()
    const { monitoredAPI } = useSelector((state: RootState) => state.moniter)

    useEffect(() => {
        dispatch(getMonitoredAPI())
    }, [dispatch])
    return (
        <div>
            <div></div>

            <div className=" rounded-2xl p-5 w-full reddit bg-white border border-[#E2E4EC] shadow">
                <div className="mb-5">
                    <h1>Inclidents TimeLine</h1>
                    <p className="text-gray-700 text-[12px]">Recent Services disruptions across regions</p>
                </div>

                {
                    Array.from({ length: 3 }).map(() => (
                        <div className="w-full rounded-2xl mb-2 border text-sm p-4 border-[#E2E4EC] bg-[#F3F4F8]">
                            <div className="flex mb-2 justify-start gap-5 items-center">
                                <div><div className="bg-red-100 text-red-700 w-fit text-[12px] reddit px-2 py-1 rounded-full flex justify-center gap-2 items-center"><div className="h-2 w-2 rounded-full bg-red-800" />200 OK</div></div>
                                <h1 className="text-sm text-gray-800">Fake API Store</h1>
                                <p className="text-[10px] text-gray-500 font-medium">18 min ago</p>
                            </div>

                            <h1 className="truncate text-gray-700 text-[12px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, eum.</h1>
                        </div>
                    ))
                }
            </div>

            <div className="w-full mt-5 pt-4 rounded-2xl bg-white border-[#E2E4EC] shadow">

                <div className="h-[10vh] mt-2 px-4 w-full">
                    <div className='h-[5vh] mb-3 w-1/3 flex gap-3 justify-start items-center reddit text-sm'>
                        <input type="text" className='px-4 text-gray-700 bg-[#FFFFFF]  outline-none border border-[#E2E4EC] rounded-sm w-7/10 h-full' />

                        <select name="" id="" className='rounded-sm reddit  h-full w-3/10 bg-white border border-[#E2E4EC]'>
                            <option value="">METHOD</option>
                            <option value="">POST</option>
                            <option value="">POST</option>
                        </select>
                    </div>

                </div>

                <table className="w-full reddit">
                    <thead className="h-[5vh] bg-[#F3F4F8] w-full">
                        <tr className="w-full justify-center">
                            <th className="p-2 text-gray-600 text-sm font-medium text-center">Method</th>
                            <th className="p-2 text-gray-600 text-sm font-medium text-center">API & Endpoint</th>
                            <th className="p-2 text-gray-600 text-sm font-medium text-center">Result</th>
                            <th className="p-2 text-gray-600 text-sm font-medium text-center">Latency</th>
                            <th className="p-2 text-gray-600 text-sm font-medium text-center">Inspect</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            monitoredAPI.filter((API) => API.is_success === false).length === 0 ? (<tr>
                                <td colSpan={6} className="text-center p-5">NO Error API's</td>
                            </tr>) : (
                                monitoredAPI.filter((API) => API.is_success === false).map((API, index) => (
                                    <tr key={index} className='h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center w-full hover:bg-gray-50'>
                                        <td className='flex justify-center items-center h-[7vh]'><div className='text-gray-800 bg-gray-100 w-fit rounded-2xl text-[10px] px-2 py-1'>{API.method}</div></td>
                                        <td>{API.error_message}</td>
                                        <td className='flex justify-center items-center h-[7vh]'><div className='text-green-800 bg-green-100 w-fit rounded-2xl text-[10px] px-2 py-1'>200 OK</div></td>
                                        <td>1.2sec</td>
                                        <td>Inspect</td>
                                    </tr>
                                ))
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Error