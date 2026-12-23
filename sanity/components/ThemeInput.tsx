'use client'

import {set, type StringInputProps} from 'sanity'
import {getWebsiteTheme, websiteThemes} from '../../lib/themes'

export function ThemeInput(props: StringInputProps) {
  const selected = getWebsiteTheme(props.value)

  return (
    <div>
      {props.renderDefault(props)}
      <div role="group" aria-label="Website theme previews" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 12, marginTop: 16}}>
        {websiteThemes.map(theme => {
          const active = theme.id === selected.id
          const c = theme.colors
          return (
            <button
              key={theme.id}
              type="button"
              aria-pressed={active}
              aria-label={`${theme.name}. ${theme.description}`}
              disabled={props.readOnly}
              onClick={() => props.onChange(set(theme.id))}
              style={{display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', textAlign: 'left', color: c.ink, background: c.surface, border: `2px solid ${active ? c.accent : c.stone}`, borderRadius: 10, cursor: props.readOnly ? 'default' : 'pointer', opacity: props.readOnly ? 0.65 : 1, boxShadow: active ? `0 0 0 1px ${c.accent}` : 'none'}}
            >
              <span aria-hidden="true" style={{display: 'block', width: '100%', background: c.paper, padding: 16}}>
                <span style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
                  <span style={{fontSize: 11, fontWeight: 800, letterSpacing: 2}}>HMART</span>
                  <span style={{width: 36, height: 6, borderRadius: 4, background: c.primary}} />
                </span>
                <span style={{display: 'block', fontFamily: 'Georgia, serif', fontSize: 24, lineHeight: 1.15}}>Built for<br />your vision.</span>
                <span style={{display: 'inline-block', marginTop: 12, padding: '6px 12px', borderRadius: 20, color: '#fff', background: c.accent, fontSize: 10, fontWeight: 700}}>Explore materials</span>
                <span style={{display: 'flex', marginTop: 16, height: 14, borderRadius: 4, overflow: 'hidden'}}>
                  {[c.primaryDark, c.primary, c.sage, c.accent, c.stone].map((color, index) => <span key={index} style={{flex: 1, background: color}} />)}
                </span>
              </span>
              <span style={{display: 'block', padding: 14}}>
                <span style={{display: 'block', fontSize: 14, fontWeight: 700}}>{theme.name}{active ? ' ✓' : ''}</span>
                <span style={{display: 'block', marginTop: 5, fontSize: 12, lineHeight: 1.5, color: c.muted}}>{theme.description}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p style={{margin: '12px 0 0', fontSize: 13, lineHeight: 1.5}}>Select a palette, then publish Site settings to apply it across the website. Previews show the palette; your content and photos stay the same.</p>
    </div>
  )
}
