import { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Navbar from "../components/Navbar"
import SideNav from "../components/SideNav"

const Home = () => {
    const location = useLocation()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="relative grid h-dvh grid-cols-1 lg:grid-cols-[minmax(220px,20%)_minmax(0,1fr)] overflow-hidden">

            {/* Mobile backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-40 h-full w-64 max-w-[80vw] overflow-y-auto border-r border-[#E2E4EC] bg-white px-5 py-2 transition-transform duration-200 ease-in-out lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:px-7 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="min-h-full">
                    <SideNav onClose={() => setSidebarOpen(false)} />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex h-full min-h-0 min-w-0 w-full flex-col overflow-hidden bg-[#F8F9FC]">
                <Navbar onMenuClick={() => setSidebarOpen(true)} />

                <div
                    key={location.pathname}
                    className="page-transition min-h-0 w-full flex-1 overflow-y-auto p-4 sm:p-5 lg:p-7"
                >
                    <Outlet />
                </div>
            </div>

        </div>
    )
}

export default Home
