import Header from "@/src/components/common/header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>   
      <Header />
      <main>
        <div className="min-h-[calc(100vh-64px)] bg-white flex items-center justify-center p-4 pt-24">     
        {children}
        </div>
      </main>
    </div>
  );
}
