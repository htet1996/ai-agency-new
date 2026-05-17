export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#05091a] flex flex-col items-center justify-center z-50">
      <div className="w-12 h-12 border-2 border-[#d4a843]/30 border-t-[#d4a843] rounded-full animate-spin-slow mb-6" />
      <p className="text-3xl font-bold gold-text mb-2">AI Agency</p>
      <p className="text-slate-400 text-sm">Loading...</p>
    </div>
  );
}
