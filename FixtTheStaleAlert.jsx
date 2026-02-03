import { useState,useRef,useEffect } from "react";


function App() {
 const[darkMode,setDarkMode]=useState(false);
 
  const darkModeRef=useRef(darkMode);
  useEffect(()=>{
    darkModeRef.current=darkMode;
  },[darkMode]);
  const hnadleStart=()=>{
    setTimeout(()=>{
      alert(`Dark Mode is: ${darkModeRef.current}`);

    },5000);
  };

 
  return (
    <div>
        <input type="checkbox" 
        checked={darkMode}
        onChange={(e=>
          setDarkMode(e.target.checked)
        )} />
        <button onClick={hnadleStart}>Start Timer</button>
    </div>
  );
}

export default App;
