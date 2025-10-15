import { useState, useContext } from "react"
import { toast } from "react-toastify";
import { TasksDispatch } from "../Components/main/TaskContext";


export default function Dashboard() {
  const [input, setInput] = useState("");
  const dispatch = useContext(TasksDispatch);

  const handleChange = (e) => {
    setInput(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "")
      return toast.error(
        "This field cannot be empty !"
      );
    dispatch({
      type: "CREATE",
      title: input,
    });
    setInput("");
    toast.success("Tache created succesfully 👍");
  };
  return (
    <section className="Container">
      <h1 className="text-center text-2xl">Dashboard</h1>
            <form
        onSubmit={handleSubmit}
        className="AddForm"
      >
        <input
          type="text"
          className="Input"
          placeholder="Add Task..."
          value={input}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="SubmitBtn"
        >
          Ajouter
        </button>
      </form>
    </section>
  )
}