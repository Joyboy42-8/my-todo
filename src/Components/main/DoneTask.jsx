import { RecycleIcon, RefreshCcwDot, Trash2 } from "lucide-react";
import { useContext } from "react";
import { TasksDispatch } from "./TaskContext";
import { toast } from "react-toastify";

export default function DoneTask({task}) {
    const dispatch = useContext(TasksDispatch);

    const handleDestroy = (id) => {
        toast.error("Task deleted 🤨");
        dispatch({
            type: "DESTROY",
            id: id,
        });
    }

    const handleRedo = (id) => {
        toast.info("Task recycled 🤨");
        dispatch({
            type: "REDO",
            id: id
        });
    }

    return (
        <article className="Task">
            <p className="TaskTitle">{task.title}</p>
            <div className="TaskActions">
                <button className="RedoBtn" onClick={() => handleRedo(task.id)}>
                    <RefreshCcwDot size={16} />
                </button>
                <button className="DeleteBtn" onClick={() => handleDestroy(task.id)}>
                    <Trash2 size={16} />
                </button>
            </div>
        </article>
    )
}