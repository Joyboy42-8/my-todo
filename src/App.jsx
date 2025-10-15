import { Route, Routes } from "react-router-dom";
import { useEffect, useReducer, useState } from "react";
import { SearchKey, SearchUpdate, Tasks, TasksDispatch, tasksReducer } from "../src/Components/main/TaskContext"
import Home from "./Pages/Home";
import Trash from "./Pages/Trash";
import All from "./Components/All";
import Main from "./Components/main/Main";
import Header from "./Components/head/Header";
import Footer from "./Components/foot/Footer";
import Done from "./Pages/Done";
import Dashboard from "./Pages/Dashboard";

export default function TaskApp() {
  const [search, setSearch] = useState("");

  // On recupere les taches stockees dans le localStorage
  const storedTasks = () => {
    try {
      const saved = localStorage.getItem("tasks")
      return saved ? JSON.parse(saved) : [];
    } catch(e) {
      console.log(e)
    }
  }
  // On Cree notre reducer
  const [tasks, dispatch] = useReducer(
    tasksReducer, [], storedTasks
  );

  // On met a jour le localStorage chaque fois que tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks])

  return(
    // On fournit aux composants enfants les tasks et le dispatch
    <SearchKey value={search}>
      <SearchUpdate value={setSearch}>
        <Tasks.Provider value={tasks}>
          <TasksDispatch.Provider value={dispatch}>
            <All>
              <Header /> {/* Composant Header */}
              <Main> {/* Composant contenu principal selon les pages */}
                {/* Les routes de notre appli avec react-router-dom */}
                <Routes>
                  <Route path="/" element={ <Dashboard /> } />
                  <Route path="/todo" element={ <Home /> } />
                  <Route path="/trash" element={ <Trash /> } />
                  <Route path="/done" element={ <Done /> } />
                </Routes>
              </Main>
              <Footer /> {/* Composant Footer */}
            </All>
          </TasksDispatch.Provider>
        </Tasks.Provider>
      </SearchUpdate>
    </SearchKey>
  );
}