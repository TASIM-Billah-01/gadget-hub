import { useEffect, useState } from "react";
import { getItems } from "../../utilities";
import C from "../C/C";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [cost, setCost] = useState(0);

  useEffect(() => {
    const items = getItems();
    setCart(items);
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      let total = 0;
      for (const item of cart) {
        total += item.price || 0;
      }
      setCost(total);
    } else {
      setCost(0);
    }
  }, [cart]);


  const handleSortByPrice = () => {
    const sorted = [...cart].sort((a, b) => b.price - a.price);
    setCart(sorted);
  };

  return (
    <div className="my-4">
      <article className="sm:flex sm:justify-between space-y-2 sm:items-center">
        <h1 className="text-gray-800 text-lg font-bold">Cart</h1>
        <div className="flex items-center gap-4">

        <h2 className="text-gray-700 text-xl font-bold">
          Total Cost: {cost}
        </h2>
        <button
          onClick={handleSortByPrice}
          className="px-3 py-1 border text-gray-700 border-[#9538E2] font-semibold rounded-full"
          >
          Sort by Price
        </button>
        </div>
      </article>

      <section className="my-4 grid grid-cols-1 gap-4 md:max-w-3xl xl:max-w-4xl mx-auto w-[90%]">
        {
        cart.map((item, index) => (
          <C key={index} cart={item} />
          
        ))}
      </section>
    </div>
  );
};

export default Cart;
