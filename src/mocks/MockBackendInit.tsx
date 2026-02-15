"use client";

import { useEffect } from "react";
import { installMockBackend } from "./mockBackend";

export default function MockBackendInit() {
  installMockBackend();

  useEffect(() => {
    // Always enable for now (static-only mode)
    installMockBackend();
  }, []);

  return null;
}
