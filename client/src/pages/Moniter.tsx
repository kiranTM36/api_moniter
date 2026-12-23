import { Gauge, Send } from "lucide-react"
import Editor from '@monaco-editor/react'
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../store/store";
import { getMonitoredAPI, sendApi } from "../store/apiMoniter";

const Moniter = () => {

    const methods = ['GET' , 'POST' , 'PUT' , 'PATCH' , 'DELETE'];

    const dispatch = useDispatch<AppDispatch>()
    const { monitoredAPI } = useSelector((state:RootState) => state.moniter)

    useEffect(() => {
        dispatch(getMonitoredAPI())
    } , [dispatch])

    console.log(monitoredAPI);
    

    const { jsonData } = useSelector((state:RootState) => state.moniter)

    const [data, setData] = useState({
        method : 'GET',
        url : '',
        name : ''
    })

    const [sendData , setSendData] = useState('{}')

    const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name , value} = e.target;
        setData((prev) => ({
            ...prev , 
            [name] : value
        }))
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch(sendApi(data , sendData))
        setData({
            name : '',
            method : 'GET',
            url : ''
        })
    }

    return (
        <div className="flex flex-col gap-6 lg:gap-10">
            <form className="w-full border border-[#E2E4EC] bg-white rounded-2xl shadow p-4 sm:p-7" onSubmit={handleSubmit}>
                <div>
                    <h1 className="text-gray-900 text-lg">Send an API Request</h1>
                    <p className="text-gray-500 text-sm">Choose an HTTP method, target URL and payload to inspect the live response status</p>
                </div>

                <div className="min-h-[5vh] mt-5 mb-3">
                    <input
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        type="text" placeholder="API Name"
                        className="h-10 lg:h-[5vh] reddit shadow border rounded-md border-[#E2E4EC] outline-none bg-[#F3F4F8] w-full sm:w-1/2 lg:w-[30%] px-4 text-sm text-gray-800 focus:ring-1 focus:ring-blue-100 focus:border-blue-200"
                    />
                </div>

                <div className="w-full flex flex-col sm:flex-row gap-2 sm:gap-3 lg:justify-between">

                    <select onChange={handleChange} value={data.method} name="method" className="h-10 lg:h-[5vh] border reddit bg-[#F3F4F8] rounded-md border-[#E2E4EC] px-2 outline-none text-sm shadow w-full sm:w-28 lg:w-[15vh] shrink-0">
                        {
                            methods.map((method , index) => (
                                <option key={index} value={method}>{method}</option>
                            ))
                        }
                    </select>

                    <input
                        onChange={handleChange}
                        value={data.url}
                        name="url"
                        type="text"
                        className="h-10 lg:h-[5vh] reddit shadow border rounded-md border-[#E2E4EC] outline-none bg-[#F3F4F8] w-full sm:flex-1 lg:w-[75%] min-w-0 px-4 text-sm text-gray-800 focus:ring-1 focus:ring-blue-100 focus:border-blue-200"
                    />

                    <button className="h-10 lg:h-[5vh] bg-black text-sm text-white focus:ring-blue-200 flex gap-1 px-4 rounded-md cursor-pointer justify-center items-center w-full sm:w-auto shrink-0 whitespace-nowrap">
                        <Send size={17} />
                        send Request
                    </button>
                </div>

                <div className="mt-[3vh] rounded-2xl reddit overflow-hidden border border-[#E2E4EC] bg-[#F3F4F8]">
                    <Editor
                        value={sendData}
                        onChange={(value) => setSendData(value || '')}                    
                        height="20vh"
                        defaultLanguage="json"
                        theme="apiTheme"
                        beforeMount={(monaco) => {
                            monaco.editor.defineTheme("apiTheme", {
                                base: "vs",
                                inherit: true,
                                rules: [],
                                colors: {
                                    "editor.background": "#F3F4F8",
                                    "editorGutter.background": "#F3F4F8",
                                    "editorLineNumber.foreground": "#9CA3AF",
                                    "editorLineNumber.activeForeground": "#374151"
                                }
                            });
                        }}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            automaticLayout: true,
                            scrollBeyondLastLine: false,
                            wordWrap: "on",
                            padding: { top: 15, bottom: 15 }
                        }}
                    />
                </div>
            </form>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 lg:h-[50vh] reddit">
                <div className="bg-white h-[400px] lg:h-full w-full lg:w-[70%] min-w-0 flex flex-col gap-5 border p-4 sm:p-7 border-[#E2E4EC] shadow rounded-2xl">
                    <div className="flex flex-wrap justify-between gap-2 sm:gap-5 items-center border-b-2 border-[#E2E4EC] pb-3 lg:pb-0 lg:min-h-[7vh]">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-5">
                            <h1 className="font-normal text-lg sm:text-xl text-gray-700 reddit">Response</h1>
                            <div className={`w-fit text-xs sm:text-sm reddit px-2 py-1 rounded-full flex justify-center gap-2 items-center whitespace-nowrap ${jsonData?.data.isSuccess ? 'bg-green-100 text-green-700' : jsonData ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}><div className={`h-2 w-2 rounded-full ${jsonData?.data.isSuccess ? 'bg-green-800' : jsonData ? 'bg-red-800' : 'bg-gray-500'}`} />{jsonData ? `${jsonData.data.statusCode || 'Failed'} ${jsonData.data.isSuccess ? 'OK' : 'Error'}` : 'No response'}</div>
                        </div>

                        <div className="flex text-sm justify-center items-center gap-2 sm:gap-3">
                            <Gauge className="text-gray-600 shrink-0" />
                            <p className="text-gray-600">
    {jsonData?.data.responseTime ?? ""}
</p>
                        </div>
                    </div>

                    <textarea value={typeof jsonData === "string" ? jsonData : JSON.stringify(jsonData, null, 2) ?? ""} className="flex-1 min-h-0 w-full bg-[#F3F4F8] p-4 text-sm rounded-2xl border border-[#E2E4EC]" disabled />
                </div>

                <div className="bg-white max-h-[360px] lg:max-h-none lg:h-[50vh] w-full lg:w-[30%] min-w-0 p-4 sm:p-7 border border-[#E2E4EC] shadow rounded-2xl flex flex-col">
                    <div className="mb-[3vh] shrink-0">
                        <h1 className="font-normal text-xl text-gray-700 reddit">Recent Requests</h1>
                        <p className="font-normal text-sm text-gray-700 reddit">Recently Called APIs</p>
                    </div>

                    <div className="flex-1 overflow-y-auto min-h-0">
                        {
                           monitoredAPI.length === 0 ? <div className="text-gray-600">No Data to Show</div> : (
                             monitoredAPI.toReversed().slice(0,3).map((API , index) => (
                                <div key={index} className="border rounded-xl border-[#E2E4EC] w-full mb-2 bg-[#F3F4F8] p-3">
                            <div className="flex justify-between mb-1 items-center">
                                <div className="text-[12px] px-2 bg-white border border-[#E2E4EC]">{API.method}</div>
                                <div className="bg-green-100 text-green-700 w-fit text-[12px] reddit px-2 py-1 rounded-full flex justify-center gap-2 items-center"><div className="h-2 w-2 rounded-full bg-green-800" />{API.status_code} OK</div>
                            </div>
                            <h1 className="text-sm text-gray-700 truncate min-w-0">{API.url}</h1>
                        </div>
                            ))
                           )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Moniter
