import Navbar from "./Navbar";
import TodoList from "./Todolist";
import Profile from "./Profile";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Profile />
        <hr />
        <TodoList />
      </div>
    </>
  );
};

export default Dashboard;
