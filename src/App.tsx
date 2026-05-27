import Counter from "./Components/Counter";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-500 mb-8">
        This is Counter
      </h1>

      <Counter />
      <Counter />
      <Counter />
    </div>
    
   
  );
}

export default App;