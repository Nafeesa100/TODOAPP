import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddTask({ tasks, setTasks }) {
    const [title, setTitle] = useState("");
    const [detail, setDetail] = useState("");

    const nav = useNavigate();

    const save = () => {
        if (!title) return alert("Title required");

        setTasks([
            ...tasks,
            { id: Date.now(), title, detail, completed: false }
        ]);
        nav("/");
    };

    return (
        <div>
            <div className="bg-[#A6A1D6] p-5 text-white flex items-center gap-4">
                <button onClick={() => nav("/")} className="text-2xl">←</button>
                <h1 className="text-xl font-bold">Add Task</h1>
            </div>

            <div className="p-5 space-y-6">
                <input
                    placeholder="Title"
                    className="w-full p-2 border-b"
                    onChange={e => setTitle(e.target.value)}
                />

                <input
                    placeholder="Detail"
                    className="w-full p-2 border-b"
                    onChange={e => setDetail(e.target.value)}
                />

                <button
                    onClick={save}
                    className="w-full bg-[#A6A1D6] p-3 text-white rounded-xl"
                >
                    Add
                </button>
            </div>
        </div>
    );
}
