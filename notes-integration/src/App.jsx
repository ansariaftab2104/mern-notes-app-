import React, { useState } from "react";
import axios from 'axios'

const App = () => {
  // Here we are using Two way bindding ->
  const [formValue, setFormValue] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormValue((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Api call ->
    // 2. function promise return karega isliye isme async await do
    // 3. data bhejo -> formValue
    // 4. itna karege ko network error aayega or aayega CORS error per apne ko payload main values mil jayegi
    // 5. minLength 10
    const res = await axios.post("http://localhost:3000/notes/create", formValue)
    console.log(formValue);

    setFormValue({
      title: "",
      description: "",
    });
  };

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
        </div>

        {/* Notes List */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-5">Your Notes</h2>

          <div className="space-y-4">
            {/* Note 1 */}
            <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Learning React</h3>

              <p className="text-zinc-400 mb-4">
                Today I learned about useState, components, props and event
                handling in React.
              </p>

              <div className="flex gap-3">
                <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-md text-sm font-medium">
                  Update
                </button>

                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>

            {/* Note 2 */}
            <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">
                Backend Development
              </h3>

              <p className="text-zinc-400 mb-4">
                Learning Node.js, Express.js, MongoDB and REST APIs for backend
                development.
              </p>

              <div className="flex gap-3">
                <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-md text-sm font-medium">
                  Update
                </button>

                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
