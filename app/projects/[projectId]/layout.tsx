import LeftSidebar from "@/components/left-sidebar/LeftSidebar";
import { ReactNode, Suspense } from "react";

async function SidebarLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="flex flex-col h-dvh shrink-0 overflow-hidden custom-scroll">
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
    <div className="flex">
      <Suspense fallback="Loading">
        <SidebarLoader params={params} />
      </Suspense>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
