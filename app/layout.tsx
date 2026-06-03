import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Code Reviewer — AI-Powered Take-Home Assessment Scoring",
  description: "Automatically review coding interview submissions with AI. Standardized scoring rubrics for HR teams and hiring managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c4fd38af-3345-49dc-85e4-8d6145dfc3a8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
