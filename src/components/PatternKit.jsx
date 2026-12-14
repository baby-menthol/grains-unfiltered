import { forwardRef } from 'react'
export const palettes = [
  ['After Rain', '#6d958b', '#f0e6c8'], ['Tomato Season', '#d95d39', '#f4d7a1'],
  ['Blue Hour', '#333b82', '#e9d9b3'], ['Plum Jam', '#6c4a72', '#f8b86e'], ['Moon Milk', '#ded7c7', '#232329'],
  ['Tangerine', '#ff8b5e', '#18202d'], ['Pistachio', '#b8e986', '#2638aa'], ['Ink', '#18202d', '#f8fa90'],
]
export const patterns = [
  ['Double Dream', 'arches', 'Nia Tavares'], ['Soft Current', 'waves', 'Milo Osei'], ['Small Hours', 'dots', 'Etta Lin'],
  ['Side Step', 'steps', 'Grain archive'], ['Loose Leaf', 'leaves', 'Grain archive'], ['Paper Moon', 'rings', 'Mina Rhee'],
  ['Pollen Press', 'zigzag', 'Theo Cole'], ['Cedar Loop', 'cross', 'Pia Moro'], ['Tidal Type', 'stars', 'Ishaan Bell'],
  ['Night Grid', 'grid', 'Rae Kim'], ['Sundial', 'triangles', 'Mina Rhee'], ['Morse Meadow', 'petals', 'Theo Cole'],
]
export const defaultControls = { scale: 72, rotate: 0, density: 55, stroke: 16, opacity: 100, offsetX: 0, offsetY: 0, hue: 0, saturation: 100, brightness: 100, contrast: 100, gap: 0, mirrored: false, texture: false, invert: false, mono: false, caps: true, credited: true, blend: 'normal' }

function Wordmark({ href = '#top' }) { return <a href={href} className="font-mono text-xl font-medium tracking-[-.11em] no-underline">GRAIN<sup className="ml-0.5 text-[.45em] tracking-normal"></sup></a> }
function Eyebrow({ children }) { return <p className="font-mono text-[10px] uppercase tracking-wide text-muted">{children}</p> }
function Arrow() { return <span className="ml-1 text-acid"></span> }

function PatternPaths({ kind, stroke, count, weight, caps }) {
  const common = { fill: 'none', stroke, strokeWidth: weight, strokeLinecap: caps ? 'round' : 'square' }
  const rows = Array.from({ length: count }, (_, i) => i)
  if (kind === 'arches') return rows.map(i => <path key={i} {...common} d={`M${-80+i*170} 220 C${i*170} 35,${95+i*170} 35,${175+i*170} 220 S${330+i*170} 405,${410+i*170} 220`} />)
  if (kind === 'waves') return rows.map(i => <path key={i} {...common} d={`M-100 ${60+i*100} Q50 ${-25+i*100} 200 ${60+i*100} T500 ${60+i*100} T800 ${60+i*100} T1100 ${60+i*100} T1400 ${60+i*100}`} />)
  if (kind === 'dots') return Array.from({length: count*count*2}, (_,i) => <circle key={i} fill={stroke} cx={(i%count)*120+40+(i%3)*13} cy={Math.floor(i/count)*90+30} r={Math.max(3,weight*.5)} />)
  if (kind === 'steps') return rows.map(i => <path key={i} {...common} d={`M${i*155-70} 0v150h78v150h78v150h78v150`} />)
  if (kind === 'leaves' || kind === 'petals') return rows.map(i => <path key={i} {...common} d={`M${i*150+30} 20c-90 120 80 110-30 240s100 130 10 280-20 160 30 250`} />)
  if (kind === 'rings') return Array.from({length:count+2},(_,i) => <circle key={i} {...common} cx={(i%6)*220+60} cy={Math.floor(i/6)*210+70} r={40+(i%3)*24}/>)
  if (kind === 'zigzag') return rows.map(i => <path key={i} {...common} d={`M-40 ${i*105}l90 -75 90 75 90 -75 90 75 90 -75 90 75 90 -75 90 75 90 -75 90 75`} />)
  if (kind === 'cross' || kind === 'stars') return Array.from({length:count*count},(_,i) => { const x=(i%count)*150+50,y=Math.floor(i/count)*120+40; return <path key={i} {...common} d={kind==='cross'?`M${x-26} ${y}h52M${x} ${y-26}v52`:`M${x} ${y-35}v70M${x-35} ${y}h70M${x-25} ${y-25}l50 50M${x+25} ${y-25}l-50 50`} /> })
  if (kind === 'grid') return rows.map(i => <path key={i} {...common} d={`M${i*130} 0v800M0 ${i*100}h1200`} />)
  if (kind === 'triangles') return Array.from({length:count*count},(_,i) => {const x=(i%count)*150,y=Math.floor(i/count)*125; return <path key={i} {...common} d={`M${x+70} ${y+12}l60 100H${x+10}z`}/>})
  return null
}

export const PatternSvg = forwardRef(function PatternSvg({ pattern, palette, controls, className = '', transparentBackground = false }, ref) {
  const [,,fg] = palette; const [,kind] = pattern; const n = Math.max(4, Math.round(controls.density / 9));
  const filter = `hue-rotate(${controls.hue}deg) saturate(${controls.saturation}%) brightness(${controls.brightness}%) contrast(${controls.contrast}%) ${controls.invert ? 'invert(1)' : ''} ${controls.mono ? 'grayscale(1)' : ''}`
  return <svg ref={ref} className={className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" style={{filter, opacity: controls.opacity/100, mixBlendMode: controls.blend}} xmlns="http://www.w3.org/2000/svg">{!transparentBackground && <rect width="1200" height="800" fill={palette[1]}/>}<g transform={`translate(${controls.offsetX} ${controls.offsetY}) rotate(${controls.rotate} 600 400) ${controls.mirrored ? 'translate(1200 0) scale(-1 1)' : ''} scale(${controls.scale/72+controls.gap/500})`}><PatternPaths kind={kind} stroke={fg} count={n} weight={controls.stroke} caps={controls.caps}/></g>{controls.texture && <><filter id="noise"><feTurbulence baseFrequency=".8" numOctaves="4" stitchTiles="stitch"/></filter><rect width="1200" height="800" filter="url(#noise)" opacity=".12"/></>}</svg>
})





