import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import NotesCard from "./components/NotesCard";

const App = () => {
  // Here we are using Two way bindding ->
  const [formValue, setFormValue] = useState({
    title: "",
    description: "",
  });

  const [viewAllNotes, setViewAllNotes] = useState([]);

  const handleChange = (e) => {
    setFormValue((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getAllNotes = async () => {
    try {
      const res = await axios.get("http://localhost:3000/notes/allNotes");
      console.log(res);

      setViewAllNotes(res.data.data);
    } catch (error) {
      console.log("Error in view all notes api", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:3000/notes/create",
      formValue,
    );
    console.log(formValue);

    setFormValue({
      title: "",
      description: "",
    });
    getAllNotes();
  };

  // 1.
  const deleteNotes = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3000/notes/${id}`);
      getAllNotes(); // 2.
    } catch (error) {
      console.log("Error in delete notes", error);
    }
  };

  useEffect(() => {
    getAllNotes();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Notes App</h1>

        {/* Create Note Form */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl mb-8">
          <h2 className="text-xl font-semibold mb-5">Create New Note</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              onChange={handleChange}
              name="title"
              value={formValue.title}
              type="text"
              placeholder="Enter note title"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white placeholder-zinc-500 outline-none focus:border-blue-500"
            />

            <textarea
              onChange={handleChange}
              name="description"
              value={formValue.description}
              minLength={10}
              rows="4"
              placeholder="Write your note description..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white placeholder-zinc-500 outline-none focus:border-blue-500 resize-none"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Submit
            </button>
          </form>

          <div className="flex flex-col gap-10 mt-5">
            {viewAllNotes.map((val) => (
              <NotesCard key={val._id} notes={val} deleteNotes={deleteNotes} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
