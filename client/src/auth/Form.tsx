import { useAuth0 } from '@auth0/auth0-react'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { type AppDispatch } from '../store/store'
import { googleLogin } from '../store/user'

export interface data {
    username: string,
    email: string,
    password: string
}

interface googledata {
    email : string,
    name : string,
    email_verified : boolean,
    sub : string
}


interface props {
    name: string
    onEvent: (data: data) => void
}


const Form: React.FC<props> = ({ name, onEvent }) => {
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()
    const { user, isAuthenticated } = useAuth0()

    const [data, setData] = useState<data>({
        username: '',
        email: '',
        password: ''
    })

    // const handleGoogleLogin = () => {
    //     loginWithRedirect({
    //         authorizationParams: {
    //             connection: "google-oauth2",
    //             scope: "openid profile email"
    //         }
    //     })
    // }

   useEffect(() => {
    if (isAuthenticated && user) {

        const userData: googledata = {
            email: user.email!,
            sub: user.sub!,
            name: user.name!,
            email_verified: user.email_verified!
        };

        const syncGoogleLogin = async () => {
            const success = await dispatch(googleLogin(userData));
            if (success) {
                navigate('/api-moniter/dashboard', { replace: true });
            }
        };

        syncGoogleLogin();
    }

}, [isAuthenticated, user, dispatch, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setData((data) => ({
            ...data,
            [name]: value
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onEvent(data)
    }
    return (
        <div className="h-dvh overflow-y-auto bg-gray-50">

            <div className="flex min-h-[80dvh] flex-col justify-center px-4 py-8 sm:py-12 sm:px-6 lg:px-8">

                <div className="text-center sm:mx-auto sm:w-full sm:max-w-md">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        {name}
                    </h1>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">

                    <div className="bg-white px-5 pb-6 pt-8 rounded-lg shadow sm:px-10">

                        <form className="space-y-6" onSubmit={handleSubmit}>

                            {
                                name === "Sign Up" && (
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                            Username
                                        </label>

                                        <div className="mt-1">
                                            <input
                                                onChange={handleChange}
                                                value={data.username}
                                                id="username"
                                                name="username"
                                                type="text"
                                                placeholder="Enter your Name"
                                                required
                                                className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 sm:text-sm"
                                            />
                                        </div>
                                    </div>
                                )
                            }

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email address
                                </label>

                                <div className="mt-1">
                                    <input
                                        onChange={handleChange}
                                        value={data.email}
                                        id="email"
                                        name="email"
                                        type="text"
                                        placeholder="Enter your email"
                                        required
                                        className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 sm:text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>

                                <div className="mt-1">
                                    <input
                                        onChange={handleChange}
                                        value={data.password}
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 sm:text-sm"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2">

                                <div className="flex items-center">
                                    <input
                                        id="remember_me"
                                        name="remember_me"
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-gray-600"
                                    />

                                    <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="/forgot-password" className="font-medium text-indigo-400 hover:text-indigo-500">
                                        Forgot your password?
                                    </a>
                                </div>

                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="group relative flex w-full justify-center rounded-md border border-transparent bg-[#191B23] px-4 py-2 text-sm font-medium text-white"
                                >

                                    {name}
                                </button>
                            </div>

                        </form>

                        {/* <div className="mt-6" onClick={handleGoogleLogin}>

                            <button
                                type="submit"
                                className="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium shadow-sm"
                            >

                                <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.21z" />

                                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />

                                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />

                                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                                </svg>

                                <span className="text-gray-800 ml-4">Continue With Google</span>
                            </button>



                        </div> */}

                        <div className="m-auto mt-6 w-fit text-sm text-gray-600 md:mt-8">
                            Don't have an account?

                            <a
                                className="ml-1 font-semibold text-indigo-600"
                                href="/signup"
                            >
                                Create Account
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Form
