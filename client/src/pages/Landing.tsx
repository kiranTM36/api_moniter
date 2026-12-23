import Navbar from '../components/Navbar'
import { ArrowRight, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const Landing = () => {
    return (
        <div className='h-dvh overflow-y-auto overflow-x-hidden'>
            <div className='bg-[#F8F9FC] px-5 py-8 sm:p-10'>
                <div className='fixed w-full top-0 left-0 z-10'>
                    <Navbar />
                </div>

                <div className='mt-16 lg:mt-[10vh] flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-8 lg:gap-6 bg-[#F8F9FC]'>
                    <div className='w-full lg:w-1/2'>
                        <div className='bg-green-200 text-green-800 w-fit text-[10px] font-medium px-2 py-1 rounded-2xl'>Global probes 30-seconds intervals</div>

                        <div className='mb-8 lg:mb-10 mt-2'>
                            <h1 className='text-2xl sm:text-3xl lg:text-2xl font-medium text-gray-700'>Real-Time API uptime <br className='hidden sm:inline' />and latency monitoring </h1>
                            <p className='text-gray-500 text-sm mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam explicabo blanditiis molestias numquam? Blanditiis assumenda deleniti eveniet! Sequi, non debitis adipisci esse modi dolores praesentium ea incidunt totam? Vel, cupiditate.</p>
                        </div>

                        <div>
                            <Link to='/api-moniter/dashboard'><button className='px-3 bg-black text-white text-sm font-medium py-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out flex justify-center items-center  '>Start Monitoring Free<ArrowRight size={20} className='ml-2' /></button></Link>
                        </div>
                    </div>


                    <div className='bg-white border p-5 sm:p-7 border-[#E2E4EC] w-full lg:w-4/10 rounded-2xl shadow'>

                        <div className='border-b mb-3 py-2 border-[#E2E4EC]'>
                            <h1 className='text-gray-900 font-semibold'>Production Telemerty</h1>
                            <p className='text-sm text-gray-500 font-medium'>Test your APIs </p>
                        </div>

                        <div className='bg-[#F8F9FC] p-3 mb-2 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                            <div className='flex flex-wrap justify-between items-center gap-2'>
                                <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                                <div className='flex gap-3 sm:gap-4'>
                                    <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                    <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                                </div>
                            </div>

                            <p className='text-gray-600 break-all sm:break-normal mt-1'>POST https://fakestoreapi.com/products</p>
                        </div>

                        <div className='bg-[#F8F9FC] mb-2 p-3 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                            <div className='flex flex-wrap justify-between items-center gap-2'>
                                <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                                <div className='flex gap-3 sm:gap-4'>
                                    <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                    <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                                </div>
                            </div>

                            <p className='text-gray-600 break-all sm:break-normal mt-1'>POST https://fakestoreapi.com/products</p>
                        </div>

                        <div className='bg-[#F8F9FC] p-3 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                            <div className='flex flex-wrap justify-between items-center gap-2'>
                                <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                                <div className='flex gap-3 sm:gap-4'>
                                    <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                    <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                                </div>
                            </div>

                            <p className='text-gray-600 break-all sm:break-normal mt-1'>POST https://fakestoreapi.com/products</p>
                        </div>

                    </div>
                </div>
            </div>

            <div className='px-5 sm:px-10 pt-8 sm:pt-10'>
                <h1 className='text-2xl sm:text-3xl text-gray-700 font-semibold'>Built for engineering teams</h1>
                <p className='text-gray-500 text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem dolores dolorem rem minus debitis perferendis.</p>
            </div>

            <div className='p-5 sm:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-3'>
                <div className="border border-[#E2E4EC] w-full h-36 sm:h-[20vh] shadow rounded-2xl"></div>
                <div className="border border-[#E2E4EC] w-full h-36 sm:h-[20vh] shadow rounded-2xl"></div>
                <div className="border border-[#E2E4EC] w-full h-36 sm:h-[20vh] shadow rounded-2xl"></div>
                <div className="border border-[#E2E4EC] w-full h-36 sm:h-[20vh] shadow rounded-2xl"></div>
            </div>

        </div>
    )
}

export default Landing