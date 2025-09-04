import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Todo() {
  const [task, setTask] = useState("");
  const [todo, setTodo] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todo];
      updatedTodos[editIndex] = task;
      setTodo(updatedTodos);
      setEditIndex(null);
    } else {
      setTodo([...todo, task]);
    }
    setTask("");
  };

  const handleEdit = (index) => {
    setTask(todo[index]);
    setEditIndex(index);
  };

  const handleDelete = (indexToDelete) => {
    const updatedTodos = todo.filter((_, index) => index !== indexToDelete);
    setTodo(updatedTodos);

    if (editIndex === indexToDelete) {
      setTask("");
      setEditIndex(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-300 to-indigo-300 flex justify-center items-center px-4 py-10 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
        <h2 className="text-center text-2xl font-bold mb-6 text-gray-800 tracking-wide">
          📝 TODO LIST
        </h2>

        {/* Input + Button */}
        <div className="flex gap-3 mb-6">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter your task..."
            type="text"
            className="flex-1 px-4 py-3 text-gray-700 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          />
          <button
            onClick={handleAddOrUpdate}
            className={`px-5 py-3 rounded-xl text-white font-semibold transition-transform transform hover:scale-105 ${
              editIndex !== null
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Task List */}
        <div className="max-h-80 overflow-y-auto space-y-3">
          <AnimatePresence>
            {todo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-center bg-gray-50 px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <span className="text-gray-800 text-lg">{item}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition-transform transform hover:scale-105"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-transform transform hover:scale-105"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default Todo;
