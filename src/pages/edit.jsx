import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function EditTask({ tasks, setTasks }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const task = tasks.find(t => t.id === parseInt(id));

    const [title, setTitle] = useState(task.title);
    const [detail, setDetail] = useState(task.detail);

    const updateTask = () => {
        setTasks(tasks.map(t =>
            t.id === task.id ? { ...t, title, detail } : t
        ));
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-[#A6A1D6] p-5 text-white flex items-center space-x-4">
                <button onClick={() => navigate("/")} className="text-2xl">←</button>
                <h1 className="text-2xl font-bold">Edit Task</h1>
            </div>

            <div className="p-6 space-y-6">
                <input
                    className="w-full border-b border-gray-400 p-2"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />

                <input
                    className="w-full border-b border-gray-400 p-2"
                    value={detail}
                    onChange={e => setDetail(e.target.value)}
                />

                <div className="flex justify-between">
                    <button
                        onClick={updateTask}
                        className="w-[45%] p-3 bg-[#A6A1D6] text-white rounded-xl shadow"
                    >
                        Update
                    </button>

                    <button
                        onClick={() => navigate("/")}
                        className="w-[45%] p-3 bg-gray-300 text-gray-700 rounded-xl shadow"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
