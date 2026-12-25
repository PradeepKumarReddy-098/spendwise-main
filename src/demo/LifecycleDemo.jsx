import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  // Runs once when Timer appears (mount), cleanup runs when it is removed (unmount)
  useEffect(() => {
    console.log("Timer MOUNTED (appeared on the screen)");
    const intervalId = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => {
      console.log("Timer UNMOUNTED (removed from the screen)");
      clearInterval(intervalId);
    };
  }, []);

  // Runs after every change of seconds (update)
  useEffect(() => {
    console.log("Timer UPDATED, seconds =", seconds);
  }, [seconds]);

  return <p>Seconds: {seconds}</p>;
}

function LifecycleDemo() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="card">
      <h3>Lifecycle demo</h3>
      <button
        className="btn btn-primary"
        onClick={() => setShowTimer(!showTimer)}
      >
        {showTimer ? "Hide timer" : "Show timer"}
      </button>
      {showTimer && <Timer />}
    </div>
  );
}

export default LifecycleDemo;
