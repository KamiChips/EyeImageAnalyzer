import { useRef } from "react";

export default function useImageLoader() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return { fileInputRef, triggerFileInput };
}
