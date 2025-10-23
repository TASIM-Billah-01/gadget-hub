import { useEffect, useState } from "react";
import { Link, useLocation} from "react-router-dom";
import { IoCartOutline } from "react-icons/io5";
import { CiBookmark } from "react-icons/ci";
import Heading from "../Heading/Heading";
import image from '../../assets/banner.jpg'
import { FaBarsProgress } from "react-icons/fa6";
const Navbar = () => {
    
    const [status, setStatus] = useState('home');
    
    const handleStatus = x => {
        setStatus(x)
    }

    const { pathname } = useLocation();

    useEffect(() => {
    if (pathname === "/") {
        setStatus("home");
    } else if (pathname === "/Statistics") {
        setStatus("statistics");
    } else if (pathname === "/dashboard") {
        setStatus("dashboard");
    }
    }, [pathname]);

    const isDashboard = pathname == '/dashboard';
    const isStatistics = pathname == '/statistics';
    const isGadgetPage = pathname.startsWith('/gadget/');
    const isDashboardPage = pathname.startsWith('/dashboard/');
    const hideBanner = isDashboard || isGadgetPage || isDashboardPage || isStatistics;

    return (
        <div>

            <section className={ ` ${hideBanner ? 'hidden' : ''}`}>
                
                <section className="bg-[#9538E2] relative p-6 pb-16 my-4 rounded-xl sm:block hidden">
                <article className="text-[#FFFFFF] text-center space-y-3.5">
                    <menu className="flex justify-between items-center">
                        <h1 className="font-semibold text-xl">Gadget Nest</h1>
                        <nav className="font-light flex xl:text-lg gap-5 items-center">
                            <Link to='/' onClick={() => handleStatus('home')} className={`${status == 'home'? 'bg-black/60 px-2 py-1 rounded' : ''}`}>Home</Link>
                            <Link to='/statistics' onClick={() => handleStatus('statistics')} className={`${status =='statistics' ? 'bg-black/60 px-2 py-1 rounded' : ''}`}>Statistics</Link>
                            <Link to='/dashboard' onClick={() => handleStatus('dashboard')} className={`${status == 'dashboard'? 'bg-black/60 px-2 py-1 rounded' : ''}`}>Dashboard</Link>
                        </nav>
                        <div className="flex gap-2 items-center  ">
                                <span className="bg-white p-1.5 xl:p-2 relative rounded-full">
                                    <span className="flex text-gray-600 ">
                                        < CiBookmark size={18}  />
                                    </span>

                                </span>

                                <span className="bg-white p-1.5 xl:p-2 rounded-full">
                                    <span className="text-gray-600">
                                        <IoCartOutline size={20} />
                                    </span>
                                </span>        
                        </div>
                    </menu>
                    <Heading title={'Upgrade Your Tech Accessorize with Gadget Heaven Accessories'} subs={'Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!'}></Heading>
                   
                    <button className="px-4 py-1 rounded-full bg-[#FFFFFF] text-[#9538E2] font-bold">Shop Now</button>
                </article>

                <article className="flex justify-center my-4">
                    <figure className="absolute border-t-0 border-l-2 border-r-2 border-opacity-5 bg-white/50 sm:p-2 xl:p-3 rounded-lg">
                        <img className="xl:w-[650px] xl:h-72 lg:w-[500px] lg:h-[220px] sm:w-[400px] h-[180px] object-cover rounded-lg" src={image} alt="" />
                    </figure>
                </article>
                </section>  
                
                <section className="bg-[#9538E2] relative p-4 my-4 rounded-xl   sm:hidden">
                <article className="text-[#FFFFFF] text-center space-y-3.5">
                    <menu className="flex justify-between items-center">
                        <h1 className="font-semibold text-lg">Gadget Nest</h1>
                        <article  className="flex items-center gap-2">
                            <div className="flex gap-2 items-center">
                                <span className="bg-white p-1.5 rounded-full">
                                    <span className="text-gray-600">
                                        <  CiBookmark />
                                    </span>
                                </span>
                                <span className="bg-white p-1.5 rounded-full">
                                    <span className="text-gray-600">
                                        <IoCartOutline />
                                    </span>
                                </span>
                                
                            </div>
                            <menu>
                                <input type="checkbox" name="" id="Bars" className="hidden peer" />
                                <label htmlFor="Bars">
                                    <span className=" bg-white p-1.5 mt-1 inline-block text-gray-400 rounded-full">
                                    <FaBarsProgress className="size-4"/>

                                    </span>
                                </label>
                                <ul className="bg-white peer-checked:flex flex-col w-full text-left absolute left-0  shadow-xl space-y-1  p-3 mt-1 hidden text-gray-500 font-light">
                                    <Link to='/' onClick={() => handleStatus('home')} className={`${status == 'home'? 'w-14 bg-black/20 px-2 py-1 rounded' : ''}`}>Home</Link>
                                    <Link to='/statistics' onClick={() => handleStatus('statistics')} className={`${status =='statistics' ? 'w-14 bg-black/20 px-2 py-1 rounded' : ''}`}>Statistics</Link>
                                    <Link to='/dashboard' onClick={() => handleStatus('dashboard')} className={`${status == 'dashboard'? 'w-24 bg-black/20 px-2 py-1 rounded' : ''}`}>Dashboard</Link>
                                </ul>
                            </menu>
                        </article>
                    </menu>
                    <h1 className="text-xl font-semibold">Upgrade Your Tech Accessorize with <span className="block">Gadget Heaven Accessories</span> </h1>
                    <p className=" flex justify-center text-[#FFFFFF]/80">
                        <span className="sm:max-w-xl font-light xl:font-normal xl:max-w-2xl text-base">
                            Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!
                        </span>
                    </p>
                    <button className="px-4 py-1 rounded-full bg-[#FFFFFF] text-[#9538E2] font-bold">Shop Now</button>
                </article>

                <article className="flex justify-center my-4">
                    <figure className="absolute border-t-0 border-l-2 border-r-2 border-opacity-5 bg-white/50 sm:p-2 xl:p-3 rounded-lg">
                        <img className="h-28 w-[200px] xl:w-[650px] xl:h-72 lg:w-[500px] lg:h-[220px] sm:w-[400px] sm:h-[180px] object-cover rounded-lg" src={image} alt="" />
                    </figure>
                </article>
                </section>
            </section>
                        
        </div>
    );
};

export default Navbar;