import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Press the button below and I'll tell you how many times you pressed
          it!
        </p>
      </header>
      <main className="bg-pink-400">
        <button>Press me</button>
        <p className="text-pink-300">You have pressed the button times!</p>
      </main>
    </div>
  );
}

export default App;
