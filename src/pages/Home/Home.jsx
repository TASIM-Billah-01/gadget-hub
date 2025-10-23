import { useLoaderData } from "react-router-dom";
import Categories from "../../components/Categories/Categories";
import GadgetCards from "../../components/GadgetCards/GadgetCards";

const Home = () => {
    const categories = useLoaderData();
    // console.log(categories);
    return (
        <div>
            <section className="sm:flex sm:gap-6">
                <article className="">
                    <Categories categories={categories}></Categories>
                </article>
               
                <article className="mt-6 ">
                    <article className="">
                        <GadgetCards></GadgetCards>
                        </article>
                </article>

            </section>
        </div>
    );
};

export default Home;