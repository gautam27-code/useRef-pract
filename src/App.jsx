import { useEffect, useRef } from 'react'

import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);

  useEffect(() => {
    console.log("Page Rerendered");
  })

  function handleClick1(){
    ref1.current.style.backgroundColor = "lightblue";
    ref2.current.style.backgroundColor = "";
    ref3.current.style.backgroundColor = "";
  }

  function handleClick2(){
    ref1.current.style.backgroundColor = "";
    ref2.current.style.backgroundColor = "lightblue";
    ref3.current.style.backgroundColor = "";
  }

  function handleClick3(){
    ref1.current.style.backgroundColor = "";
    ref2.current.style.backgroundColor = "";
    ref3.current.style.backgroundColor = "lightblue";  
  }

  return (
    <>
      <button onClick={handleClick1}>Button1</button>
      <input ref={ref1} />

      <button onClick={handleClick2}>Button2</button>
      <input ref={ref2} />

      <button onClick={handleClick3}>Button3</button>
      <input ref={ref3} />
    </>
  )
}

export default App
