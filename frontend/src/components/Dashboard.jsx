import Navbar from "./Navbar";
import TodoList from "./TodoList";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-5 d-flex justify-content-center">
        <div style={{ width: "900px" }}>
          <TodoList />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
