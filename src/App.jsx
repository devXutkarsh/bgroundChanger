import React, { useState } from "react";

function App() {
  const [color, setcolor] = useState("");
  console.log(color);
  return (
    <div
      className="bg-black h-screen w-full text-white flex justify-center items-end"
      style={{ backgroundColor: color }}
    >
      <div className="flex justify-center items-center bg-white w-1/2 mb-10 px-10 py-1 gap-5">
        <button
          className="bg-red-600 py-2 px-5 font-bold"
          onClick={() => setcolor("red")}
        >
          Red
        </button>
        <button
          className="bg-gray-600 py-2 px-5 font-bold"
          onClick={() => setcolor("Gray")}
        >
          Gray
        </button>
        <button
          className="bg-green-600 py-2 px-5 font-bold"
          onClick={() => setcolor("green")}
        >
          green
        </button>
        <button
          className="bg-blue-600 py-2 px-5 font-bold"
          onClick={() => setcolor("Blue")}
        >
          {" "}
          Blue
        </button>
      </div>
    </div>
  );
}

export default App;
