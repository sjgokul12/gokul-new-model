'use client'

export function TailwindIndicator() {
  if (process.env.NODE_ENV === 'production') return null

  return (
    <div
      title="Tailwind Breakpoint"
      className="fixed bottom-2 left-2 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-black/80 text-[10px] font-mono text-white shadow-md"
    >
      <span className="block sm:hidden">xs</span>
      <span className="hidden sm:block md:hidden">sm</span>
      <span className="hidden md:block lg:hidden">md</span>
      <span className="hidden lg:block xl:hidden">lg</span>
      <span className="hidden xl:block 2xl:hidden">xl</span>
      <span className="hidden 2xl:block">2xl</span>
    </div>
  )
}
