
import { LayoutGrid, ChartNoAxesCombined, Activity, BellRing, RotateCcwClock, Boxes } from "lucide-react"
import { NavLink } from "react-router-dom"
import img from "../assets/api_monitor_logo_png.png"

const SideNav = () => {
    return (
        <div>
            <div className="h-[10vh] flex justify-start items-center">
                <img src={img}
                className="h-[7vh] w-[7vh] " />

                <div className="pl-3">
                    <h1 className="text-sm font-medium">API Monitor</h1>
                    <p className="text-[10px] text-gray-600">Cloud API Testing and managing</p>
                </div>
            </div>

            <div className="flex flex-col gap-2">

                <NavLink
                    to="dashboard"
                    end
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <LayoutGrid size={20} />
                    Overview
                </NavLink>

                <NavLink
                    to="analyze"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <ChartNoAxesCombined size={20} />
                    Analyze
                </NavLink>

                <NavLink
                    to="moniter"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <Activity size={20} />
                    Moniter
                </NavLink>

                <NavLink
                    to="collection"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <Boxes size={20} />

                    API's Collection
                </NavLink>

                <NavLink
                    to="history"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <RotateCcwClock size={20} />
                    
                    Monitered API's
                </NavLink>

                <NavLink
                    to="error"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <BellRing size={20} />

                    Error
                </NavLink>

            </div>
        </div>
    )
}

export default SideNav
