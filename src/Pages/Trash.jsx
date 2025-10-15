import { useContext } from "react";
import { SearchKey, Tasks, TasksDispatch } from "../Components/main/TaskContext";
import TrashedTask from "../Components/main/TrashedTask";
import AnyTask from "../Components/main/AnyTask";

export default function Trash() {
  const tasks = useContext(Tasks);
  const search = useContext(SearchKey);

  const trashedTasks = tasks.filter(task => task.trashed == true);
  const searchedTasks = trashedTasks.filter(task => 
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="Container">
      <h1 className="text-center text-3xl">
        You are on the <span className="text-error">Trash</span> !
      </h1>
      {/* Affichage des taches du corbeille */}
      <ul className="TaskContainer">
        {
          searchedTasks.length > 0 ? 
          searchedTasks.map(task => <TrashedTask key={task.id} task={task} />)
          : <AnyTask />
        }
      </ul>
    </section>
  )
}
