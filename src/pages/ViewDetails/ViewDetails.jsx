import { useLoaderData, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Nav from "../../components/Nav/Nav";
import Banner from "../../components/Banner/Banner";
import { IoCartOutline } from "react-icons/io5";
import { CiBookmark } from "react-icons/ci";
import { addToBookMark, addToCart, getBookMark, getItems } from "../../utilities";
import toast from "react-hot-toast";

const ViewDetails = () => {
  const data = useLoaderData();
  const { ids } = useParams();
  console.log(ids);
  
  const [gadget, setGadget] = useState([]);  
  const [isExist , setIsExist] = useState(false)
  const [isBookMark, setBookMark] = useState(false)

  useEffect(() => {
    const found = data.find((item) => item.product_id == ids);
    setGadget(found);
    const save = getItems();
    const Find = save.find(item => item.product_id == ids);
    if (Find) {
      setIsExist(true)
    }
    const bookMark = getBookMark();
    const bookMark1 = bookMark.find(item => item.product_id == ids);
    
    if (bookMark1) {
      setBookMark(true);
    }
  }, [data, ids]);
  
  const handleFunc = x => {
    addToCart(x);
    setIsExist(true)

  }
  const handleFunc1 = x=> {
    addToBookMark(x)
    setBookMark(true);
  }

  const { product_title, specification, availability, product_image, price, description } = gadget ;

  return (
    <div className=" bg-gradient-to-b from-purple-50 to-white">
      <Nav />
      <section className="relative">
        <Banner />

        <div className="flex justify-center  mt-10 px-6 sm:px-0 my-4">
          <div className=" bg-white rounded-2xl shadow-lg  w-[90%] sm:w-[85%] border-gray-200 absolute top-44 sm:top-32">
            <div className="grid grid-cols-1 md:grid-cols-2 sm:p-4 p-6">
              
              <div className="flex justify-center items-center">
                <img
                  src={product_image}

                  className=" rounded-xl object-cover  h-32 w-full sm:h-56  sm:w-56 lg:h-72 lg:w-72 xl:w-80"
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-xl xl:text-3xl font-bold text-gray-800 mt-4 mb-1">{product_title}</h2>
                  <p className="text-base xl:text-lg font-semibold text-purple-600 mb-2">Price: ${price}</p>
                  <p className="text-gray-600 mb-2 hidden sm:block">{description}</p>

                  <p
                    className={` ${
                      availability
                        ? "inline-block bg-green-100 text-green-700  border border-green-300"
                        : ''
                    } px-3 py-1 rounded-full text-sm font-medium`}
                  >
                    in stock
                  </p>

                  <div className="mt-2">
                    <h3 className="font-semibold text-lg text-gray-800 sm:block hidden mb-2">Specifications:</h3>
                    <ul className="list-decimal text-sm xl:text-base sm:block hidden list-inside space-y-1 text-gray-600">
                      {
                      specification &&
                        specification.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </div>
                </div>


                <div className="sm:mt-4 mt-1 flex items-center gap-3">
<button

  onClick={() => {
    if (isExist) {
      toast.error('Already added!');
    } else {
      handleFunc(gadget);
    }
  }}

  className={`flex items-center justify-center gap-2 font-medium px-3 py-2 sm:px-5 sm:py-2 rounded-full shadow-md ${
    isExist ? "bg-gray-400 cursor-not-allowed text-gray-200" : "bg-purple-600 text-white"
  }`}
>

  add to cart
  <IoCartOutline size={20} />
</button>

                  <button  onClick={() => {
                    if(isBookMark) {
                      toast.error('BookMark already added!');
                    } else {
                      handleFunc1(gadget)
                    }

                  }} className="flex items-center justify-center bg-gray-200  text-gray-700 p-1 sm:p-3 rounded-full shadow-sm ">
                    <CiBookmark size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </section>
    </div>
  );
};

export default ViewDetails;
// toast.success('Successfully Added To Cart!')