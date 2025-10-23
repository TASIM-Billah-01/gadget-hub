import { useNavigate } from "react-router-dom";

const Statistics = () => {
    const navigate = useNavigate()
    return (
        <div className="flex justify-center items-center h-screen ">
            <div className="space-y-3 text-center">

            <h1 className="text-2xl font-bold text-gray-800">There is no content here</h1>
            <button className="px-4 py-1 rounded-full text-[#FFFFFF] bg-[#9538E2] font-semibold" onClick={() => navigate('/')}>Go Home</button>
            </div>
        </div>
    );
};

export default Statistics;