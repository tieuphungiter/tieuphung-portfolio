const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const logos = [
  {
    src: '/claude-certified-architect-foundations%20(513).png',
    alt: 'Claude Certified Architect – Foundations',
  },
  {
    src: '/claude-certified-developer-foundations_504.png',
    alt: 'Claude Certified Developer – Foundations',
  },
  {
    src: '/uc-davis-coursera.webp',
    alt: 'UC Davis – Coursera',
  },
  {
    src: '/udemy.png',
    alt: 'Udemy',
  },
  {
    src: '/IBM.png',
    alt: 'IBM',
  },
  {
    src: '/Elsevier_logo_2019.svg.webp',
    alt: 'Elsevier',
  },
]

export default function LogoStrip() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 mb-3">
      {logos.map((logo) => (
        <div
          key={logo.src}
          className="flex items-center justify-center h-24 p-4 rounded-2xl border border-zinc-800 bg-[#111111]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}${logo.src}`} alt={logo.alt} className="max-h-full w-auto max-w-full object-contain" />
        </div>
      ))}
    </div>
  )
}
