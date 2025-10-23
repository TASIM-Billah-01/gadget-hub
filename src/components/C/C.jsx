import { useLocation, useParams } from "react-router-dom";

const C = ({ cart,handleRemove }) => {
  const { product_image, product_title, description, price, product_id } = cart;
  const {pathname} = useLocation();
  console.log(pathname);
  console.log(product_id);
  
  return (
    <div className="flex-col flex sm:flex-row items-center  gap-4 p-4 border border-gray-200 rounded-2xl shadow-md ">
     
      <div className="w-full ">
        <img
          src={product_image}
          alt={product_title}
          className="w-full sm:w-1/2 h-32 object-cover rounded-xl mx-auto"
        />
      </div>

      <nav className=" text-center sm:text-left space-y-2">
        <h1 className="text-base sm:text-xl font-semibold text-gray-800 ">
          {product_title}
        </h1>
        <p className=" text-gray-600 leading-relaxed text-sm sm:text-base">
          {description}
        </p>
        <p className=" text-gray-600 leading-relaxed text-sm sm:text-base">
          ${price}
        </p>
      </nav>

<nav>
  {
    pathname === '/dashboard/wishlist' && (
      <button className="px-4 py-1 rounded-full text-[#FFFFFF] bg-[#9538E2] font-semibold" onClick={() => handleRemove(product_id)}>
        delete
      </button>
    )
  }
</nav>

    </div>
  );
};



export default C;
