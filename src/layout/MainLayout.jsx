import Header from "../components/Header";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <Header />
      <main className="max-w-5xl mx-auto p-4">{children}</main>
    </div>
  );
}