"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import scripts from "./scripts.json";
import { ConvertedMarkup } from "./pages";

const titles: Record<string, string> = {
  "dashboard": "QGin - Question Paper Dashboard", "error": "QGin - Oops!",
  "index": "QGin - AI Question Paper Generator", "login": "QGin - Login",
  "password-reset": "Password Reset", "payment-status": "Payment Status - QGin",
  "pricing": "Pricing Plans - QGin", "prompt": "Submit Prompt",
  "register": "Register", "result": "QGin Editor", "result1": "QGin Editor",
  "update-profile": "Update Profile - QGin",
};

export function PageRuntime({ page }: { page: string }) {
  const pathname = usePathname();
  useEffect(() => {
    document.title = titles[page] ?? "QGin";
    const added: HTMLElement[] = [];
    let cancelled = false;
    const loadScripts = async () => {
      for (const item of scripts[page as keyof typeof scripts] ?? []) {
        if (cancelled) return;
        const script = document.createElement("script");
        if (item.src) {
          script.src = item.src;
          script.async = false;
          await new Promise<void>((resolve) => {
            script.onload = () => resolve();
            script.onerror = () => resolve();
            document.body.append(script);
          });
        } else if (item.codeUrl) {
          const response = await fetch(item.codeUrl);
          if (!response.ok) continue;
          script.textContent = await response.text();
          document.body.append(script);
        }
        added.push(script);
      }
      document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
    };
    void loadScripts();
    return () => {
      cancelled = true;
      for (const node of added) node.remove();
    };
  }, [page, pathname]);

  return <ConvertedMarkup page={page} />;
}
