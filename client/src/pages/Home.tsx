import { Outlet, useLocation } from "react-router-dom"
import Navbar from "../components/Navbar"
import SideNav from "../components/SideNav"

const Home = () => {
    const location = useLocation()

    return (
        <div className="grid h-screen grid-cols-[20%_80%] overflow-hidden">

            {/* Sidebar */}
            <div className="h-full overflow-y-auto border-r border-[#E2E4EC] bg-white px-7 py-2">
                <div className="min-h-full">
                    <SideNav />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#F8F9FC]">
                <Navbar />

                <div
                    key={location.pathname}
                    className="page-transition min-h-0 w-full flex-1 h-[90vh] overflow-y-auto p-7"
                >
                    <Outlet />
                </div>
            </div>

        </div>
    )
}

export default Home
