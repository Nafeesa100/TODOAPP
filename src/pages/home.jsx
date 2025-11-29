import { Link, useNavigate } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import Navbar from "../components/Navbar";

export default function Home({ tasks, setTasks }) {
    const navigate = useNavigate();

    const update = (id, type) => {
        if (type === "delete")
            return setTasks(tasks.filter(t => t.id !== id));

        if (type === "toggle")
            return setTasks(tasks.map(t =>
                t.id === id ? { ...t, completed: !t.completed } : t
            ));
    };

    return (
        <div>
            <Navbar />

            <div className="p-4">
                {/* Tabs */}
                <div className="bg-white p-3 rounded-xl shadow flex justify-around mb-4">
                    <p className="text-[#5F5AA2] font-semibold">All</p>
                    <Link to="/completed" className="text-gray-500">Completed ✓</Link>
                </div>

                {/* Tasks */}
                <div className="space-y-3">
                    {tasks.filter(t => !t.completed).map(t => (
                        <TaskCard
                            key={t.id}
                            task={t}
                            onEdit={() => navigate(`/edit/${t.id}`)}
                            onToggle={() => update(t.id, "toggle")}
                            onDelete={() => update(t.id, "delete")}
                        />
                    ))}
                </div>

                {/* Add Button */}
                <Link
                    to="/add"
                    className="fixed bottom-8 right-8 bg-[#A6A1D6] text-white text-3xl w-16 h-16 flex items-center justify-center rounded-full shadow"
                >
                    +
                </Link>
            </div>
        </div>
    );
}
