import { useContext } from "react"
import { SearchKey, Tasks, TasksDispatch } from "../Components/main/TaskContext";
import Task from "../Components/main/Task";
import AnyTask from "../Components/main/AnyTask";

export default function Home() {
  const tasks = useContext(Tasks);
  const search = useContext(SearchKey);

  const todoTasks = tasks.filter(task => task.done == false && task.trashed == false)
  const searchedTasks = todoTasks.filter(task => 
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="Container">
      <h1 className="text-center text-3xl">
        Welcome to the <span className="text-accent">Home</span> page !
      </h1>

      {/* Affichage des taches a faire */}
      <ul className="TaskContainer">
        {
          searchedTasks.length > 0 ?
          searchedTasks.map((task) => (
            <Task key={task.id} task={task} />
          )) :
          <AnyTask />
        }
      </ul>
    </section>
  );
}