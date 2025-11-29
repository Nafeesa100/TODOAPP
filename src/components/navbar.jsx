import { Link, useLocation } from "react-router-dom";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Navbar() {
    const location = useLocation();

    return (
        <div className="w-full bg-[#A6A1D6] p-5 text-white flex justify-between items-center shadow-md">
            <h1 className="text-2xl font-bold tracking-wide">TODO APP</h1>

            {location.pathname === "/" && (
                <FaRegCalendarAlt size={25} className="text-white" />
            )}
        </div>
    );
}
