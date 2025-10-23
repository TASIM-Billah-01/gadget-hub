import { useLocation } from "react-router-dom";

const Footer = () => {
  const {pathname} = useLocation();
  const isGadget = pathname.startsWith('/gadget/')
  const isDashboard = pathname == ('/dashboard')
  // const isMargin = isGadget || isDashboard;
    const marginClass = isGadget ? "mt-80" : isDashboard ? "mt-5 xl:mt-80" : "";
  return (
    //  "bg-gradient-to-r from-gray-900 via-black to-gray-900  mt-80  text-gray-300 sm:py-10 p-6  sm:px-6">
    <footer className= {`bg-gradient-to-r from-gray-900 via-black to-gray-900    text-gray-300 sm:py-10 p-6  sm:px-6 ${marginClass}`}> 
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-10">
        

        <article>
          <h1 className="text-2xl font-bold text-white mb-3">Gadget Hub</h1>
          <p className="text-sm xl:text-lg leading-relaxed text-gray-400">
            Leading the way in cutting-edge technology and innovation.
          </p>
        </article>


        <article className="hidden sm:block">
          <h2 className="text-lg font-semibold text-white mb-3 border-b border-gray-700 pb-2">Services</h2>
          <ul className="space-y-2 text-sm xl:text-base">
            <li >Product Support</li>
            <li >Order Tracking</li>
            <li >Shipping & Delivery</li>
          </ul>
        </article>


        <article>
          <h2 className="text-lg font-semibold text-white mb-3 border-b border-gray-700 pb-2">Company</h2>
          <ul className="space-y-2 text-sm xl:text-base">
            <li >About Us</li>
            <li >Contact</li>
          </ul>
        </article>


        <article>
          <h2 className="text-lg font-semibold text-white mb-3 border-b border-gray-700 pb-2">Legal</h2>
          <ul className="space-y-2 text-sm xl:text-base">
            <li className="">Terms of Service</li>
            <li className="">Privacy Policy</li>
            <li className="">Cookies Policy</li>
          </ul>
        </article>

      </section>


      <div className="border-t xl:text-base border-gray-700 mt-4 pt-2 sm:mt-8 sm:pt-4 text-center text-sm text-gray-500">
        © Gadget Hub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
