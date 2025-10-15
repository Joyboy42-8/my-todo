import { RecycleIcon, Trash2 } from "lucide-react";
import { useContext } from "react";
import { TasksDispatch } from "./TaskContext";
import { toast } from "react-toastify";

export default function TrashedTask({task}) {
    const dispatch = useContext(TasksDispatch);

    const handleDestroy = (id) => {
        toast.error("Task deleted forever !")
        dispatch({
            type: "DESTROY",
            id: id,
        });
    }

    const handleRecycle = (id) => {
        toast.info("Task recycled !")
        dispatch({
            type: "RECYCLE",
            id: id
        });
    }

    return (
        <article className="Task">
            <p className="TaskTitle">{task.title}</p>
            <div className="TaskActions">
                <button className="RecycleBtn" onClick={() => handleRecycle(task.id)}>
                    <RecycleIcon size={16} />
                </button>
                <button className="DeleteBtn" onClick={() => handleDestroy(task.id)}>
                    <Trash2 size={16} />
                </button>
            </div>
        </article>
    )
}