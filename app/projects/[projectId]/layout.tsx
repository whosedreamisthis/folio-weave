import LeftSidebar from "@/components/sidebars/left-sidebar/LeftSidebar";
import SidebarButtons from "@/components/navbar/SidebarButtons";
import WorkspaceShell from "@/components/navbar/WorkspaceShell";
import { ReactNode, Suspense } from "react";
import RightSidebar from "@/components/sidebars/right-sidebar/RightSidebar";

async function RightSidebarLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="flex flex-col h-dvh shrink-0 overflow-hidden custom-scroll">
      <RightSidebar projectId={projectId} />
    </div>
  );
}

async function LeftSidebarLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="flex flex-col h-dvh custom-scroll shrink-0 overflow-hidden">
      <LeftSidebar projectId={projectId} />
    </div>
  );
}
export default function layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ projectId: string }>;
}) {
  return (
    <>
      <WorkspaceShell
        leftSidebar={
          <Suspense fallback="Loading">
            <LeftSidebarLoader params={params} />
          </Suspense>
        }
        rightSidebar={
          <Suspense fallback="Loading">
            <RightSidebarLoader params={params} />
          </Suspense>
        }
      >
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden ">
          {children}
        </div>
      </WorkspaceShell>
    </>
  );
}
