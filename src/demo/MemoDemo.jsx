import { useState, memo, useCallback } from "react";

const GreetButton = memo(({ name, onGreet }) => {
  console.log("GreetButton drew again");
  return (
    <button className="btn btn-outline" onClick={onGreet}>
      Greet {name}
    </button>
  );
});

function MemoDemo() {
  "use no memo";
  const [count, setCount] = useState(0);

  const handleGreet = useCallback(() => {
    console.log("Hello!");
  }, []);

  return (
    <div className="card">
      <h3>React.memo + useCallback demo</h3>
      <p>Count: {count}</p>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
        +1
      </button>{" "}
      <GreetButton name="Rahul" onGreet={handleGreet} />
    </div>
  );
}

export default MemoDemo;
