import React from 'react'

const History = () => {
    return (
        <div>

            <div className="w-full pt-4 rounded-2xl bg-white border-[#E2E4EC] shadow">

                <div className="h-[10vh] mt-2 px-4 w-full">
                    <div className='h-[5vh] mb-3 w-1/3 flex gap-3 justify-start items-center reddit text-sm'>
                        <input type="text" className='px-4 text-gray-700 bg-[#FFFFFF]  outline-none border border-[#E2E4EC] rounded-sm w-7/10 h-full' />

                        <select name="" id="" className='rounded-sm reddit  h-full w-3/10 bg-white border border-[#E2E4EC]'>
                            <option value="">POST</option>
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
                            Array.from({ length: 5 }).map((map, index) => (
                                <tr key={index} className='h-[7vh] text-sm text-gray-500 border-b border-[#E2E4EC] text-center w-full hover:bg-gray-50'>
                                    <td className='flex justify-center items-center h-[7vh]'><div className='text-gray-800 bg-gray-100 w-fit rounded-2xl text-[10px] px-2 py-1'>POST</div></td>
                                    <td>Error: 'jsonData' is of type 'unknown'.</td>
                                    <td className='flex justify-center items-center h-[7vh]'><div className='text-green-800 bg-green-100 w-fit rounded-2xl text-[10px] px-2 py-1'>200 OK</div></td>
                                    <td>1.2sec</td>
                                    <td>Inspect</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default History