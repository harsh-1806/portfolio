import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";

export const metadata = {
  title: "Harsh | Backend Engineer & Tech Enthusiast",
  description:
    "Portfolio of Harsh — a backend engineer with strong CS fundamentals, building robust systems and solving complex problems.",
  keywords: ["backend engineer", "portfolio", "developer", "computer science"],
  authors: [{ name: "Harsh" }],
  openGraph: {
    title: "Harsh | Backend Engineer & Tech Enthusiast",
    description:
      "Backend engineer with strong CS fundamentals, building robust systems and solving complex problems.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
