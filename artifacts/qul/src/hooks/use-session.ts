import { useState } from "react";
import { getSessionId } from "@/lib/session";
export function useSessionId() {
  const [id] = useState(() => getSessionId());
  return id;
}
