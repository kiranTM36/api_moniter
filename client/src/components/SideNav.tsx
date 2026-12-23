
import { LayoutGrid, ChartNoAxesCombined, Activity, BellRing, RotateCcwClock, Boxes, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import img from "../assets/api_monitor_logo_png.png"

interface SideNavProps {
    onClose?: () => void
}

const SideNav = ({ onClose }: SideNavProps) => {
    return (
        <div>
            <div className="h-16 lg:h-[10vh] flex justify-between items-center gap-2">
                <div className="flex justify-start items-center min-w-0">
                    <img src={img}
                    className="h-10 w-10 lg:h-[7vh] lg:w-[7vh] shrink-0" />

                    <div className="pl-3 min-w-0">
                        <h1 className="text-sm font-medium truncate">API Monitor</h1>
                        <p className="text-[10px] text-gray-600 leading-tight">Cloud API Testing and managing</p>
                    </div>
                </div>

                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className="inline-flex lg:hidden items-center justify-center rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 cursor-pointer shrink-0"
                    >
                        <X size={20} />
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-2">

                <NavLink
                    to="dashboard"
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <LayoutGrid size={20} className="shrink-0" />
                    Overview
                </NavLink>

                <NavLink
                    to="analyze"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <ChartNoAxesCombined size={20} className="shrink-0" />
                    Analyze
                </NavLink>

                <NavLink
                    to="moniter"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <Activity size={20} className="shrink-0" />
                    Moniter
                </NavLink>

                <NavLink
                    to="collection"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <Boxes size={20} className="shrink-0" />

                    API's Collection
                </NavLink>

                <NavLink
                    to="history"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <RotateCcwClock size={20} className="shrink-0" />
                    
                    Monitered API's
                </NavLink>

                <NavLink
                    to="error"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `SidenavButton whitespace-nowrap ${isActive ? "active" : "inActive"}`
                    }
                >
                    <BellRing size={20} className="shrink-0" />

                    Error
                </NavLink>

            </div>
        </div>
    )
}

export default SideNav
