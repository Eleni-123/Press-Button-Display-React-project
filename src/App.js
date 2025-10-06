import "./App.css";
import React, { useState } from "react";
import Posts from "./Posts";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <p>
          Press the button below and I'll tell you how many times you pressed
          it!
        </p>
      </header>
      <main className="bg-blue-100">
        <button
          onClick={async () => {
            setCount((precount) => precount + 1);
          }}
        >
          Press me
        </button>
        {count === 0 ? (
          <p>You haven't pressed the button yet!</p>
        ) : (
          <p>
            {" "}
            You have pressed the button {count} {count === 1 ? "time" : "times"}
            !
          </p>
        )}
      </main>

      <Posts />
    </div>
  );
}

export default App;
