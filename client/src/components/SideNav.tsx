
import { LayoutGrid, ChartNoAxesCombined, Activity, BellRing, RotateCcwClock } from "lucide-react"
import { NavLink } from "react-router-dom"

const SideNav = () => {
    return (
        <div>
            <div className="h-[10vh]"></div>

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
                    to="history"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <RotateCcwClock size={20} />
                    
                    Monitered History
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
