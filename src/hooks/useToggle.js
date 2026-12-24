import { useState } from "react";

export function useToggle() {
  const [value, setValue] = useState(true);

  function toggle() {
    setValue(!value);
  }

  return [value, toggle];
}
