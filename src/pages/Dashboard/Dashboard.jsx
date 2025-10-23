import { Link, Outlet } from "react-router-dom";
import { IoCartOutline } from "react-icons/io5";
import { CiBookmark } from "react-icons/ci";
import { FaBarsProgress } from "react-icons/fa6";
import { useState } from "react";
import Heading from "../../components/Heading/Heading";
import Footer from "../../components/Footer/Footer";

const Dashboard = () => {
    const [status, setStatus] = useState('cart');
    const handleStatus = x => {
        setStatus(x)
    }
    return (
        <div>
            <section className=" sm:flex sm:items-center sm:justify-between text-[#9538E2] hidden ">    
                <h1 className="font-semibold text-xl">Gadget Nest</h1>
                
                <ul className="flex gap-4 font-normal">
                    <Link to='/'>Home</Link>
                    <Link to='/statistics'>Statistics</Link>
                    <Link to='/dashboard'>Dashboard</Link>
                </ul>
                <div className="  ">
                    <span className="flex gap-2 items-center">
                        <span className="flex text-gray-600 ">
                            < CiBookmark size={18}  />
                        </span>
                        <span className="text-gray-600">
                            <IoCartOutline size={20} />
                        </span>
                    </span>        
                </div>
            </section>
            <section className=" sm:hidden z-50 ">
                
                                    <section className=" flex justify-between items-center">
                                        <h1 className="font-semibold text-lg">Gadget Nest</h1>
                                        
                                        <article className="flex items-center gap-2">

                                            <div className="flex  items-center gap-2">
                                                <span className="">
                                                    <span className="text-gray-600">
                                                        <  CiBookmark size={18}/>
                                                    </span>
                                                </span>
                                                <span className="">
                                                    <span className="text-gray-600">
                                                        <IoCartOutline size={18}/>
                                                    </span>
                                                </span>
                                                
                                            </div>
                                            <menu>
                                                <input type="checkbox" name="" id="bars" className="hidden peer" />
                                                <label htmlFor="bars">
                                                    <span className=" bg-white p-1.5 mt-1 inline-block text-gray-400 rounded-full">
                                                    <FaBarsProgress className="size-4"/>
                
                                                    </span>
                                                </label>
                                                <ul className="bg-white peer-checked:flex flex-col w-full text-left absolute left-0  shadow-xl space-y-1  p-3 mt-1 hidden text-gray-500 font-light">
                                                    <div className="border-t-2 border-gray-700 border-opacity-15 mb-4"></div>
                                                    {/* <Link to='/' onClick={() => handleStatus('home')} className={`${status == 'home'? 'w-14 bg-black/20 px-2 py-1 rounded' : ''}`}>Home</Link>
                                                    <Link to='/statistics' onClick={() => handleStatus('statistics')} className={`${status =='statistics' ? 'w-14 bg-black/20 px-2 py-1 rounded' : ''}`}>Statistics</Link>
                                                    <Link to='/dashboard' onClick={() => handleStatus('dashboard')} className={`${status == 'dashboard'? 'w-14 bg-black/20 px-2 py-1 rounded' : ''}`}>Dashboard</Link> */}
                                                    <Link to='/'>Home</Link>
                                                    <Link to='/statistics'>Statistics</Link>
                                                    <Link to='/dashboard'>Dashboard</Link>
                                                </ul>
                                            </menu>
                                </article>
                                </section>
            </section>
            
            <section className="my-6 ">
                <article className="p-4 space-y-2 bg-[#9538E2] text-center rounded-lg">
                    <Heading title={'Dashboard'} subs={'Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!'}></Heading>
                    <nav className="flex gap-2 justify-center">
                        <button onClick={() => handleStatus('cart')} className= {`px-4 py-1 rounded-full ${status == 'cart' ? ' bg-[#FFFFFF] text-[#9538E2] font-bold' : 'text-white font-medium border-white border '}`} >
                            <Link to='/dashboard/cart'>Cart</Link>
                        </button>

                        <button  onClick={() => handleStatus('wishlist')} className= {`px-4 py-1 rounded-full ${status == 'wishlist' ? ' bg-[#FFFFFF] text-[#9538E2] font-bold' : 'text-white font-medium border-white border '}`}>
                            <Link to='/dashboard/wishlist'>Wishlist</Link>
                        </button>

                    </nav>
                </article>
                <Outlet></Outlet>
                {/* <Footer></Footer> */}
            </section>
        </div>
    );
};

export default Dashboard;