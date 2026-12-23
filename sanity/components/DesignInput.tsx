'use client'

import {set, type StringInputProps} from 'sanity'
import {getWebsiteDesign, websiteDesigns, type WebsiteDesign} from '../../lib/designs'

function DesignPreview({design}: {design: WebsiteDesign}) {
  const stacked = design.layout === 'stacked'
  const reverse = design.layout === 'reversed'
  const full = design.layout === 'fullbleed'
  const radius = design.id === 'soft' ? 12 : design.id === 'signature' ? 8 : design.id === 'minimal' ? 2 : 0
  const imageX = full || stacked ? 12 : reverse ? 12 : 148
  const imageY = stacked ? 92 : 34
  const imageWidth = full || stacked ? 256 : 120
  const imageHeight = stacked ? 48 : 106
  const textX = stacked ? 140 : reverse ? 148 : 22
  return <svg aria-hidden="true" viewBox="0 0 280 178" style={{display: 'block', width: '100%', background: '#f2f1ed'}}>
    <rect x="12" y="10" width="256" height="17" rx={radius / 2} fill="#fff" />
    <text x="22" y="22" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700" fill="#29352f">HMART</text>
    <path d="M203 18h12m8 0h12m8 0h14" stroke="#7b867f" strokeWidth="2" />
    <rect x={imageX} y={imageY} width={imageWidth} height={imageHeight} rx={radius} fill={full ? '#34473b' : '#cbd3c5'} />
    <path d={`M${imageX + imageWidth * 0.18} ${imageY + imageHeight * 0.8}v-${imageHeight * 0.35}l${imageWidth * 0.3} -${imageHeight * 0.22}l${imageWidth * 0.3} ${imageHeight * 0.22}v${imageHeight * 0.35}z`} fill={full ? '#536657' : '#a4b1a2'} />
    <text x={textX} y={stacked ? 47 : 61} textAnchor={stacked ? 'middle' : 'start'} fontFamily={design.font} fontWeight={design.weight} fontSize={full ? 18 : stacked ? 19 : 16} fill={full ? '#fff' : '#24312a'}>
      <tspan x={textX}>{full ? 'BUILD WITH' : 'Built for'}</tspan>
      <tspan x={textX} dy={full ? 20 : 18}>{full ? 'CONFIDENCE.' : 'your vision.'}</tspan>
    </text>
    <rect x={stacked ? 114 : textX} y={stacked ? 73 : 98} width="52" height="10" rx={radius} fill={full ? '#eac4b7' : '#a85339'} />
    {stacked ? <><rect x="12" y="149" width="38" height="20" fill="#cbd3c5" /><path d="M60 153h140m-140 8h110" stroke="#7b867f" strokeWidth="3" /></> : [12, 100, 188].map(x => <rect key={x} x={x} y="149" width="80" height="20" rx={radius / 2} fill="#fff" stroke="#ded7c8" />)}
  </svg>
}

export function DesignInput(props: StringInputProps) {
  const selected = getWebsiteDesign(props.value)
  return <div>
    {props.renderDefault(props)}
    <div role="group" aria-label="Website design previews" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12, marginTop: 16}}>
      {websiteDesigns.map(design => <button
        key={design.id} type="button" aria-pressed={selected.id === design.id}
        aria-label={`${design.name}. ${design.description}`} disabled={props.readOnly}
        onClick={() => props.onChange(set(design.id))}
        style={{display: 'flex', flexDirection: 'column', textAlign: 'left', padding: 0, overflow: 'hidden', color: '#24312a', background: '#fffdf8', border: `2px solid ${selected.id === design.id ? '#34473b' : '#ded7c8'}`, borderRadius: 10, cursor: props.readOnly ? 'default' : 'pointer', opacity: props.readOnly ? 0.65 : 1}}
      >
        <DesignPreview design={design} />
        <span style={{display: 'block', padding: 14}}>
          <span style={{display: 'block', fontSize: 14, fontWeight: 700}}>{design.name}{selected.id === design.id ? ' ✓' : ''}</span>
          <span style={{display: 'block', marginTop: 6, fontSize: 12, lineHeight: 1.5}}>{design.description}</span>
          <span style={{display: 'block', marginTop: 10, fontSize: 11, color: '#657068'}}>{design.features}</span>
        </span>
      </button>)}
    </div>
    <p style={{margin: '12px 0 0', fontSize: 13, lineHeight: 1.5}}>These previews illustrate layout and typography. Combine any design with your Website theme palette, then publish Site settings. Your content and photos are preserved.</p>
  </div>
}
