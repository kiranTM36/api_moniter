import { NavLink } from "react-router-dom"

const SideNav = () => {
    return (
        <div>
            <div className="h-[10vh]"></div>

            <div className="flex gap-2 flex-col">
                <NavLink to="/">
                    {({ isActive }) => (
                        <div className={isActive ? "active" : "inactive"}>
                            Overview
                        </div>
                    )}
                </NavLink>

                <NavLink to="/Analyze">
                    {({ isActive }) => (
                        <div className={isActive ? "active" : "inactive"}>
                            Analyze
                        </div>
                    )}
                </NavLink>

            </div>
        </div>
    )
}

export default SideNav