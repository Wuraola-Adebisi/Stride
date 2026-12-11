import type { Metadata } from "next";
import { WorkspaceNav } from "@/components/workspace-nav";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function AppWorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <WorkspaceNav />
      {children}
    </>
  );
}
