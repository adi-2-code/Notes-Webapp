import { useState } from "react";
import './App.css' 

function Home() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  function addNote() {
    
    setNotes([...notes, text]);
    setText("")
  }

  return (
    <div>
      <h1>NOTES APP</h1>

      <input
        type="text"
        placeholder="Write up..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <br />

      <button onClick={addNote}>
        Add Note
      </button>
      {notes.map((n,i) => (
        <div key={i}>
          <p>{n}
        </p>
        <button onClick={()=>
        {
          setNotes(notes.filter((_,index)=>index !==i));
        }
        }>
          delete 
        </button>
        </div>
      ))}
    </div>
  );
}

export default Home;