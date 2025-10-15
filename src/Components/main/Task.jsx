import { PenBoxIcon, Trash2 } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { TasksDispatch } from "./TaskContext";
import { toast } from "react-toastify";

export default function Task({task}) {
    const [edit, setEdit] = useState(false);
    const [newValue, setNewValue] = useState("");
    const [checked, setChecked] = useState(false);
    const dispatch = useContext(TasksDispatch);

    const handleDelete = (id) => {
        toast.error("Task deleted 🤨");
        dispatch({
            type: "DELETE",
            id: id,
        });
    }

    const handleShowEdit = () => {
        setEdit(true);
    }

    const handleValueChange = (e) => {
        setNewValue(e.target.value);
    }

    const handleUpdate = (id, e) => {
        if (newValue.trim() === "") return;
        toast.info("Task updated 👍");
        e.preventDefault();
        dispatch({
            type: "UPDATE",
            id: id,
            newValue: newValue
        });
        setEdit(false);
    }

    const handleChecked = (id) => {
        setChecked(true);
        toast.success("Task finished ❤💯 !");
        dispatch({
            type: "CHECK",
            id: id
        })
    }

    // On donne a newValue la valeur du task a modifier si le formEdit est affiché
    useEffect(() => {
        edit && setNewValue(task.title);
    }, [edit, task]);

    return (
        <article className={`${!edit ? "Task" : "TaskEdit"}`}>
            {edit ? 
                <EditForm task={task} value={newValue} onUpdate={handleUpdate} onValueChange={handleValueChange} /> :
                <>
                    <input type="checkbox" className="TaskCheck" checked={checked} onChange={() => handleChecked(task.id)} />
                    <p className="TaskTitle">{task.title}</p>
                    <div className="TaskActions">
                        <button className="EditBtn" onClick={handleShowEdit}>
                            <PenBoxIcon size={16} />
                        </button>
                        <button className="DeleteBtn" onClick={() => handleDelete(task.id)}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                </>
            }
        </article>
    )
}

const EditForm = ({ task, value, onValueChange, onUpdate }) => {
    return(
        <form className="EditForm" onSubmit={(e) => onUpdate(task.id, e)}>
            <input type="text" className="Input" value={value} onChange={onValueChange} />
            <button type="submit" className="EditBtn">
                Modifier
            </button>
        </form>
    );
}