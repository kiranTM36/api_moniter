import { useAuth0 } from "@auth0/auth0-react";

const Dashboard = () => {
    const {user , isAuthenticated} = useAuth0()
    console.log(user, isAuthenticated);
    
    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between flex-wrap items-center gap-2">
                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-normal text-gray-500 text-sm">Average Response Time</p>
                            <div className="bg-purple-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>

                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-normal text-gray-500 text-sm">Average Response Time</p>
                            <div className="bg-purple-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>

                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-normal text-gray-500 text-sm">Total API Checks</p>
                            <div className="bg-blue-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>

                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-medium text-gray-500 text-sm">Total API Checks</p>
                            <div className="bg-blue-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>

                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-normal text-gray-500 text-sm">Average Response Time</p>
                            <div className="bg-purple-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>

                <div className="bg-white flex justify-between flex-col h-[20vh]  p-5 w-[32.5%] border rounded-2xl border-[#E2E4EC] shadow">
                    <div>
                        <div className="flex justify-between items-center">
                            <p className="font-normal text-gray-500 text-sm">Total API Checks</p>
                            <div className="bg-blue-200 rounded-xl h-[6vh] w-[6vh] flex justify-center items-center">
                                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-900">
                                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                                </svg>

                            </div>
                        </div>

                        <h1 className="font-medium text-3xl">134</h1>
                    </div>
                    <div className="h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full w-full " />
                </div>
            </div>

            <div className="h-[50vh] w-full flex my-3 gap-7">
                <div className="h-full w-1/3 bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
                <div className="h-full w-1/3 bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
                <div className="h-full w-1/3 bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
            </div>

            <div className="w-full h-[90vh] rounded-2xl bg-white border-[#E2E4EC] shadow">
                <div className="h-[10vh] w-full"></div>

                <table className="w-full">
                    <thead className="h-[5vh] bg-[#F3F4F8] w-full">
                        <tr className="w-full justify-center">
                            <td className="p-2 text-gray-600 text-sm font-medium text-center">TimeStamp</td>
                            <td className="p-2 text-gray-600 text-sm font-medium text-center">API</td>
                            <td className="p-2 text-gray-600 text-sm font-medium text-center">HTTP Status</td>
                            <td className="p-2 text-gray-600 text-sm font-medium text-center">Status</td>
                            <td className="p-2 text-gray-600 text-sm font-medium text-center">Response Time</td>
                        </tr>
                    </thead>
                </table>
            </div>

        </div>
    )
}

export default Dashboard