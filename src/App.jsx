import { useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editIdx, setEditIdx] = useState(null);
  const [editVal, setEditVal] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, newTask]);
    setNewTask('');
  };

  return (
    <div>
      <h2>لیست فعالیت‌ها</h2>

      <input
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
        placeholder="فعالیت جدید..."
      />
      <button onClick={addTask}>افزودن</button>

      <ul>
        {tasks.map((task, i) =>
          editIdx === i ? (
            <li key={i}>
              <input
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
              />
              <button onClick={() => {
                const updated = [...tasks];
                updated[i] = editVal;
                setTasks(updated);
                setEditIdx(null);
              }}>
                ذخیره
              </button>
            </li>
          ) : (
            <li key={i}>
              {task}
              <button onClick={() => {
                setTasks(tasks.filter((_, idx) => idx !== i));
              }}>
                حذف
              </button>
              <button onClick={() => {
                setEditIdx(i);
                setEditVal(task);
              }}>
                ویرایش
              </button>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
