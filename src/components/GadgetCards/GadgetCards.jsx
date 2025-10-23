import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cards from "../Cards/Cards";


const GadgetCards = () => {
    const [products, setProducts] = useState([])
    const [gadget, setGadget] = useState([]);
    useEffect(() => {
        fetch('../products.json')
        .then(res => res.json())
        .then(data => setProducts(data))
    }, [])
    // console.log(gadget);
    const {cats} = useParams();
    useEffect( () => {
        if (!cats || cats == 'All Products') {
            setGadget(products)
        } else {
            const filteredProducts = products.filter(item => item.category == cats);
            setGadget(filteredProducts)
        }
    },[cats, products])
    return (
        <div>
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 ">
                {
                    gadget.map( (item, index) => <Cards key={index} item={item}></Cards>)
                }
            </section>
        </div>
    );
};

export default GadgetCards;