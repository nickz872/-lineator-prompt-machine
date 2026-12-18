import "./globals.css";

export const metadata = {
  title: "Lineator Prompt Machine",
  description: "Milestone 1 foundation for Lineator Prompt Machine.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
