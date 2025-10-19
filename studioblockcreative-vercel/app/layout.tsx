export const metadata = {
  title: "Studio Block — Orlando Photo, Video & Podcast Studio",
  description: "Fully equipped studio with lighting, set design, and wardrobe options. Book online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang=\"en\">
      <body className=\"bg-black text-white\">{children}</body>
    </html>
  );
}
