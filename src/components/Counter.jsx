import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleClickUp = () => {
    setCount(count + 1);
  };
  const handleClickDown = () => {
    setCount(count - 1);
  };
  return (
    <>
      <div>
        <div>
          <p>{count}</p>
        </div>

        <button onClick={handleClickUp}> Increase </button>
        <button onClick={handleClickDown}> Decrease </button>
      </div>
    </>
  );
}
