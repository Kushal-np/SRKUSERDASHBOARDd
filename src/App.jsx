import  { useState, useRef, useEffect } from 'react';
import { X, ArrowRight, UserCircle, Eye, Link, Play, Upload, Youtube, Instagram, Smartphone, CheckCircle, Clock, Zap, Shield, TrendingUp, DollarSign, Award, Settings, Wallet, ListChecks, Sparkles, FileText, Send, Check, Facebook } from 'lucide-react';

// Design System
const COLORS = {
  accent: "#D4AF37",
  bgDark: "#0A0A0A",
  bgCard: "bg-zinc-900/50",
  border: "border-zinc-800",
  borderHover: "hover:border-amber-500/30",
  text: {
    primary: "text-white",
    secondary: "text-zinc-400",
    accent: "text-amber-400"
  }
};

function MagneticButton({ children, onClick, disabled, small, className = "" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouse = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.1; // Reduced multiplier from 0.3 to 0.1
    const y = (e.clientY - rect.top - rect.height / 2) * 0.1; // Reduced multiplier from 0.3 to 0.1
    setPos({ x, y });
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setPos({ x: 0, y: 0 });
        setIsHovered(false);
      }}
      onClick={onClick}
      disabled={disabled}
      style={{ 
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.15s ease-out'
      }}
      className={`
        relative overflow-hidden group
        ${small ? 'px-6 py-3 text-xs' : 'px-8 py-4 text-sm'}
        rounded-full font-bold uppercase tracking-widest
        bg-gradient-to-r from-[#b68938] to-[#e1ba73]
        text-black
        transition-all duration-300
        hover:shadow-[0_0_40px_rgba(182,137,56,0.7)]
        active:scale-95
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none
        ${className}
      `}
    >
      {/* Animated shine effect */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
        style={{
          transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
          transition: 'transform 0.6s ease-in-out'
        }}
      />
      
      {/* Content */}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

function Card({ children, className = "", onClick }) {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -3; // Reduced rotation from -10 to -3
    const rotateYValue = ((x - centerX) / centerX) * 3;  // Reduced rotation from 10 to 3
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
      className={`
        relative backdrop-blur-md rounded-3xl 
        border border-[rgba(182,137,56,0.2)] 
        bg-[rgba(26,20,16,0.4)]
        hover:border-[rgba(182,137,56,0.4)]
        transition-all duration-300
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Gradient glow on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#b68938]/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Stat Card
function StatCard({ title, value, icon: Icon, isPoints }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="p-6 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon container with hover animation */}
      <div 
        className="w-14 h-14 rounded-2xl bg-[#b68938]/15 flex items-center justify-center mb-6 relative overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
        style={{
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        <Icon size={28} className="text-[#b68938] relative z-10" />
        
        {/* Pulse effect on hover */}
        {isHovered && (
          <div 
            className="absolute inset-0 rounded-2xl bg-[#b68938]/20 animate-ping"
            style={{ animationDuration: '1s' }}
          />
        )}
      </div>

      {/* Title */}
      <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3">
        {title}
      </p>

      {/* Value with gradient on hover */}
      <p 
        className={`text-4xl font-bold transition-all duration-300 ${
          isHovered 
            ? 'bg-gradient-to-r from-[#b68938] to-[#e1ba73] bg-clip-text text-transparent' 
            : 'text-white'
        }`}
      >
        {/* Updated currency symbol to Rs. */}
        {isPoints ? `${value} Pts` : `Rs. ${value.toFixed(2)}`}
      </p>

      {/* Bottom accent line that grows on hover */}
      <div className="mt-4 h-1 bg-gradient-to-r from-[#b68938] to-[#e1ba73] rounded-full transition-all duration-300 origin-left" 
        style={{ 
          transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left'
        }}
      />
    </Card>
  );
}
// Main App
export default function SRKPortal() {
  const [view, setView] = useState('landing');
  const [dashView, setDashView] = useState('verification');
  const [showVerification, setShowVerification] = useState(false);
  const [isApproved, setIsApproved] = useState(true); // Set to true for easier testing
  const [hasPurchased, setHasPurchased] = useState(true); // Set to true for easier testing
  const [payoutRequested, setPayoutRequested] = useState(false);
  const [taskType, setTaskType] = useState(null); // 'follow', 'watch', or null
  const [selectedPlatform, setSelectedPlatform] = useState(null); // NEW: 'youtube', 'instagram', 'facebook', 'twitter', or null
  const [playingVideo, setPlayingVideo] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [balance, setBalance] = useState(1250); // Total points/coins
  const [eligible, setEligible] = useState(1000); // Eligible coins for withdrawal
  const [verifyingTask, setVerifyingTask] = useState(null); // Task object for verification modal

  const socialIcons = { 
    youtube: Youtube, 
    instagram: Instagram, 
    tiktok: Smartphone, // Assuming this is for generic short-form video/social
    facebook: Facebook, 
    twitter: X 
  };
  
  // Tasks grouped by platform
  const followTasks = [
    { id: 'follow-youtube-1', platform: 'youtube', username: '@SRKUniversity', points: 150, desc: 'Subscribe to official YouTube channel' },
    { id: 'follow-youtube-2', platform: 'youtube', username: 'SRKNews', points: 100, desc: 'Subscribe to news channel' },
    
    { id: 'follow-instagram-1', platform: 'instagram', username: '@srk_official', points: 120, desc: 'Follow the official Instagram page' },
    { id: 'follow-instagram-2', platform: 'instagram', username: 'SRK_CampusLife', points: 80, desc: 'Follow campus life stories' },
    
    { id: 'follow-facebook-1', platform: 'facebook', username: 'SRKOfficialPage', points: 130, desc: 'Like and Follow the Facebook page' },
    { id: 'follow-facebook-2', platform: 'facebook', username: 'SRKAlumni', points: 70, desc: 'Join the Alumni Facebook group' },
    
    { id: 'follow-twitter-1', platform: 'twitter', username: '@SRK_Updates', points: 110, desc: 'Follow SRK on X (formerly Twitter)' },
    { id: 'follow-twitter-2', platform: 'twitter', username: 'SRK_Events', points: 90, desc: 'Follow the official Events X account' },
    
    { id: 'follow-tiktok-1', platform: 'tiktok', username: '@srk_campus', points: 100, desc: 'Follow on TikTok' }
  ];
  
  // List of platforms for the Selector Modal
  const followPlatforms = [
    { platform: 'youtube', icon: Youtube, color: 'text-red-600', name: 'YouTube' },
    { platform: 'instagram', icon: Instagram, color: 'text-pink-500', name: 'Instagram' },
    { platform: 'facebook', icon: Facebook, color: 'text-blue-600', name: 'Facebook' },
    { platform: 'twitter', icon: X, color: 'text-sky-400', name: 'X / Twitter' },
    // Only showing the main four as requested, removing TikTok from the selector
  ];

  const videoTasks = [
    { id: 'watch-1', title: 'Welcome to SRK 2025', points: 200, duration: '4:20', embedId: 'dQw4w9WgXcQ' },
    { id: 'watch-2', title: 'Campus Tour', points: 180, duration: '6:15', embedId: 'IcrbM1J_BkI' },
    { id: 'watch-3', title: 'Alumni Stories', points: 250, duration: '8:00', embedId: '5qap5aO4i9A' }
  ];

  const leaderboard = [
    { rank: 1, user: 'Nova_Star', score: 9800 },
    { rank: 2, user: 'SRK_Guru', score: 8500 },
    { rank: 3, user: 'You', score: 8200, isSelf: true },
    { rank: 4, user: 'Ace_User', score: 7900 },
    { rank: 5, user: 'Galaxy_7', score: 7500 }
  ];

  // Landing Page
  function Landing() {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div className="relative z-10 text-center px-6">
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-6">
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              SRK
            </span> Portal
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Empowering users through verified tasks and rewarding engagement opportunities
          </p>
          <MagneticButton onClick={() => setView('dashboard')}>
            <span className="flex items-center gap-2">
              Enter Console <ArrowRight size={20} />
            </span>
          </MagneticButton>
        </div>
      </div>
    );
  }

  // Tab Button
  function TabButton({ view: v, icon: Icon, label }) {
    const active = dashView === v;
    return (
      <button
        onClick={() => setDashView(v)}
        className={`
          flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left
          ${active ? 'bg-amber-500/10 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'}
        `}
      >
        <Icon size={18} className={active ? 'text-amber-400' : 'text-zinc-500'} />
        <span className="text-sm font-medium">{label}</span>
      </button>
    );
  }

  // Verification View
  function VerificationView() {
    return (
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
        {/* Identity Verification Card */}
        <Card className="p-8 group relative overflow-hidden">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#b68938]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#b68938]/15 flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <Shield size={24} className="text-[#b68938] relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#b68938]/20 to-transparent" />
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#b68938] transition-colors duration-300">
                Identity Status
              </h3>
            </div>
            
            <p className="text-gray-400 mb-8 text-sm leading-relaxed">
              Verification is required to access paid tasks and ensure account security through our KYC process.
            </p>
            
            <MagneticButton 
              onClick={() => setShowVerification(true)} 
              disabled={isApproved} 
              className="w-full"
            >
              {isApproved ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle size={18} /> Verified
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Start Verification <ArrowRight size={18} />
                </span>
              )}
            </MagneticButton>
            
            <div className="mt-6 pt-6 border-t border-[rgba(182,137,56,0.2)]">
              {isApproved ? (
                <div className="flex items-center justify-center gap-2 text-[#b68938] font-bold text-sm uppercase tracking-widest">
                  <CheckCircle size={18} /> Approved
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-yellow-500 font-bold text-sm uppercase tracking-widest animate-pulse">
                  <Clock size={18} /> Pending Review
                </div>
              )}
            </div>

            {/* Security badge */}
            <div className="mt-4 p-3 rounded-xl bg-[#b68938]/5 border border-[#b68938]/20">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Shield size={14} className="text-[#b68938]" />
                <span>Bank-grade encryption • 100% secure</span>
              </div>
            </div>
          </div>
        </Card>

        {/* SRK Grow Package Card */}
        <Card className="p-8 group relative overflow-hidden ring-2 ring-[#b68938]/30">
          {/* Popular badge */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
            <div className="px-6 py-2 rounded-full bg-gradient-to-r from-[#b68938] to-[#e1ba73] text-black text-xs font-bold uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
          </div>

          {/* Animated gradient background */}
          <div 
            className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(182, 137, 56, 0.2), transparent 70%)'
            }}
          />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#b68938] to-[#e1ba73] flex items-center justify-center relative overflow-hidden group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-[#b68938]/30">
                <Zap size={24} className="text-black relative z-10" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-[#b68938] bg-clip-text text-transparent">
                SRK Grow Package
              </h3>
            </div>
            
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Unlock advanced features including profile customization, link management, and premium analytics.
            </p>

            {/* Feature list */}
            <div className="mb-8 space-y-3">
              {['Profile Customization', 'Link Management', 'Premium Analytics'].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-[#b68938]/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={14} className="text-[#b68938]" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
            
            <MagneticButton 
              onClick={() => setHasPurchased(true)} 
              disabled={hasPurchased} 
              className="w-full"
            >
              {hasPurchased ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle size={18} /> Package Active
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Purchase Package <Sparkles size={18} />
                </span>
              )}
            </MagneticButton>
            
            {hasPurchased && (
              <div className="mt-6 pt-6 border-t border-[rgba(182,137,56,0.3)]">
                <div className="flex items-center justify-center gap-2 text-[#b68938] font-bold text-sm uppercase tracking-widest">
                  <CheckCircle size={18} /> Unlocked
                </div>
                
                {/* Active badge */}
                <div className="mt-4 p-4 rounded-xl bg-[#b68938]/10 border border-[#b68938]/30 relative overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#b68938]/20 to-transparent animate-shimmer"
                    style={{
                      animation: 'shimmer 2s infinite',
                      backgroundSize: '200% 100%'
                    }}
                  />
                  <div className="flex items-center justify-center gap-2 text-[#b68938] text-sm font-bold relative z-10">
                    <Sparkles size={16} className="animate-pulse" />
                    <span>All Features Unlocked</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // Analytics View
  function AnalyticsView() {
    return (
      <div className="max-w-6xl space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total Coins" value={balance} icon={Wallet} isPoints={true} />
          <StatCard title="Today" value={470} icon={Clock} isPoints={true} />
          <StatCard title="Last 7 Days" value={1520} icon={TrendingUp} isPoints={true} />
          <StatCard title="Last 28 Days" value={4500} icon={TrendingUp} isPoints={true} />
        </div>

        <Card className="p-8">
          <h3 className="text-lg font-bold mb-6">Activity Graph</h3>
          <div className="h-48 flex items-end justify-between gap-2">
            {[30, 50, 80, 60, 95, 70, 85].map((h, i) => (
              <div key={i} className="flex-1 bg-zinc-800 rounded-t-lg relative overflow-hidden group hover:bg-zinc-700 transition-all">
                <div className="absolute inset-x-0 bottom-0 bg-amber-500/80" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-zinc-500 mt-4">Daily earnings over the last week</p>
        </Card>
      </div>
    );
  }

  // Profile Editor
  function ProfileEditor() {
    if (!hasPurchased) {
      return (
        <Card className="p-12 text-center max-w-2xl">
          <Shield size={40} className="text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-3">Package Required</h3>
          <p className="text-zinc-400 mb-8">Purchase SRK Grow to access profile customization.</p>
          <MagneticButton onClick={() => setDashView('verification')}>
            Go to Packages
          </MagneticButton>
        </Card>
      );
    }

    return (
      <Card className="p-8 max-w-2xl space-y-6">
        <h3 className="text-xl font-bold mb-6">Social Media Links</h3>
        {Object.keys(socialIcons).map(platform => {
          const Icon = socialIcons[platform];
          return (
            <div key={platform}>
              <label className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
                <Icon size={16} className="text-amber-400" />
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </label>
              <input
                type="url"
                placeholder={`Enter ${platform} URL`}
                className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-white placeholder:text-zinc-600 focus:border-amber-500 outline-none transition-all"
              />
            </div>
          );
        })}
        <MagneticButton className="w-full">Save Changes</MagneticButton>
      </Card>
    );
  }

  // Payout View
  function PayoutView() {
    const eligible = 1000;
    
    return (
      <div className="max-w-3xl space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <StatCard title="Total Balance" value={balance} icon={Wallet} isPoints={true} />
          <StatCard title="Eligible" value={eligible} icon={DollarSign} isPoints={true} />
        </div>

        <Card className="p-8">
          <h3 className="text-xl font-bold mb-4">Legacy Withdrawal View</h3>
          <p className="text-zinc-400 mb-6 text-sm">
            Please use the new <span className="text-amber-400">Coin Exchange</span> tab for all withdrawals.
          </p>
          <div className="text-4xl font-bold mb-8">
            {/* Updated currency symbol to Rs. */}
            <span className="text-amber-400">Rs. {(eligible * 0.01).toFixed(2)}</span>
            <span className="text-zinc-600 text-base font-normal ml-2">available Rupee equivalent</span>
          </div>
          <MagneticButton onClick={() => setDashView('coinExchange')} className="w-full">
            Go to Coin Exchange
          </MagneticButton>
        </Card>
      </div>
    );
  }
  
  // Coin Exchange View
  function CoinExchangeView() {
    const EXCHANGE_RATE = 100; // 100 Points = Rs. 1.00 Gross Amount
    const TDS_RATE = 0.15; // 15% Tax Deducted at Source
    const MIN_WITHDRAWAL = 500; // Minimum points for payout

    const rupeeRate = 1 / EXCHANGE_RATE; // Rs. 0.01 per point
    const [exchangeAmount, setExchangeAmount] = useState(0); // Points user wants to exchange
    const [currencyInput, setCurrencyInput] = useState(''); // Currency input string for display (Net Rupee)
    
    // Calculated values based on exchangeAmount (Points)
    const grossAmount = exchangeAmount * rupeeRate;
    const tdsAmount = grossAmount * TDS_RATE;
    const netAmount = grossAmount - tdsAmount; // The final amount user receives

    // Check if the amount is valid for exchange (within eligible range and not zero)
    const isValidAmount = exchangeAmount > 0 && exchangeAmount <= eligible;
    // Check if the amount meets the minimum for a payout request
    const meetsMinimum = exchangeAmount >= MIN_WITHDRAWAL;
    // Check if payout is possible
    const canRequest = isValidAmount && meetsMinimum && !payoutRequested;

    const handleCoinChange = (e) => {
      const input = e.target.value;
      const coins = parseInt(input, 10) || 0;
      
      setExchangeAmount(coins);
      if (input) {
        // Calculate the resulting NET Amount for display in the other field
        const gross = coins * rupeeRate;
        const net = gross * (1 - TDS_RATE);
        setCurrencyInput(net.toFixed(2));
      } else {
        setCurrencyInput('');
      }
    };
    
    const handleCurrencyChange = (e) => {
      const input = e.target.value;
      const desiredNetAmount = parseFloat(input) || 0;
      
      // Calculate the Gross Amount required to achieve this Net Amount after 15% TDS
      // Net Amount = Gross Amount * (1 - 0.15) => Gross Amount = Net Amount / 0.85
      const grossAmountRequired = desiredNetAmount / (1 - TDS_RATE);
      
      // Calculate the Points required based on Gross Amount
      // Points = Gross Amount / rupeeRate (must be floor/int)
      const coins = Math.floor(grossAmountRequired / rupeeRate);
      
      setCurrencyInput(input);
      setExchangeAmount(coins);
    };

    return (
      <div className="max-w-3xl space-y-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard title="Total Points" value={balance} icon={Wallet} isPoints={true} />
          <StatCard title="Eligible for Exchange" value={eligible} icon={DollarSign} isPoints={true} />
        </div>

        <Card className="p-8">
          <h3 className="text-xl font-bold mb-4">Coin Exchange Console</h3>
          <p className="text-zinc-400 mb-6 text-sm">
            Exchange your eligible points for a cash payout. All payouts are subject to a **15% TDS** deduction.
          </p>

          {/* Exchange Rate */}
          <div className="mb-8 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 flex items-center justify-between">
            <p className="text-sm text-zinc-400">Exchange Rate:</p>
            <p className="text-lg font-bold text-amber-400">
              {EXCHANGE_RATE} Points = Rs. {(rupeeRate * EXCHANGE_RATE).toFixed(2)} Gross Amount
            </p>
          </div>

          {/* Input fields */}
          <div className="space-y-6">
            {/* Coin Input */}
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Points to Exchange (Max: {eligible} Points)
              </label>
              <input
                type="number"
                value={exchangeAmount === 0 && !exchangeAmount.toString().includes('.') ? '' : exchangeAmount}
                onChange={handleCoinChange}
                min="0"
                max={eligible}
                placeholder="Enter points amount"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:border-amber-500 outline-none transition-all"
              />
            </div>

            {/* Separator */}
            <div className="flex justify-center">
              <span className="text-zinc-500 font-bold p-2 bg-zinc-950 rounded-full border border-zinc-800">
                <X size={16} className="rotate-45" />
              </span>
            </div>

            {/* Currency Output/Input - This is the NET amount */}
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Desired Net Depositable Amount (Rs.)
              </label>
              <input
                type="number"
                // Using currencyInput for display/user interaction
                value={currencyInput}
                onChange={handleCurrencyChange}
                step="0.01"
                placeholder="Enter desired amount (Net)"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:border-amber-500 outline-none transition-all"
              />
              <p className="mt-2 text-xs text-zinc-500">
                Points needed for this Net Amount: {exchangeAmount} Pts
              </p>
            </div>
            
            {/* Detailed Calculation Summary */}
            <div className="pt-4 border-t border-zinc-800 space-y-2">
              <h4 className="text-sm font-bold text-white">Summary for {exchangeAmount} Points:</h4>
              <div className="flex justify-between text-sm text-zinc-400">
                <span>Gross Amount Equivalent:</span>
                <span className="text-white">Rs. {grossAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-red-400">
                <span>TDS Deduction (15%):</span>
                <span>-Rs. {tdsAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-zinc-700">
                <span>Net Depositable Amount:</span>
                <span className="text-green-400">Rs. {netAmount.toFixed(2)}</span>
              </div>
            </div>
            
            {/* Warning/Status */}
            {exchangeAmount > eligible && (
              <p className="text-red-400 text-sm font-medium">
                Error: Cannot exchange more than your eligible {eligible} points.
              </p>
            )}
            
            {(exchangeAmount > 0 && exchangeAmount < MIN_WITHDRAWAL) && (
              <p className="text-yellow-400 text-sm font-medium">
                Warning: Minimum withdrawal is {MIN_WITHDRAWAL} points.
              </p>
            )}
          </div>

          {/* Payout Button */}
          <div className="mt-8">
            <MagneticButton 
              onClick={() => { 
                if (canRequest) {
                  setPayoutRequested(true); 
                  // In a real app, you would send netAmount to the admin request endpoint
                }
              }} 
              disabled={!canRequest} 
              className="w-full"
            >
              {payoutRequested ? 'Request Pending' : 
              canRequest ? `Request Rs. ${netAmount.toFixed(2)} Payout` : 'Cannot Request Payout'}
            </MagneticButton>
            
            {payoutRequested && (
              <div className="mt-4 p-3 text-center bg-green-900/20 border border-green-800 rounded-xl text-green-400 text-sm font-medium">
                Payout request submitted successfully for Rs. {netAmount.toFixed(2)} NET!
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // Leaderboard View
  function LeaderboardView() {
    return (
      <div className="max-w-3xl">
        <Card className="p-6">
          {leaderboard.map(user => (
            <div
              key={user.rank}
              className={`flex items-center p-4 rounded-xl transition-all ${
                user.isSelf ? 'bg-amber-500/10 border border-amber-500/30' : 'hover:bg-zinc-800/50'
              }`}
            >
              <div className="w-12 text-center">
                {user.rank <= 3 ? (
                  <Award size={20} className={user.rank === 1 ? 'text-amber-400' : user.rank === 2 ? 'text-zinc-400' : 'text-orange-400'} />
                ) : (
                  <span className="text-zinc-500 font-bold">{user.rank}</span>
                )}
              </div>
              <div className="flex-1 ml-4">
                <p className={`font-medium ${user.isSelf ? 'text-amber-400' : 'text-white'}`}>{user.user}</p>
              </div>
              <p className="text-xl font-bold text-green-400">{user.score}</p>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  // Tasks View
  function TasksView() {
    if (!isApproved) {
      return (
        <Card className="p-12 text-center max-w-2xl">
          <Shield size={40} className="text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-3">Verification Required</h3>
          <p className="text-zinc-400 mb-8">Complete verification to access earning tasks.</p>
          <MagneticButton onClick={() => setDashView('verification')}>
            Go to Verification
          </MagneticButton>
        </Card>
      );
    }

    return (
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
        <Card className="p-8 flex flex-col" onClick={() => setTaskType('follow')}>
          <Youtube size={32} className="text-amber-400 mb-4" />
          <h3 className="text-2xl font-bold mb-3">Follow & Subscribe</h3>
          <p className="text-zinc-400 mb-6 flex-1">Connect with SRK social accounts to earn points.</p>
          <MagneticButton small className="w-fit">
            View Tasks <ArrowRight size={16} />
          </MagneticButton>
        </Card>

        <Card className="p-8 flex flex-col" onClick={() => setTaskType('watch')}>
          <Eye size={32} className="text-amber-400 mb-4" />
          <h3 className="text-2xl font-bold mb-3">Watch & Earn</h3>
          <p className="text-zinc-400 mb-6 flex-1">View videos and complete watch requirements.</p>
          <MagneticButton small className="w-fit">
            Start Watching <ArrowRight size={16} />
          </MagneticButton>
        </Card>
      </div>
    );
  }
  
  // Task Verification Upload Modal
  function VerificationUploadModal({ task, onClose }) {
    // Determine the title dynamically based on the task type (watch or follow)
    const taskTitle = task.title || task.desc; 
    const isFollowTask = !!task.username;
    const taskDetails = isFollowTask ? `${task.username} on ${task.platform.toUpperCase()}` : `${task.duration} watch time`;

    const [screenshotFileName, setScreenshotFileName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionSuccess, setSubmissionSuccess] = useState(false);

    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setScreenshotFileName(file.name);
      } else {
        setScreenshotFileName('');
      }
      setSubmissionSuccess(false);
    };

    const handleSubmit = () => {
      if (!screenshotFileName) return;

      setIsSubmitting(true);
      setSubmissionSuccess(false);
      
      // Simulate API submission
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmissionSuccess(true);
        // In a real app, the task status would be updated here.
      }, 1500);
    };

    const canSubmit = screenshotFileName && !isSubmitting && !submissionSuccess;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
        <Card className="w-full max-w-xl p-8 relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg transition-all">
            <X size={20} />
          </button>

          <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
            <FileText size={20} className="text-amber-400" /> Submit Proof
          </h3>
          <p className="text-sm text-zinc-400 mb-6">
            Verification for: <span className="text-white font-medium">{taskTitle}</span> (+{task.points} Pts)
          </p>

          {/* Task Summary */}
          <div className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700 mb-6">
              <p className="text-xs text-zinc-400 mb-1">Task Requirement:</p>
              <p className="font-semibold text-white">
                  {taskDetails}
              </p>
          </div>

          {/* Screenshot Upload */}
          <div>
            <label htmlFor="screenshot-upload" className="block text-sm font-medium text-zinc-400 mb-2">
              Upload Proof Screenshot (.jpg, .png)
            </label>
            <input
              type="file"
              id="screenshot-upload"
              accept=".jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              disabled={isSubmitting || submissionSuccess}
            />
            <label 
              htmlFor="screenshot-upload"
              className={`
                w-full flex items-center justify-between p-4 rounded-xl transition-all
                ${isSubmitting || submissionSuccess ? 'cursor-not-allowed' : 'cursor-pointer hover:border-amber-500/50'}
                ${submissionSuccess ? 'bg-green-900/30 border border-green-700' : 'bg-zinc-900 border border-zinc-800'}
              `}
            >
              <span className={submissionSuccess ? 'text-green-400' : 'text-zinc-500'}>
                {screenshotFileName || 'Click to select file...'}
              </span>
              <Upload size={20} className={submissionSuccess ? 'text-green-400' : 'text-zinc-500'} />
            </label>
            <p className="mt-2 text-xs text-zinc-500">
                Ensure the screenshot clearly shows your username and the completion status.
            </p>
          </div>

          {/* Submission Button */}
          <MagneticButton 
            onClick={handleSubmit} 
            disabled={!canSubmit} 
            className="w-full mt-8"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Clock size={16} className="animate-spin" /> Submitting...
              </span>
            ) : submissionSuccess ? (
              <span className="flex items-center justify-center gap-2">
                <Check size={16} /> Verification Sent
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Submit Proof <Send size={16} />
              </span>
            )}
          </MagneticButton>

          {/* Submission Message */}
          {submissionSuccess && (
            <div className="mt-4 p-3 text-center bg-green-900/20 border border-green-800 rounded-xl text-green-400 text-sm font-medium">
              Proof uploaded! You can now close this modal.
            </div>
          )}
        </Card>
      </div>
    );
  }

  // Video Player Modal
  function VideoPlayer({ task, onClose }) {
    const [progress, setProgress] = useState(0);
    const isComplete = progress >= 100;

    useEffect(() => {
      if (isComplete) return;
      const timer = setInterval(() => {
        setProgress(p => {
          const next = Math.min(p + 1, 100);
          if (next === 100) {
            setCompleted(c => [...c, task.id]);
          }
          return next;
        });
      }, 300);
      return () => clearInterval(timer);
    }, [isComplete, task]);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-sm">
        <Card className="w-full max-w-4xl p-8 relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg">
            <X size={20} />
          </button>

          <h3 className="text-2xl font-bold mb-6">{task.title}</h3>

          <div className="aspect-video bg-zinc-900 rounded-xl mb-6 overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${task.embedId}?autoplay=1&controls=0&mute=1`}
              className="w-full h-full"
              allow="autoplay"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Progress</span>
              <span className="text-2xl font-bold text-amber-400">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 transition-all" style={{ width: `${progress}%` }} />
            </div>
            {isComplete && (
              <div className="flex items-center justify-between font-medium">
                <p className="text-green-400 flex items-center gap-2">
                  <CheckCircle size={18} /> Watch Time Complete!
                </p>
                <MagneticButton 
                    small 
                    onClick={() => { onClose(); setVerifyingTask(task); }} 
                    className="!from-zinc-700 !to-zinc-600 text-white"
                  >
                    <span className="flex items-center gap-1">
                      <Send size={14} /> Submit Screenshot Proof
                    </span>
                </MagneticButton>
              </div>
            )}
            {!isComplete && (
                <p className="text-sm text-zinc-500">
                    Keep the video playing until progress reaches 100% to complete the task.
                </p>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // Verification Modal
  function VerificationModal() {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
        <Card className="w-full max-w-2xl p-8 relative">
          <button onClick={() => setShowVerification(false)} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg">
            <X size={20} />
          </button>

          <h2 className="text-3xl font-bold mb-6">Identity Verification</h2>

          <div className="space-y-4 mb-8">
            <div className="p-6 bg-zinc-800/50 rounded-xl border border-zinc-700">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 bg-amber-400 text-black font-bold rounded-lg flex items-center justify-center">1</span>
                <div>
                  <p className="font-medium">Photo Upload</p>
                  <p className="text-sm text-zinc-400">Upload a recent photo</p>
                </div>
                <Upload size={20} className="ml-auto text-amber-400" />
              </div>
            </div>

            <div className="p-6 bg-zinc-800/50 rounded-xl border border-zinc-700">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 bg-amber-400 text-black font-bold rounded-lg flex items-center justify-center">2</span>
                <div>
                  <p className="font-medium">Digital Signature</p>
                  <p className="text-sm text-zinc-400">Provide your signature</p>
                </div>
                <Upload size={20} className="ml-auto text-amber-400" />
              </div>
            </div>
          </div>

          <MagneticButton onClick={() => { setShowVerification(false); setIsApproved(true); }} className="w-full">
            Submit Verification
          </MagneticButton>
        </Card>
      </div>
    );
  }
  
  // NEW: 1. Platform Selector Modal (Icons Only)
  function FollowPlatformSelectorModal() {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
        <Card className="w-full max-w-3xl p-8 relative">
          <button onClick={() => setTaskType(null)} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg transition-all">
            <X size={20} />
          </button>

          <h2 className="text-3xl font-bold mb-3">Choose Social Platform</h2>
          <p className="text-zinc-400 mb-8">Select a platform to view available follow and subscribe tasks.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {followPlatforms.map(p => (
              <Card 
                key={p.platform} 
                className="p-6 flex flex-col items-center text-center transition-all group hover:scale-[1.03] cursor-pointer"
                onClick={() => {
                  setTaskType(null); // Close the selector
                  setSelectedPlatform(p.platform); // Open the specific task list
                }}
              >
                <div className={`w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-3 transition-all ${p.color} group-hover:bg-amber-500/10`}>
                  {React.createElement(p.icon, { size: 32, className: p.color })}
                </div>
                <p className="font-semibold text-white group-hover:text-amber-400">{p.name}</p>
                <span className="text-xs text-zinc-500 mt-1">{followTasks.filter(t => t.platform === p.platform).length} tasks</span>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // NEW: 2. Platform Specific Task Modal (Task List)
  function PlatformSpecificTaskModal({ platform, onClose }) {
    const tasks = followTasks.filter(t => t.platform === platform);
    const platformInfo = followPlatforms.find(p => p.platform === platform) || {};
    const Icon = platformInfo.icon;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
        <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto p-8 relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg transition-all">
            <X size={20} />
          </button>

          <h2 className="text-3xl font-bold mb-3 flex items-center gap-3">
            {Icon && React.createElement(Icon, { size: 28, className: platformInfo.color })}
            {platformInfo.name} Tasks
          </h2>
          <p className="text-zinc-400 mb-6">Complete the tasks below, then submit a screenshot for verification to earn points.</p>

          <div className="space-y-4">
            {tasks.map(task => (
              <Card key={task.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between">
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  {/* Task Description */}
                  <div>
                    <p className="font-medium text-white">{task.desc}</p>
                    <p className="text-sm text-zinc-500">{task.username}</p>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                  <span className="text-green-400 font-bold whitespace-nowrap order-first sm:order-last">+{task.points} Pts</span>
                  
                  {/* Action Button - Open Link (Fixed: Replaced alert with console.log) */}
                  <MagneticButton small onClick={() => console.log(`Simulating opening link for ${task.username}...`)}>
                    Open Link
                  </MagneticButton>

                  {/* Verification Button */}
                  <MagneticButton 
                    small 
                    onClick={() => { onClose(); setVerifyingTask(task); }} // Close task modal, open verification
                    className="!from-zinc-700 !to-zinc-600 text-white"
                  >
                    <span className="flex items-center gap-1">
                      <Send size={14} /> Verify
                    </span>
                  </MagneticButton>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Combined Task Modals
  function TaskModals() {
    // Priority: Specific Task Modal (Level 2)
    if (selectedPlatform) {
      return <PlatformSpecificTaskModal platform={selectedPlatform} onClose={() => setSelectedPlatform(null)} />;
    }

    // Secondary Priority: Follow Selector (Level 1) or Watch Tasks
    if (taskType === 'follow') {
      // Show the selector modal
      return <FollowPlatformSelectorModal />;
    }
    
    // Only show the single Watch Task list if taskType is 'watch'
    if (taskType === 'watch') {
      const tasks = videoTasks;
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto p-8 relative">
            <button onClick={() => setTaskType(null)} className="absolute top-6 right-6 p-2 hover:bg-zinc-800 rounded-lg transition-all">
              <X size={20} />
            </button>
            <h2 className="text-3xl font-bold mb-6">Watch Tasks</h2>

            <div className="space-y-4">
              {tasks.map(task => (
                <Card key={task.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    {/* Video Thumbnail */}
                    <img
                      src={`https://img.youtube.com/vi/${task.embedId}/mqdefault.jpg`}
                      alt={task.title}
                      className="w-32 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                    {/* Video Details */}
                    <div>
                      <p className="font-medium text-white">{task.title}</p>
                      <p className="text-sm text-zinc-500">{task.duration}</p>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                    <span className="text-green-400 font-bold whitespace-nowrap order-first sm:order-last">+{task.points} Pts</span>
                    
                    <MagneticButton small onClick={() => setPlayingVideo(task)}>
                      Watch
                    </MagneticButton>

                    <MagneticButton 
                      small 
                      onClick={() => setVerifyingTask(task)} 
                      className="!from-zinc-700 !to-zinc-600 text-white"
                    >
                      <span className="flex items-center gap-1">
                        <Send size={14} /> Verify
                      </span>
                    </MagneticButton>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </div>
      );
    }

    return null; // No task modal open
  }

  // Dashboard
  function Dashboard() {
    const views = {
      verification: { component: VerificationView, title: 'Profile Verification', desc: 'Complete your profile check to unlock earning tasks' },
      analytics: { component: AnalyticsView, title: 'Performance Analytics', desc: 'Overview of your earnings and activity' },
      profile: { component: ProfileEditor, title: 'Account Settings', desc: 'Manage your profile and social media links' },
      payout: { component: PayoutView, title: 'Legacy Payout', desc: 'This view is deprecated, please use Coin Exchange' },
      leaderboard: { component: LeaderboardView, title: 'Leaderboard', desc: 'Top performers in the SRK Portal' },
      content: { component: TasksView, title: 'Earning Tasks', desc: 'View and complete tasks to earn points' },
      coinExchange: { component: CoinExchangeView, title: 'Coin Exchange', desc: 'Convert your points to cash and request payout' },
    };

    const current = views[dashView];
    const ContentComponent = current.component;

    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <Card className="p-6 lg:sticky lg:top-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
                  <UserCircle size={20} className="text-amber-400" />
                  <span className="font-semibold">Console</span>
                </div>

                <div className="space-y-1 mb-6">
                  <TabButton view="verification" icon={Shield} label="Verification" />
                  <TabButton view="analytics" icon={TrendingUp} label="Analytics" />
                  <TabButton view="content" icon={ListChecks} label="Tasks" />
                  <TabButton view="leaderboard" icon={Award} label="Leaderboard" />
                  <TabButton view="coinExchange" icon={DollarSign} label="Coin Exchange" />
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <TabButton view="profile" icon={Settings} label="Profile" />
                  <TabButton view="payout" icon={Wallet} label="Legacy Payout" />
                </div>

                <button
                  onClick={() => setView('landing')}
                  className="mt-6 w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                >
                  <ArrowRight size={18} className="rotate-180" />
                  <span className="text-sm font-medium">Sign Out</span>
                </button>
              </Card>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-black mb-3 bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                  {current.title}
                </h1>
                <p className="text-zinc-400">{current.desc}</p>
              </div>

              <ContentComponent />
            </main>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {view === 'landing' && <Landing />}
      {view === 'dashboard' && <Dashboard />}
      {showVerification && <VerificationModal />}
      
      {/* Centralized Task Modal Rendering */}
      <TaskModals /> 
      
      {playingVideo && <VideoPlayer task={playingVideo} onClose={() => setPlayingVideo(null)} />}
      {verifyingTask && <VerificationUploadModal task={verifyingTask} onClose={() => setVerifyingTask(null)} />} 
    </div>
  );
}