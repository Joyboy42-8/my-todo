import { useContext } from "react"
import { SearchKey, Tasks } from "../Components/main/TaskContext"
import DoneTask from "../Components/main/DoneTask";
import AnyTask from "../Components/main/AnyTask";

export default function Done() {
    const tasks = useContext(Tasks);
    const search = useContext(SearchKey);

    const doneTasks = tasks.filter(task => task.done == true);
    const searchedTasks = doneTasks.filter(task => 
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <section className="Container">
      <h1 className="text-center text-3xl">
        There is the <span className="text-info">Finished</span> Tasks !
      </h1>
      {/* Affichage des taches terminees */}
        <ul className="TaskContainer">
            {
              searchedTasks.length > 0 ?
              searchedTasks.map((task) => (
              <DoneTask key={task.id} task={task} />
              )) :
              <AnyTask />
            }
        </ul>
    </section>
  )
}