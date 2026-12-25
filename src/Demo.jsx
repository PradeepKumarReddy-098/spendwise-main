import LifecycleDemo from "./demo/LifecycleDemo";
import MemoDemo from "./demo/MemoDemo";
import UseMemoDemo from "./demo/UseMemoDemo";

function DemoPage() {
  return (
    <div
      style={{
        padding: "24px",
        display: "grid",
        gap: "16px",
        maxWidth: "600px",
      }}
    >
      <LifecycleDemo />
      <MemoDemo />
      <UseMemoDemo />
    </div>
  );
}

export default DemoPage;
