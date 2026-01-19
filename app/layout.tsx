import "./globals.css";

export const metadata = {
  title: "Purple Forge | Meme Editor",
  description: "Create memes with a professional charcoal interface",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}