import React from "react";

const App = () => {
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [notes, setNotes] = React.useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    // Logic to add note will go here
    const copyNotes = [...notes];
    copyNotes.push({ title, content });
    setNotes(copyNotes);
    setTitle("");
    setContent("");
  };

  const deleteHandler = (index) => {
    const copyNotes = [...notes];
    copyNotes.splice(index, 1);
    setNotes(copyNotes);
  };
  return (
    <div className="h-screen bg-black text-white px-5 py-2 flex flex-col">
      <div className="h-1/2 flex flex-col justify-center items-center"> 
      <h1 className="text-bold text-6xl mb-5">Notes App</h1>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="max-w-md mx-auto mb-5"
      >
        <input
          type="text"
          placeholder="Title"
          className="border-2 border-gray-300 rounded-md p-2 w-full mb-4 bg-gray-800 text-white"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Take a note..."
          className="border-2 border-gray-300 rounded-md p-2 w-full mb-4 bg-gray-800 text-white"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white w-full active:scale-95 px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer"
        >
          Add Note
        </button>
      </form>
      </div>
      <div className="h-1/2 overflow-y-auto bg-gray-800 rounded-md flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold mb-4">Your Notes</h1>
        <div className="flex flex-wrap gap-8 rounded-md pl-5 overflow-auto">
          {notes.map((note, index) => (
            <div key={index} className="h-80 w-56 bg-cover bg-[url('https://marketplace.canva.com/EAFy0Dt_K-k/1/0/1131w/canva-beige-and-white-paper-notes-document-gOyPWxb9UyI.jpg')] flex flex-col gap-2 flex-wrap border-2 border-gray-300 rounded-md p-6 shrink">
              <h2 className="text-4xl font-bold text-zinc-900 mt-8 ">{note.title}</h2>
              <p className="text-gray-950">{note.content}</p>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 active:scale-95 mt-auto"
                onClick={() => deleteHandler(index)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
