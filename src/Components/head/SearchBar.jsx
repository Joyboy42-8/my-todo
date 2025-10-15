import { Search } from "lucide-react";
import { useContext } from "react";
import { SearchKey, SearchUpdate, TasksDispatch } from "../main/TaskContext";

export default function SearchBar() {
  const setSearch = useContext(SearchUpdate);
  const search = useContext(SearchKey);

  const handleChange = (e) => {
    setSearch(e.target.value);
  }
  return (
      <input type="search" className="SearchInput" placeholder="Search Task..." value={search} onChange={handleChange} />
  )
}