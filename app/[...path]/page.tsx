import { notFound } from "next/navigation";
import { PageRuntime } from "../converted/runtime";
import { PageStyles } from "../converted/page-styles";

const pages = new Set([
  "dashboard", "error", "index", "login",
  "password-reset", "payment-status", "pricing", "prompt",
  "register", "result", "result1", "update-profile",
]);

export default async function ConvertedPage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const page = path.join("/");
  if (path.length !== 1 || !pages.has(page)) notFound();
  return (
    <>
      <PageStyles page={page} />
      <PageRuntime page={page} />
    </>
  );
}
