import { useState } from "react";

export default function useCropMode() {
  const [isCropMode, setIsCropMode] = useState(false);
  return { isCropMode, setIsCropMode };
}
