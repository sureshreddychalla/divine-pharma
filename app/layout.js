
import "./globals.css";

export const metadata = {
  title: "Divine Pharma | Pharmaceutical Chemicals",
  description:
    "Divine Pharma - Pharmaceutical chemicals, quality products and trusted business partnerships.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
