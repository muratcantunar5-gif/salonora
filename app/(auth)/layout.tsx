import Link from "next/link";
import { APP_CONFIG } from "@/config/app";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sand-50 flex flex-col">
      <div className="flex items-center justify-center flex-1 p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-10 h-10 gradient-gold rounded-xl flex items-center justify-center shadow-gold">
                <span className="text-white font-display font-bold">S</span>
              </div>
              <span className="font-display font-bold text-2xl text-accent group-hover:text-primary-600 transition-colors">
                {APP_CONFIG.logoText}
              </span>
            </Link>
          </div>
          {children}
        </div>
      </div>
      <div className="text-center py-4 text-xs text-sand-400">
        © {new Date().getFullYear()} {APP_CONFIG.name}
      </div>
    </div>
  );
}
