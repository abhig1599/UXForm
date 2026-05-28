import avatar from '../assets/avatar.png'
import coin from '../assets/coin.jpg'
import bannerbg from '../assets/bannerbg.png'
import bgImage from '../assets/bg2.png'

export default function HeaderIllustration() {
  return (
    <div 
      className="relative w-full h-[185px] overflow-hidden flex items-center justify-center border-slate-100"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      
      {/* Floating Gold Coin 1 (Top Left) */}
      <div className="absolute top-[25px] left-[22%] w-[52px] h-[52px] animate-float-1 z-10">
        <img src={coin} alt="Coin" className="w-full h-full object-contain rounded-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]" />
      </div>

      {/* Floating Gold Coin 2 (Top Right) */}
      <div className="absolute top-[35px] right-[24%] w-[44px] h-[44px] animate-float-2 z-10">
        <img src={coin} alt="Coin" className="w-full h-full object-contain rounded-full drop-shadow-[0_3px_6px_rgba(0,0,0,0.12)]" />
      </div>

      {/* Floating Gold Coin 3 (Right Middle) */}
      <div className="absolute top-[80px] right-[18%] w-[28px] h-[28px] animate-float-3 z-10">
        <img src={coin} alt="Coin" className="w-full h-full object-contain rounded-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]" />
      </div>

      {/* Central Interactive Avatar */}
      <div className="absolute bottom-[-16px] w-[160px] h-[180px] flex items-center justify-center z-0 select-none">
        <img src={avatar} alt="Avatar" className="w-full h-full object-contain" />
      </div>

      {/* Floating Shopify Subscriber Notification Banner */}
      <div className="absolute bottom-[20px] backdrop-blur-xs rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-slate-100/80 flex items-center gap-3 animate-float-3 z-20 max-w-[170px] select-none hover:scale-105 transition-transform duration-200">
        {/* Shopify Logo Icon container */}
        <img src={bannerbg} alt="Banner BG" className="rounded-2xl" />
      </div>
    </div>
  )
}
