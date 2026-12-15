
import { LayoutGrid, ChartNoAxesCombined, Activity } from "lucide-react"
import { NavLink } from "react-router-dom"

const SideNav = () => {
    return (
        <div>
            <div className="h-[10vh]"></div>

            <div className="flex flex-col gap-2">

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <LayoutGrid size={20} />
                    Overview
                </NavLink>

                <NavLink
                    to="/Analyze"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <ChartNoAxesCombined size={20} />
                    Analyze
                </NavLink>

                <NavLink
                    to="/moniter"
                    className={({ isActive }) =>
                        `SidenavButton ${isActive ? "active" : "inActive"}`
                    }
                >
                    <Activity size={20} />
                    Moniter
                </NavLink>

            </div>
        </div>
    )
}

export default SideNav
