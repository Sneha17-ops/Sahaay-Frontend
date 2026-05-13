import dynamic from "next/dynamic";

const NearbyClient = dynamic(() => import("./NearbyClient"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="text-gray-400 text-sm">Loading nearby services...</p>
      </div>
    </div>
  ),
});

export default function NearbyPage() {
  return <NearbyClient />;
}
