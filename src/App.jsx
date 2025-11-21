import React, { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [note, setNote] = useState(()=>{
    const getedata= localStorage.getItem('note')
    return getedata ? JSON.parse(getedata) : [];
  });
  const [editIndex, setEditIndex] = useState(null); // 👈 to track which note is being edited
  const [selectedNotebut,setSelectedNotebut]=useState(false)


  const data= localStorage.setItem('note', JSON.stringify(note));
    localStorage.getItem(data)

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Edit Mode
    if (editIndex !== null) {
      const updatedNotes = [...note];
      updatedNotes[editIndex] = { title, details };
      setNote(updatedNotes);
      setEditIndex(null);
    }
    // ✅ Add Mode
    else {
      const noteData = { title, details };
      setNote([...note, noteData]);
    }
    // console.log("TITLE OF NOTE:", title);
    // console.log("Details OF NOTE:", details);
    setTitle("");
    setDetails("");
  };

  const handleDelete = (index) => {
    // console.log('delete',index);
    // const deleteTask =[...note]
    // deleteTask.splice(index,1)

    const deleteIndex = note.filter((_, i) => i !== index);
    console.log("delet", index);
    setNote(deleteIndex);
  };
  // Edit added
  const handleEdit = (index) => {
    setSelectedNotebut(true)
    const selectedNote = note[index];
    setTitle(selectedNote.title);
    setDetails(selectedNote.details);
    setEditIndex(index); // 👈 mark this note for editing
  };

  return (
    <div className="h-full min-h-screen lg:flex justify-between bg-black">
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="main lg:w-full sm:w-[85%] w-full"
      >
        <div className="py-10 px-20    text-white">
          <h1 className="font-bold text-3xl mb-4">Add Note</h1>
          <input
            className="p-2 border-2 mb-4 w-full border-white font-semibold text-lg rounded py-3"
            type="text"
            placeholder="Enter Note Heading"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            placeholder="Write Details here"
            className="p-2 mb-4 h-48  w-full border-2 border-white rounded flex"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />


          <button className="bg-gray-950  active:bg-gray-700 active:scale-95 text-lg border-2 font-semibold border-white text-white w-full rounded py-3">
            {selectedNotebut ? "Update Note":"Add Note "}
          </button>
        </div>
      </form>
      <div className="w-full lg:border-l-2 py-10 px-20 text-white border-white">
        <h1 className="font-bold text-3xl mb-4 ">Your Note</h1>
        <div className="flex flex-wrap gap-5 text-black">
          {note.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl h-72 w-48 p-3 flex flex-col justify-between"
            >
              <div>
                <h1 className="font-bold text-xl wrap-break-word leading-tight border-b border-gray-400 pb-2 mb-2">
                  {item.title}
                </h1>
                <p className="text-gray-700 break-words text-base font-medium">
                  {item.details}
                </p>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="font-medium active:scale-95 cursor-pointer w-1/2 py-1 rounded bg-yellow-500 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="font-medium active:scale-95 cursor-pointer w-1/2 py-1 rounded bg-red-500 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
