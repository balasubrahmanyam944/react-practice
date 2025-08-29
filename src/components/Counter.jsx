import { useState } from "react";

export default function () {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>
        -
      </button>
      {count}
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}
