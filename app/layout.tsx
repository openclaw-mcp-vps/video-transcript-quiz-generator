import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizGen — Auto-generate quizzes from video transcripts",
  description: "Convert YouTube and Vimeo video transcripts into interactive quizzes for online courses and corporate training. Powered by AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3c6a3174-84ea-476f-8918-3184c47efd52"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
