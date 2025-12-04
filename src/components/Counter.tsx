import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useCounterStore } from '@/stores'
import { cn } from '@/lib/utils'

export function Counter() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-7xl font-bold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
        {count}
      </div>
      <div className="flex gap-3">
        <button
          onClick={decrement}
          className={cn(
            'p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20',
            'hover:bg-white/20 hover:scale-105 active:scale-95',
            'transition-all duration-200'
          )}
        >
          <Minus className="w-6 h-6" />
        </button>
        <button
          onClick={reset}
          className={cn(
            'p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20',
            'hover:bg-white/20 hover:scale-105 active:scale-95',
            'transition-all duration-200'
          )}
        >
          <RotateCcw className="w-6 h-6" />
        </button>
        <button
          onClick={increment}
          className={cn(
            'p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20',
            'hover:bg-white/20 hover:scale-105 active:scale-95',
            'transition-all duration-200'
          )}
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
