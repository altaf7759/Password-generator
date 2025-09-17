import { useCallback, useEffect, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharacterAllowed, setIsCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (isNumberAllowed) str += "0123456789";
    if (isCharacterAllowed) str += "~`!@#$%^&*()_+={}|<>?/";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, isNumberAllowed, isCharacterAllowed, setPassword]);

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  };

  useEffect(() => {
    passwordGenerator();
  }, [length, isNumberAllowed, isCharacterAllowed, setLength]);

  return (
    <div className="flex flex-col items-center justify-center h-[100vh]">
      <h1 className="text-white text-3xl font-semibold">Password Generator</h1>

      <div className="flex items-center mt-5 w-full justify-center">
        <input
          type="text"
          readOnly
          value={password}
          className="text-gray-500 border-2 border-gray-500 outline-0 rounded-md sm:w-md p-4"
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="bg-gray-500 p-4 rounded-md ml-2 font-semibold text-white"
        >
          Copy
        </button>
      </div>

      <div className="text-white flex flex-col sm:flex-row gap-4 mt-5">
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <span>Length: {length}</span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            value={isNumberAllowed}
            onChange={() => setIsNumberAllowed((prev) => !prev)}
          />
          <span>Numbers</span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            value={isNumberAllowed}
            onChange={() => setIsCharacterAllowed((prev) => !prev)}
          />
          <span>Characters</span>
        </div>
      </div>
    </div>
  );
}

export default App;
