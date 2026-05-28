import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");

  // FETCH TASKS
  const fetchTasks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: token
          }
        }
      );

      setTasks(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // ADD TASK
  const addTask = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title,
          description
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      setTitle("");
      setDescription("");

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  // DELETE TASK
  const deleteTask = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        {
          headers: {
            Authorization: token
          }
        }
      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  // COMPLETE TASK
  const completeTask = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        {
          status: "Completed"
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchTasks();

  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  );

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  );

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Dashboard
      </h1>

      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-2xl font-semibold">
            Total Tasks
          </h2>

          <p className="text-4xl mt-4">
            {tasks.length}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-2xl font-semibold">
            Completed
          </h2>

          <p className="text-4xl mt-4">
            {completedTasks.length}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-2xl font-semibold">
            Pending
          </h2>

          <p className="text-4xl mt-4">
            {pendingTasks.length}
          </p>

        </div>

      </div>

      {/* ADD TASK FORM */}

      <form
        onSubmit={addTask}
        className="bg-zinc-900 p-6 rounded-2xl mb-10 space-y-4"
      >

        <input
          type="text"
          placeholder="Task Title"
          className="w-full p-4 rounded-xl bg-zinc-800"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          className="w-full p-4 rounded-xl bg-zinc-800"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
        >

          Add Task

        </button>

      </form>

      {/* TASKS */}

      <div className="grid md:grid-cols-2 gap-6">

        {tasks.map((task) => (

          <div
            key={task._id}
            className="bg-zinc-900 p-6 rounded-2xl"
          >

            <h2 className="text-2xl font-bold">
              {task.title}
            </h2>

            <p className="text-gray-400 mt-3">
              {task.description}
            </p>

            <p className="mt-4">
              Status:
              <span className="ml-2 font-semibold">
                {task.status}
              </span>
            </p>

            <div className="flex gap-4 mt-6">

              <button
                onClick={() => completeTask(task._id)}
                className="bg-green-500 px-4 py-2 rounded-xl"
              >
                Complete
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-500 px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Dashboard;