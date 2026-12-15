import { Send } from "lucide-react"

const Moniter = () => {
    return (
        <div className="flex flex-col gap-10">
            <div className="w-full border border-[#E2E4EC] bg-white rounded-2xl shadow p-7">
                <div>
                    <h1 className="text-gray-900 text-lg">Send an API Request</h1>
                    <p className="text-gray-500 text-sm">Choose an HTTP method, target URL and payload to inspect the live response status</p>
                </div>

                <div className="h-[5vh] mt-5 mb-3">
                    <input
                        type="text" placeholder="API Name"
                        className="h-full reddit shadow border rounded-md border-[#E2E4EC] outline-none bg-[#F3F4F8] w-[30%] px-4 text-sm text-gray-800 focus:ring-1 focus:ring-blue-100 focus:border-blue-200"
                    />
                </div>

                <div className="h-[5vh] w-full flex justify-between">

                    <select className="border reddit bg-[#F3F4F8] rounded-md border-[#E2E4EC] px-2 outline-none text-sm shadow w-[15vh]">
                        <option value="">POST</option>
                        <option value="">POST</option>
                        <option value="">POST</option>
                        <option value="">POST</option>
                    </select>

                    <input
                        type="text"
                        className="reddit shadow border rounded-md border-[#E2E4EC] outline-none bg-[#F3F4F8] w-[77%] px-4 text-sm text-gray-800 focus:ring-1 focus:ring-blue-100 focus:border-blue-200"
                    />

                    <button className="bg-black text-sm text-white focus:ring-blue-200 flex gap-1 px-4 rounded-md justify-center items-center">
                        <Send size={17} />
                        send Request
                    </button>
                </div>

                <div className="mt-[3vh]">
                    <textarea className="rounded-2xl p-4 reddit outline-none h-[20vh] border border-[#E2E4EC] w-full bg-[#F3F4F8] focus:ring-1 focus:ring-blue-100 focus:border-blue-200" />
                </div>
            </div>

            <div className="flex gap-10 h-[50vh] reddit">
                <div className="bg-white h-full w-[70%] flex flex-col gap-5 border p-7 border-[#E2E4EC] shadow rounded-2xl">
                    <div className="flex justify-start gap-5 items-center border-b-2 border-[#E2E4EC] h-[7vh]">
                        <h1 className="font-normal text-xl text-gray-700 reddit">Response</h1>
                        <div className="bg-green-100 text-green-700 w-fit text-sm reddit px-2 py-1 rounded-full flex justify-center gap-2 items-center"><div className="h-2 w-2 rounded-full bg-green-800" />200 OK</div>
                    </div>

                    <textarea className="flex-1 w-full bg-[#F3F4F8] rounded-2xl border border-[#E2E4EC]" disabled></textarea>
                </div>

                <div className="bg-white h-full w-[30%] p-7 border border-[#E2E4EC] shadow rounded-2xl">
                    <div className="mb-[3vh]">
                        <h1 className="font-normal text-xl text-gray-700 reddit">Recent Requests</h1>
                        <p className="font-normal text-sm text-gray-700 reddit">Recently Called APIs</p>
                    </div>

                    <div>
                        <div className="border rounded-xl border-[#E2E4EC] w-full bg-[#F3F4F8] p-3">
                            <div className="flex justify-between mb-1 items-center">
                                <div className="text-[12px] px-2 bg-white border border-[#E2E4EC]">POST</div>
                                <div className="bg-green-100 text-green-700 w-fit text-[12px] reddit px-2 py-1 rounded-full flex justify-center gap-2 items-center"><div className="h-2 w-2 rounded-full bg-green-800" />200 OK</div>
                            </div>
                            <h1 className="text-sm text-gray-700">https://fakestoreapi.com/products</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Moniter