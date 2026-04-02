import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-slate-950">
          Numel<span className="text-amber-500">.</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/explore" className="hover:text-slate-950">Explore</Link>
          <Link to="/community" className="hover:text-slate-950">Community</Link>
          <Link to="/events" className="hover:text-slate-950">Events</Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">Log in</Button>
          <Button size="sm">Join the Network</Button>
        </div>
      </div>
    </nav>
  );
}
