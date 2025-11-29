import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";

export default function Completed({ tasks }) {
    const done = tasks.filter(t => t.completed);

    return (
        <div className="min-h-screen">
            <div className="bg-[#A6A1D6] p-5 text-white flex justify-between items-center">
                <Link to="/" className="text-2xl">←</Link>
                <h1 className="text-xl font-bold">Completed</h1>
                <span></span>
            </div>

            <div className="p-5 space-y-4">
                {done.length > 0 ? (
                    done.map(t => <TaskCard key={t.id} task={t} />)
                ) : (
                    <p className="text-center text-gray-500">No completed tasks</p>
                )}
            </div>
        </div>
    );
}
