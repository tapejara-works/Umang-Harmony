import "./Logo.css";

export default function Logo() {
  return (
    <div className="logo" aria-label="Umang Harmony Welfare Society">
      <svg viewBox="0 0 60 60" width="48" height="48" aria-hidden="true">
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4a623" />
            <stop offset="100%" stopColor="#e6a817" />
          </linearGradient>
        </defs>
        
        {/* Soft Background Circle */}
        <circle cx="30" cy="30" r="28" fill="#fdfbf7" />
        
        {/* Thin Golden Border Ring */}
        <circle cx="30" cy="30" r="27" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" />
        
        {/* Stylized Organic Tree Trunk (Deep Evergreen) */}
        <path
          d="M 30,48 
             C 29.5,43 28.5,39 26.5,36 
             C 24.5,33 21,30.5 21,30.5 
             C 21,30.5 24,32 26.5,34.5 
             C 28,36 29,38 29.5,40
             C 29.8,37 29.8,33 28.5,30 
             C 27.5,27.5 25.5,25.5 25.5,25.5 
             C 25.5,25.5 28.5,28 29.5,30 
             C 30,31 30,31.5 30.5,30
             C 31.5,28 34.5,25.5 34.5,25.5 
             C 34.5,25.5 32.5,27.5 31.5,30 
             C 30.2,33 30.2,37 30.5,40
             C 31,38 32,36 33.5,34.5 
             C 36,32 39,30.5 39,30.5 
             C 39,30.5 35.5,33 33.5,36 
             C 31.5,39 30.5,43 30,48 Z"
          fill="#1b4332"
        />
        
        {/* Colorful Canopy Leaves (Matching their banner logo) */}
        {/* Left Leaf - Green */}
        <circle cx="18" cy="28" r="4.2" fill="#2d6a4f" />
        {/* Mid-Left Leaf - Orange/Gold */}
        <circle cx="21" cy="20" r="5" fill="#f4a623" />
        {/* Top-Left Leaf - Emerald */}
        <circle cx="26" cy="14" r="5.2" fill="#40916c" />
        {/* Center Top Leaf - Terracotta Red */}
        <circle cx="33" cy="13" r="5.5" fill="#c45c26" />
        {/* Top-Right Leaf - Gold */}
        <circle cx="40" cy="17" r="5.2" fill="#e6a817" />
        {/* Mid-Right Leaf - Emerald */}
        <circle cx="43" cy="24" r="4.8" fill="#2d6a4f" />
        {/* Right Lower Leaf - Terracotta */}
        <circle cx="41" cy="32" r="4.2" fill="#c45c26" />
        {/* Left Lower Leaf - Orange */}
        <circle cx="19" cy="35" r="4" fill="#f4a623" />
      </svg>
    </div>
  );
}

