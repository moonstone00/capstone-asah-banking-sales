export default function Card({ color }) {
  return (
    <div className={`relative w-56 h-32 ${color} rounded-xl overflow-hidden`}>
      <div className="absolute -left-16 w-36 h-36 bg-white/10 rounded-full" />
      <div className="absolute -right-10 -bottom-6 w-20 h-20 bg-white/10 rounded-full" />
      <div className="absolute -right-1 bottom-10 w-8 h-8 bg-white/10 rounded-full" />
      <div className="relative">
        {/* <p>Tefdafdasfsing</p> */}
      </div>
    </div>
  );
}
