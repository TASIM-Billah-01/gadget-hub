import { Link } from "react-router-dom";

const Cards = ({ item }) => {
  const { product_image, product_title, price, product_id } = item;
  return (
    <div className="">
      <article className="bg-white shadow-md rounded-lg  p-4 text-center ">
        <img src={product_image} className="h-48 sm:h-56 w-full object-cover rounded-lg mb-3"
        />
        <h2 className="text-[#09080F] font-semibold text-base mb-1">
          {product_title}
        </h2>
        <p className="text-[#09080F]/60 font-light mb-3">Price: ${price}</p>

        <Link to={`/gadget/${product_id}`}>
          <button className="px-4 py-2 text-sm rounded-full border border-[#9538E2] text-[#9538E2] font-medium">
            View Details
          </button>
        </Link>
      </article>
    </div>
  );
};

export default Cards;