const Heading = ({title, subs}) => {
    return (
        <div className="space-y-2">
            <div className="flex justify-center text-[#FFFFFF]/80">
                <h1 className="max-w-xl w-full flex justify-center  text-3xl font-medium">{title}</h1>
            </div>
            <div className="flex justify-center text-[#FFFFFF]/80">
                <h1 className="sm:max-w-xl font-light xl:font-normal xl:max-w-2xl text-base">{subs}</h1>
            </div>
        </div>
    );
};

export default Heading;
