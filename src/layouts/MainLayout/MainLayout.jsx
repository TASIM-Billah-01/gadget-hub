import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "../../components/Footer/Footer";

const MainLayout = () => {
    const {pathname} = useLocation();
    console.log(pathname);
    
    const isDashboard = pathname == '/dashboard';
    const isGadgetPage = pathname.startsWith('/gadget/');
    const isDashboardPage = pathname.startsWith('/dashboard/');
    const isStatistics = pathname == '/statistics';

    const hideBanner = isDashboard || isGadgetPage || isDashboardPage || isStatistics;
    return (
        <div className="">

            <section className="max-w-6xl mx-auto px-4"> 
                <Toaster></Toaster>
                <Navbar></Navbar>
                <section className={` ${hideBanner ? 'my-2' : 'mb-10 sm:mb-14 xl:mb-20 mt-28 sm:mt-36 lg:mt-48 xl:mt-64'}`}>
                    <Outlet></Outlet>
                </section>
            </section>
            

            <Footer></Footer>

            
        </div>
    );
};

export default MainLayout;