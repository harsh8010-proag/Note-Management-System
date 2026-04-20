import { useEffect, useState } from "react";
import 'remixicon/fonts/remixicon.css';



function Note() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState([]);
  const [fieldAvailable, setFieldAvailable] = useState(true);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/notes`);
        const data = await res.json();
        setNotes(data);
      } catch (err) {
        console.log(err)
      }finally{
        setLoading(false);
      }
    };

    fetchNotes();


  }, []);

    
  const submithandler = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFieldAvailable(false)
      return;
    }
    try {

      if (editId) {
         
        const response = await fetch(`${API_URL}/notes/${editId}`, {
          method: 'put',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ title, description })
        });

        const updatedNote = await response.json();

        setNotes(
          prev => prev.map(note =>
            note._id === editId ? updatedNote : note
          )
        );

        
        setEditId(null);

      } else {
        const response = await fetch(`${API_URL}/notes`, {
          method: 'POST',
          headers: {
            'content-Type': 'application/json'
          },
          body: JSON.stringify({ title, description })
        });
        const data = await response.json();
        setNotes(n => [...n, data.note]);
      }


      setTitle("");
      setDescription("");
      setFieldAvailable(true);

    } catch (err) {
      console.log(err);
    }

  }

  const handleEdit = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note._id);
    setFieldAvailable(true)
  }
  const handletitle = (e) => {
    setTitle(e.target.value);
    setFieldAvailable(true)
  }

  const handleDescription = (e) => {
    setDescription(e.target.value);
    setFieldAvailable(true)
  }

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/notes/${id}`, {
      method: "DELETE"
    });

    setNotes(notes.filter(note => note._id !== id));
  }

  const handleBack = () => {
    setEditId(null);
    setTitle("");
    setDescription("");

  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen text-white">
      <i className="ri-loader-4-line animate-spin text-4xl"></i>
      <p className="ml-2">Loading notes...</p>
    </div>
  );
}

  return (
    <div className="p-5 h-[full] text-white bg-zinc-800">
      <h1 className="text-lg m-2 text-center ">NOTES</h1>
      <form onSubmit={(e) => submithandler(e)}>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <p>title</p>

          </div>
          <input
            onChange={(e) => { handletitle(e) }}
            value={title}
            className="border-2 p-2 border-zinc-400 outline-none rounded-lg"
            type="text"
            placeholder="title" />
          <p>description</p>
          <textarea
            value={description}
            onChange={(e) => { handleDescription(e) }}
            className="h-[25%] border-2 p-2 resize-none outline-none rounded-lg border-zinc-400"
            type="description" placeholder="description" />
        </div>
        <div>
          {
            !fieldAvailable && (

              <p className="text-red-500 text-sm">
                Title and description both are required.
              </p>
            )

          }

          {editId && (
            <p className="text-sm text-zinc-400"><p>Updating note (ID: {editId.slice(-3)})</p></p>
          )}
        </div>
        <button
          type="submit"
          className="p-2 bg-blue-600 mt-4 rounded-lg cursor-pointer">{editId ? "Update note" : "Add note"}</button>
        {editId && (
          <button
            onClick={handleBack}
            className="cursor-pointer mx-2 bg-blue-500/20 border-1 border-blue-500 p-1 rounded-md hover:bg-blue-500/40 duration-300 group">
            <i class="ri-arrow-go-back-line text-blue-500 hover:text-blue-400"></i></button>
        )}


      </form>
      <ul className="flex gap-5 flex-wrap p-2 mt-4">
        {notes.map((note, idx) =>
          <li
            key={note._id}
            className="rounded-lg border-2 p-2 border-zinc-400 w-[400px]">
            <h1 className="text-xl text-center">{note.title}</h1>
            <p>{note.description}</p>
            <div className="flex justify-end items-end gap-2 pt-2">
              <p className="text-xs text-zinc-400">Note ID:{" "}<span className="text-zinc-300">{note._id.slice(-3)}</span></p>
              <div>
                <p className="text-xs text-zinc-400">
                  Created: {formatDate(note.createdAt)}
                </p>
                 
              </div>
              <button
                onClick={() => handleEdit(note)}
                className="bg-cyan-500/20 cursor-pointer  border-1 border-cyan-500 p-1 rounded-md hover:bg-cyan-500/40 duration-300 group"><i className="ri-pencil-fill text-cyan-500 hover:text-cyan-400"></i></button>
              <button
                onClick={() => handleDelete(note._id)}
                className="bg-red-500/20  cursor-pointer border-1 border-red-500 p-1 rounded-md hover:bg-red-500/40 duration-300 group">
                <i className="ri-delete-bin-6-line text-red-500 group-hover:text-red-400 "></i></button>
            </div>
          </li>
        )}
      </ul>
    </div>
  )
}

export default Note;