import "./globals.css";

export const metadata = {
  title: "ThinkVirtual Dashboard",
  description: "Secure workspace for ThinkVirtual professionals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
