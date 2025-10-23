import { Link, useParams } from "react-router-dom";

const Categories = ({categories}) => {
    // console.log(categories);
    const {cats} = useParams();
    console.log(cats);
    
    return (
        <div>
            <div className="mt-4 shadow-xl "></div>
            <section className="flex flex-col bg-white/60 p-6 sm:p-5 sm:w-64 mt-6 shadow-lg rounded-lg  space-y-3 sm:space-y-4 ">
            {
                categories.map( (item, index) => <Link key={index} className={`  ${cats == item.category ? 'bg-[#9538E2] px-4 py-1 sm:py-2 rounded-full text-[#FFFFFF] font-bold ' : 'bg-[#09080F]/10 rounded shadow  text-[#09080F]/60 px-4 py-2 font-semibold'}`} to={`/gadgetCards/${item.category}`}>{item.category}</Link>)
            }

            </section>
        </div>
    );
};

export default Categories;