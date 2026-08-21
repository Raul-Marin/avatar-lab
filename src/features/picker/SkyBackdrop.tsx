type CloudDepth = 'far' | 'mid' | 'near'

const clouds = [
  { className: 'a', seed: 4, depth: 'far' },
  { className: 'b', seed: 11, depth: 'mid' },
  { className: 'c', seed: 19, depth: 'near' },
  { className: 'd', seed: 7, depth: 'far' },
  { className: 'e', seed: 23, depth: 'mid' },
  { className: 'f', seed: 15, depth: 'near' },
] as const

export function SkyBackdrop() {
  return (
    <div className="sky-run" aria-hidden="true">
      {clouds.map(cloud => (
        <Cloud key={cloud.className} {...cloud} />
      ))}
    </div>
  )
}

function Cloud({ className, seed, depth }: { className: string; seed: number; depth: CloudDepth }) {
  const fluff = `sky-fluff-${seed}`
  const fill = `sky-fill-${seed}`
  const scale = depth === 'far' ? 46 : depth === 'mid' ? 64 : 84
  const blur = depth === 'far' ? 11 : depth === 'mid' ? 8 : 5

  return (
    <svg className={`sky-cloud ${depth} ${className}`} viewBox="0 0 980 430" fill="none">
      <defs>
        <linearGradient id={fill} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.95" />
          <stop offset="70%" stop-color="white" stop-opacity="0.7" />
          <stop offset="100%" stop-color="currentColor" stop-opacity="0.55" />
        </linearGradient>
        <filter id={fluff} x="-28%" y="-36%" width="156%" height="172%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.007 0.012"
            numOctaves="4"
            seed={seed}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <g filter={`url(#${fluff})`} fill={`url(#${fill})`}>
        {moundsFor(seed)}
      </g>
    </svg>
  )
}

function moundsFor(seed: number) {
  if (seed % 3 === 0) {
    return (
      <>
        <ellipse cx="320" cy="260" rx="180" ry="80" />
        <ellipse cx="480" cy="230" rx="150" ry="96" />
        <ellipse cx="620" cy="248" rx="130" ry="74" />
        <ellipse cx="410" cy="180" rx="110" ry="78" />
        <ellipse cx="220" cy="230" rx="90" ry="58" />
      </>
    )
  }

  if (seed % 3 === 1) {
    return (
      <>
        <ellipse cx="250" cy="268" rx="228" ry="92" />
        <ellipse cx="430" cy="236" rx="210" ry="118" />
        <ellipse cx="610" cy="250" rx="196" ry="100" />
        <ellipse cx="340" cy="176" rx="142" ry="96" />
        <ellipse cx="520" cy="164" rx="128" ry="88" />
        <ellipse cx="700" cy="214" rx="118" ry="78" />
        <ellipse cx="180" cy="220" rx="108" ry="70" />
      </>
    )
  }

  return (
    <>
      <ellipse cx="400" cy="250" rx="240" ry="100" />
      <ellipse cx="560" cy="210" rx="160" ry="110" />
      <ellipse cx="260" cy="228" rx="140" ry="86" />
      <ellipse cx="470" cy="168" rx="100" ry="72" />
      <ellipse cx="720" cy="240" rx="88" ry="60" />
    </>
  )
}
