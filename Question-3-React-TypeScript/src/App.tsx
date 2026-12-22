import { useState, type FormEvent, type ChangeEvent } from "react";
import TaskList from "./components/TaskList";
import type { Task } from "./types";

const startingTasks: Task[] = [
  { id: 1, title: "Complete assignment", completed: false },
  { id: 2, title: "Revise React and TypeScript", completed: true },
  { id: 3, title: "Prepare for examination", completed: false },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(startingTasks);
  const [newTask, setNewTask] = useState<string>("");

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setNewTask(event.target.value);
  };

  const handleAddTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTask.trim();
    if (title === "") return;

    const task: Task = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks((previousTasks) => [...previousTasks, task]);
    setNewTask("");
  };

  const handleToggleTask = (id: number) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: number) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="app-shell">
      <section className="tracker-card">
        <header className="app-header">
          <div className="app-logo">✓</div>
          <div>
            <p className="small-label">STUDENTHUB</p>
            <h1>Task Tracker</h1>
          </div>
        </header>

        <p className="intro">Organise your work and keep moving towards your goals.</p>

        <form className="add-form" onSubmit={handleAddTask}>
          <label className="sr-only" htmlFor="task-input">New task</label>
          <input
            id="task-input"
            type="text"
            value={newTask}
            onChange={handleInputChange}
            placeholder="Add a new task..."
          />
          <button type="submit">Add Task</button>
        </form>

        <div className="progress-row">
          <strong>Your tasks</strong>
          <span>{completedCount} of {tasks.length} completed</span>
        </div>

        <TaskList tasks={tasks} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
        <p className="footer-note">Small steps make big progress.</p>
      </section>
    </main>
  );
}

export default App;
