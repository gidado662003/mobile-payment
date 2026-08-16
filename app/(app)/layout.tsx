export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full p-4 flex flex-col bg-slate-100/50">
        {children}
      </body>
    </html>
  );
}
