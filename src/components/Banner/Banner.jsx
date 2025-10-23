import Heading from "../Heading/Heading";

const Banner = () => {
    return (
        <div>
            <section className="p-6 bg-[#9538E2] rounded-lg my-4 text-center h-56">
                <Heading title={'Product Details'} subs={'Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!'}></Heading>
            </section>
        </div>
    );
};

export default Banner;