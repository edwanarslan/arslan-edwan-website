import { Phone, CalendarCheck } from 'lucide-react';

export function FloatingActionBar() {
  return (
    <div 
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 pt-12 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/95 to-transparent pointer-events-none"
    >
      <div 
        className="flex gap-3 max-w-md mx-auto pointer-events-auto"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <a 
          href="/book" 
          className="flex-1 flex items-center justify-center gap-2 bg-black/80 backdrop-blur-md border border-[#C9A84C]/30 text-white rounded-full py-4 font-medium shadow-2xl active:scale-95 transition-transform"
        >
          <Phone size={18} className="text-[#C9A84C]" />
          <span>Call</span>
        </a>
        <a 
          href={`${import.meta.env.BASE_URL}book`} 
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A84C] to-[#E2C36A] text-black rounded-full py-4 font-medium shadow-2xl active:scale-95 transition-transform"
        >
          <CalendarCheck size={18} />
          <span>Book</span>
        </a>
      </div>
    </div>
  );
}
