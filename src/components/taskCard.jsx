import { FaEdit, FaTrash, FaCheck } from "react-icons/fa";

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
            <div>
                <h2 className="text-lg font-semibold text-[#5F5AA2]">{task.title}</h2>
                <p className="text-gray-500 text-sm">{task.detail}</p>
            </div>

            <div className="flex gap-4 text-[#A6A1D6]">
                {onToggle && (
                    <button onClick={onToggle}><FaCheck /></button>
                )}
                {onEdit && (
                    <button onClick={onEdit}><FaEdit /></button>
                )}
                {onDelete && (
                    <button onClick={onDelete}><FaTrash /></button>
                )}
            </div>
        </div>
    );
}
