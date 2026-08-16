import { Link } from "react-router";

const FullLogo = () => {
  return (
    <Link to={'/'} className="flex items-center gap-2.5 group py-1">
      {/* DMPro Icon */}
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff5500] to-[#e03400] flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.9"/>
          <rect x="14" y="3" width="7" height="7" rx="1.5" fill="white"/>
          <rect x="3" y="14" width="7" height="7" rx="1.5" fill="white"/>
          <rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" opacity="0.7"/>
        </svg>
      </div>
      {/* Brand Name */}
      <div className="flex items-center gap-1.5">
        <span className="font-bold tracking-tight text-lg text-foreground font-sans">
          DM<span className="text-primary">Pro</span>
        </span>
        <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-primary/15 text-primary rounded-full border border-primary/20">
          v2.0
        </span>
      </div>
    </Link>
  );
};

export default FullLogo;
