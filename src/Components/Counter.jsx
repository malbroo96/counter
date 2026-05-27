import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 w-80 text-center">
      <h1 className="text-5xl font-bold text-blue-600 mb-6">
        {count}
      </h1>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-2 rounded-lg transition"
        >
          +
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold px-5 py-2 rounded-lg transition"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-2 rounded-lg transition"
        >
          -
        </button>
      </div>
    </div>
  );
}

export default Counter;