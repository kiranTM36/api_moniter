
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { type AppDispatch, type RootState } from "../store/store"
import { logOut } from "../store/user"

const Navbar = () => {

  const dispatch = useDispatch<AppDispatch>()
  const { user , token } = useSelector((state:RootState) => state.user)

  console.log(
    user, token
  );
  

  const handleLogout = () => {
    dispatch(logOut())
  }
  return (
    <div className="bg-white h-[10vh] w-full min-h-16 border-b border-[#E2E4EC] flex items-center justify-between px-7">

      <div>API Monitor</div>
      {
        !user ? (
          <div className="flex gap-4">
            <Link to="/signup">
              <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-4 py-2 text-sm font-medium text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                Sign up
              </button>
            </Link>

            <Link to="/login">
              <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-4 py-2 text-sm font-medium text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                Login
              </button>
            </Link>
          </div>
        ):(
          // <Link to="/login">
              <button onClick={handleLogout} type="button" className="inline-flex items-center gap-2 rounded-lg border border-[#E2E4EC] cursor-pointer bg-white px-4 py-2 text-sm font-medium text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                Log Out
              </button>
            // </Link>
        )
      }

    </div>
  )
}

export default Navbar
