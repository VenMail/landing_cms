/* Venmail Work Engine — standalone, zero-dependency Web Component.
   Use <venmail-value-scene></venmail-value-scene> after loading this file. */
(() => {
  if (customElements.get('venmail-value-scene')) return;
  const scenes = [
    { title: 'Look professional.', detail: 'Your domain. Your identity.', name: 'Professional email' },
    { title: 'Reply faster.', detail: 'Less time in your inbox.', name: 'AI-assisted replies' },
    { title: 'Follow through.', detail: 'Keep conversations moving.', name: 'Follow-ups' },
    { title: 'Work as one.', detail: 'Shared conversations. Clear ownership.', name: 'Team collaboration' },
    { title: 'Make every lead count.', detail: 'Turn conversations into opportunities.', name: 'Sales opportunities' },
  ];
  const styles = `
    :host{display:block;position:relative;inline-size:100%;max-inline-size:650px;min-inline-size:0;color:var(--venmail-scene-ink,#27201c);font-family:inherit;isolation:isolate;container-type:inline-size;--accent:#c23d13;--muted:#76665c;}
    *,*::before,*::after{box-sizing:border-box}
    .scene{position:relative;margin:0;inline-size:100%;overflow:hidden;contain:layout style paint;}
    .art{display:block;width:100%;height:auto;overflow:hidden;aspect-ratio:600/430;max-block-size:370px;}
    .back-glow{opacity:.85;}
    .stage{opacity:0;transform:translateY(9px) scale(.985);transform-origin:center;transform-box:fill-box;transition:opacity .48s ease,transform .68s cubic-bezier(.2,.75,.2,1);pointer-events:none;}
    .stage[data-active]{opacity:1;transform:translateY(0) scale(1);}
    .core{transform-origin:center;transform-box:fill-box;animation:float 5.6s ease-in-out infinite;}
    .ground-shadow{transform-origin:center;transform-box:fill-box;animation:breathe 5.6s ease-in-out infinite;}
    .orbit-bead{offset-path:path('M 111 290 C 123 218 249 190 348 206 C 455 222 510 278 477 324 C 442 374 303 388 199 352 C 140 332 108 307 111 290 Z');animation:orbit 8s linear infinite;}
    .orbit-bead.second{animation-delay:-4s;opacity:.48;}
    .pulse-ring{transform-origin:center;transform-box:fill-box;animation:pulse 3s ease-out infinite;}
    .wire{stroke-dasharray:3 7;animation:dash 1.8s linear infinite;}
    .stage[data-active] .glass-card{animation:card-rise .7s cubic-bezier(.2,.8,.2,1) both;}
    .stage[data-active] .little-token{animation:token-rise .9s .10s cubic-bezier(.2,.8,.2,1) both;}
    .stage[data-active] .detail-mark{animation:mark-rise .6s .35s cubic-bezier(.2,.8,.2,1) both;}
    .glass-card,.little-token,.detail-mark{transform-box:fill-box;transform-origin:center;}
    .copy{position:relative;min-block-size:74px;text-align:center;margin:-3px auto 0;padding:0 16px;}
    .value{font-size:clamp(22px,4.3cqw,32px);font-weight:680;line-height:1.14;letter-spacing:-.045em;margin:0;color:inherit;text-wrap:balance;}
    .detail{font-size:clamp(12px,2.45cqw,15px);color:var(--muted);margin:7px 0 0;line-height:1.4;text-wrap:balance;}
    .copy.enter{animation:copy-in .5s cubic-bezier(.2,.75,.2,1) both;}
    .controls{display:flex;justify-content:center;align-items:center;gap:8px;margin:0 auto 3px;}
    button{font:inherit;cursor:pointer;display:grid;place-items:center;border:0;background:none;color:var(--muted);padding:0;min-height:44px;min-width:44px;touch-action:manipulation;}
    button:focus-visible{outline:2px solid #b94321;outline-offset:2px;border-radius:8px;}
    .dot{min-width:44px;min-height:44px;}
    .dot::before{content:'';display:block;width:7px;height:7px;border-radius:20px;background:#cdb9aa;transition:width .25s ease,background .25s ease;}
    .dot[aria-pressed=true]::before{width:22px;background:var(--accent);}
    .toggle{border:1px solid #ddcdbf;border-radius:50%;margin-left:4px;width:44px;height:44px;}
    .toggle:hover{background:#fffaf6;color:var(--accent)}
    .toggle svg{width:13px;height:13px;fill:currentColor;}
    .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;}
    :host([data-paused]) .core,:host([data-paused]) .ground-shadow,:host([data-paused]) .orbit-bead,:host([data-paused]) .pulse-ring,:host([data-paused]) .wire{animation-play-state:paused;}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes breathe{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(.91);opacity:.48}}
    @keyframes orbit{from{offset-distance:0%}to{offset-distance:100%}}
    @keyframes pulse{0%{transform:scale(.8);opacity:.65}85%,100%{transform:scale(1.14);opacity:0}}
    @keyframes dash{to{stroke-dashoffset:-20}}
    @keyframes card-rise{from{transform:translateY(12px) scale(.94);opacity:0}to{transform:translateY(0) scale(1);opacity:1}}
    @keyframes token-rise{from{transform:translateY(8px) scale(.85);opacity:0}to{transform:translateY(0) scale(1);opacity:1}}
    @keyframes mark-rise{from{transform:scale(.72);opacity:0}to{transform:scale(1);opacity:1}}
    @keyframes copy-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.stage[data-active]{transform:none}}
    @media(max-width:480px){.copy{min-height:68px}.controls{gap:4px}.toggle{min-height:44px;min-width:44px}.value{font-size:23px}}
  `;
  const svg = `
  <svg class="art" viewBox="0 0 600 430" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="halo"><stop stop-color="#ffb773" stop-opacity=".36"/><stop offset=".55" stop-color="#ffcba6" stop-opacity=".15"/><stop offset="1" stop-color="#ffe1c7" stop-opacity="0"/></radialGradient>
      <radialGradient id="shadow"><stop stop-color="#8a492d" stop-opacity=".2"/><stop offset="1" stop-color="#8a492d" stop-opacity="0"/></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2=".85" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff" stop-opacity=".96"/><stop offset=".56" stop-color="#fff8f2" stop-opacity=".77"/><stop offset="1" stop-color="#ffe4d0" stop-opacity=".85"/></linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#eab99a" stop-opacity=".76"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffddba"/><stop offset=".55" stop-color="#df7641"/><stop offset="1" stop-color="#ab3618"/></linearGradient>
      <linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffdf9"/><stop offset=".47" stop-color="#fff1e0"/><stop offset="1" stop-color="#f8c4a4"/></linearGradient>
      <linearGradient id="shellHighlight" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".92"/><stop offset=".45" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
      <linearGradient id="envelope" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8e62"/><stop offset=".56" stop-color="#f55b30"/><stop offset="1" stop-color="#c23b14"/></linearGradient>
      <linearGradient id="fold" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#ffae7b"/><stop offset="1" stop-color="#eb5427"/></linearGradient>
      <linearGradient id="letter" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#ffe4c7"/></linearGradient>
      <linearGradient id="orb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff7e6"/><stop offset=".4" stop-color="#ffac69"/><stop offset="1" stop-color="#d74318"/></linearGradient>
      <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d99568" stop-opacity=".05"/><stop offset=".45" stop-color="#e9a375" stop-opacity=".8"/><stop offset="1" stop-color="#d99568" stop-opacity=".07"/></linearGradient>
      <filter id="cardShadow" x="-35%" y="-45%" width="180%" height="220%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#875234" flood-opacity=".14"/></filter>
      <filter id="coreShadow" x="-40%" y="-35%" width="190%" height="205%"><feDropShadow dx="8" dy="20" stdDeviation="15" flood-color="#9c522d" flood-opacity=".24"/></filter>
      <filter id="dotGlow" x="-120%" y="-120%" width="340%" height="340%"><feGaussianBlur stdDeviation="3"/></filter>
      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#d4ad92" stroke-width=".6" stroke-opacity=".24"/></pattern>
      <radialGradient id="gridFade"><stop stop-color="#fff"/><stop offset=".73" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="gridMask"><ellipse cx="301" cy="230" rx="256" ry="191" fill="url(#gridFade)"/></mask>
      <symbol id="sparkle" viewBox="0 0 24 24"><path d="M12 1.5c1.1 6.3 3.3 8.6 9.5 10-6.2 1.5-8.4 3.8-9.5 10-1.4-6.2-3.6-8.5-9.5-10 5.9-1.4 8.1-3.7 9.5-10Z" fill="currentColor"/><path d="M20 1v5M17.5 3.5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
      <symbol id="check" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
      <symbol id="mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
      <symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
      <symbol id="user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" fill="currentColor"/><path d="M5 20v-2a7 7 0 0 1 14 0v2Z" fill="currentColor"/></symbol>
      <symbol id="arrow" viewBox="0 0 24 24"><path d="M4 18 11 11l4 4 6-10m-6 0h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    </defs>
    <ellipse class="back-glow" cx="300" cy="218" rx="278" ry="205" fill="url(#halo)"/>
    <g mask="url(#gridMask)" opacity=".55"><rect x="42" y="35" width="516" height="365" fill="url(#grid)"/></g>
    <!-- A faint spatial grid, not a background panel: edges fade into the hero. -->
    <g fill="none" stroke="#deaf91" stroke-linecap="round" opacity=".32">
      <path d="M80 195h16m-8-8v16M518 206h12m-6-6v12M156 58h10m-5-5v10M443 366h10m-5-5v10"/>
      <circle cx="302" cy="207" r="167" stroke-dasharray="1 9"/>
      <path d="M159 86C255 27 427 49 472 170" stroke-dasharray="3 8"/>
    </g>
    <!-- Physical depth: a soft shadow, several tilted holographic platform rings. -->
    <ellipse class="ground-shadow" cx="309" cy="347" rx="172" ry="43" fill="url(#shadow)"/>
    <ellipse cx="300" cy="303" rx="190" ry="80" transform="rotate(8 300 303)" fill="#fff9f3" fill-opacity=".24" stroke="url(#orbitStroke)" stroke-width="1.25"/>
    <ellipse cx="300" cy="303" rx="153" ry="63" transform="rotate(8 300 303)" fill="none" stroke="#dfa67e" stroke-opacity=".36" stroke-width=".9"/>
    <ellipse class="pulse-ring" cx="300" cy="303" rx="132" ry="55" transform="rotate(8 300 303)" fill="none" stroke="#ff9c64" stroke-width="1.2" opacity=".48"/>
    <path d="M111 290 C123 218 249 190 348 206 C455 222 510 278 477 324 C442 374 303 388 199 352 C140 332 108 307 111 290Z" fill="none" stroke="#df9d75" stroke-width="1" stroke-opacity=".42" stroke-dasharray="2 6"/>
    <g class="orbit-bead"><circle r="8" fill="#ff985e" opacity=".65" filter="url(#dotGlow)"/><circle r="3.2" fill="#ef7039"/><circle cx="-1" cy="-1" r="1" fill="#fff"/></g>
    <g class="orbit-bead second"><circle r="3" fill="#c66b41"/></g>
    <!-- A single sculpted mail hub. Extruded sides, refracted orange edges and glass face. -->
    <g class="core">
      <g filter="url(#coreShadow)" transform="translate(177 82)">
        <path d="M23 15Q8 23 8 40V183Q8 204 29 214L159 249Q175 254 188 245L219 222Q228 214 228 199V55Q228 34 206 24L76 0Q59-4 44 5Z" fill="url(#edge)" stroke="#d89a75" stroke-width=".8"/>
        <path d="M8 40Q8 21 28 15L57 4Q71-1 84 2L206 28Q227 34 227 55L193 77 31 47Z" fill="#fff4df" fill-opacity=".77" stroke="#fff" stroke-opacity=".65"/>
        <path d="M192 75 227 55V199Q227 215 216 223L187 245Q173 253 158 249L163 226Z" fill="url(#edge)" stroke="#da8f66" stroke-width=".7"/>
        <path d="M16 25Q9 30 9 45V181Q9 200 30 207L156 241Q179 247 192 230Q198 222 198 205V67Q198 49 178 43L46 15Q28 11 16 25Z" fill="url(#shell)" stroke="#fff9f0" stroke-width="2"/>
        <path d="M26 34Q20 38 20 49V177Q20 192 35 197L155 229Q174 234 184 222Q188 215 188 203V70Q188 57 174 52L43 25Q31 22 26 34Z" fill="none" stroke="#e6a783" stroke-opacity=".55" stroke-width=".9"/>
        <path d="M16 25Q28 11 46 15L178 43Q198 49 198 67V88L9 132V45Q9 30 16 25Z" fill="url(#shellHighlight)"/>
        <path d="M198 74v127q0 18-8 26" fill="none" stroke="#fff6e7" stroke-width="1.5" stroke-opacity=".85"/>
        <!-- Brand-like mail symbol with dimensional front and flap; not an official logo replacement. -->
        <g transform="translate(47 63) matrix(1 .22 0 1 0 0)">
          <path d="M5 44 57 8 109 44 109 108Q109 118 99 118H15Q5 118 5 108Z" fill="#b43d20" opacity=".17" transform="translate(3 5)"/>
          <path d="M0 39 57 0 114 39 114 104Q114 113 105 113H9Q0 113 0 104Z" fill="#cd451e" stroke="#c43f1a" stroke-width=".7"/>
          <path d="M10 36 57 4 104 36 57 67Z" fill="#ffad77" opacity=".84"/>
          <rect x="22" y="17" width="70" height="68" rx="5" fill="url(#letter)" stroke="#fff" stroke-width=".8"/>
          <path d="M36 33H77M36 42H69" stroke="#e1a385" stroke-width="3" stroke-linecap="round" opacity=".8"/>
          <path d="M0 39 57 76 114 39V104Q114 113 105 113H9Q0 113 0 104Z" fill="url(#envelope)" stroke="#e45126" stroke-width=".8"/>
          <path d="M0 104 57 62 114 104Q114 113 105 113H9Q0 113 0 104Z" fill="url(#fold)" stroke="#f9a175" stroke-width=".6"/>
          <path d="m1 40 56 36 56-36" fill="none" stroke="#ffd2af" stroke-width="1.2" opacity=".92"/>
        </g>
        <path d="M36 187 77 198" stroke="#d88b64" stroke-width="2" stroke-linecap="round" opacity=".65"/>
        <circle cx="151" cy="211" r="3.8" fill="#ffac76" stroke="#fff" stroke-width="1.2"/>
      </g>
      <path d="M193 111 223 104 350 132" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>
      <path d="M403 164V273" stroke="#fff3e5" stroke-opacity=".56" stroke-width="1"/>
    </g>
    <!-- Each state tells a distinct business story. Text remains intentionally sparse. -->
    <g class="stage" data-index="0" data-active="">
      <path class="wire" d="M145 140Q185 110 219 149M388 261Q445 273 474 244" fill="none" stroke="#d77945" stroke-width="1.4" stroke-linecap="round"/>
      <g transform="translate(28 69)"><g class="glass-card" filter="url(#cardShadow)">
        <rect x="0" y="0" width="218" height="79" rx="16" fill="url(#glass)" stroke="url(#rim)"/>
        <rect x="12" y="16" width="45" height="45" rx="12" fill="#fce8d9" stroke="#fff"/>
        <use href="#mail" x="23" y="27" width="23" height="23" style="color:#bd4b22"/>
        <text x="68" y="31" fill="#8a6e5c" font-size="10.5" font-weight="550">YOUR BUSINESS EMAIL</text>
        <text x="68" y="48" fill="#443025" font-size="12.8" font-weight="650">@yourbusiness.com</text>
        <path d="M68 58h71" stroke="#e5b89c" stroke-width="2" stroke-linecap="round"/>
      </g></g>
      <g transform="translate(425 208)"><g class="little-token" filter="url(#cardShadow)"><rect width="89" height="72" rx="18" fill="url(#glass)" stroke="url(#rim)"/><path d="m45 14 17 6v15c0 13-17 19-17 19S28 48 28 35V20Z" fill="#f5d8bf" stroke="#d38b5d" stroke-width="1.1"/><use href="#check" x="34" y="25" width="22" height="22" style="color:#a14a25"/></g></g>
    </g>
    <g class="stage" data-index="1">
      <path class="wire" d="M137 231Q157 213 184 218M371 169Q395 148 427 135" fill="none" stroke="#dc8653" stroke-width="1.4"/>
      <g transform="translate(61 194)"><g class="little-token" filter="url(#cardShadow)"><rect width="77" height="65" rx="17" fill="url(#glass)" stroke="url(#rim)"/><use href="#mail" x="21" y="14" width="35" height="35" style="color:#b75930"/><circle cx="62" cy="12" r="4" fill="#f56e3b" stroke="#fff" stroke-width="1.5"/></g></g>
      <g transform="translate(350 63)"><g class="glass-card" filter="url(#cardShadow)">
        <rect width="207" height="112" rx="18" fill="url(#glass)" stroke="url(#rim)"/>
        <rect x="13" y="13" width="33" height="33" rx="10" fill="#ffebd9" stroke="#fff"/>
        <use href="#sparkle" x="20" y="20" width="19" height="19" style="color:#c04b1e"/>
        <text x="54" y="27" fill="#372a21" font-size="13" font-weight="650">Reply drafted</text>
        <text x="54" y="41" fill="#8b7161" font-size="10.5">Ready for review</text>
        <path d="M17 60h166M17 70h139M17 80h98" stroke="#d5b7a4" stroke-width="3" stroke-linecap="round" opacity=".76"/>
        <rect x="137" y="88" width="55" height="16" rx="8" fill="#f4ddc7"/><text x="164.5" y="99" fill="#9e4b25" font-size="9" font-weight="650" text-anchor="middle">Review</text>
      </g></g>
      <g transform="translate(386 189)"><g class="detail-mark"><circle r="11" fill="url(#orb)" stroke="#fff"/><use href="#sparkle" x="-6" y="-6" width="12" height="12" style="color:white"/></g></g>
    </g>
    <g class="stage" data-index="2">
      <path class="wire" d="M127 181Q163 169 200 186M376 239Q421 228 455 205" fill="none" stroke="#d97c45" stroke-width="1.4"/>
      <g transform="translate(46 110)"><g class="glass-card" filter="url(#cardShadow)">
        <rect width="191" height="93" rx="16" fill="url(#glass)" stroke="url(#rim)"/>
        <rect x="13" y="14" width="37" height="37" rx="11" fill="#fce7d4" stroke="#fff"/>
        <use href="#clock" x="20" y="21" width="23" height="23" style="color:#b64b26"/>
        <text x="59" y="29" fill="#443025" font-size="13" font-weight="650">Follow-up due</text>
        <text x="59" y="44" fill="#846b5a" font-size="10.5">Customer proposal</text>
        <rect x="13" y="62" width="165" height="20" rx="8" fill="#fff9f3" stroke="#ead4c3"/>
        <circle cx="25" cy="72" r="3.2" fill="#e47540"/><text x="34" y="75.5" fill="#9d4c27" font-size="10.5" font-weight="600">Today</text><use href="#check" x="159" y="66" width="12" height="12" style="color:#b85b2d"/>
      </g></g>
      <g transform="translate(428 186)"><g class="little-token" filter="url(#cardShadow)"><rect width="88" height="76" rx="18" fill="url(#glass)" stroke="url(#rim)"/><rect x="24" y="17" width="40" height="40" rx="9" fill="#fff6ea" stroke="#d8a27e"/><path d="M24 29h40M35 13v9M53 13v9" fill="none" stroke="#ba5729" stroke-width="2.5" stroke-linecap="round"/><use href="#check" x="33" y="33" width="22" height="22" style="color:#bb5428"/></g></g>
    </g>
    <g class="stage" data-index="3">
      <path class="wire" d="M142 241Q159 224 193 221M385 160Q413 142 442 147" fill="none" stroke="#d97c45" stroke-width="1.4"/>
      <g transform="translate(57 198)"><g class="little-token" filter="url(#cardShadow)"><rect width="86" height="70" rx="18" fill="url(#glass)" stroke="url(#rim)"/><circle cx="35" cy="34" r="17" fill="#e8c5a6" stroke="#fff" stroke-width="1.7"/><use href="#user" x="23" y="22" width="24" height="24" style="color:#8e512d"/><circle cx="53" cy="39" r="16" fill="#f6d8c2" stroke="#fff" stroke-width="1.7"/><use href="#user" x="42" y="28" width="22" height="22" style="color:#bd5a2f"/></g></g>
      <g transform="translate(350 67)"><g class="glass-card" filter="url(#cardShadow)">
        <rect width="207" height="106" rx="17" fill="url(#glass)" stroke="url(#rim)"/>
        <text x="16" y="24" fill="#443025" font-size="13" font-weight="650">Shared inbox</text>
        <rect x="13" y="34" width="181" height="58" rx="10" fill="#fffaf5" stroke="#ebd2bc"/>
        <circle cx="32" cy="52" r="9" fill="#ecd2bc"/><use href="#user" x="25" y="45" width="14" height="14" style="color:#976240"/>
        <path d="M47 49h61M47 57h94" stroke="#c9ac98" stroke-width="2.7" stroke-linecap="round"/>
        <circle cx="35" cy="77" r="9" fill="#f6c2a3" stroke="#fff"/><circle cx="47" cy="77" r="9" fill="#d4c5af" stroke="#fff"/><circle cx="59" cy="77" r="9" fill="#eac4ad" stroke="#fff"/>
        <text x="72" y="80.5" fill="#9f542e" font-size="10.5" font-weight="600">Assigned to team</text>
      </g></g>
    </g>
    <g class="stage" data-index="4">
      <path class="wire" d="M139 177Q163 161 190 166M386 239Q420 209 458 208" fill="none" stroke="#d97c45" stroke-width="1.4"/>
      <g transform="translate(39 105)"><g class="little-token" filter="url(#cardShadow)"><rect width="108" height="75" rx="18" fill="url(#glass)" stroke="url(#rim)"/><circle cx="34" cy="36" r="17" fill="#f3d3b8" stroke="#fff"/><use href="#user" x="22" y="24" width="24" height="24" style="color:#a05a33"/><path d="M58 29h35M58 39h24M58 49h29" stroke="#cfa98e" stroke-width="3" stroke-linecap="round"/></g></g>
      <g transform="translate(366 169)"><g class="glass-card" filter="url(#cardShadow)">
        <rect width="185" height="115" rx="17" fill="url(#glass)" stroke="url(#rim)"/>
        <text x="14" y="24" fill="#443025" font-size="13" font-weight="650">New opportunity</text>
        <rect x="14" y="35" width="157" height="64" rx="11" fill="#fffaf4" stroke="#ead3c0"/>
        <path d="M26 86h132M26 50v36" stroke="#e3c9b6" fill="none" stroke-width="1"/>
        <path d="M30 82 56 70 80 75 109 56 128 60 151 45v41H30Z" fill="#fbe0cb" opacity=".8"/>
        <path d="M30 82 56 70 80 75 109 56 128 60 151 45" fill="none" stroke="#ce6a37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="151" cy="45" r="3" fill="#d76d38" stroke="#fff"/>
      </g></g>
      <g transform="translate(414 107)"><g class="detail-mark"><circle r="18" fill="url(#orb)" stroke="#fff" stroke-width="1.2"/><use href="#arrow" x="-10" y="-10" width="20" height="20" style="color:white"/></g></g>
    </g>
    <!-- Tiny optical highlights. -->
    <g fill="#fff" stroke="#edbc94" stroke-width=".75"><path d="M301 48v9m-4.5-4.5h9" stroke-linecap="round"/><circle cx="163" cy="328" r="2.4"/><circle cx="478" cy="135" r="2.1"/><circle cx="422" cy="342" r="2.1"/></g>
  </svg>`;
  const pauseIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="2.8" height="10" rx="1"/><rect x="7.2" y="1" width="2.8" height="10" rx="1"/></svg>';
  const nextIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 2v8l7-4Z"/><rect x="9" y="2" width="1.5" height="8" rx=".5"/></svg>';
  const playIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.6a.65.65 0 0 0-1 .55v7.7a.65.65 0 0 0 1 .55l7-3.85a.65.65 0 0 0 0-1.1Z"/></svg>';
  class VenmailValueScene extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = `<style>${styles}</style><figure class="scene" aria-label="Venmail business benefits: professional domain email, AI-assisted replies, follow-ups, teamwork and sales opportunities.">${svg}<figcaption class="copy"><p class="value">${scenes[0].title}</p><p class="detail">${scenes[0].detail}</p></figcaption></figure><div class="controls" role="group" aria-label="Explore Venmail benefits">${scenes.map((s,i)=>`<button type="button" class="dot" aria-label="${s.name}" title="${s.name}" aria-pressed="${i===0}"></button>`).join('')}<button type="button" class="toggle" aria-label="Pause animation" title="Pause animation">${pauseIcon}</button></div><span class="sr-only" role="status" aria-live="polite"></span>`;
      this._index=0; this._timer=null; this._visible=true; this._userPaused=false; this._duration=3100; this._connected=false;
      this._mq=matchMedia('(prefers-reduced-motion: reduce)');
      this._stages=[...this.shadowRoot.querySelectorAll('.stage')];
      this._dots=[...this.shadowRoot.querySelectorAll('.dot')];
      this._copy=this.shadowRoot.querySelector('.copy');
      this._value=this.shadowRoot.querySelector('.value');
      this._detail=this.shadowRoot.querySelector('.detail');
      this._toggle=this.shadowRoot.querySelector('.toggle');
      this._status=this.shadowRoot.querySelector('[role=status]');
      this._dots.forEach((button,i)=>button.addEventListener('click',()=>{this._userPaused=true;this._show(i,true);this._sync();}));
      this._toggle.addEventListener('click',()=>{if(this._mq.matches){this._show((this._index+1)%scenes.length,true);return;}this._userPaused=!this._userPaused;this._sync();});
      this._onVisibility=()=>this._sync();
      this._onMotion=()=>this._sync();
    }
    connectedCallback(){
      if(this._connected)return;this._connected=true;
      this._visible=true;
      document.addEventListener('visibilitychange',this._onVisibility);
      this._mq.addEventListener('change',this._onMotion);
      if('IntersectionObserver' in window){this._io=new IntersectionObserver(([entry])=>{this._visible=entry.isIntersecting;this._sync();},{threshold:.05});this._io.observe(this);}
      this._sync();
    }
    disconnectedCallback(){this._connected=false;clearTimeout(this._timer);this._io?.disconnect();document.removeEventListener('visibilitychange',this._onVisibility);this._mq.removeEventListener('change',this._onMotion);}
    _show(index,manual=false){
      this._index=index; const data=scenes[index];
      this._stages.forEach((stage,i)=>stage.toggleAttribute('data-active',i===index));
      this._dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
      this._value.textContent=data.title;this._detail.textContent=data.detail;
      this._copy.classList.remove('enter');void this._copy.offsetWidth;this._copy.classList.add('enter');
      if(manual)this._status.textContent=data.title+' '+data.detail;
    }
    _sync(){
      clearTimeout(this._timer);
      const reduced=this._mq.matches, playing=this._connected&&this._visible&&!document.hidden&&!this._userPaused&&!reduced;
      this.toggleAttribute('data-paused',!playing);
      const paused=this._userPaused||reduced;
      this._toggle.innerHTML=reduced?nextIcon:paused?playIcon:pauseIcon;
      const label=reduced?'Next benefit (reduced motion)':paused?'Play animation':'Pause animation';
      this._toggle.setAttribute('aria-label',label);this._toggle.title=label;
      if(playing)this._timer=setTimeout(()=>{this._show((this._index+1)%scenes.length);this._sync();},this._duration);
    }
  }
  customElements.define('venmail-value-scene',VenmailValueScene);
})();
