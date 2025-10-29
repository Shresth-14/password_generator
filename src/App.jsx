import { useCallback, useEffect, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberallowed, setNumberallowed] = useState(false);
  const [charachterallowed, setCharachterallowed] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberallowed) str += "123456789";
    if (charachterallowed) str += "!@#$^&*_+-";

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberallowed, charachterallowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberallowed, charachterallowed, generatePassword]);

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    alert("Password copied!");
  };

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 bg-black text-orange-500">
        <h1 className="text-white text-center text-2xl font-semibold my-3">
          Password Generator
        </h1>

        {/* Password + Copy button */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-3 text-gray-200 bg-gray-700 placeholder-gray-400"
            readOnly
            placeholder="Password"
          />
          <button
            onClick={copyToClipboard}
            className="outline-none bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 shrink-0 transition-colors"
          >
            Copy
          </button>
        </div>

        {/* Range slider */}
        <div className="flex items-center justify-between mb-4">
          <label htmlFor="length" className="text-white">
            Length: {length}
          </label>
          <input
            type="range"
            id="length"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer w-2/3"
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        {/* Checkboxes */}
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={numberallowed}
            onChange={() => setNumberallowed((prev) => !prev)}
            id="number"
          />
          <label htmlFor="number">Include Numbers</label>
        </div>

        <div className="flex items-center gap-x-1 mt-2">
          <input
            type="checkbox"
            checked={charachterallowed}
            onChange={() => setCharachterallowed((prev) => !prev)}
            id="charachter"
          />
          <label htmlFor="charachter">Include Symbols</label>
        </div>
      </div>
    </>
  );
}

export default App;
