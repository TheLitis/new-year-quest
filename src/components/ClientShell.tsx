"use client";

import { PreferencesProvider } from "@/components/PreferencesProvider";
import { ProgressProvider } from "@/components/ProgressProvider";
import { SnowCanvas } from "@/components/SnowCanvas";

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <PreferencesProvider>
      <ProgressProvider>
        <SnowCanvas />
        {children}
      </ProgressProvider>
    </PreferencesProvider>
  );
}
