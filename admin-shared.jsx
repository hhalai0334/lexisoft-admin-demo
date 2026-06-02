
const { useState, useEffect, useRef, useMemo } = React;

// ── Color System ──────────────────────────────────────────────────────────────
const C = {
  bg:'#F1F5FB', surface:'#FFFFFF', border:'#E2E8F0', borderLight:'#EEF2F9',
  navy:'#0B1629', navy2:'#132038', navy3:'#1D2E4F',
  accent:'#4F7CF7', accentHover:'#3D6BEE', accentLight:'#EEF2FF',
  textPrimary:'#0B1629', textSecondary:'#5C6B8A', textMuted:'#94A3B8',
  sidebarText:'#8CA3BF', sidebarMuted:'#4A6180',
  success:'#059669', successBg:'#ECFDF5', successText:'#065F46',
  warning:'#D97706', warningBg:'#FFFBEB', warningText:'#92400E',
  danger:'#DC2626', dangerBg:'#FEF2F2', dangerText:'#991B1B',
  info:'#2563EB', infoBg:'#EFF6FF', infoText:'#1E40AF',
  purple:'#7C3AED', purpleBg:'#F5F3FF', purpleText:'#5B21B6',
  slate:'#64748B', slateBg:'#F8FAFC', slateText:'#475569',
};

const STATUS = {
  published:{bg:C.successBg,tc:C.successText},active:{bg:C.successBg,tc:C.successText},
  available:{bg:C.successBg,tc:C.successText},paid:{bg:C.successBg,tc:C.successText},
  fulfilled:{bg:C.infoBg,tc:C.infoText},completed:{bg:C.infoBg,tc:C.infoText},loaned:{bg:C.infoBg,tc:C.infoText},
  draft:{bg:C.warningBg,tc:C.warningText},pending:{bg:C.warningBg,tc:C.warningText},
  processing:{bg:C.warningBg,tc:C.warningText},'on hold':{bg:C.warningBg,tc:C.warningText},
  'due soon':{bg:C.warningBg,tc:C.warningText},
  archived:{bg:C.slateBg,tc:C.slateText},unavailable:{bg:C.slateBg,tc:C.slateText},
  cancelled:{bg:C.dangerBg,tc:C.dangerText},banned:{bg:C.dangerBg,tc:C.dangerText},
  overdue:{bg:C.dangerBg,tc:C.dangerText},refunded:{bg:C.purpleBg,tc:C.purpleText},
  rejected:{bg:C.dangerBg,tc:C.dangerText},reported:{bg:C.dangerBg,tc:C.dangerText},
  approved:{bg:C.successBg,tc:C.successText},
};

// ── Icon Component ────────────────────────────────────────────────────────────
const ICONS = {
  dashboard: ()=><><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>,
  book: ()=><><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>,
  package: ()=><><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
  lending: ()=><><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></>,
  cart: ()=><><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></>,
  users: ()=><><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
  star: ()=><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
  filetext: ()=><><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
  barchart: ()=><><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></>,
  bell: ()=><><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
  settings: ()=><><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
  activity: ()=><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>,
  search: ()=><><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  plus: ()=><><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
  filter: ()=><><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
  download: ()=><><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
  upload: ()=><><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
  edit: ()=><><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
  trash: ()=><><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
  eye: ()=><><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  chevdown: ()=><polyline points="6 9 12 15 18 9"/>,
  chevup: ()=><polyline points="18 15 12 9 6 15"/>,
  chevleft: ()=><polyline points="15 18 9 12 15 6"/>,
  chevright: ()=><polyline points="9 18 15 12 9 6"/>,
  x: ()=><><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  check: ()=><polyline points="20 6 9 17 4 12"/>,
  checkcirc: ()=><><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
  alertcirc: ()=><><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
  logout: ()=><><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  user: ()=><><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  trendup: ()=><><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  trenddown: ()=><><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></>,
  refresh: ()=><><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 100.49-4.88"/></>,
  archive: ()=><><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></>,
  copy: ()=><><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></>,
  ban: ()=><><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>,
  calendar: ()=><><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  clock: ()=><><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  mail: ()=><><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22 6 12 13 2 6"/></>,
  morev: ()=><><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></>,
  menu: ()=><><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
  image: ()=><><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
  shield: ()=><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  lock: ()=><><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></>,
  creditcard: ()=><><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
  globe: ()=><><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></>,
  layers: ()=><><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
  sliders: ()=><><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></>,
  tag: ()=><><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
  printer: ()=><><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
  dollar: ()=><><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></>,
  fileplus: ()=><><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></>,
  externallink: ()=><><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
};

const Ic = ({ n, s=16, c='currentColor', sw=1.75 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,display:'inline-block',verticalAlign:'middle'}}>
    {ICONS[n] ? ICONS[n]() : <circle cx="12" cy="12" r="10"/>}
  </svg>
);

// ── Badge ──────────────────────────────────────────────────────────────────────
const Badge = ({ s, label }) => {
  const key = (s||'').toLowerCase().replace(/\s+/g,'');
  const cfg = STATUS[key] || STATUS[(s||'').toLowerCase()] || { bg:C.slateBg, tc:C.slateText };
  return (
    <span style={{ display:'inline-flex',alignItems:'center',gap:5,padding:'3px 8px',borderRadius:20,
      background:cfg.bg,color:cfg.tc,fontSize:11,fontWeight:600,letterSpacing:'0.02em',whiteSpace:'nowrap' }}>
      <span style={{ width:6,height:6,borderRadius:'50%',background:cfg.tc,flexShrink:0 }}/>
      {label || s}
    </span>
  );
};

// ── Button ────────────────────────────────────────────────────────────────────
const Btn = ({ children, variant='primary', size='md', icon, onClick, disabled, style={} }) => {
  const base = { display:'inline-flex',alignItems:'center',gap:6,borderRadius:7,fontWeight:500,
    cursor:disabled?'not-allowed':'pointer',border:'none',transition:'all 0.15s',fontFamily:'inherit',
    fontSize: size==='sm'?12:14, padding: size==='sm'?'5px 10px':'8px 14px', opacity:disabled?0.6:1 };
  const variants = {
    primary: { background:C.accent,color:'#fff', boxShadow:'0 1px 3px rgba(79,124,247,0.3)' },
    secondary: { background:C.surface,color:C.textPrimary,border:`1px solid ${C.border}` },
    danger: { background:C.dangerBg,color:C.dangerText },
    ghost: { background:'transparent',color:C.textSecondary },
    outline: { background:'transparent',color:C.accent,border:`1px solid ${C.accent}` },
  };
  return (
    <button style={{...base,...variants[variant],...style}} onClick={onClick} disabled={disabled}
      onMouseEnter={e=>{ if(!disabled){ e.currentTarget.style.filter='brightness(0.93)'; }}}
      onMouseLeave={e=>{ e.currentTarget.style.filter=''; }}>
      {icon && <Ic n={icon} s={14}/>} {children}
    </button>
  );
};

// ── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name='?', size=32, color=C.accent }) => {
  const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  return (
    <div style={{ width:size,height:size,borderRadius:'50%',background:`${color}22`,color,
      display:'flex',alignItems:'center',justifyContent:'center',fontSize:size*0.38,fontWeight:600,flexShrink:0 }}>
      {initials}
    </div>
  );
};

// ── StatCard ──────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, trend, trendVal, icon, color=C.accent, spark }) => (
  <div style={{ background:C.surface,borderRadius:10,padding:'18px 20px',border:`1px solid ${C.borderLight}`,
    display:'flex',flexDirection:'column',gap:10, boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
      <div>
        <div style={{ fontSize:12,fontWeight:500,color:C.textMuted,letterSpacing:'0.03em',textTransform:'uppercase' }}>{label}</div>
        <div style={{ fontSize:26,fontWeight:700,color:C.textPrimary,marginTop:4,lineHeight:1 }}>{value}</div>
        {sub && <div style={{ fontSize:12,color:C.textMuted,marginTop:4 }}>{sub}</div>}
      </div>
      <div style={{ width:38,height:38,borderRadius:9,background:`${color}18`,display:'flex',alignItems:'center',justifyContent:'center' }}>
        <Ic n={icon} s={18} c={color}/>
      </div>
    </div>
    {trend !== undefined && (
      <div style={{ display:'flex',alignItems:'center',gap:5,fontSize:12 }}>
        <span style={{ display:'flex',alignItems:'center',gap:3,
          color:trend>0?C.success:trend<0?C.danger:C.textMuted,fontWeight:600 }}>
          <Ic n={trend>0?'trendup':'trenddown'} s={12} c={trend>0?C.success:C.danger}/>
          {Math.abs(trendVal||trend)}%
        </span>
        <span style={{ color:C.textMuted }}>vs last month</span>
      </div>
    )}
    {spark && <div style={{ height:40,marginTop:2 }}><MiniChart data={spark} color={color}/></div>}
  </div>
);

// ── Mini Sparkline ────────────────────────────────────────────────────────────
const MiniChart = ({ data, color=C.accent }) => {
  const w=200, h=40, pad=2;
  const max=Math.max(...data), min=Math.min(...data), range=max-min||1;
  const pts = data.map((v,i) => {
    const x = pad + (i/(data.length-1))*(w-pad*2);
    const y = h-pad - ((v-min)/range)*(h-pad*2);
    return `${x},${y}`;
  });
  const line = 'M'+pts.join(' L');
  const area = `${line} L${w-pad},${h} L${pad},${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:'100%',height:'100%'}} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg${color.slice(1)})`}/>
      <path d={line} stroke={color} strokeWidth="1.5" fill="none"/>
    </svg>
  );
};

// ── Area Chart ────────────────────────────────────────────────────────────────
const AreaChart = ({ data, labels, color=C.accent, height=160 }) => {
  const w=600, h=height;
  const max=Math.max(...data)*1.1, min=0;
  const range=max-min||1;
  const pts = data.map((v,i) => {
    const x = 40 + (i/(data.length-1))*(w-60);
    const y = 10 + ((max-v)/range)*(h-30);
    return [x,y];
  });
  const line = pts.map(([x,y],i)=>(i===0?`M${x},${y}`:`L${x},${y}`)).join(' ');
  const area = `${line} L${pts[pts.length-1][0]},${h-20} L${pts[0][0]},${h-20} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:'100%',height}} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`ac${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.01"/>
        </linearGradient>
      </defs>
      {[0,.25,.5,.75,1].map((t,i)=>{
        const y = 10 + t*(h-30);
        const val = Math.round(max - t*max);
        return <g key={i}>
          <line x1="40" y1={y} x2={w-20} y2={y} stroke={C.borderLight} strokeWidth="1"/>
          <text x="35" y={y+4} textAnchor="end" fontSize="10" fill={C.textMuted}>{val>999?`${(val/1000).toFixed(0)}k`:val}</text>
        </g>;
      })}
      <path d={area} fill={`url(#ac${color.slice(1)})`}/>
      <path d={line} stroke={color} strokeWidth="2" fill="none"/>
      {pts.map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="3" fill={color} stroke="#fff" strokeWidth="1.5"/>
      ))}
      {labels && labels.map((l,i)=>{
        const [x] = pts[i]||[0];
        return <text key={i} x={x} y={h-4} textAnchor="middle" fontSize="10" fill={C.textMuted}>{l}</text>;
      })}
    </svg>
  );
};

// ── Bar Chart ──────────────────────────────────────────────────────────────────
const BarChart = ({ data, labels, color=C.navy3, height=140 }) => {
  const max=Math.max(...data)*1.1||1;
  const w=600, h=height, bw=Math.min(40,(w-60)/(data.length*1.8));
  const gap = (w-60)/data.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:'100%',height}} preserveAspectRatio="none">
      {[0,.25,.5,.75,1].map((t,i)=>{
        const y=10+t*(h-30);
        return <line key={i} x1="40" y1={y} x2={w-20} y2={y} stroke={C.borderLight} strokeWidth="1"/>;
      })}
      {data.map((v,i)=>{
        const barH = (v/max)*(h-40);
        const x = 40 + i*gap + gap/2 - bw/2;
        const y = h-20-barH;
        return <g key={i}>
          <rect x={x} y={y} width={bw} height={barH} fill={color} rx="3" opacity="0.85"/>
          {labels && <text x={x+bw/2} y={h-4} textAnchor="middle" fontSize="10" fill={C.textMuted}>{labels[i]}</text>}
        </g>;
      })}
    </svg>
  );
};

// ── Donut Chart ───────────────────────────────────────────────────────────────
const DonutChart = ({ segments, size=120 }) => {
  const r=42, cx=60, cy=60, strokeW=14;
  const circ = 2*Math.PI*r;
  const total = segments.reduce((s,sg)=>s+sg.value,0)||1;
  let offset=0;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.borderLight} strokeWidth={strokeW}/>
      {segments.map((sg,i)=>{
        const dash = (sg.value/total)*circ;
        const el = <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={sg.color} strokeWidth={strokeW}
          strokeDasharray={`${dash} ${circ-dash}`} strokeDashoffset={-offset} strokeLinecap="round"
          style={{transform:'rotate(-90deg)',transformOrigin:'60px 60px'}}/>;
        offset += dash;
        return el;
      })}
      <text x={cx} y={cy+5} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.textPrimary}>{total.toLocaleString()}</text>
      <text x={cx} y={cy+20} textAnchor="middle" fontSize="9" fill={C.textMuted}>Total</text>
    </svg>
  );
};

// ── PageHeader ────────────────────────────────────────────────────────────────
const PageHeader = ({ title, sub, actions, breadcrumb }) => (
  <div style={{ marginBottom:24 }}>
    {breadcrumb && <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:8,fontSize:12,color:C.textMuted }}>
      {breadcrumb.map((b,i)=>(
        <React.Fragment key={i}>
          {i>0 && <Ic n="chevright" s={12} c={C.textMuted}/>}
          <span style={{ color:i===breadcrumb.length-1?C.textPrimary:C.textMuted }}>{b}</span>
        </React.Fragment>
      ))}
    </div>}
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12 }}>
      <div>
        <h1 style={{ fontSize:20,fontWeight:700,color:C.textPrimary,margin:0 }}>{title}</h1>
        {sub && <p style={{ fontSize:13,color:C.textMuted,margin:'4px 0 0 0' }}>{sub}</p>}
      </div>
      {actions && <div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>{actions}</div>}
    </div>
  </div>
);

// ── Tab Bar ───────────────────────────────────────────────────────────────────
const TabBar = ({ tabs, active, onTab }) => (
  <div style={{ display:'flex',borderBottom:`1px solid ${C.border}`,marginBottom:20,gap:0 }}>
    {tabs.map(t=>(
      <button key={t.id||t} onClick={()=>onTab(t.id||t)} style={{
        padding:'10px 16px',fontSize:13,fontWeight:500,border:'none',background:'transparent',cursor:'pointer',
        color: (t.id||t)===active ? C.accent : C.textSecondary,
        borderBottom: (t.id||t)===active ? `2px solid ${C.accent}` : '2px solid transparent',
        marginBottom:-1, fontFamily:'inherit', transition:'color 0.15s',
        display:'flex',alignItems:'center',gap:6
      }}>
        {t.label||t}
        {t.count!==undefined && <span style={{ padding:'1px 6px',borderRadius:10,background: (t.id||t)===active?C.accentLight:C.bg,
          color: (t.id||t)===active?C.accent:C.textMuted, fontSize:11,fontWeight:600 }}>{t.count}</span>}
      </button>
    ))}
  </div>
);

// ── Search Input ──────────────────────────────────────────────────────────────
const SearchInput = ({ value, onChange, placeholder='Search…', style={} }) => (
  <div style={{ position:'relative', ...style }}>
    <Ic n="search" s={15} c={C.textMuted} style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',pointerEvents:'none' }}/>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{ padding:'7px 10px 7px 32px',border:`1px solid ${C.border}`,borderRadius:7,fontSize:13,
        color:C.textPrimary,background:C.surface,width:'100%',outline:'none',fontFamily:'inherit' }}
      onFocus={e=>e.target.style.borderColor=C.accent}
      onBlur={e=>e.target.style.borderColor=C.border}/>
  </div>
);

// ── Select ────────────────────────────────────────────────────────────────────
const Select = ({ value, onChange, options, placeholder, style={} }) => (
  <div style={{ position:'relative', ...style }}>
    <select value={value} onChange={e=>onChange(e.target.value)} style={{
      padding:'7px 30px 7px 10px',border:`1px solid ${C.border}`,borderRadius:7,fontSize:13,
      color:value?C.textPrimary:C.textMuted,background:C.surface,appearance:'none',
      outline:'none',fontFamily:'inherit',cursor:'pointer',width:'100%' }}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
    </select>
    <Ic n="chevdown" s={14} c={C.textMuted} style={{ position:'absolute',right:8,top:'50%',transform:'translateY(-50%)',pointerEvents:'none' }}/>
  </div>
);

// ── Pagination ────────────────────────────────────────────────────────────────
const Pagination = ({ page, total, perPage=20, onChange }) => {
  const pages = Math.ceil(total/perPage);
  const start = (page-1)*perPage+1, end = Math.min(page*perPage, total);
  return (
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',
      borderTop:`1px solid ${C.border}`,fontSize:13,color:C.textSecondary }}>
      <span>Showing {start}–{end} of {total.toLocaleString()} results</span>
      <div style={{ display:'flex',gap:4 }}>
        {[['chevleft',page>1,()=>onChange(page-1)],['chevright',page<pages,()=>onChange(page+1)]].map(([icon,enabled,fn],i)=>(
          <button key={i} onClick={enabled?fn:null} disabled={!enabled} style={{
            width:30,height:30,border:`1px solid ${C.border}`,borderRadius:6,background:C.surface,
            display:'flex',alignItems:'center',justifyContent:'center',cursor:enabled?'pointer':'not-allowed',
            opacity:enabled?1:0.4 }}>
            <Ic n={icon} s={14} c={C.textSecondary}/>
          </button>
        ))}
      </div>
    </div>
  );
};

// ── Empty State ───────────────────────────────────────────────────────────────
const EmptyState = ({ icon='search', title, sub, action }) => (
  <div style={{ display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
    padding:'60px 20px',color:C.textMuted }}>
    <div style={{ width:52,height:52,borderRadius:14,background:C.bg,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:16 }}>
      <Ic n={icon} s={24} c={C.textMuted}/>
    </div>
    <div style={{ fontSize:15,fontWeight:600,color:C.textSecondary,marginBottom:6 }}>{title}</div>
    {sub && <div style={{ fontSize:13,color:C.textMuted,textAlign:'center',maxWidth:320 }}>{sub}</div>}
    {action && <div style={{ marginTop:16 }}>{action}</div>}
  </div>
);

// ── Modal ─────────────────────────────────────────────────────────────────────
const Modal = ({ open, onClose, title, children, width=480, actions }) => {
  if (!open) return null;
  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(11,22,41,0.5)',zIndex:1000,display:'flex',
      alignItems:'center',justifyContent:'center',padding:20 }} onClick={onClose}>
      <div style={{ background:C.surface,borderRadius:12,width:'100%',maxWidth:width,
        boxShadow:'0 20px 60px rgba(11,22,41,0.2)',overflow:'hidden' }}
        onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'16px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',
          justifyContent:'space-between',alignItems:'center' }}>
          <h3 style={{ margin:0,fontSize:16,fontWeight:600,color:C.textPrimary }}>{title}</h3>
          <button onClick={onClose} style={{ background:'none',border:'none',cursor:'pointer',display:'flex',padding:4 }}>
            <Ic n="x" s={18} c={C.textMuted}/>
          </button>
        </div>
        <div style={{ padding:20 }}>{children}</div>
        {actions && <div style={{ padding:'12px 20px',borderTop:`1px solid ${C.border}`,display:'flex',justifyContent:'flex-end',gap:8 }}>{actions}</div>}
      </div>
    </div>
  );
};

// ── Drawer ────────────────────────────────────────────────────────────────────
const Drawer = ({ open, onClose, title, children, width=520 }) => {
  return (
    <>
      {open && <div style={{ position:'fixed',inset:0,background:'rgba(11,22,41,0.4)',zIndex:900 }} onClick={onClose}/>}
      <div style={{ position:'fixed',top:0,right:0,height:'100%',width,background:C.surface,
        zIndex:901,boxShadow:'-4px 0 30px rgba(11,22,41,0.12)',transform:open?'translateX(0)':'translateX(100%)',
        transition:'transform 0.28s cubic-bezier(0.4,0,0.2,1)',display:'flex',flexDirection:'column' }}>
        <div style={{ padding:'16px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',
          justifyContent:'space-between',alignItems:'center',flexShrink:0 }}>
          <h3 style={{ margin:0,fontSize:16,fontWeight:600,color:C.textPrimary }}>{title}</h3>
          <button onClick={onClose} style={{ background:'none',border:'none',cursor:'pointer',display:'flex',padding:4 }}>
            <Ic n="x" s={18} c={C.textMuted}/>
          </button>
        </div>
        <div style={{ flex:1,overflowY:'auto',padding:20 }}>{children}</div>
      </div>
    </>
  );
};

// ── Sidebar ───────────────────────────────────────────────────────────────────
const NAV = [
  { id:'dashboard', label:'Dashboard', icon:'dashboard' },
  { id:'catalogue', label:'Catalogue', icon:'book' },
  { id:'inventory', label:'Inventory', icon:'package' },
  { id:'lending', label:'Lending & Holds', icon:'lending' },
  { id:'orders', label:'Orders', icon:'cart' },
  { id:'patrons', label:'Patrons', icon:'users' },
  { id:'reviews', label:'Reviews', icon:'star' },
  { id:'content', label:'Content', icon:'filetext' },
  { id:'reports', label:'Reports', icon:'barchart' },
  { id:'notifications', label:'Notifications', icon:'bell' },
  null,
  { id:'settings', label:'Settings', icon:'settings' },
  { id:'activity', label:'Activity Logs', icon:'activity' },
];

const Sidebar = ({ active, onNav, collapsed, onToggle }) => (
  <div style={{ width:collapsed?64:240,background:C.navy,display:'flex',flexDirection:'column',
    transition:'width 0.22s',overflow:'hidden',flexShrink:0,height:'100%' }}>
    {/* Logo */}
    <div style={{ padding:'0 16px',height:60,display:'flex',alignItems:'center',gap:10,borderBottom:'1px solid rgba(255,255,255,0.06)',flexShrink:0 }}>
      <div style={{ width:32,height:32,borderRadius:8,background:C.accent,display:'flex',alignItems:'center',
        justifyContent:'center',flexShrink:0 }}>
        <Ic n="book" s={16} c="#fff"/>
      </div>
      {!collapsed && <div>
        <div style={{ fontSize:14,fontWeight:700,color:'#fff',lineHeight:1 }}>Lexis Loft</div>
        <div style={{ fontSize:10,color:C.sidebarMuted,letterSpacing:'0.05em' }}>ADMIN</div>
      </div>}
    </div>
    {/* Nav items */}
    <div style={{ flex:1,overflowY:'auto',padding:'8px 8px',display:'flex',flexDirection:'column',gap:1 }}>
      {NAV.map((item,i)=>{
        if (!item) return <div key={i} style={{ height:1,background:'rgba(255,255,255,0.06)',margin:'6px 4px' }}/>;
        const isActive = active===item.id;
        return (
          <button key={item.id} onClick={()=>onNav(item.id)} title={collapsed?item.label:''} style={{
            display:'flex',alignItems:'center',gap:10,padding:collapsed?'10px':'9px 10px',
            justifyContent:collapsed?'center':'flex-start',
            borderRadius:7,border:'none',cursor:'pointer',width:'100%',transition:'all 0.15s',
            background: isActive?`${C.accent}22`:'transparent',
            color: isActive?C.accent:C.sidebarText }}>
            <Ic n={item.icon} s={17} c={isActive?C.accent:C.sidebarText} sw={isActive?2:1.75}/>
            {!collapsed && <span style={{ fontSize:13,fontWeight:isActive?600:400,whiteSpace:'nowrap' }}>{item.label}</span>}
            {isActive && !collapsed && <span style={{ marginLeft:'auto',width:4,height:16,borderRadius:2,background:C.accent }}/>}
          </button>
        );
      })}
    </div>
    {/* User */}
    <div style={{ padding:'12px 8px',borderTop:'1px solid rgba(255,255,255,0.06)',flexShrink:0 }}>
      <div style={{ display:'flex',alignItems:'center',gap:10,padding:'8px',borderRadius:7,
        background:'rgba(255,255,255,0.04)',justifyContent:collapsed?'center':'flex-start' }}>
        <Avatar name="Sarah Chen" size={30} color={C.accent}/>
        {!collapsed && <div style={{ flex:1,minWidth:0 }}>
          <div style={{ fontSize:12,fontWeight:600,color:'rgba(255,255,255,0.9)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>Sarah Chen</div>
          <div style={{ fontSize:10,color:C.sidebarMuted }}>Administrator</div>
        </div>}
        {!collapsed && <button onClick={()=>{}} style={{ background:'none',border:'none',cursor:'pointer',padding:3,display:'flex' }}>
          <Ic n="logout" s={14} c={C.sidebarMuted}/>
        </button>}
      </div>
    </div>
  </div>
);

// ── TopBar ────────────────────────────────────────────────────────────────────
const TopBar = ({ onMenuToggle, pageTitle, collapsed }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  return (
    <div style={{ height:60,background:C.surface,borderBottom:`1px solid ${C.border}`,
      display:'flex',alignItems:'center',padding:'0 20px',gap:12,flexShrink:0 }}>
      <button onClick={onMenuToggle} style={{ background:'none',border:'none',cursor:'pointer',display:'flex',padding:4,borderRadius:6 }}>
        <Ic n="menu" s={18} c={C.textSecondary}/>
      </button>
      <div style={{ flex:1,maxWidth:400, position:'relative' }}>
        <Ic n="search" s={15} c={C.textMuted} style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',pointerEvents:'none' }}/>
        <input placeholder="Search books, patrons, orders…" style={{ width:'100%',padding:'7px 10px 7px 32px',
          border:`1px solid ${C.border}`,borderRadius:7,fontSize:13,color:C.textPrimary,
          background:C.bg,outline:'none',fontFamily:'inherit' }}/>
      </div>
      <div style={{ marginLeft:'auto',display:'flex',alignItems:'center',gap:8 }}>
        <div style={{ position:'relative' }}>
          <button onClick={()=>setNotifOpen(v=>!v)} style={{ width:36,height:36,borderRadius:8,border:`1px solid ${C.border}`,
            background:C.surface,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer' }}>
            <Ic n="bell" s={17} c={C.textSecondary}/>
            <span style={{ position:'absolute',top:6,right:6,width:8,height:8,borderRadius:'50%',background:C.danger,border:'2px solid #fff' }}/>
          </button>
        </div>
        <Avatar name="Sarah Chen" size={34}/>
      </div>
    </div>
  );
};

// ── Layout ────────────────────────────────────────────────────────────────────
const Layout = ({ active, onNav, children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(window.innerWidth < 768);
  useEffect(()=>{
    const fn = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', fn);
    return ()=>window.removeEventListener('resize', fn);
  },[]);
  return (
    <div style={{ display:'flex',height:'100vh',background:C.bg,fontFamily:'Inter,system-ui,sans-serif',overflow:'hidden' }}>
      {(!mobile || !collapsed) && <Sidebar active={active} onNav={(id)=>{ onNav(id); if(mobile) setCollapsed(true); }} collapsed={mobile?false:collapsed}/>}
      <div style={{ flex:1,display:'flex',flexDirection:'column',minWidth:0,overflow:'hidden' }}>
        <TopBar onMenuToggle={()=>setCollapsed(v=>!v)} collapsed={collapsed}/>
        <div style={{ flex:1,overflowY:'auto',padding:mobile?16:24 }}>
          {children}
        </div>
      </div>
    </div>
  );
};

// ── Table Helpers ─────────────────────────────────────────────────────────────
const TH = ({ children, style={} }) => (
  <th style={{ padding:'10px 14px',fontSize:11,fontWeight:600,color:C.textMuted,
    textTransform:'uppercase',letterSpacing:'0.06em',textAlign:'left',
    background:'#F8FAFE',borderBottom:`1px solid ${C.border}`,whiteSpace:'nowrap',...style }}>{children}</th>
);
const TD = ({ children, style={} }) => (
  <td style={{ padding:'11px 14px',fontSize:13,color:C.textPrimary,borderBottom:`1px solid ${C.borderLight}`,
    verticalAlign:'middle',...style }}>{children}</td>
);

const TableActions = ({ items }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(()=>{
    const fn = e=>{ if(ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown',fn);
    return ()=>document.removeEventListener('mousedown',fn);
  },[]);
  return (
    <div ref={ref} style={{ position:'relative',display:'inline-block' }}>
      <button onClick={e=>{e.stopPropagation();setOpen(v=>!v)}} style={{
        background:'none',border:`1px solid ${C.border}`,borderRadius:6,padding:'4px 8px',
        cursor:'pointer',display:'flex',alignItems:'center',gap:4,fontSize:12,color:C.textSecondary }}>
        Actions <Ic n="chevdown" s={12} c={C.textMuted}/>
      </button>
      {open && <div style={{ position:'absolute',right:0,top:'calc(100% + 4px)',background:C.surface,
        border:`1px solid ${C.border}`,borderRadius:8,padding:'4px',zIndex:50,minWidth:160,
        boxShadow:'0 8px 24px rgba(11,22,41,0.12)' }}>
        {items.map((it,i)=>it==='---'
          ? <div key={i} style={{ height:1,background:C.border,margin:'3px 0' }}/>
          : <button key={i} onClick={()=>{it.onClick();setOpen(false)}} style={{
              display:'flex',alignItems:'center',gap:8,width:'100%',padding:'7px 10px',
              background:'none',border:'none',cursor:'pointer',borderRadius:6,fontSize:13,
              color:it.danger?C.dangerText:C.textPrimary,textAlign:'left',
              fontFamily:'inherit' }}
            onMouseEnter={e=>e.currentTarget.style.background=it.danger?C.dangerBg:C.bg}
            onMouseLeave={e=>e.currentTarget.style.background='none'}>
              {it.icon && <Ic n={it.icon} s={14} c={it.danger?C.dangerText:C.textMuted}/>} {it.label}
            </button>)}
      </div>}
    </div>
  );
};

// ── Form Field ────────────────────────────────────────────────────────────────
const Field = ({ label, required, error, hint, children, style={} }) => (
  <div style={{ display:'flex',flexDirection:'column',gap:5,...style }}>
    {label && <label style={{ fontSize:12,fontWeight:600,color:C.textSecondary }}>
      {label}{required && <span style={{ color:C.danger }}>*</span>}
    </label>}
    {children}
    {error && <span style={{ fontSize:11,color:C.danger,display:'flex',alignItems:'center',gap:3 }}>
      <Ic n="alertcirc" s={11} c={C.danger}/>{error}</span>}
    {hint && !error && <span style={{ fontSize:11,color:C.textMuted }}>{hint}</span>}
  </div>
);

const Input = ({ error, style={}, ...props }) => (
  <input {...props} style={{ padding:'8px 10px',border:`1px solid ${error?C.danger:C.border}`,
    borderRadius:7,fontSize:13,color:C.textPrimary,background:C.surface,
    outline:'none',fontFamily:'inherit',width:'100%',...style }}
    onFocus={e=>!error&&(e.target.style.borderColor=C.accent)}
    onBlur={e=>!error&&(e.target.style.borderColor=C.border)}/>
);

const Textarea = ({ error, style={}, ...props }) => (
  <textarea {...props} style={{ padding:'8px 10px',border:`1px solid ${error?C.danger:C.border}`,
    borderRadius:7,fontSize:13,color:C.textPrimary,background:C.surface,
    outline:'none',fontFamily:'inherit',width:'100%',resize:'vertical',minHeight:80,...style }}
    onFocus={e=>!error&&(e.target.style.borderColor=C.accent)}
    onBlur={e=>!error&&(e.target.style.borderColor=C.border)}/>
);

// ── Export ────────────────────────────────────────────────────────────────────
Object.assign(window, {
  C, Ic, Badge, Btn, Avatar, StatCard, MiniChart, AreaChart, BarChart, DonutChart,
  PageHeader, TabBar, SearchInput, Select, Pagination, EmptyState,
  Modal, Drawer, Sidebar, TopBar, Layout, NAV,
  TH, TD, TableActions, Field, Input, Textarea, STATUS,
});
