import React from "react";


const NotesCard = ({ notes, deleteNotes }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
      <h2 className="text-xl font-semibold mb-5">Your Notes</h2>

      <div className="space-y-4">
        <div className="bg-zinc-800 border border-zinc-700 p-5 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">{notes.title}</h3>

          <p className="text-zinc-400 mb-4">{notes.description}</p>

          <div className="flex gap-3">
            <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-md text-sm font-medium">
              Update
            </button>
            
            
            <button onClick={()=>deleteNotes(notes._id)}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesCard;
