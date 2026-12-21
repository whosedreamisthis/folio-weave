export async function exportToPdf(
  type: "manuscript" | "part" | "chapter" | "scene",
  id: number,
  fallbackName = "export",
) {
  console.log("HERE 1");
  const res = await fetch(`/api/export/pdf?type=${type}&id=${id}`);
  if (!res.ok) {
    throw new Error("Failed to export PDF");
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${fallbackName}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}
