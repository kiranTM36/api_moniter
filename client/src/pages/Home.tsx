import { Outlet, useLocation } from "react-router-dom"
import Navbar from "../components/Navbar"
import SideNav from "../components/SideNav"

const Home = () => {
    const location = useLocation()

    return (
        <div>
            <div className="grid grid-cols-[20%_80%] h-screen">
                <div className="bg-[#FFFFFF] h-full border-r px-7 py-2 border-[#E2E4EC]">
                    <SideNav />
                </div>
                <div className="bg-[#F8F9FC] h-full">
                    <Navbar />

                    <div key={location.pathname} className="page-transition w-full p-7">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
