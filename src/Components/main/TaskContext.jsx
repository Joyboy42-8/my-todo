import { createContext } from "react";

// On cree nos contextes
export const Tasks = createContext(null);
export const TasksDispatch = createContext(null);
export const SearchKey = createContext(null);
export const SearchUpdate = createContext(null);

// On gere la logique de notre reducer
export function tasksReducer(state, action) {
    switch (action.type) {
        case "CREATE": {
            return [
                {
                    id: Date.now(),
                    title: action.title,
                    done: false,
                    trashed: false
                },
                ...state,
            ]
        }
        case "UPDATE": {
            return state.map(task => task.id == action.id 
                ? {...task, title: action.newValue.trim()}
                : task
            )
        }
        case "CHECK": {
            return state.map(task => task.id == action.id
                ? {...task, done: true} 
                : task);
        }
        case "DELETE": {
            return state.map(task => task.id == action.id 
                ? {...task, trashed: true} 
                : task
            )
        }
        case "RECYCLE": {
            return state.map(task => task.id == action.id 
                ? {...task, trashed: false}
                : task
            )
        }
        case "REDO": {
            return state.map(task => task.id == action.id
                ? {...task, done: false}
                : task
            )
        }
        case "DESTROY": {
            return state.filter(task => task.id != action.id)
        }
        default:
            return state;
    }
}