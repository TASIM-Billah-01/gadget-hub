import { useEffect, useState } from "react";
import { bookMarkRemove, getBookMark } from "../../utilities";
import C from "../C/C";

const WishList = () => {
    const [bookMark, setBookMark] = useState([])
    useEffect(() => {
        const getbookMark = getBookMark();
        // console.log(getbookMark);
        setBookMark(getbookMark);
    },[])
    console.log(bookMark);
    const handleRemove = (x) => {
        bookMarkRemove(x)
        const B = getBookMark();
        setBookMark(B);
    }
    return (
        <div>
            <h1 className="text-gray-800 text-xl font-bold my-4">Bookmarks </h1>

            <section className="my-4 grid grid-cols-1 gap-4 md:max-w-3xl xl:max-w-4xl mx-auto w-[90%]">
                {
                bookMark.map((item, index) => <C key={index} cart={item} handleRemove={handleRemove}/>)
                }
            </section>            
        </div>
    );
};

export default WishList;