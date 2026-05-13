import dynamic from "next/dynamic";

const ClientPage = dynamic(() => import("./ClientPage"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
      Loading...
    </div>
  ),
});

export default function Page() {
  return <ClientPage />;
}