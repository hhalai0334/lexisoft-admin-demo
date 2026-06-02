
const { useState, useRef, useEffect } = React;

// ── FORGOT PASSWORD MODAL ─────────────────────────────────────────────────────
const ForgotPasswordModal = ({ open, onClose }) => {
  const [step, setStep] = useState('email'); // email | sent
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const handle = e => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep('sent'); }, 900);
  };
  const handleClose = () => { setStep('email'); setEmail(''); onClose(); };
  return (
    <Modal open={open} onClose={handleClose} title="Reset Password">
      {step === 'email' ? (
        <form onSubmit={handle} style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <p style={{ margin:'0 0 4px',fontSize:13,color:C.textMuted }}>Enter your admin email and we'll send a reset link.</p>
          <Field label="Email address" required>
            <Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@lexisloft.com"/>
          </Field>
          <div style={{ display:'flex',gap:8,justifyContent:'flex-end' }}>
            <Btn variant="secondary" onClick={handleClose}>Cancel</Btn>
            <button type="submit" disabled={loading||!email} style={{
              padding:'8px 16px',background:C.accent,color:'#fff',border:'none',borderRadius:7,
              fontSize:13,fontWeight:600,cursor:'pointer',opacity:(loading||!email)?0.6:1 }}>
              {loading ? 'Sending…' : 'Send Reset Link'}
            </button>
          </div>
        </form>
      ) : (
        <div style={{ textAlign:'center',padding:'8px 0 16px' }}>
          <div style={{ width:48,height:48,borderRadius:'50%',background:C.successBg,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px' }}>
            <Ic n="mail" s={22} c={C.success}/>
          </div>
          <div style={{ fontSize:15,fontWeight:600,color:C.textPrimary,marginBottom:6 }}>Check your inbox</div>
          <div style={{ fontSize:13,color:C.textMuted,marginBottom:20 }}>
            A reset link was sent to <strong>{email}</strong>.<br/>It expires in 30 minutes.
          </div>
          <Btn variant="primary" onClick={handleClose}>Done</Btn>
        </div>
      )}
    </Modal>
  );
};

// ── LOGIN SCREEN ──────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show2FA, setShow2FA] = useState(false);
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = e => {
    e.preventDefault(); setErr('');
    if (!email || !pass) { setErr('Please enter your email and password.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (pass === 'wrong') { setErr('Access denied. Please check your credentials or permissions.'); return; }
      setShow2FA(true);
    }, 800);
  };
  const handle2FA = e => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 600);
  };

  return (
    <div style={{ minHeight:'100vh',background:'#F1F5FB',display:'flex',fontFamily:'Inter,system-ui,sans-serif' }}>
      <div className="login-left-panel" style={{ flex:'0 0 420px',background:C.navy,display:'flex',flexDirection:'column',justifyContent:'space-between',padding:48 }}>
        <div style={{ display:'flex',alignItems:'center',gap:10 }}>
          <div style={{ width:36,height:36,borderRadius:9,background:C.accent,display:'flex',alignItems:'center',justifyContent:'center' }}>
            <Ic n="book" s={18} c="#fff"/>
          </div>
          <div>
            <div style={{ fontSize:16,fontWeight:700,color:'#fff' }}>Lexis Loft</div>
            <div style={{ fontSize:10,color:C.sidebarMuted,letterSpacing:'0.08em' }}>ADMIN DASHBOARD</div>
          </div>
        </div>
        <div>
          <h2 style={{ fontSize:28,fontWeight:700,color:'#fff',margin:'0 0 16px 0',lineHeight:1.3 }}>The library management platform your team needs.</h2>
          <p style={{ fontSize:14,color:C.sidebarMuted,lineHeight:1.6 }}>Manage 65,000+ books, lending, orders, patrons, and analytics — all in one place.</p>
          <div style={{ marginTop:32,display:'flex',flexDirection:'column',gap:12 }}>
            {['Catalogue & Inventory','Lending & Holds','Orders & Finance','Reports & Analytics'].map(f=>(
              <div key={f} style={{ display:'flex',alignItems:'center',gap:10,fontSize:13,color:'rgba(255,255,255,0.7)' }}>
                <div style={{ width:18,height:18,borderRadius:5,background:`${C.accent}33`,display:'flex',alignItems:'center',justifyContent:'center' }}>
                  <Ic n="check" s={10} c={C.accent}/>
                </div>{f}
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontSize:11,color:C.sidebarMuted }}>© 2026 Lexis Loft Library. All rights reserved.</div>
      </div>
      <div style={{ flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:24 }}>
        <div style={{ width:'100%',maxWidth:380 }}>
          <div style={{ marginBottom:32 }}>
            <h1 style={{ fontSize:24,fontWeight:700,color:C.textPrimary,margin:'0 0 6px 0' }}>{show2FA?'Two-Factor Authentication':'Sign in to Admin'}</h1>
            <p style={{ fontSize:14,color:C.textMuted,margin:0 }}>{show2FA?`Enter the 6-digit code sent to ${email}`:'Enter your credentials to continue'}</p>
          </div>
          {err && <div style={{ padding:'12px 14px',background:C.dangerBg,border:`1px solid ${C.danger}33`,borderRadius:8,marginBottom:20,display:'flex',alignItems:'flex-start',gap:8,fontSize:13,color:C.dangerText }}><Ic n="alertcirc" s={16} c={C.danger}/>{err}</div>}
          {!show2FA ? (
            <form onSubmit={handleSubmit} style={{ display:'flex',flexDirection:'column',gap:16 }}>
              <Field label="Email address" required><Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@lexisloft.com"/></Field>
              <Field label="Password" required><Input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Enter password"/></Field>
              <div style={{ display:'flex',justifyContent:'flex-end' }}>
                <button type="button" onClick={()=>setForgotOpen(true)} style={{ background:'none',border:'none',fontSize:13,color:C.accent,cursor:'pointer',padding:0 }}>Forgot password?</button>
              </div>
              <button type="submit" disabled={loading} style={{ padding:'11px',background:C.accent,color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:600,cursor:'pointer',marginTop:4,opacity:loading?0.7:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8 }}>
                {loading?'Signing in…':'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handle2FA} style={{ display:'flex',flexDirection:'column',gap:16 }}>
              <Field label="Authentication Code" required hint="Enter the 6-digit code from your authenticator app">
                <Input placeholder="000000" maxLength={6} value={code} onChange={e=>setCode(e.target.value)} style={{ letterSpacing:'0.3em',fontSize:18,textAlign:'center' }}/>
              </Field>
              <button type="submit" disabled={loading} style={{ padding:'11px',background:C.accent,color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:600,cursor:'pointer',opacity:loading?0.7:1 }}>{loading?'Verifying…':'Verify Code'}</button>
              <button type="button" onClick={()=>setShow2FA(false)} style={{ background:'none',border:'none',fontSize:13,color:C.textMuted,cursor:'pointer' }}>← Back to sign in</button>
            </form>
          )}
          <p style={{ marginTop:24,fontSize:12,color:C.textMuted,textAlign:'center' }}>Having trouble? Contact <a href="#" style={{ color:C.accent }}>IT support</a></p>
        </div>
      </div>
      <ForgotPasswordModal open={forgotOpen} onClose={()=>setForgotOpen(false)}/>
    </div>
  );
};

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
const DashboardScreen = ({ onNav }) => {
  const revenueData=[18200,21400,19800,24300,22100,26800,24580];
  const revenueLabels=['Nov','Dec','Jan','Feb','Mar','Apr','May'];
  const borrowData=[420,380,510,490,560,480,530,610,580,640,590,620];
  const borrowLabels=['','','','Mon','','','Wed','','','Fri','',''];
  const topBooks=[
    {title:'The Midnight Library',author:'Matt Haig',loans:142,trend:12},
    {title:'Lessons in Chemistry',author:'Bonnie Garmus',loans:118,trend:8},
    {title:'Tomorrow and Tomorrow',author:'Gabrielle Zevin',loans:96,trend:-3},
    {title:'Fourth Wing',author:'Rebecca Yarros',loans:87,trend:22},
    {title:'The Women',author:'Kristin Hannah',loans:79,trend:5},
  ];
  const recentActivity=[
    {icon:'user',color:C.accent,msg:'New patron registered',sub:'Emily Johnson — Gold membership',time:'2m ago'},
    {icon:'cart',color:C.success,msg:'Order #ORD-2847 fulfilled',sub:'The Thursday Murder Club × 2 — £28.00',time:'8m ago'},
    {icon:'book',color:C.warning,msg:'Low stock alert',sub:'Dune (Physical) — 2 copies remaining',time:'15m ago'},
    {icon:'lending',color:C.info,msg:'3 books due today',sub:'Patrons have been notified via email',time:'1h ago'},
    {icon:'star',color:C.purple,msg:'New review submitted',sub:'"Excellent read!" — The Covenant of Water',time:'2h ago'},
  ];
  return (
    <div>
      <PageHeader title="Dashboard" sub="Welcome back, Sarah. Here's what's happening today."
        actions={[<Btn key="1" variant="secondary" icon="download" size="sm">Export</Btn>,<Btn key="2" variant="primary" icon="plus" onClick={()=>onNav('addbook')}>Add Book</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:16,marginBottom:24 }}>
        <StatCard label="Total Books" value="65,482" sub="In catalogue" icon="book" color={C.accent} trend={2.4} spark={[60,62,61,64,63,65,65]}/>
        <StatCard label="Active Patrons" value="8,234" sub="Registered users" icon="users" color={C.success} trend={5.1} spark={[74,76,78,79,80,81,82]}/>
        <StatCard label="Active Loans" value="3,891" sub="Currently borrowed" icon="lending" color={C.info} trend={-1.2} spark={[38,42,36,48,45,52,49]}/>
        <StatCard label="Revenue (MTD)" value="£24,580" sub="May 2026" icon="dollar" color={C.purple} trend={8.3} spark={[180,210,195,240,220,265,246]}/>
        <StatCard label="Orders Today" value="47" sub="+12 vs yesterday" icon="cart" color="#F59E0B" trend={34.2} spark={[28,35,42,38,44,40,47]}/>
        <StatCard label="Books on Hold" value="312" sub="Waiting for pickup" icon="clock" color={C.warning} trend={-4.8} spark={[340,328,320,330,315,322,312]}/>
        <StatCard label="Overdue Loans" value="89" sub="Past due date" icon="alertcirc" color={C.danger} trend={-8.1} spark={[110,102,98,95,91,90,89]}/>
        <StatCard label="New Reviews" value="24" sub="Pending approval" icon="star" color="#8B5CF6" trend={20.0} spark={[14,18,16,20,18,22,24]}/>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:16 }}>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:'20px',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16 }}>
            <div><div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Sales Revenue</div><div style={{ fontSize:12,color:C.textMuted }}>Last 7 months</div></div>
            <Select value="" onChange={()=>{}} options={['This Year','Last Year']} style={{ width:120 }}/>
          </div>
          <AreaChart data={revenueData} labels={revenueLabels} color={C.accent} height={160}/>
        </div>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:'20px',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16 }}>
            <div><div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Borrowing Trends</div><div style={{ fontSize:12,color:C.textMuted }}>Last 12 days</div></div>
            <Select value="" onChange={()=>{}} options={['This Week','Last Week']} style={{ width:120 }}/>
          </div>
          <BarChart data={borrowData} labels={borrowLabels} color={C.navy3} height={160}/>
        </div>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 380px',gap:16 }}>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,boxShadow:'0 1px 4px rgba(11,22,41,0.04)',overflow:'hidden' }}>
          <div style={{ padding:'16px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Top Borrowed Books</div>
            <Btn variant="ghost" size="sm" onClick={()=>onNav('catalogue')}>View all →</Btn>
          </div>
          {topBooks.map((b,i)=>(
            <div key={i} style={{ display:'flex',alignItems:'center',gap:12,padding:'12px 20px',borderBottom:i<topBooks.length-1?`1px solid ${C.borderLight}`:'none' }}>
              <div style={{ width:24,height:24,borderRadius:6,background:i<3?`${C.accent}18`:C.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,color:i<3?C.accent:C.textMuted,flexShrink:0 }}>{i+1}</div>
              <div style={{ width:32,height:44,borderRadius:4,background:C.bg,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center' }}><Ic n="book" s={14} c={C.textMuted}/></div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:13,fontWeight:500,color:C.textPrimary,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{b.title}</div>
                <div style={{ fontSize:12,color:C.textMuted }}>{b.author}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary }}>{b.loans}</div>
                <div style={{ fontSize:11,color:b.trend>0?C.success:C.danger,display:'flex',alignItems:'center',gap:2,justifyContent:'flex-end' }}>
                  <Ic n={b.trend>0?'trendup':'trenddown'} s={10} c={b.trend>0?C.success:C.danger}/>{Math.abs(b.trend)}%
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,boxShadow:'0 1px 4px rgba(11,22,41,0.04)',overflow:'hidden' }}>
          <div style={{ padding:'16px 20px',borderBottom:`1px solid ${C.border}` }}><div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Recent Activity</div></div>
          {recentActivity.map((a,i)=>(
            <div key={i} style={{ display:'flex',gap:12,padding:'12px 20px',borderBottom:i<recentActivity.length-1?`1px solid ${C.borderLight}`:'none' }}>
              <div style={{ width:32,height:32,borderRadius:8,background:`${a.color}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n={a.icon} s={14} c={a.color}/></div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:12,fontWeight:500,color:C.textPrimary }}>{a.msg}</div>
                <div style={{ fontSize:11,color:C.textMuted,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{a.sub}</div>
              </div>
              <div style={{ fontSize:11,color:C.textMuted,flexShrink:0 }}>{a.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── CATALOGUE SCREEN ──────────────────────────────────────────────────────────
const BOOKS = [
  {id:1,title:'The Midnight Library',author:'Matt Haig',isbn:'978-0525559474',genre:'Fiction',language:'English',format:'Print + Digital',availability:'Available',stock:12,status:'Published',updated:'2026-05-20'},
  {id:2,title:'Lessons in Chemistry',author:'Bonnie Garmus',isbn:'978-0385547345',genre:'Fiction',language:'English',format:'Print',availability:'Available',stock:6,status:'Published',updated:'2026-05-19'},
  {id:3,title:'Dune',author:'Frank Herbert',isbn:'978-0441013593',genre:'Sci-Fi',language:'English',format:'Print',availability:'Low Stock',stock:2,status:'Published',updated:'2026-05-18'},
  {id:4,title:'The Thursday Murder Club',author:'Richard Osman',isbn:'978-1984880963',genre:'Mystery',language:'English',format:'Print + Digital',availability:'Available',stock:8,status:'Published',updated:'2026-05-17'},
  {id:5,title:'Fourth Wing',author:'Rebecca Yarros',isbn:'978-1649374042',genre:'Fantasy',language:'English',format:'Digital',availability:'Unavailable',stock:0,status:'Published',updated:'2026-05-16'},
  {id:6,title:'Babel',author:'R.F. Kuang',isbn:'978-0063021426',genre:'Fantasy',language:'English',format:'Print',availability:'Available',stock:5,status:'Draft',updated:'2026-05-15'},
  {id:7,title:'Project Hail Mary',author:'Andy Weir',isbn:'978-0593135204',genre:'Sci-Fi',language:'English',format:'Print + Digital',availability:'Available',stock:9,status:'Published',updated:'2026-05-14'},
  {id:8,title:'The Women',author:'Kristin Hannah',isbn:'978-1250178602',genre:'Historical',language:'English',format:'Print',availability:'On Hold',stock:3,status:'Published',updated:'2026-05-13'},
  {id:9,title:'Intermezzo',author:'Sally Rooney',isbn:'978-0374611545',genre:'Literary Fiction',language:'English',format:'Print + Digital',availability:'Available',stock:14,status:'Published',updated:'2026-05-12'},
  {id:10,title:'James',author:'Percival Everett',isbn:'978-0385550369',genre:'Fiction',language:'English',format:'Print',availability:'Available',stock:7,status:'Archived',updated:'2026-05-11'},
];

const CatalogueScreen = ({ onNav, onAddBook, onEditBook }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState(null);
  const [bulkEditModal, setBulkEditModal] = useState(false);
  const [moreFilters, setMoreFilters] = useState(false);
  const [langFilter, setLangFilter] = useState('');
  const [formatFilter, setFormatFilter] = useState('');
  const [bulkForm, setBulkForm] = useState({ status:'', genre:'', format:'', availability:'' });
  const [bulkSaved, setBulkSaved] = useState(false);

  const filtered = BOOKS.filter(b=>{
    if (search && !`${b.title} ${b.author} ${b.isbn}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter && b.status!==statusFilter) return false;
    if (genreFilter && b.genre!==genreFilter) return false;
    if (langFilter && b.language!==langFilter) return false;
    if (formatFilter && !b.format.includes(formatFilter)) return false;
    return true;
  });

  const allChecked = filtered.length>0 && filtered.every(b=>selected.includes(b.id));
  const toggleAll = () => setSelected(allChecked ? [] : filtered.map(b=>b.id));
  const toggleOne = id => setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const activeFilterCount = [langFilter,formatFilter].filter(Boolean).length;

  const handleBulkSave = () => {
    setBulkSaved(true);
    setTimeout(()=>{ setBulkSaved(false); setBulkEditModal(false); setSelected([]); },1200);
  };

  return (
    <div>
      <PageHeader title="Catalogue" sub="Manage all 65,482 book records"
        actions={[
          <Btn key="1" variant="secondary" icon="upload" onClick={()=>onNav('bulkimport')}>Bulk Import</Btn>,
          <Btn key="2" variant="secondary" icon="download">Export</Btn>,
          <Btn key="3" variant="primary" icon="plus" onClick={onAddBook}>Add Book</Btn>,
        ]}/>

      {/* Filter bar */}
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,marginBottom:0,
        padding:'14px 16px',display:'flex',gap:10,flexWrap:'wrap',alignItems:'center',
        boxShadow:'0 1px 4px rgba(11,22,41,0.04)',borderBottomLeftRadius:moreFilters?0:10,borderBottomRightRadius:moreFilters?0:10 }}>
        <SearchInput value={search} onChange={setSearch} placeholder="Search title, author, ISBN…" style={{ flex:'1 1 220px',minWidth:180 }}/>
        <Select value={statusFilter} onChange={setStatusFilter} placeholder="All Statuses" options={['Published','Draft','Archived']} style={{ width:140 }}/>
        <Select value={genreFilter} onChange={setGenreFilter} placeholder="All Genres" options={['Fiction','Sci-Fi','Fantasy','Mystery','Historical','Literary Fiction']} style={{ width:140 }}/>
        <button onClick={()=>setMoreFilters(v=>!v)} style={{ display:'flex',alignItems:'center',gap:6,padding:'7px 12px',border:`1px solid ${moreFilters||activeFilterCount?C.accent:C.border}`,borderRadius:7,background:moreFilters||activeFilterCount?C.accentLight:C.surface,cursor:'pointer',fontSize:13,color:moreFilters||activeFilterCount?C.accent:C.textSecondary,fontFamily:'inherit',fontWeight:500 }}>
          <Ic n="sliders" s={13} c={moreFilters||activeFilterCount?C.accent:C.textMuted}/>
          Filters{activeFilterCount>0?` (${activeFilterCount})`:''}
        </button>
        {selected.length>0 && (
          <div style={{ marginLeft:'auto',display:'flex',gap:8,alignItems:'center' }}>
            <span style={{ fontSize:12,color:C.textMuted,fontWeight:500 }}>{selected.length} selected</span>
            <Btn variant="secondary" size="sm" onClick={()=>setBulkEditModal(true)}>Bulk Edit</Btn>
            <Btn variant="danger" size="sm" icon="archive">Archive</Btn>
            <button onClick={()=>setSelected([])} style={{ background:'none',border:'none',cursor:'pointer',padding:4,color:C.textMuted }}><Ic n="x" s={14} c={C.textMuted}/></button>
          </div>
        )}
      </div>

      {/* More Filters panel */}
      {moreFilters && (
        <div style={{ background:'#F8FAFE',border:`1px solid ${C.borderLight}`,borderTop:`1px solid ${C.border}`,
          padding:'14px 16px',display:'flex',gap:12,flexWrap:'wrap',alignItems:'flex-end',
          borderBottomLeftRadius:10,borderBottomRightRadius:10,marginBottom:0 }}>
          <Field label="Language" style={{ minWidth:140 }}>
            <Select value={langFilter} onChange={setLangFilter} placeholder="Any Language" options={['English','French','Spanish','German','Arabic','Mandarin']}/>
          </Field>
          <Field label="Format" style={{ minWidth:140 }}>
            <Select value={formatFilter} onChange={setFormatFilter} placeholder="Any Format" options={['Print','Digital','Audiobook']}/>
          </Field>
          <Field label="Availability" style={{ minWidth:140 }}>
            <Select value="" onChange={()=>{}} placeholder="Any Availability" options={['Available','Low Stock','Unavailable','On Hold']}/>
          </Field>
          <Field label="Updated After" style={{ minWidth:140 }}>
            <Input type="date"/>
          </Field>
          <button onClick={()=>{ setLangFilter(''); setFormatFilter(''); }} style={{ background:'none',border:'none',fontSize:12,color:C.accent,cursor:'pointer',padding:'0 0 8px',alignSelf:'flex-end' }}>
            Clear all filters
          </button>
        </div>
      )}

      {/* Table */}
      <div style={{ background:C.surface,border:`1px solid ${C.borderLight}`,borderTop:'none',
        borderRadius:'0 0 10px 10px',overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead>
              <tr>
                <TH style={{ width:40 }}><input type="checkbox" checked={allChecked} onChange={toggleAll} style={{ cursor:'pointer' }}/></TH>
                <TH>Book</TH><TH>ISBN</TH><TH>Genre</TH><TH>Format</TH>
                <TH>Availability</TH><TH>Stock</TH><TH>Status</TH><TH>Updated</TH><TH style={{ width:90 }}>Actions</TH>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b=>(
                <tr key={b.id} style={{ background:selected.includes(b.id)?C.accentLight:'transparent' }}
                  onMouseEnter={e=>{ if(!selected.includes(b.id)) e.currentTarget.style.background='#F8FAFE'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background=selected.includes(b.id)?C.accentLight:'transparent'; }}>
                  <TD><input type="checkbox" checked={selected.includes(b.id)} onChange={()=>toggleOne(b.id)} style={{ cursor:'pointer' }}/></TD>
                  <TD>
                    <div style={{ display:'flex',gap:10,alignItems:'center' }}>
                      <div style={{ width:30,height:42,borderRadius:4,background:`${C.accent}14`,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center' }}><Ic n="book" s={13} c={C.accent}/></div>
                      <div><div style={{ fontSize:13,fontWeight:500,color:C.textPrimary }}>{b.title}</div><div style={{ fontSize:12,color:C.textMuted }}>{b.author}</div></div>
                    </div>
                  </TD>
                  <TD style={{ fontSize:12,color:C.textMuted,fontFamily:'monospace' }}>{b.isbn}</TD>
                  <TD><span style={{ fontSize:12,padding:'2px 8px',borderRadius:20,background:C.bg,color:C.slateText }}>{b.genre}</span></TD>
                  <TD style={{ fontSize:12,color:C.textSecondary }}>{b.format}</TD>
                  <TD><Badge s={b.availability}/></TD>
                  <TD><span style={{ fontSize:13,fontWeight:500,color:b.stock<=2?C.danger:b.stock<=5?C.warning:C.textPrimary }}>{b.stock}</span></TD>
                  <TD><Badge s={b.status}/></TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{b.updated}</TD>
                  <TD><TableActions items={[
                    {label:'View',icon:'eye',onClick:()=>{}},
                    {label:'Edit',icon:'edit',onClick:()=>onEditBook(b)},
                    {label:'Duplicate',icon:'copy',onClick:()=>onEditBook({...b,title:`${b.title} (Copy)`,isbn:'',status:'Draft',id:null})},
                    '---',
                    {label:'Archive',icon:'archive',onClick:()=>{}},
                    {label:'Delete',icon:'trash',danger:true,onClick:()=>setDeleteModal(b)},
                  ]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length===0 ? <EmptyState icon="book" title="No books found" sub="Try adjusting your filters or search query"/> : <Pagination page={page} total={65482} perPage={10} onChange={setPage}/>}
      </div>

      {/* Delete confirm */}
      <Modal open={!!deleteModal} onClose={()=>setDeleteModal(null)} title="Delete Book"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setDeleteModal(null)}>Cancel</Btn>,<Btn key="2" variant="danger" icon="trash" onClick={()=>setDeleteModal(null)}>Delete Book</Btn>]}>
        <div style={{ display:'flex',gap:12,alignItems:'flex-start' }}>
          <div style={{ width:40,height:40,borderRadius:10,background:C.dangerBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="trash" s={18} c={C.danger}/></div>
          <div>
            <p style={{ margin:'0 0 8px',fontSize:14,color:C.textPrimary }}>Are you sure you want to delete <strong>"{deleteModal?.title}"</strong>?</p>
            <p style={{ margin:0,fontSize:13,color:C.textMuted }}>This cannot be undone. All associated loans, holds, and reviews will be removed.</p>
          </div>
        </div>
      </Modal>

      {/* Bulk Edit modal */}
      <Modal open={bulkEditModal} onClose={()=>setBulkEditModal(false)} title={`Bulk Edit — ${selected.length} Books`} width={480}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setBulkEditModal(false)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="check" onClick={handleBulkSave}>{bulkSaved?'Saved!':'Apply Changes'}</Btn>]}>
        <p style={{ margin:'0 0 16px',fontSize:13,color:C.textMuted }}>Only filled fields will be updated. Leave blank to keep existing values.</p>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Status"><Select value={bulkForm.status} onChange={v=>setBulkForm(f=>({...f,status:v}))} placeholder="Keep existing" options={['Published','Draft','Archived']}/></Field>
          <Field label="Genre"><Select value={bulkForm.genre} onChange={v=>setBulkForm(f=>({...f,genre:v}))} placeholder="Keep existing" options={['Fiction','Non-Fiction','Sci-Fi','Fantasy','Mystery','Historical']}/></Field>
          <Field label="Format"><Select value={bulkForm.format} onChange={v=>setBulkForm(f=>({...f,format:v}))} placeholder="Keep existing" options={['Print','Digital (eBook)','Audiobook','Print + Digital']}/></Field>
          <Field label="Availability"><Select value={bulkForm.availability} onChange={v=>setBulkForm(f=>({...f,availability:v}))} placeholder="Keep existing" options={['Available','Unavailable','Discontinued']}/></Field>
        </div>
      </Modal>
    </div>
  );
};

// ── ADD / EDIT BOOK SCREEN ────────────────────────────────────────────────────
const AddBookScreen = ({ onBack, editBook }) => {
  const [form, setForm] = useState({
    title:editBook?.title||'', author:editBook?.author||'', isbn:editBook?.isbn||'',
    genre:editBook?.genre||'', language:editBook?.language||'English', format:editBook?.format||'',
    status:editBook?.status||'Draft', description:'', publisher:'', pubDate:'',
    pages:'', price:'', availability:'Available', stock:editBook?.stock||'', tags:'',
    seriesName:'', seriesNum:'', loanDuration:'14', maxLoans:'3', digitalLending:'Enabled',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState('basic');
  const [unsavedModal, setUnsavedModal] = useState(false);
  const isDirty = useRef(false);

  const set = (k,v) => { setForm(f=>({...f,[k]:v})); isDirty.current=true; };
  const validate = () => {
    const e={};
    if (!form.title) e.title='Title is required';
    if (!form.author) e.author='Author is required';
    if (!form.isbn) e.isbn='ISBN is required';
    if (!form.genre) e.genre='Genre is required';
    if (form.isbn && !/^978-\d{10}$/.test(form.isbn.replace(/\s/g,''))) e.isbn='ISBN must be in format 978-XXXXXXXXXX';
    if (form.price && isNaN(parseFloat(form.price))) e.price='Price must be a number';
    return e;
  };
  const handleSave = (publish=false) => {
    const e=validate();
    if (Object.keys(e).length) { setErrors(e); setTab('basic'); return; }
    setSaving(true);
    setTimeout(()=>{ setSaving(false); setSaved(true); isDirty.current=false; setTimeout(()=>setSaved(false),3000); },1000);
  };
  const handleCancel = () => {
    if (isDirty.current) { setUnsavedModal(true); } else { onBack(); }
  };

  const SCard = ({title,children}) => (
    <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,marginBottom:16,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
      <div style={{ padding:'14px 20px',borderBottom:`1px solid ${C.borderLight}`,fontSize:13,fontWeight:600,color:C.textPrimary,background:'#FAFCFF' }}>{title}</div>
      <div style={{ padding:20,display:'grid',gridTemplateColumns:'1fr 1fr',gap:16 }}>{children}</div>
    </div>
  );

  const tabErrors = { basic: ['title','author','isbn','genre'], metadata:[], availability:['price'], media:[] };
  const tabHasError = t => tabErrors[t]?.some(k=>errors[k]);

  return (
    <div>
      <PageHeader
        breadcrumb={['Catalogue',editBook?'Edit Book':'Add Book']}
        title={editBook?`Edit: ${editBook.title}`:'Add New Book'}
        sub={editBook?'Update book information and availability':'Add a new book to the catalogue'}
        actions={[
          <Btn key="1" variant="secondary" onClick={handleCancel}>Cancel</Btn>,
          <Btn key="2" variant="secondary" onClick={()=>handleSave(false)} disabled={saving}>{saving?'Saving…':'Save Draft'}</Btn>,
          <Btn key="3" variant="primary" icon="check" onClick={()=>handleSave(true)} disabled={saving}>{saving?'Publishing…':'Publish'}</Btn>,
        ]}/>

      {saved && <div style={{ padding:'12px 16px',background:C.successBg,border:`1px solid ${C.success}33`,borderRadius:8,marginBottom:20,display:'flex',alignItems:'center',gap:8,fontSize:13,color:C.successText }}><Ic n="checkcirc" s={16} c={C.success}/> Book saved successfully!</div>}
      {Object.keys(errors).length>0 && !saved && <div style={{ padding:'12px 16px',background:C.dangerBg,border:`1px solid ${C.danger}33`,borderRadius:8,marginBottom:20,display:'flex',alignItems:'center',gap:8,fontSize:13,color:C.dangerText }}><Ic n="alertcirc" s={16} c={C.danger}/> Please fix {Object.keys(errors).length} error{Object.keys(errors).length>1?'s':''} before saving.</div>}

      <div style={{ display:'flex',borderBottom:`1px solid ${C.border}`,marginBottom:20,gap:0 }}>
        {['basic','metadata','availability','media'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ padding:'10px 16px',fontSize:13,fontWeight:500,border:'none',background:'transparent',cursor:'pointer',
            color:t===tab?C.accent:C.textSecondary,borderBottom:t===tab?`2px solid ${C.accent}`:'2px solid transparent',
            marginBottom:-1,fontFamily:'inherit',transition:'color 0.15s',display:'flex',alignItems:'center',gap:6 }}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
            {tabHasError(t) && <span style={{ width:7,height:7,borderRadius:'50%',background:C.danger,flexShrink:0 }}/>}
          </button>
        ))}
      </div>

      {tab==='basic' && (
        <SCard title="Basic Information">
          <Field label="Title" required error={errors.title} style={{ gridColumn:'1/-1' }}><Input value={form.title} onChange={e=>set('title',e.target.value)} placeholder="Enter book title" error={errors.title}/></Field>
          <Field label="Author" required error={errors.author}><Input value={form.author} onChange={e=>set('author',e.target.value)} placeholder="Author name" error={errors.author}/></Field>
          <Field label="ISBN" required error={errors.isbn} hint="Format: 978-XXXXXXXXXX"><Input value={form.isbn} onChange={e=>set('isbn',e.target.value)} placeholder="978-XXXXXXXXXX" error={errors.isbn}/></Field>
          <Field label="Genre" required error={errors.genre}><Select value={form.genre} onChange={v=>set('genre',v)} placeholder="Select genre" options={['Fiction','Non-Fiction','Sci-Fi','Fantasy','Mystery','Thriller','Romance','Historical','Biography','Children']}/></Field>
          <Field label="Language"><Select value={form.language} onChange={v=>set('language',v)} options={['English','French','Spanish','German','Arabic','Mandarin','Portuguese']}/></Field>
          <Field label="Publisher"><Input value={form.publisher} onChange={e=>set('publisher',e.target.value)} placeholder="Publisher name"/></Field>
          <Field label="Publication Date"><Input type="date" value={form.pubDate} onChange={e=>set('pubDate',e.target.value)}/></Field>
          <Field label="Pages"><Input type="number" value={form.pages} onChange={e=>set('pages',e.target.value)} placeholder="Number of pages" min="1"/></Field>
          <Field label="Description" style={{ gridColumn:'1/-1' }}><Textarea value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Book synopsis and description…" style={{ minHeight:100 }}/></Field>
        </SCard>
      )}
      {tab==='metadata' && (
        <SCard title="Metadata & Classification">
          <Field label="Tags / Keywords" style={{ gridColumn:'1/-1' }}><Input value={form.tags} onChange={e=>set('tags',e.target.value)} placeholder="bestseller, award-winner, new-arrival (comma separated)"/></Field>
          <Field label="Format"><Select value={form.format} onChange={v=>set('format',v)} placeholder="Select format" options={['Print','Digital (eBook)','Audiobook','Print + Digital','Print + Audiobook','All Formats']}/></Field>
          <Field label="Status"><Select value={form.status} onChange={v=>set('status',v)} options={['Published','Draft','Archived']}/></Field>
          <Field label="Series Name"><Input value={form.seriesName} onChange={e=>set('seriesName',e.target.value)} placeholder="Series name if applicable"/></Field>
          <Field label="Series Number"><Input type="number" value={form.seriesNum} onChange={e=>set('seriesNum',e.target.value)} placeholder="Volume / book number" min="1"/></Field>
        </SCard>
      )}
      {tab==='availability' && (
        <SCard title="Availability & Pricing">
          <Field label="Availability Status"><Select value={form.availability} onChange={v=>set('availability',v)} options={['Available','Unavailable','Pre-Order','Discontinued']}/></Field>
          <Field label="Physical Stock" hint="Enter 0 if digital only"><Input type="number" value={form.stock} onChange={e=>set('stock',e.target.value)} placeholder="0" min="0"/></Field>
          <Field label="Sale Price (£)" error={errors.price}><Input type="number" value={form.price} onChange={e=>set('price',e.target.value)} placeholder="0.00" min="0" step="0.01" error={errors.price}/></Field>
          <Field label="Digital Lending"><Select value={form.digitalLending} onChange={v=>set('digitalLending',v)} options={['Enabled','Disabled']}/></Field>
          <Field label="Max Simultaneous Loans" hint="How many patrons can borrow at once"><Input type="number" value={form.maxLoans} onChange={e=>set('maxLoans',e.target.value)} placeholder="3" min="1"/></Field>
          <Field label="Loan Duration (days)"><Input type="number" value={form.loanDuration} onChange={e=>set('loanDuration',e.target.value)} placeholder="14" min="1" max="365"/></Field>
        </SCard>
      )}
      {tab==='media' && (
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:4 }}>Cover Image</div>
          <div style={{ fontSize:12,color:C.textMuted,marginBottom:16 }}>Recommended: 400×600px, PNG or JPG, max 5MB</div>
          <div style={{ border:`2px dashed ${C.border}`,borderRadius:10,padding:48,textAlign:'center',background:C.bg,cursor:'pointer' }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent}
            onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
            <Ic n="image" s={32} c={C.textMuted}/>
            <div style={{ fontSize:14,fontWeight:500,color:C.textSecondary,marginTop:12 }}>Drop cover image here</div>
            <div style={{ fontSize:12,color:C.textMuted,marginTop:4 }}>or click to browse</div>
            <Btn variant="secondary" size="sm" style={{ marginTop:14 }}>Browse Files</Btn>
          </div>
        </div>
      )}

      {/* Unsaved changes warning */}
      <Modal open={unsavedModal} onClose={()=>setUnsavedModal(false)} title="Unsaved Changes"
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>setUnsavedModal(false)}>Keep Editing</Btn>,
          <Btn key="2" variant="danger" onClick={()=>{ setUnsavedModal(false); onBack(); }}>Discard &amp; Leave</Btn>,
        ]}>
        <div style={{ display:'flex',gap:12,alignItems:'flex-start' }}>
          <div style={{ width:40,height:40,borderRadius:10,background:C.warningBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="alertcirc" s={18} c={C.warning}/></div>
          <div>
            <p style={{ margin:'0 0 6px',fontSize:14,fontWeight:500,color:C.textPrimary }}>You have unsaved changes</p>
            <p style={{ margin:0,fontSize:13,color:C.textMuted }}>Leaving now will discard all changes you've made to this book. This cannot be undone.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

Object.assign(window, { LoginScreen, DashboardScreen, CatalogueScreen, AddBookScreen, BOOKS });
