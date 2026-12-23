
import { Menu } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { type AppDispatch, type RootState } from "../store/store"
import { logOut } from "../store/user"

interface NavbarProps {
  onMenuClick?: () => void
}

const Navbar = ({ onMenuClick }: NavbarProps) => {

  const dispatch = useDispatch<AppDispatch>()
  const { user , token } = useSelector((state:RootState) => state.user)

  console.log(
    user, token
  );
  

  const handleLogout = () => {
    dispatch(logOut())
  }
  return (
    <div className="bg-white h-16 lg:h-[10vh] w-full min-h-16 shrink-0 border-b border-[#E2E4EC] flex items-center justify-between gap-3 px-4 sm:px-7">

      <div className="flex items-center gap-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E2E4EC] p-2 text-gray-700 hover:bg-gray-50 cursor-pointer shrink-0"
          >
            <Menu size={20} />
          </button>
        )}
        <div className="truncate font-medium">API Monitor</div>
      </div>
      {
        !user ? (
          <div className="flex gap-2 sm:gap-4 shrink-0">
            <Link to="/signup">
              <button type="button" className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden sm:block">
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                Sign up
              </button>
            </Link>

            <Link to="/login">
              <button type="button" className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden sm:block">
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                Login
              </button>
            </Link>
          </div>
        ):(
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                {(user.name || user.email || "U").charAt(0).toUpperCase()}
              </span>
              <span
                className="truncate text-xs sm:text-sm font-medium text-gray-800 max-w-[120px] sm:max-w-[180px]"
                title={user.name || user.email}
              >
                {user.name || user.email}
              </span>
            </div>

            <button onClick={handleLogout} type="button" className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
              </svg>
              Log Out
            </button>
          </div>
        )
      }

    </div>
  )
}

export default Navbar
