import { useState, useRef, useCallback } from "react";

export function useFileHandler(maxFiles = 3) {
  const [files, setFiles] = useState<File[]>([]),
    [overLimit, setOverLimit] = useState(false);
  const overLimitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const addFile = useCallback(
    (file: File) =>
      setFiles((prev) => {
        if (prev.some((f) => f.name === file.name)) return prev;
        if (prev.length >= maxFiles) {
          setOverLimit(true);
          clearTimeout(overLimitTimer.current);
          overLimitTimer.current = setTimeout(() => setOverLimit(false), 800);
          return prev;
        }
        return [...prev, file];
      }),
    [maxFiles],
  );

  const removeFile = useCallback((file: File) => setFiles((prev) => prev.filter((x) => x !== file)), []);
  const clearFiles = useCallback(() => setFiles([]), []);

  return { files, overLimit, addFile, removeFile, clearFiles };
}
