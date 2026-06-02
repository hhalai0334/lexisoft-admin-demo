
const { useState } = React;

// ── BULK IMPORT ───────────────────────────────────────────────────────────────
const BulkImportScreen = ({ onBack }) => {
  const [stage, setStage] = useState('upload');
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const simulate = () => {
    setStage('validating'); setProgress(0);
    const iv = setInterval(()=>setProgress(p=>{ if(p>=100){clearInterval(iv);setStage('errors');return 100;} return p+8; }),120);
  };
  const handleDrop = e => { e.preventDefault(); setDragOver(false); const f=e.dataTransfer?.files?.[0]||e.target?.files?.[0]; if(f) simulate(); };
  const validationErrors=[
    {row:4,field:'ISBN',msg:'Duplicate ISBN: 978-0525559474 already exists'},
    {row:12,field:'Genre',msg:'Unknown genre value "Sci-Fantasy" — use "Sci-Fi" or "Fantasy"'},
    {row:18,field:'Price',msg:'Invalid price format — expected decimal (e.g. 12.99)'},
    {row:23,field:'Author',msg:'Author field is empty (required)'},
  ];
  return (
    <div>
      <PageHeader breadcrumb={['Catalogue','Bulk Import']} title="Bulk Import Books" sub="Import books in bulk via CSV or Excel spreadsheet"
        actions={[<Btn key="1" variant="secondary" onClick={onBack}>← Back to Catalogue</Btn>]}/>
      <div style={{ display:'flex',gap:0,marginBottom:28,background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:'16px 24px',alignItems:'center' }}>
        {['Upload File','Validate','Review & Import','Complete'].map((s,i)=>{
          const stages=['upload','validating','errors','ready','success'];
          const si=stages.indexOf(stage);
          const done=i<si, active=i===si||(stage==='errors'&&i===2)||(stage==='ready'&&i===2);
          return (
            <React.Fragment key={i}>
              <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                <div style={{ width:28,height:28,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,flexShrink:0,background:done?C.success:active?C.accent:C.bg,color:done||active?'#fff':C.textMuted }}>
                  {done?<Ic n="check" s={13} c="#fff"/>:i+1}
                </div>
                <span style={{ fontSize:13,fontWeight:active||done?600:400,color:active||done?C.textPrimary:C.textMuted }}>{s}</span>
              </div>
              {i<3&&<div style={{ flex:1,height:1,background:done?C.success:C.border,margin:'0 12px' }}/>}
            </React.Fragment>
          );
        })}
      </div>
      {stage==='upload'&&<div style={{ display:'grid',gridTemplateColumns:'1fr 300px',gap:20 }}>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:32 }}>
          <div onDragOver={e=>{e.preventDefault();setDragOver(true)}} onDragLeave={()=>setDragOver(false)} onDrop={handleDrop}
            style={{ border:`2px dashed ${dragOver?C.accent:C.border}`,borderRadius:12,padding:'48px 32px',textAlign:'center',background:dragOver?C.accentLight:C.bg,cursor:'pointer',transition:'all 0.2s' }}>
            <div style={{ width:56,height:56,borderRadius:14,background:C.accentLight,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}><Ic n="upload" s={26} c={C.accent}/></div>
            <div style={{ fontSize:16,fontWeight:600,color:C.textPrimary,marginBottom:8 }}>Drop your file here</div>
            <div style={{ fontSize:13,color:C.textMuted,marginBottom:20 }}>CSV or XLSX — max 50MB, up to 10,000 rows</div>
            <input type="file" id="fileInput" accept=".csv,.xlsx" onChange={handleDrop} style={{ display:'none' }}/>
            <label htmlFor="fileInput"><Btn variant="primary" onClick={()=>{}}>Browse Files</Btn></label>
          </div>
        </div>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20 }}>
          <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:12 }}>Required Columns</div>
          {['title','author','isbn','genre','language','format','status','price','stock'].map(f=>(
            <div key={f} style={{ display:'flex',alignItems:'center',gap:8,padding:'6px 0',borderBottom:`1px solid ${C.borderLight}` }}><Ic n="check" s={12} c={C.success}/><span style={{ fontSize:12,color:C.textSecondary }}>{f}</span></div>
          ))}
          <Btn variant="outline" icon="download" style={{ marginTop:16,width:'100%',justifyContent:'center' }}>Download Template</Btn>
        </div>
      </div>}
      {stage==='validating'&&<div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:48,textAlign:'center' }}>
        <div style={{ fontSize:15,fontWeight:600,color:C.textPrimary,marginBottom:8 }}>Validating your file…</div>
        <div style={{ fontSize:13,color:C.textMuted,marginBottom:24 }}>Checking 247 rows for errors and duplicates</div>
        <div style={{ width:320,height:6,background:C.bg,borderRadius:3,margin:'0 auto',overflow:'hidden' }}><div style={{ height:'100%',background:C.accent,borderRadius:3,width:`${progress}%`,transition:'width 0.1s' }}/></div>
        <div style={{ fontSize:12,color:C.textMuted,marginTop:8 }}>{progress}%</div>
      </div>}
      {(stage==='errors'||stage==='ready')&&<div style={{ display:'grid',gridTemplateColumns:'1fr 280px',gap:20 }}>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden' }}>
          <div style={{ padding:'14px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Validation Results</div>
            {stage==='errors'&&<Badge s="pending" label={`${validationErrors.length} Issues Found`}/>}
            {stage==='ready'&&<Badge s="published" label="Ready to Import"/>}
          </div>
          {stage==='errors'&&validationErrors.map((e,i)=>(
            <div key={i} style={{ padding:'12px 20px',borderBottom:`1px solid ${C.borderLight}`,display:'flex',gap:12 }}>
              <div style={{ width:22,height:22,borderRadius:5,background:C.dangerBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="alertcirc" s={12} c={C.danger}/></div>
              <div><div style={{ fontSize:12,fontWeight:600,color:C.dangerText }}>Row {e.row} · {e.field}</div><div style={{ fontSize:12,color:C.textSecondary }}>{e.msg}</div></div>
            </div>
          ))}
          {stage==='ready'&&<div style={{ padding:24,textAlign:'center' }}><div style={{ width:48,height:48,borderRadius:'50%',background:C.successBg,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 12px' }}><Ic n="checkcirc" s={24} c={C.success}/></div><div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>243 books ready to import</div><div style={{ fontSize:13,color:C.textMuted,marginTop:4 }}>4 rows skipped due to errors</div></div>}
        </div>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20 }}>
          <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:14 }}>Import Summary</div>
          {[['Total Rows','247'],['Valid','243'],['Errors','4'],['Duplicates','0']].map(([l,v])=>(
            <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:`1px solid ${C.borderLight}`,fontSize:13 }}>
              <span style={{ color:C.textSecondary }}>{l}</span><span style={{ fontWeight:600,color:C.textPrimary }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop:16,display:'flex',flexDirection:'column',gap:8 }}>
            {stage==='errors'&&<Btn variant="secondary" onClick={()=>setStage('ready')} style={{ width:'100%',justifyContent:'center' }}>Skip Errors &amp; Continue</Btn>}
            {stage==='ready'&&<Btn variant="primary" icon="upload" onClick={()=>setStage('success')} style={{ width:'100%',justifyContent:'center' }}>Import 243 Books</Btn>}
            <Btn variant="ghost" onClick={()=>setStage('upload')} style={{ width:'100%',justifyContent:'center' }}>Re-upload File</Btn>
          </div>
        </div>
      </div>}
      {stage==='success'&&<div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:64,textAlign:'center' }}>
        <div style={{ width:64,height:64,borderRadius:'50%',background:C.successBg,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}><Ic n="checkcirc" s={32} c={C.success}/></div>
        <div style={{ fontSize:20,fontWeight:700,color:C.textPrimary,marginBottom:8 }}>Import Successful!</div>
        <div style={{ fontSize:14,color:C.textMuted,marginBottom:28 }}>243 books have been added to the catalogue and indexed.</div>
        <div style={{ display:'flex',gap:10,justifyContent:'center' }}><Btn variant="secondary" onClick={()=>setStage('upload')}>Import Another File</Btn><Btn variant="primary" onClick={onBack}>View Catalogue</Btn></div>
      </div>}
    </div>
  );
};

// ── INVENTORY ─────────────────────────────────────────────────────────────────
const InventoryScreen = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [updateModal, setUpdateModal] = useState(null);
  const [historyDrawer, setHistoryDrawer] = useState(null);
  const [stockForm, setStockForm] = useState({ physical:0, digital:0, lending:true, purchase:true });

  const inv=[
    {title:'The Midnight Library',isbn:'978-0525559474',physical:12,digital:999,lending:true,purchase:true,reserved:3,waitlist:0},
    {title:'Dune',isbn:'978-0441013593',physical:2,digital:999,lending:true,purchase:true,reserved:1,waitlist:4},
    {title:'Fourth Wing',isbn:'978-1649374042',physical:0,digital:5,lending:false,purchase:true,reserved:0,waitlist:12},
    {title:'Project Hail Mary',isbn:'978-0593135204',physical:9,digital:999,lending:true,purchase:true,reserved:2,waitlist:0},
    {title:'The Women',isbn:'978-1250178602',physical:3,digital:0,lending:true,purchase:false,reserved:3,waitlist:7},
    {title:'Babel',isbn:'978-0063021426',physical:5,digital:999,lending:true,purchase:true,reserved:0,waitlist:0},
    {title:'Intermezzo',isbn:'978-0374611545',physical:14,digital:999,lending:true,purchase:true,reserved:1,waitlist:0},
  ];
  const filtered=inv.filter(b=>!search||b.title.toLowerCase().includes(search.toLowerCase()));
  const openUpdate = b => { setStockForm({physical:b.physical,digital:b.digital===999?0:b.digital,lending:b.lending,purchase:b.purchase,unlimited:b.digital===999}); setUpdateModal(b); };

  const historyLogs=[
    {date:'2026-05-28',action:'Stock added',qty:'+5',user:'Sarah Chen'},
    {date:'2026-05-20',action:'Purchase sold',qty:'-1',user:'System'},
    {date:'2026-05-15',action:'Loan returned',qty:'+1',user:'System'},
    {date:'2026-05-10',action:'Stock adjustment',qty:'-2',user:'James Admin'},
    {date:'2026-05-01',action:'Initial stock set',qty:'+12',user:'Sarah Chen'},
  ];

  return (
    <div>
      <PageHeader title="Inventory" sub="Track physical and digital stock across all formats"
        actions={[<Btn key="1" variant="secondary" icon="download">Export</Btn>,<Btn key="2" variant="primary" icon="refresh">Sync Stock</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Total Physical Copies" value="1,847" icon="package" color={C.accent} trend={0}/>
        <StatCard label="Digital Titles" value="41,200" icon="layers" color={C.info} trend={0}/>
        <StatCard label="Low Stock Items" value="23" icon="alertcirc" color={C.danger} trend={0}/>
        <StatCard label="On Waitlist" value="312" icon="clock" color={C.warning} trend={0}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:10 }}>
          <SearchInput value={search} onChange={setSearch} style={{ flex:1,maxWidth:300 }}/>
          <Select value={filter} onChange={setFilter} placeholder="All Formats" options={['Print','Digital','Audiobook']} style={{ width:140 }}/>
          <Select value="" onChange={()=>{}} placeholder="Stock Level" options={['In Stock','Low Stock','Out of Stock']} style={{ width:140 }}/>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Book</TH><TH>Physical Stock</TH><TH>Digital Stock</TH><TH>Lending</TH><TH>Purchase</TH><TH>Reserved</TH><TH>Waitlist</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {filtered.map((b,i)=>(
                <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD><div style={{ fontSize:13,fontWeight:500 }}>{b.title}</div><div style={{ fontSize:11,color:C.textMuted,fontFamily:'monospace' }}>{b.isbn}</div></TD>
                  <TD><div style={{ display:'flex',alignItems:'center',gap:8 }}><span style={{ fontSize:14,fontWeight:600,color:b.physical===0?C.danger:b.physical<=3?C.warning:C.textPrimary }}>{b.physical}</span>{b.physical<=3&&<Badge s={b.physical===0?'unavailable':'on hold'} label={b.physical===0?'Out of Stock':'Low Stock'}/>}</div></TD>
                  <TD style={{ color:C.textSecondary,fontSize:13 }}>{b.digital===999?'Unlimited':b.digital}</TD>
                  <TD><span style={{ fontSize:12,color:b.lending?C.success:C.danger,fontWeight:600 }}>{b.lending?'✓ Enabled':'✗ Disabled'}</span></TD>
                  <TD><span style={{ fontSize:12,color:b.purchase?C.success:C.danger,fontWeight:600 }}>{b.purchase?'✓ Enabled':'✗ Disabled'}</span></TD>
                  <TD style={{ fontSize:13,fontWeight:500 }}>{b.reserved}</TD>
                  <TD><div style={{ display:'flex',alignItems:'center',gap:6 }}><span style={{ fontSize:13,fontWeight:500,color:b.waitlist>5?C.danger:b.waitlist>0?C.warning:C.textPrimary }}>{b.waitlist}</span>{b.waitlist>0&&<Badge s="on hold" label="Active"/>}</div></TD>
                  <TD><TableActions items={[{label:'Update Stock',icon:'edit',onClick:()=>openUpdate(b)},{label:'View History',icon:'clock',onClick:()=>setHistoryDrawer(b)}]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={1} total={65482} perPage={7} onChange={()=>{}}/>
      </div>

      {/* Update Stock Modal */}
      <Modal open={!!updateModal} onClose={()=>setUpdateModal(null)} title={`Update Stock — ${updateModal?.title}`} width={480}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setUpdateModal(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="check" onClick={()=>setUpdateModal(null)}>Save Changes</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Physical Stock" hint="Number of physical copies">
              <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                <button onClick={()=>setStockForm(f=>({...f,physical:Math.max(0,f.physical-1)}))} style={{ width:30,height:30,borderRadius:6,border:`1px solid ${C.border}`,background:C.surface,cursor:'pointer',fontSize:16,display:'flex',alignItems:'center',justifyContent:'center' }}>−</button>
                <input type="number" value={stockForm.physical} onChange={e=>setStockForm(f=>({...f,physical:parseInt(e.target.value)||0}))} style={{ flex:1,padding:'7px 10px',border:`1px solid ${C.border}`,borderRadius:7,fontSize:14,fontWeight:600,textAlign:'center',fontFamily:'inherit' }} min="0"/>
                <button onClick={()=>setStockForm(f=>({...f,physical:f.physical+1}))} style={{ width:30,height:30,borderRadius:6,border:`1px solid ${C.border}`,background:C.surface,cursor:'pointer',fontSize:16,display:'flex',alignItems:'center',justifyContent:'center' }}>+</button>
              </div>
            </Field>
            <Field label="Digital Stock" hint="Leave 0 for unlimited">
              <div style={{ display:'flex',flexDirection:'column',gap:6 }}>
                <div style={{ display:'flex',alignItems:'center',gap:6 }}>
                  <input type="checkbox" id="unlimitedDigital" checked={stockForm.unlimited||false} onChange={e=>setStockForm(f=>({...f,unlimited:e.target.checked}))} style={{ cursor:'pointer' }}/>
                  <label htmlFor="unlimitedDigital" style={{ fontSize:12,color:C.textSecondary,cursor:'pointer' }}>Unlimited</label>
                </div>
                {!stockForm.unlimited&&<Input type="number" value={stockForm.digital} onChange={e=>setStockForm(f=>({...f,digital:parseInt(e.target.value)||0}))} min="0"/>}
              </div>
            </Field>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Lending">
              <div style={{ display:'flex',alignItems:'center',gap:8,padding:'10px 0' }}>
                <div onClick={()=>setStockForm(f=>({...f,lending:!f.lending}))} style={{ width:40,height:22,borderRadius:11,background:stockForm.lending?C.accent:C.border,cursor:'pointer',position:'relative',transition:'background 0.2s',flexShrink:0 }}>
                  <div style={{ position:'absolute',top:3,left:stockForm.lending?20:3,width:16,height:16,borderRadius:'50%',background:'#fff',transition:'left 0.2s',boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }}/>
                </div>
                <span style={{ fontSize:13,color:C.textSecondary }}>{stockForm.lending?'Enabled':'Disabled'}</span>
              </div>
            </Field>
            <Field label="Purchase">
              <div style={{ display:'flex',alignItems:'center',gap:8,padding:'10px 0' }}>
                <div onClick={()=>setStockForm(f=>({...f,purchase:!f.purchase}))} style={{ width:40,height:22,borderRadius:11,background:stockForm.purchase?C.accent:C.border,cursor:'pointer',position:'relative',transition:'background 0.2s',flexShrink:0 }}>
                  <div style={{ position:'absolute',top:3,left:stockForm.purchase?20:3,width:16,height:16,borderRadius:'50%',background:'#fff',transition:'left 0.2s',boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }}/>
                </div>
                <span style={{ fontSize:13,color:C.textSecondary }}>{stockForm.purchase?'Enabled':'Disabled'}</span>
              </div>
            </Field>
          </div>
          <Field label="Reason for adjustment" hint="Optional — for audit log">
            <Select value="" onChange={()=>{}} placeholder="Select reason" options={['New stock received','Returns processed','Damage / loss','System correction','Other']}/>
          </Field>
        </div>
      </Modal>

      {/* Stock History Drawer */}
      <Drawer open={!!historyDrawer} onClose={()=>setHistoryDrawer(null)} title={`Stock History — ${historyDrawer?.title}`} width={460}>
        <div style={{ marginBottom:16,display:'flex',gap:8 }}>
          <div style={{ flex:1,background:C.bg,borderRadius:8,padding:'10px 14px' }}><div style={{ fontSize:11,color:C.textMuted }}>Current Physical</div><div style={{ fontSize:18,fontWeight:700,color:C.textPrimary }}>{historyDrawer?.physical}</div></div>
          <div style={{ flex:1,background:C.bg,borderRadius:8,padding:'10px 14px' }}><div style={{ fontSize:11,color:C.textMuted }}>Digital</div><div style={{ fontSize:18,fontWeight:700,color:C.textPrimary }}>{historyDrawer?.digital===999?'Unlimited':historyDrawer?.digital}</div></div>
        </div>
        {historyLogs.map((l,i)=>(
          <div key={i} style={{ display:'flex',gap:12,alignItems:'center',padding:'12px 0',borderBottom:`1px solid ${C.borderLight}` }}>
            <div style={{ width:32,height:32,borderRadius:8,background:l.qty.startsWith('+')?C.successBg:C.dangerBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
              <span style={{ fontSize:14,fontWeight:700,color:l.qty.startsWith('+')?C.success:C.danger }}>{l.qty}</span>
            </div>
            <div style={{ flex:1 }}><div style={{ fontSize:13,fontWeight:500 }}>{l.action}</div><div style={{ fontSize:11,color:C.textMuted }}>{l.user} · {l.date}</div></div>
          </div>
        ))}
      </Drawer>
    </div>
  );
};

// ── LENDING & HOLDS ───────────────────────────────────────────────────────────
const LendingScreen = () => {
  const [tab, setTab] = useState('active');
  const [newLoanModal, setNewLoanModal] = useState(false);
  const [returnModal, setReturnModal] = useState(null);
  const [renewModal, setRenewModal] = useState(null);
  const [loanForm, setLoanForm] = useState({ patron:'', book:'', format:'Print', dueDate:'', notes:'' });
  const [loanErrors, setLoanErrors] = useState({});
  const [renewDate, setRenewDate] = useState('2026-06-11');
  const setLF = (k,v) => setLoanForm(f=>({...f,[k]:v}));

  const loans=[
    {patron:'Emily Johnson',book:'The Midnight Library',loanDate:'2026-05-14',dueDate:'2026-05-28',status:'Loaned',format:'Print'},
    {patron:'Marcus Williams',book:'Project Hail Mary',loanDate:'2026-05-10',dueDate:'2026-05-24',status:'Overdue',format:'Digital'},
    {patron:'Sophie Chen',book:'Babel',loanDate:'2026-05-18',dueDate:'2026-06-01',status:'Loaned',format:'Print'},
    {patron:'James Okafor',book:'Intermezzo',loanDate:'2026-05-20',dueDate:'2026-06-03',status:'Loaned',format:'Print'},
    {patron:'Amelia Patel',book:'The Women',loanDate:'2026-05-05',dueDate:'2026-05-19',status:'Overdue',format:'Print'},
    {patron:'Tom Hargreaves',book:'Fourth Wing',loanDate:'2026-05-22',dueDate:'2026-06-05',status:'Due Soon',format:'Digital'},
  ];
  const holds=[
    {patron:'Rachel Green',book:'Fourth Wing',requestDate:'2026-05-15',position:1},
    {patron:'David Kim',book:'Dune',requestDate:'2026-05-16',position:2},
    {patron:'Lisa Turner',book:'The Women',requestDate:'2026-05-17',position:1},
    {patron:'Ben Carter',book:'The Midnight Library',requestDate:'2026-05-18',position:3},
  ];
  const tabs=[
    {id:'active',label:'Active Loans',count:3891},{id:'holds',label:'Holds',count:312},
    {id:'waitlist',label:'Waitlist',count:87},{id:'duesoon',label:'Due Soon',count:144},
    {id:'overdue',label:'Overdue',count:89},{id:'history',label:'History'},
  ];
  const validateLoan = () => {
    const e={};
    if (!loanForm.patron) e.patron='Select a patron';
    if (!loanForm.book) e.book='Select a book';
    if (!loanForm.dueDate) e.dueDate='Due date is required';
    return e;
  };
  const handleCreateLoan = () => {
    const e=validateLoan();
    if (Object.keys(e).length) { setLoanErrors(e); return; }
    setNewLoanModal(false); setLoanForm({patron:'',book:'',format:'Print',dueDate:'',notes:''}); setLoanErrors({});
  };

  return (
    <div>
      <PageHeader title="Lending &amp; Holds" sub="Manage active loans, holds, and waitlists"
        actions={[<Btn key="1" variant="secondary" icon="download">Export</Btn>,<Btn key="2" variant="primary" icon="plus" onClick={()=>setNewLoanModal(true)}>New Loan</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Active Loans" value="3,891" icon="lending" color={C.accent} trend={0}/>
        <StatCard label="On Hold" value="312" icon="clock" color={C.warning} trend={0}/>
        <StatCard label="Overdue" value="89" icon="alertcirc" color={C.danger} trend={0}/>
        <StatCard label="Due This Week" value="144" icon="calendar" color={C.info} trend={0}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'0 16px' }}><TabBar tabs={tabs} active={tab} onTab={setTab}/></div>
        <div style={{ padding:'0 16px 12px',display:'flex',gap:10 }}>
          <SearchInput value="" onChange={()=>{}} placeholder="Search patron or book…" style={{ flex:1,maxWidth:300 }}/>
          <Select value="" onChange={()=>{}} placeholder="All Formats" options={['Print','Digital','Audiobook']} style={{ width:140 }}/>
        </div>
        <div style={{ overflowX:'auto' }}>
          {(tab==='active'||tab==='overdue'||tab==='duesoon'||tab==='history')&&(
            <table style={{ width:'100%',borderCollapse:'collapse' }}>
              <thead><tr><TH>Patron</TH><TH>Book</TH><TH>Format</TH><TH>Loan Date</TH><TH>Due Date</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
              <tbody>
                {loans.filter(l=>tab==='overdue'?l.status==='Overdue':tab==='duesoon'?l.status==='Due Soon':true).map((l,i)=>(
                  <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                    <TD><div style={{ display:'flex',gap:8,alignItems:'center' }}><Avatar name={l.patron} size={28}/><span style={{ fontSize:13,fontWeight:500 }}>{l.patron}</span></div></TD>
                    <TD style={{ fontSize:13 }}>{l.book}</TD>
                    <TD><span style={{ fontSize:12,padding:'2px 8px',borderRadius:20,background:C.bg,color:C.slateText }}>{l.format}</span></TD>
                    <TD style={{ fontSize:13,color:C.textMuted }}>{l.loanDate}</TD>
                    <TD style={{ fontSize:13,fontWeight:500,color:l.status==='Overdue'?C.danger:l.status==='Due Soon'?C.warning:C.textPrimary }}>{l.dueDate}</TD>
                    <TD><Badge s={l.status.toLowerCase().replace(' ','')} label={l.status}/></TD>
                    <TD><TableActions items={[
                      {label:'Renew Loan',icon:'refresh',onClick:()=>setRenewModal(l)},
                      {label:'Return Book',icon:'check',onClick:()=>setReturnModal(l)},
                      '---',
                      {label:'View Patron',icon:'user',onClick:()=>{}},
                      {label:'View Book',icon:'eye',onClick:()=>{}},
                    ]}/></TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab==='holds'&&(
            <table style={{ width:'100%',borderCollapse:'collapse' }}>
              <thead><tr><TH>Patron</TH><TH>Book</TH><TH>Request Date</TH><TH>Queue Position</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
              <tbody>
                {holds.map((h,i)=>(
                  <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                    <TD><div style={{ display:'flex',gap:8,alignItems:'center' }}><Avatar name={h.patron} size={28}/><span style={{ fontSize:13,fontWeight:500 }}>{h.patron}</span></div></TD>
                    <TD style={{ fontSize:13 }}>{h.book}</TD>
                    <TD style={{ fontSize:13,color:C.textMuted }}>{h.requestDate}</TD>
                    <TD><span style={{ fontSize:14,fontWeight:700,color:h.position===1?C.success:C.textSecondary }}>#{h.position}</span></TD>
                    <TD><Badge s="on hold"/></TD>
                    <TD><TableActions items={[{label:'Notify Patron',icon:'bell',onClick:()=>{}},{label:'Cancel Hold',icon:'x',danger:true,onClick:()=>{}}]}/></TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab==='waitlist'&&<EmptyState icon="clock" title="Waitlist" sub="No active waitlist entries for this period"/>}
        </div>
        <Pagination page={1} total={tab==='active'?3891:tab==='holds'?312:89} perPage={6} onChange={()=>{}}/>
      </div>

      {/* New Loan Modal */}
      <Modal open={newLoanModal} onClose={()=>{setNewLoanModal(false);setLoanErrors({});}} title="Create New Loan" width={520}
        actions={[<Btn key="1" variant="secondary" onClick={()=>{setNewLoanModal(false);setLoanErrors({});}}>Cancel</Btn>,<Btn key="2" variant="primary" icon="lending" onClick={handleCreateLoan}>Create Loan</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Patron" required error={loanErrors.patron} hint="Search by name or email">
            <Select value={loanForm.patron} onChange={v=>setLF('patron',v)} placeholder="Select patron"
              options={['Emily Johnson','Marcus Williams','Sophie Chen','James Okafor','Amelia Patel','Tom Hargreaves','David Kim']}/>
          </Field>
          <Field label="Book" required error={loanErrors.book} hint="Search by title, author, or ISBN">
            <Select value={loanForm.book} onChange={v=>setLF('book',v)} placeholder="Select book"
              options={['The Midnight Library','Lessons in Chemistry','Dune','Project Hail Mary','Babel','Intermezzo','The Thursday Murder Club']}/>
          </Field>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Format"><Select value={loanForm.format} onChange={v=>setLF('format',v)} options={['Print','Digital','Audiobook']}/></Field>
            <Field label="Due Date" required error={loanErrors.dueDate}><Input type="date" value={loanForm.dueDate} onChange={e=>setLF('dueDate',e.target.value)} error={loanErrors.dueDate}/></Field>
          </div>
          <Field label="Notes" hint="Optional internal note">
            <Textarea value={loanForm.notes} onChange={e=>setLF('notes',e.target.value)} placeholder="Any special instructions…" style={{ minHeight:60 }}/>
          </Field>
          <div style={{ padding:'12px 14px',background:C.infoBg,borderRadius:8,fontSize:12,color:C.infoText,display:'flex',gap:8 }}>
            <Ic n="alertcirc" s={14} c={C.info}/>
            A confirmation email will be sent to the patron automatically.
          </div>
        </div>
      </Modal>

      {/* Return Book Modal */}
      <Modal open={!!returnModal} onClose={()=>setReturnModal(null)} title="Confirm Book Return"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setReturnModal(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="checkcirc" onClick={()=>setReturnModal(null)}>Confirm Return</Btn>]}>
        {returnModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ display:'flex',gap:12,alignItems:'center',padding:'12px 14px',background:C.bg,borderRadius:8 }}>
            <div style={{ width:32,height:44,borderRadius:4,background:C.surface,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="book" s={14} c={C.textMuted}/></div>
            <div><div style={{ fontSize:13,fontWeight:600 }}>{returnModal.book}</div><div style={{ fontSize:12,color:C.textMuted }}>Borrowed by {returnModal.patron} on {returnModal.loanDate}</div></div>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Return Date"><Input type="date" defaultValue="2026-05-31"/></Field>
            <Field label="Condition">
              <Select value="" onChange={()=>{}} options={['Good','Minor wear','Damaged','Lost']}/>
            </Field>
          </div>
          {returnModal.status==='Overdue'&&<div style={{ padding:'10px 14px',background:C.warningBg,border:`1px solid ${C.warning}33`,borderRadius:8,fontSize:13,color:C.warningText,display:'flex',gap:8 }}>
            <Ic n="alertcirc" s={15} c={C.warning}/>
            This loan is overdue. A fine of <strong>£1.80</strong> (9 days × £0.20) will be applied.
          </div>}
        </div>}
      </Modal>

      {/* Renew Loan Modal */}
      <Modal open={!!renewModal} onClose={()=>setRenewModal(null)} title="Renew Loan"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setRenewModal(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="refresh" onClick={()=>setRenewModal(null)}>Confirm Renewal</Btn>]}>
        {renewModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ padding:'12px 14px',background:C.bg,borderRadius:8 }}>
            <div style={{ fontSize:13,fontWeight:600 }}>{renewModal.book}</div>
            <div style={{ fontSize:12,color:C.textMuted }}>Borrowed by {renewModal.patron}</div>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <div style={{ background:C.bg,borderRadius:8,padding:'10px 14px' }}>
              <div style={{ fontSize:11,color:C.textMuted,marginBottom:4 }}>Current due date</div>
              <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>{renewModal.dueDate}</div>
            </div>
            <Field label="New Due Date"><Input type="date" value={renewDate} onChange={e=>setRenewDate(e.target.value)}/></Field>
          </div>
          <div style={{ padding:'10px 14px',background:C.infoBg,borderRadius:8,fontSize:12,color:C.infoText,display:'flex',gap:8 }}>
            <Ic n="alertcirc" s={14} c={C.info}/>
            Patron has used 1 of 2 allowed renewals for this loan.
          </div>
        </div>}
      </Modal>
    </div>
  );
};

// ── ORDERS ────────────────────────────────────────────────────────────────────
const ORDERS=[
  {id:'ORD-2847',customer:'Emily Johnson',email:'emily@email.com',date:'2026-05-28',amount:'£42.00',currency:'GBP',method:'Card',status:'Paid',fulfillment:'Fulfilled'},
  {id:'ORD-2846',customer:'Marcus Williams',email:'marcus@email.com',date:'2026-05-28',amount:'£18.99',currency:'GBP',method:'PayPal',status:'Paid',fulfillment:'Pending'},
  {id:'ORD-2845',customer:'Sophie Chen',email:'sophie@email.com',date:'2026-05-27',amount:'£29.98',currency:'GBP',method:'Card',status:'Refunded',fulfillment:'Cancelled'},
  {id:'ORD-2844',customer:'James Okafor',email:'james@email.com',date:'2026-05-27',amount:'£54.97',currency:'GBP',method:'Card',status:'Paid',fulfillment:'Processing'},
  {id:'ORD-2843',customer:'Amelia Patel',email:'amelia@email.com',date:'2026-05-26',amount:'£12.99',currency:'GBP',method:'Apple Pay',status:'Cancelled',fulfillment:'Cancelled'},
  {id:'ORD-2842',customer:'Tom Hargreaves',email:'tom@email.com',date:'2026-05-26',amount:'£35.97',currency:'GBP',method:'Card',status:'Paid',fulfillment:'Fulfilled'},
  {id:'ORD-2841',customer:'Rachel Green',email:'rachel@email.com',date:'2026-05-25',amount:'£22.99',currency:'GBP',method:'Card',status:'Paid',fulfillment:'Fulfilled'},
];

const OrdersScreen = ({ onOrderDetail }) => {
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('');
  const [page, setPage] = useState(1);
  const [fulfilledModal, setFulfilledModal] = useState(null);
  const [cancelModal, setCancelModal] = useState(null);
  const [cancelReason, setCancelReason] = useState('');

  const filtered=ORDERS.filter(o=>{
    if(search&&!`${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(search.toLowerCase())) return false;
    if(statusF&&o.status!==statusF) return false;
    return true;
  });

  return (
    <div>
      <PageHeader title="Orders" sub="Manage book sales, payments, and refunds"
        actions={[<Btn key="1" variant="secondary" icon="download">Export</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Revenue Today" value="£1,247" icon="dollar" color={C.success} trend={12.4}/>
        <StatCard label="Orders Today" value="47" icon="cart" color={C.accent} trend={34.2}/>
        <StatCard label="Pending Fulfillment" value="18" icon="clock" color={C.warning} trend={0}/>
        <StatCard label="Refunds This Month" value="£320" icon="creditcard" color={C.danger} trend={-5.1}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:10,flexWrap:'wrap' }}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search order ID, customer…" style={{ flex:1,minWidth:200 }}/>
          <Select value={statusF} onChange={setStatusF} placeholder="All Statuses" options={['Paid','Refunded','Cancelled','Pending']} style={{ width:140 }}/>
          <Select value="" onChange={()=>{}} placeholder="All Methods" options={['Card','PayPal','Apple Pay']} style={{ width:140 }}/>
          <Btn variant="secondary" icon="calendar" size="sm">Date Range</Btn>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Order ID</TH><TH>Customer</TH><TH>Date</TH><TH>Amount</TH><TH>Method</TH><TH>Payment</TH><TH>Fulfillment</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD><span style={{ fontFamily:'monospace',fontSize:12,fontWeight:600,color:C.accent,cursor:'pointer' }} onClick={()=>onOrderDetail(o)}>{o.id}</span></TD>
                  <TD><div style={{ display:'flex',gap:8,alignItems:'center' }}><Avatar name={o.customer} size={28}/><div><div style={{ fontSize:13,fontWeight:500 }}>{o.customer}</div><div style={{ fontSize:11,color:C.textMuted }}>{o.email}</div></div></div></TD>
                  <TD style={{ fontSize:13,color:C.textMuted }}>{o.date}</TD>
                  <TD style={{ fontSize:13,fontWeight:600 }}>{o.amount}</TD>
                  <TD style={{ fontSize:12,color:C.textSecondary }}>{o.method}</TD>
                  <TD><Badge s={o.status.toLowerCase()}/></TD>
                  <TD><Badge s={o.fulfillment.toLowerCase()}/></TD>
                  <TD><TableActions items={[
                    {label:'View Details',icon:'eye',onClick:()=>onOrderDetail(o)},
                    {label:'Download Invoice',icon:'download',onClick:()=>{}},
                    o.status==='Paid'&&o.fulfillment==='Pending'?{label:'Mark Fulfilled',icon:'checkcirc',onClick:()=>setFulfilledModal(o)}:null,
                    o.status==='Paid'&&o.fulfillment==='Pending'?{label:'Mark Processing',icon:'refresh',onClick:()=>{}}:null,
                    o.status==='Paid'?{label:'Issue Refund',icon:'creditcard',onClick:()=>onOrderDetail(o)}:null,
                    o.status!=='Cancelled'?'---':null,
                    o.status!=='Cancelled'?{label:'Cancel Order',icon:'x',danger:true,onClick:()=>setCancelModal(o)}:null,
                  ].filter(Boolean)}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} total={2847} perPage={7} onChange={setPage}/>
      </div>

      {/* Mark Fulfilled */}
      <Modal open={!!fulfilledModal} onClose={()=>setFulfilledModal(null)} title="Mark Order as Fulfilled"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setFulfilledModal(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="checkcirc" onClick={()=>setFulfilledModal(null)}>Mark Fulfilled</Btn>]}>
        {fulfilledModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ padding:'12px 14px',background:C.bg,borderRadius:8 }}>
            <div style={{ fontSize:13,fontWeight:600 }}>{fulfilledModal.id}</div>
            <div style={{ fontSize:12,color:C.textMuted }}>{fulfilledModal.customer} · {fulfilledModal.amount}</div>
          </div>
          <Field label="Tracking Number" hint="Optional — for physical dispatch">
            <Input placeholder="e.g. JD000000000000000000"/>
          </Field>
          <Field label="Carrier">
            <Select value="" onChange={()=>{}} placeholder="Select carrier" options={['Royal Mail Tracked 24','Royal Mail Tracked 48','DPD','Hermes','Collect in Store']}/>
          </Field>
          <div style={{ display:'flex',alignItems:'center',gap:8 }}>
            <input type="checkbox" defaultChecked id="notifyF" style={{ cursor:'pointer' }}/>
            <label htmlFor="notifyF" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer' }}>Send dispatch notification to customer</label>
          </div>
        </div>}
      </Modal>

      {/* Cancel Order */}
      <Modal open={!!cancelModal} onClose={()=>setCancelModal(null)} title="Cancel Order"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setCancelModal(null)}>Keep Order</Btn>,<Btn key="2" variant="danger" icon="x" onClick={()=>setCancelModal(null)}>Cancel Order</Btn>]}>
        {cancelModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ display:'flex',gap:12,alignItems:'flex-start' }}>
            <div style={{ width:40,height:40,borderRadius:10,background:C.dangerBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="x" s={18} c={C.danger}/></div>
            <div><p style={{ margin:'0 0 4px',fontSize:14,fontWeight:500,color:C.textPrimary }}>Cancel order <strong>{cancelModal.id}</strong>?</p><p style={{ margin:0,fontSize:13,color:C.textMuted }}>This will notify {cancelModal.customer} and void the order. If payment was collected, issue a refund separately.</p></div>
          </div>
          <Field label="Cancellation reason" required>
            <Select value={cancelReason} onChange={setCancelReason} placeholder="Select reason"
              options={['Out of stock','Customer request','Duplicate order','Payment issue','Fraudulent order','Other']}/>
          </Field>
          <div style={{ display:'flex',alignItems:'center',gap:8 }}>
            <input type="checkbox" defaultChecked id="notifyC" style={{ cursor:'pointer' }}/>
            <label htmlFor="notifyC" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer' }}>Send cancellation email to customer</label>
          </div>
        </div>}
      </Modal>
    </div>
  );
};

// ── ORDER DETAIL DRAWER ───────────────────────────────────────────────────────
const OrderDetailDrawer = ({ order, onClose, onRefund }) => {
  const [refundModal, setRefundModal] = useState(false);
  const [refundType, setRefundType] = useState('full');
  const [refundAmount, setRefundAmount] = useState('');
  if (!order) return <Drawer open={false} onClose={onClose} title=""/>;
  const timeline=[
    {date:'2026-05-28 14:22',event:'Order placed',color:C.accent},
    {date:'2026-05-28 14:23',event:'Payment confirmed — £42.00 via Mastercard',color:C.success},
    {date:'2026-05-28 15:05',event:'Order fulfillment started',color:C.info},
    {date:'2026-05-28 15:47',event:'Order dispatched — Royal Mail Tracked 24',color:C.success},
  ];
  return (
    <>
      <Drawer open={!!order} onClose={onClose} title={`Order ${order.id}`} width={540}>
        <div style={{ display:'flex',gap:8,marginBottom:20 }}>
          <Badge s={order.status.toLowerCase()}/><Badge s={order.fulfillment.toLowerCase()}/>
          <span style={{ marginLeft:'auto',fontSize:12,color:C.textMuted }}>{order.date}</span>
        </div>
        <Section title="Customer">
          <div style={{ display:'flex',gap:10,alignItems:'center' }}>
            <Avatar name={order.customer} size={40}/>
            <div><div style={{ fontWeight:600,fontSize:14 }}>{order.customer}</div><div style={{ fontSize:12,color:C.textMuted }}>{order.email}</div></div>
          </div>
        </Section>
        <Section title="Items Ordered">
          {[{title:'The Thursday Murder Club',qty:2,price:'£14.00 each'},{title:'Lessons in Chemistry',qty:1,price:'£14.00'}].map((item,i)=>(
            <div key={i} style={{ display:'flex',gap:10,alignItems:'center',padding:'10px 0',borderBottom:`1px solid ${C.borderLight}` }}>
              <div style={{ width:30,height:42,borderRadius:4,background:C.bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="book" s={13} c={C.textMuted}/></div>
              <div style={{ flex:1 }}><div style={{ fontSize:13,fontWeight:500 }}>{item.title}</div><div style={{ fontSize:12,color:C.textMuted }}>Qty: {item.qty} · {item.price}</div></div>
            </div>
          ))}
        </Section>
        <Section title="Payment Details">
          {[['Subtotal','£38.00'],['Shipping','£4.00'],['Total','£42.00'],['Method',order.method]].map(([l,v])=>(
            <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'6px 0',fontSize:13,borderBottom:`1px solid ${C.borderLight}` }}>
              <span style={{ color:C.textMuted }}>{l}</span><span style={{ fontWeight:l==='Total'?700:400 }}>{v}</span>
            </div>
          ))}
        </Section>
        <Section title="Order Timeline">
          <div style={{ position:'relative' }}>
            {timeline.map((t,i)=>(
              <div key={i} style={{ display:'flex',gap:10,paddingBottom:i<timeline.length-1?16:0,position:'relative' }}>
                {i<timeline.length-1&&<div style={{ position:'absolute',left:7,top:16,width:2,height:'calc(100% - 4px)',background:C.borderLight }}/>}
                <div style={{ width:16,height:16,borderRadius:'50%',background:t.color,flexShrink:0,marginTop:2,zIndex:1 }}/>
                <div><div style={{ fontSize:13,fontWeight:500 }}>{t.event}</div><div style={{ fontSize:11,color:C.textMuted }}>{t.date}</div></div>
              </div>
            ))}
          </div>
        </Section>
        <div style={{ display:'flex',gap:8,marginTop:20 }}>
          <Btn variant="secondary" icon="printer">Invoice</Btn>
          {order.status==='Paid'&&<Btn variant="danger" onClick={()=>setRefundModal(true)}>Issue Refund</Btn>}
        </div>
      </Drawer>
      <Modal open={refundModal} onClose={()=>setRefundModal(false)} title="Issue Refund" width={460}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setRefundModal(false)}>Cancel</Btn>,<Btn key="2" variant="danger" onClick={()=>{setRefundModal(false);onClose();}}>Confirm Refund</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ fontSize:13,color:C.textMuted }}>Refund to <strong>{order.customer}</strong> for order <strong>{order.id}</strong></div>
          <Field label="Refund Type">
            <div style={{ display:'flex',gap:8 }}>
              {['full','partial'].map(t=>(
                <button key={t} onClick={()=>setRefundType(t)} style={{ flex:1,padding:'8px',border:`2px solid ${refundType===t?C.accent:C.border}`,borderRadius:7,background:refundType===t?C.accentLight:C.surface,cursor:'pointer',fontSize:13,fontWeight:500,color:refundType===t?C.accent:C.textSecondary,fontFamily:'inherit' }}>
                  {t==='full'?'Full Refund — £42.00':'Partial Refund'}
                </button>
              ))}
            </div>
          </Field>
          {refundType==='partial'&&<Field label="Refund Amount (£)" required><Input type="number" value={refundAmount} onChange={e=>setRefundAmount(e.target.value)} placeholder="0.00" min="0.01" max="42.00" step="0.01"/></Field>}
          <Field label="Reason">
            <Select value="" onChange={()=>{}} placeholder="Select reason" options={['Damaged item','Wrong item sent','Customer changed mind','Duplicate charge','Other']}/>
          </Field>
          <div style={{ padding:'10px 12px',background:C.warningBg,borderRadius:8,fontSize:12,color:C.warningText,display:'flex',gap:8 }}>
            <Ic n="alertcirc" s={14} c={C.warning}/>Refunds take 3–5 business days to process to the original payment method.
          </div>
        </div>
      </Modal>
    </>
  );
};

const Section = ({title,children}) => (
  <div style={{ marginBottom:20 }}>
    <div style={{ fontSize:11,fontWeight:600,color:C.textMuted,letterSpacing:'0.06em',textTransform:'uppercase',marginBottom:10 }}>{title}</div>
    {children}
  </div>
);

Object.assign(window, { BulkImportScreen, InventoryScreen, LendingScreen, OrdersScreen, OrderDetailDrawer, Section, ORDERS });
