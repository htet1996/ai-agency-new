import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl font-bold gold-text mb-4">404</p>
      <h1 className="text-2xl font-semibold text-slate-200 mb-6">Page Not Found</h1>
      <p className="text-slate-400 mb-8 max-w-md">The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className="btn-gold">Go Home</Link>
    </div>
  );
}
