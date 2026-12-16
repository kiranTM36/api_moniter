import Navbar from '../components/Navbar'
import { Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const Landing = () => {
    return (
        <div className='w-screen p-10 bg-[#F8F9FC]'>
            <div className='fixed w-full top-0 left-0 z-10'>
                <Navbar />
            </div>

            <div className='mt-[10vh] flex justify-between items-center  bg-[#F8F9FC]'>
                <div className='w-1/2'>
                    <div className='bg-green-200 text-green-800 w-fit text-[10px] font-medium px-2 py-1 rounded-2xl'>Global probes 30-seconds intervals</div>

                    <div className='mb-10'>
                        <h1 className='text-2xl font-medium text-gray-700'>Real-Time API uptime <br />and latency monitoring </h1>
                        <p className='text-gray-500 text-sm mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam explicabo blanditiis molestias numquam? Blanditiis assumenda deleniti eveniet! Sequi, non debitis adipisci esse modi dolores praesentium ea incidunt totam? Vel, cupiditate.</p>
                    </div>

                    <div>
                        <Link to='/api-moniter/dashboard'><button className='px-3 bg-black text-white text-sm font-medium py-2 rounded-lg '>Start Monitoring Free</button></Link>
                    </div>
                </div>


                <div className='bg-white border p-7 border-[#E2E4EC] w-4/10 rounded-2xl shadow'>

                    <div className='border-b mb-3 py-2 border-[#E2E4EC]'>
                        <h1 className='text-gray-900 font-semibold'>Production Telemerty</h1>
                        <p className='text-sm text-gray-500 font-medium'>Test your APIs </p>
                    </div>

                    <div className='bg-[#F8F9FC] p-3 mb-2 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                        <div className='flex justify-between items-center'>
                            <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                            <div className='flex gap-4'>
                                <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                            </div>
                        </div>

                        <p className='text-gray-600'>POST https://fakestoreapi.com/products</p>
                    </div>

                    <div className='bg-[#F8F9FC] mb-2 p-3 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                        <div className='flex justify-between items-center'>
                            <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                            <div className='flex gap-4'>
                                <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                            </div>
                        </div>

                        <p className='text-gray-600'>POST https://fakestoreapi.com/products</p>
                    </div>

                    <div className='bg-[#F8F9FC] p-3 text-sm rounded-2xl border border-[#E2E4EC] reddit w-full '>
                        <div className='flex justify-between items-center'>
                            <h1 className='text-gray-950 font-medium'>Auth Token Services</h1>
                            <div className='flex gap-4'>
                                <div className='flex justify-center items-center text-[12px]'><Zap size={13} />1.2 ms</div>
                                <div className='bg-green-200 text-green-800 px-2 flex items-center text-[10px] rounded-2xl'>operational</div>
                            </div>
                        </div>

                        <p className='text-gray-600'>POST https://fakestoreapi.com/products</p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Landing