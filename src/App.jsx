
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [modal, setModal] = useState(false);

  return (
    <div className="container">

      <div className="counter">
        <h1>{count}</h1>

        <button onClick={() => setCount(count + 1)}>
          +
        </button>

        <button onClick={() => setCount(count - 1)}>
          -
        </button>
      </div>
      
       {!modal && (
        <button
          className="open-btn"
          onClick={() => setModal(true)}
        >
          Modal ochish
        </button>
      )}

    
      {modal && (
        <div className="modal">
          <button
            className="close-btn"onClick={() => setModal(false)} >
            X
          </button>

          <h2>Lorem ipsum dolor sit.</h2>
        </div>
      )}

    </div>
  );
}

export default App;
