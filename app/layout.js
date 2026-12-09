
export const metadata = {
  title: "VertexTrade",
  description: "Your global trading platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
