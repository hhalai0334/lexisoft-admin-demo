
const { useState } = React;

// ── REPORTS ───────────────────────────────────────────────────────────────────
const ReportsScreen = () => {
  const [tab, setTab] = useState('overview');
  const [dateRange, setDateRange] = useState('this_month');
  const [createModal, setCreateModal] = useState(false);
  const [reportForm, setReportForm] = useState({name:'',type:'Revenue',range:'this_month',format:'PDF'});
  const [reportErrors, setReportErrors] = useState({});

  const revenueMonths=[18200,21400,19800,24300,22100,26800,24580,22400,27100,25300,29800,31200];
  const monthLabels=['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'];
  const loanData=[1840,1920,1780,2100,1960,2240,2180,2060,2310,2190,2420,2380];
  const topGenres=[{name:'Fiction',value:38,color:C.accent},{name:'Sci-Fi',value:22,color:'#7C3AED'},{name:'Fantasy',value:18,color:'#F59E0B'},{name:'Mystery',value:12,color:C.info},{name:'Other',value:10,color:C.slate}];
  const topFormats=[{name:'Print',value:52,color:C.navy3},{name:'Digital',value:35,color:C.accent},{name:'Audiobook',value:13,color:'#F59E0B'}];
  const kpis=[
    {label:'Total Revenue',value:'£296,280',sub:'Last 12 months',icon:'dollar',color:C.success,trend:12.4},
    {label:'Total Loans',value:'26,530',sub:'Last 12 months',icon:'lending',color:C.accent,trend:8.2},
    {label:'New Patrons',value:'1,842',sub:'Last 12 months',icon:'users',color:C.info,trend:15.3},
    {label:'Avg. Loan Duration',value:'11.4 days',sub:'All formats',icon:'calendar',color:C.warning,trend:-2.1},
  ];
  const [savedReports, setSavedReports] = useState([
    {name:'Monthly Revenue Report',lastRun:'2026-05-01',format:'PDF'},
    {name:'Patron Acquisition Summary',lastRun:'2026-04-30',format:'CSV'},
    {name:'Top Borrowed Books Q1',lastRun:'2026-04-01',format:'Excel'},
    {name:'Overdue Loans Report',lastRun:'2026-05-28',format:'PDF'},
  ]);

  const validateReport = () => {
    const e={};
    if (!reportForm.name.trim()) e.name='Report name is required';
    return e;
  };
  const handleCreateReport = () => {
    const e=validateReport();
    if (Object.keys(e).length) { setReportErrors(e); return; }
    setSavedReports(rs=>[{name:reportForm.name,lastRun:'Just now',format:reportForm.format},...rs]);
    setCreateModal(false); setReportForm({name:'',type:'Revenue',range:'this_month',format:'PDF'}); setReportErrors({});
    setTab('saved');
  };

  return (
    <div>
      <PageHeader title="Reports &amp; Analytics" sub="Insights across revenue, lending, patrons, and catalogue"
        actions={[
          <Select key="1" value={dateRange} onChange={setDateRange} options={[{value:'this_month',label:'This Month'},{value:'last_month',label:'Last Month'},{value:'this_year',label:'This Year'},{value:'last_year',label:'Last Year'}]} style={{ width:150 }}/>,
          <Btn key="2" variant="secondary" icon="download">Export All</Btn>,
        ]}/>
      <TabBar tabs={['overview','revenue','lending','patrons','saved']} active={tab} onTab={setTab}/>

      {tab==='overview'&&<>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>{kpis.map(k=><StatCard key={k.label} {...k}/>)}</div>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:16 }}>
          <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:4 }}>Revenue (12 months)</div>
            <div style={{ fontSize:12,color:C.textMuted,marginBottom:16 }}>Monthly sales revenue</div>
            <AreaChart data={revenueMonths} labels={monthLabels} color={C.success} height={160}/>
          </div>
          <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:4 }}>Loans by Month</div>
            <div style={{ fontSize:12,color:C.textMuted,marginBottom:16 }}>Total lending activity</div>
            <BarChart data={loanData} labels={monthLabels} color={C.navy3} height={160}/>
          </div>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16 }}>
          <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:16 }}>Loans by Genre</div>
            <div style={{ display:'flex',gap:24,alignItems:'center' }}>
              <DonutChart segments={topGenres} size={130}/>
              <div style={{ flex:1 }}>{topGenres.map(g=>(
                <div key={g.name} style={{ display:'flex',alignItems:'center',gap:8,marginBottom:8 }}>
                  <div style={{ width:10,height:10,borderRadius:3,background:g.color,flexShrink:0 }}/>
                  <div style={{ fontSize:12,color:C.textSecondary,flex:1 }}>{g.name}</div>
                  <div style={{ fontSize:12,fontWeight:600 }}>{g.value}%</div>
                  <div style={{ width:60,height:4,borderRadius:2,background:C.bg,overflow:'hidden' }}><div style={{ width:`${g.value}%`,height:'100%',background:g.color,borderRadius:2 }}/></div>
                </div>
              ))}</div>
            </div>
          </div>
          <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
            <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:16 }}>Loans by Format</div>
            <div style={{ display:'flex',gap:24,alignItems:'center' }}>
              <DonutChart segments={topFormats} size={130}/>
              <div style={{ flex:1 }}>{topFormats.map(f=>(
                <div key={f.name} style={{ display:'flex',alignItems:'center',gap:8,marginBottom:10 }}>
                  <div style={{ width:10,height:10,borderRadius:3,background:f.color,flexShrink:0 }}/>
                  <div style={{ fontSize:12,color:C.textSecondary,flex:1 }}>{f.name}</div>
                  <div style={{ fontSize:12,fontWeight:600 }}>{f.value}%</div>
                </div>
              ))}</div>
            </div>
          </div>
        </div>
      </>}

      {(tab==='revenue'||tab==='lending'||tab==='patrons')&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:24,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:4 }}>{tab==='revenue'?'Revenue Analytics':tab==='lending'?'Lending Analytics':'Patron Analytics'}</div>
          <div style={{ fontSize:12,color:C.textMuted,marginBottom:20 }}>Detailed breakdown — {dateRange.replace(/_/g,' ')}</div>
          <AreaChart data={tab==='revenue'?revenueMonths:loanData} labels={monthLabels} color={tab==='revenue'?C.success:C.accent} height={220}/>
        </div>
      )}

      {tab==='saved'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ padding:'14px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between' }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Saved Reports</span>
            <Btn variant="primary" size="sm" icon="plus" onClick={()=>setCreateModal(true)}>Create Report</Btn>
          </div>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Report Name</TH><TH>Last Run</TH><TH>Format</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {savedReports.map((r,i)=>(
                <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD><div style={{ display:'flex',gap:8,alignItems:'center' }}><Ic n="filetext" s={15} c={C.textMuted}/><span style={{ fontSize:13,fontWeight:500 }}>{r.name}</span></div></TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{r.lastRun}</TD>
                  <TD><span style={{ fontSize:12,padding:'2px 8px',borderRadius:20,background:C.bg,color:C.slateText }}>{r.format}</span></TD>
                  <TD><div style={{ display:'flex',gap:6 }}><Btn variant="secondary" size="sm" icon="refresh">Run</Btn><Btn variant="secondary" size="sm" icon="download">Download</Btn><Btn variant="danger" size="sm" icon="trash" onClick={()=>setSavedReports(rs=>rs.filter((_,j)=>j!==i))}>Delete</Btn></div></TD>
                </tr>
              ))}
            </tbody>
          </table>
          {savedReports.length===0&&<EmptyState icon="barchart" title="No saved reports" sub="Create a report to save it here"/>}
        </div>
      )}

      {/* Create Report Modal */}
      <Modal open={createModal} onClose={()=>{setCreateModal(false);setReportErrors({});}} title="Create New Report" width={480}
        actions={[<Btn key="1" variant="secondary" onClick={()=>{setCreateModal(false);setReportErrors({});}}>Cancel</Btn>,<Btn key="2" variant="primary" icon="barchart" onClick={handleCreateReport}>Create &amp; Run</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Report Name" required error={reportErrors.name}>
            <Input value={reportForm.name} onChange={e=>setReportForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Monthly Revenue Summary" error={reportErrors.name}/>
          </Field>
          <Field label="Report Type">
            <Select value={reportForm.type} onChange={v=>setReportForm(f=>({...f,type:v}))} options={['Revenue','Lending Activity','Patron Growth','Catalogue Stats','Overdue Loans','Inventory Levels']}/>
          </Field>
          <Field label="Date Range">
            <Select value={reportForm.range} onChange={v=>setReportForm(f=>({...f,range:v}))} options={[{value:'this_month',label:'This Month'},{value:'last_month',label:'Last Month'},{value:'this_quarter',label:'This Quarter'},{value:'this_year',label:'This Year'},{value:'custom',label:'Custom Range'}]}/>
          </Field>
          {reportForm.range==='custom'&&<div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="From"><Input type="date"/></Field>
            <Field label="To"><Input type="date"/></Field>
          </div>}
          <Field label="Export Format">
            <div style={{ display:'flex',gap:8 }}>
              {['PDF','CSV','Excel'].map(f=>(
                <button key={f} onClick={()=>setReportForm(r=>({...r,format:f}))} style={{ flex:1,padding:'8px',border:`2px solid ${reportForm.format===f?C.accent:C.border}`,borderRadius:7,background:reportForm.format===f?C.accentLight:C.surface,cursor:'pointer',fontSize:13,fontWeight:500,color:reportForm.format===f?C.accent:C.textSecondary,fontFamily:'inherit' }}>{f}</button>
              ))}
            </div>
          </Field>
        </div>
      </Modal>
    </div>
  );
};

// ── NOTIFICATIONS ─────────────────────────────────────────────────────────────
const NotificationsScreen = () => {
  const [tab, setTab] = useState('all');
  const [composeModal, setComposeModal] = useState(false);
  const [scheduleModal, setScheduleModal] = useState(false);
  const [templateModal, setTemplateModal] = useState(null);
  const [composeForm, setComposeForm] = useState({recipients:'',channel:'',subject:'',message:'',scheduleDate:'',scheduleTime:''});
  const [composeErrors, setComposeErrors] = useState({});
  const setCF = (k,v) => setComposeForm(f=>({...f,[k]:v}));

  const [notifications] = useState([
    {id:1,type:'system',icon:'alertcirc',color:C.danger,title:'Low Stock Alert',body:'Dune (Physical) — only 2 copies remaining.',time:'10 minutes ago',read:false},
    {id:2,type:'order',icon:'cart',color:C.success,title:'Order #ORD-2847 Fulfilled',body:"Emily Johnson's order has been dispatched.",time:'1 hour ago',read:false},
    {id:3,type:'patron',icon:'users',color:C.accent,title:'New Patron Registration',body:'Tom Hargreaves joined with a Standard membership.',time:'2 hours ago',read:true},
    {id:4,type:'lending',icon:'clock',color:C.warning,title:'3 Loans Due Tomorrow',body:'Marcus Williams, Sophie Chen, and 1 other.',time:'3 hours ago',read:true},
    {id:5,type:'review',icon:'star',color:'#F59E0B',title:'New Review Pending',body:'"Excellent sci-fi!" on Project Hail Mary — awaiting moderation.',time:'5 hours ago',read:true},
    {id:6,type:'system',icon:'checkcirc',color:C.success,title:'Bulk Import Completed',body:'247 books imported successfully from catalogue.csv.',time:'1 day ago',read:true},
    {id:7,type:'lending',icon:'alertcirc',color:C.danger,title:'Overdue Loan — Amelia Patel',body:'The Women — 9 days overdue. Fine accruing.',time:'1 day ago',read:true},
  ]);
  const [templates, setTemplates] = useState([
    {id:1,name:'Overdue Reminder',channel:'Email',trigger:'Automated',status:'Active',subject:'Your loan is overdue'},
    {id:2,name:'Hold Ready for Pickup',channel:'Email + SMS',trigger:'Automated',status:'Active',subject:'Your hold is ready!'},
    {id:3,name:'Welcome Email',channel:'Email',trigger:'On Registration',status:'Active',subject:'Welcome to Lexis Loft'},
    {id:4,name:'Membership Expiry Warning',channel:'Email',trigger:'30 days before',status:'Inactive',subject:'Your membership expires soon'},
    {id:5,name:'New Arrival Alert',channel:'Email',trigger:'Manual',status:'Active',subject:'New books just added'},
  ]);

  const unread = notifications.filter(n=>!n.read).length;
  const tabs=[{id:'all',label:'All',count:notifications.length},{id:'unread',label:'Unread',count:unread},{id:'system',label:'System'},{id:'templates',label:'Email Templates'}];
  const filtered = notifications.filter(n=>{ if(tab==='unread') return !n.read; if(tab==='system') return n.type==='system'; return true; });

  const validateCompose = () => {
    const e={};
    if (!composeForm.recipients) e.recipients='Select recipients';
    if (!composeForm.channel) e.channel='Select a channel';
    if (!composeForm.subject.trim()) e.subject='Subject is required';
    if (!composeForm.message.trim()) e.message='Message is required';
    return e;
  };
  const handleSend = (schedule=false) => {
    const e=validateCompose();
    if (Object.keys(e).length) { setComposeErrors(e); return; }
    if (schedule) { setScheduleModal(true); return; }
    setComposeModal(false); setComposeForm({recipients:'',channel:'',subject:'',message:'',scheduleDate:'',scheduleTime:''}); setComposeErrors({});
  };
  const handleSchedule = () => {
    if (!composeForm.scheduleDate||!composeForm.scheduleTime) return;
    setScheduleModal(false); setComposeModal(false);
    setComposeForm({recipients:'',channel:'',subject:'',message:'',scheduleDate:'',scheduleTime:''}); setComposeErrors({});
  };

  return (
    <div>
      <PageHeader title="Notifications" sub="System alerts, patron communications, and email templates"
        actions={[<Btn key="1" variant="secondary">Mark All Read</Btn>,<Btn key="2" variant="primary" icon="mail" onClick={()=>setComposeModal(true)}>Compose</Btn>]}/>
      <TabBar tabs={tabs} active={tab} onTab={setTab}/>

      {tab!=='templates'&&(
        <div style={{ display:'flex',flexDirection:'column',gap:2 }}>
          {filtered.map(n=>(
            <div key={n.id} style={{ background:n.read?C.surface:`${C.accentLight}`,border:`1px solid ${n.read?C.borderLight:C.accent+'33'}`,borderRadius:9,padding:'14px 16px',display:'flex',gap:12,alignItems:'flex-start',cursor:'pointer',transition:'all 0.15s' }}
              onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent}
              onMouseLeave={e=>e.currentTarget.style.borderColor=n.read?C.borderLight:C.accent+'33'}>
              <div style={{ width:36,height:36,borderRadius:9,background:`${n.color}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n={n.icon} s={17} c={n.color}/></div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:3 }}>
                  <span style={{ fontSize:13,fontWeight:n.read?500:700,color:C.textPrimary }}>{n.title}</span>
                  {!n.read&&<span style={{ width:7,height:7,borderRadius:'50%',background:C.accent,flexShrink:0 }}/>}
                </div>
                <p style={{ margin:0,fontSize:12,color:C.textSecondary }}>{n.body}</p>
              </div>
              <div style={{ fontSize:11,color:C.textMuted,flexShrink:0,whiteSpace:'nowrap' }}>{n.time}</div>
            </div>
          ))}
          {filtered.length===0&&<EmptyState icon="bell" title="No notifications" sub="You're all caught up!"/>}
        </div>
      )}

      {tab==='templates'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ padding:'14px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between' }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Email &amp; Notification Templates</span>
            <Btn variant="primary" size="sm" icon="plus" onClick={()=>setTemplateModal({})}>New Template</Btn>
          </div>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Template Name</TH><TH>Channel</TH><TH>Trigger</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {templates.map((t,i)=>(
                <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD>
                    <div><div style={{ fontSize:13,fontWeight:500 }}>{t.name}</div><div style={{ fontSize:11,color:C.textMuted }}>{t.subject}</div></div>
                  </TD>
                  <TD style={{ fontSize:12 }}>{t.channel}</TD>
                  <TD style={{ fontSize:12,color:C.textSecondary }}>{t.trigger}</TD>
                  <TD><Badge s={t.status.toLowerCase()}/></TD>
                  <TD><TableActions items={[
                    {label:'Edit Template',icon:'edit',onClick:()=>setTemplateModal(t)},
                    {label:'Send Test',icon:'mail',onClick:()=>{}},
                    t.status==='Active'?{label:'Disable',icon:'ban',onClick:()=>setTemplates(ts=>ts.map((x,j)=>j===i?{...x,status:'Inactive'}:x))}:{label:'Enable',icon:'checkcirc',onClick:()=>setTemplates(ts=>ts.map((x,j)=>j===i?{...x,status:'Active'}:x))},
                  ]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Compose Modal */}
      <Modal open={composeModal} onClose={()=>{setComposeModal(false);setComposeErrors({});}} title="Compose Notification" width={560}
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>{setComposeModal(false);setComposeErrors({});}}>Cancel</Btn>,
          <Btn key="2" variant="secondary" icon="calendar" onClick={()=>handleSend(true)}>Schedule</Btn>,
          <Btn key="3" variant="primary" icon="mail" onClick={()=>handleSend(false)}>Send Now</Btn>,
        ]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Recipients" required error={composeErrors.recipients}>
            <Select value={composeForm.recipients} onChange={v=>setCF('recipients',v)} placeholder="Select audience"
              options={['All Patrons','Gold Members','Premium Members','Standard Members','Overdue Borrowers','Patrons with Holds','Specific Patron']}/>
          </Field>
          <Field label="Channel" required error={composeErrors.channel}>
            <Select value={composeForm.channel} onChange={v=>setCF('channel',v)} placeholder="Select channel" options={['Email','In-App Notification','Email + In-App','SMS']}/>
          </Field>
          <Field label="Subject" required error={composeErrors.subject}>
            <Input value={composeForm.subject} onChange={e=>setCF('subject',e.target.value)} placeholder="Notification subject" error={composeErrors.subject}/>
          </Field>
          <Field label="Message" required error={composeErrors.message}>
            <Textarea value={composeForm.message} onChange={e=>setCF('message',e.target.value)} placeholder="Write your message…" style={{ minHeight:100 }} error={composeErrors.message}/>
          </Field>
          <div style={{ display:'flex',alignItems:'center',gap:8 }}>
            <input type="checkbox" id="testSend" style={{ cursor:'pointer' }}/>
            <label htmlFor="testSend" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer' }}>Send me a test copy first</label>
          </div>
        </div>
      </Modal>

      {/* Schedule Modal */}
      <Modal open={scheduleModal} onClose={()=>setScheduleModal(false)} title="Schedule Notification" width={440}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setScheduleModal(false)}>Back</Btn>,<Btn key="2" variant="primary" icon="calendar" onClick={handleSchedule}>Confirm Schedule</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <p style={{ margin:0,fontSize:13,color:C.textMuted }}>Choose when to send "<strong>{composeForm.subject||'this notification'}</strong>" to <strong>{composeForm.recipients||'selected recipients'}</strong>.</p>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Date" required><Input type="date" value={composeForm.scheduleDate} onChange={e=>setCF('scheduleDate',e.target.value)}/></Field>
            <Field label="Time" required><Input type="time" value={composeForm.scheduleTime} onChange={e=>setCF('scheduleTime',e.target.value)}/></Field>
          </div>
          <Field label="Time Zone">
            <Select value="Europe/London" onChange={()=>{}} options={['Europe/London','Europe/Paris','America/New_York']}/>
          </Field>
          {composeForm.scheduleDate&&composeForm.scheduleTime&&<div style={{ padding:'10px 12px',background:C.infoBg,borderRadius:8,fontSize:13,color:C.infoText,display:'flex',gap:8 }}>
            <Ic n="calendar" s={15} c={C.info}/>Scheduled for {composeForm.scheduleDate} at {composeForm.scheduleTime} (London)
          </div>}
        </div>
      </Modal>

      {/* Template Edit Modal */}
      <Modal open={!!templateModal} onClose={()=>setTemplateModal(null)} title={templateModal?.id?'Edit Template':'New Template'} width={540}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setTemplateModal(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="check" onClick={()=>setTemplateModal(null)}>Save Template</Btn>]}>
        {templateModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Template Name" required><Input defaultValue={templateModal.name||''} placeholder="e.g. Welcome Email"/></Field>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Channel"><Select value={templateModal.channel||''} onChange={()=>{}} placeholder="Select channel" options={['Email','SMS','Email + SMS','In-App']}/></Field>
            <Field label="Trigger"><Select value={templateModal.trigger||''} onChange={()=>{}} placeholder="Select trigger" options={['On Registration','Automated','Manual','On Overdue','On Hold Ready','30 days before expiry']}/></Field>
          </div>
          <Field label="Subject Line" required><Input defaultValue={templateModal.subject||''} placeholder="Email subject…"/></Field>
          <Field label="Message Body" required><Textarea defaultValue="" placeholder="Template body. Use {{patron_name}}, {{book_title}}, {{due_date}} as placeholders." style={{ minHeight:120 }}/></Field>
          <div style={{ padding:'10px 12px',background:C.bg,borderRadius:8,fontSize:12,color:C.textMuted }}>
            Available placeholders: <code style={{ background:C.surface,padding:'1px 4px',borderRadius:3 }}>{'{{patron_name}}'}</code> <code style={{ background:C.surface,padding:'1px 4px',borderRadius:3 }}>{'{{book_title}}'}</code> <code style={{ background:C.surface,padding:'1px 4px',borderRadius:3 }}>{'{{due_date}}'}</code> <code style={{ background:C.surface,padding:'1px 4px',borderRadius:3 }}>{'{{fine_amount}}'}</code>
          </div>
        </div>}
      </Modal>
    </div>
  );
};

// ── SETTINGS ──────────────────────────────────────────────────────────────────
const SettingsScreen = () => {
  const [tab, setTab] = useState('general');
  const [saved, setSaved] = useState(false);
  const [inviteAdminModal, setInviteAdminModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({name:'',email:'',role:'Editor'});
  const [inviteErrors, setInviteErrors] = useState({});
  const [admins, setAdmins] = useState([
    {id:1,name:'Sarah Chen',email:'sarah@lexisloft.co.uk',role:'Administrator',lastLogin:'2026-06-01 09:22',status:'Active'},
    {id:2,name:'James Admin',email:'james@lexisloft.co.uk',role:'Editor',lastLogin:'2026-05-31 17:45',status:'Active'},
    {id:3,name:'Priya Kapoor',email:'priya@lexisloft.co.uk',role:'Viewer',lastLogin:'2026-05-28 11:02',status:'Active'},
  ]);

  const save = () => { setSaved(true); setTimeout(()=>setSaved(false),2500); };

  const validateInvite = () => {
    const e={};
    if (!inviteForm.name.trim()) e.name='Name is required';
    if (!inviteForm.email.trim()) e.email='Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteForm.email)) e.email='Invalid email';
    return e;
  };
  const handleInvite = () => {
    const e=validateInvite();
    if (Object.keys(e).length) { setInviteErrors(e); return; }
    setAdmins(as=>[...as,{id:Date.now(),name:inviteForm.name,email:inviteForm.email,role:inviteForm.role,lastLogin:'Never',status:'Invited'}]);
    setInviteAdminModal(false); setInviteForm({name:'',email:'',role:'Editor'}); setInviteErrors({});
  };

  const ToggleRow = ({label,sub,defaultOn=true}) => {
    const [on,setOn] = useState(defaultOn);
    return (
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 0',borderBottom:`1px solid ${C.borderLight}` }}>
        <div><div style={{ fontSize:13,fontWeight:500,color:C.textPrimary }}>{label}</div>{sub&&<div style={{ fontSize:12,color:C.textMuted }}>{sub}</div>}</div>
        <div onClick={()=>setOn(v=>!v)} style={{ width:40,height:22,borderRadius:11,background:on?C.accent:C.border,cursor:'pointer',position:'relative',transition:'background 0.2s',flexShrink:0 }}>
          <div style={{ position:'absolute',top:3,left:on?20:3,width:16,height:16,borderRadius:'50%',background:'#fff',transition:'left 0.2s',boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }}/>
        </div>
      </div>
    );
  };
  const SCard = ({title,children}) => (
    <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,marginBottom:16,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
      <div style={{ padding:'14px 20px',borderBottom:`1px solid ${C.borderLight}`,fontSize:13,fontWeight:600,color:C.textPrimary,background:'#FAFCFF' }}>{title}</div>
      <div style={{ padding:'0 20px 4px' }}>{children}</div>
    </div>
  );

  const settingsTabs=[
    {id:'general',label:'General',icon:'settings'},{id:'lending',label:'Lending Rules',icon:'lending'},
    {id:'payments',label:'Payments',icon:'creditcard'},{id:'users',label:'User Roles',icon:'users'},
    {id:'security',label:'Security',icon:'shield'},{id:'integrations',label:'Integrations',icon:'globe'},
    {id:'advanced',label:'Advanced',icon:'sliders'},
  ];

  const integrations=[
    {name:'Stripe',desc:'Payment processing',icon:'creditcard',connected:true,color:'#635BFF'},
    {name:'PayPal',desc:'Checkout payments',icon:'dollar',connected:true,color:'#003087'},
    {name:'Mailchimp',desc:'Email marketing',icon:'mail',connected:false,color:'#FFE01B'},
    {name:'Google Analytics',desc:'Website analytics',icon:'barchart',connected:false,color:'#E37400'},
    {name:'Zapier',desc:'Workflow automation',icon:'refresh',connected:false,color:'#FF4A00'},
    {name:'Twilio',desc:'SMS notifications',icon:'bell',connected:false,color:'#F22F46'},
  ];

  return (
    <div>
      <PageHeader title="Settings" sub="Configure library, lending, payments, and access controls"
        actions={[<Btn key="1" variant="primary" icon="check" onClick={save}>Save Changes</Btn>]}/>
      {saved&&<div style={{ padding:'12px 16px',background:C.successBg,border:`1px solid ${C.success}33`,borderRadius:8,marginBottom:20,display:'flex',alignItems:'center',gap:8,fontSize:13,color:C.successText }}><Ic n="checkcirc" s={16} c={C.success}/> Settings saved successfully.</div>}
      <div style={{ display:'grid',gridTemplateColumns:'200px 1fr',gap:20 }}>
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:8,boxShadow:'0 1px 4px rgba(11,22,41,0.04)',height:'fit-content' }}>
          {settingsTabs.map(s=>(
            <button key={s.id} onClick={()=>setTab(s.id)} style={{ width:'100%',display:'flex',alignItems:'center',gap:8,padding:'9px 10px',borderRadius:7,border:'none',cursor:'pointer',fontSize:13,fontWeight:tab===s.id?600:400,background:tab===s.id?C.accentLight:'transparent',color:tab===s.id?C.accent:C.textSecondary,fontFamily:'inherit' }}>
              <Ic n={s.icon} s={15} c={tab===s.id?C.accent:C.textMuted}/>{s.label}
            </button>
          ))}
        </div>
        <div>
          {tab==='general'&&<SCard title="Library Information">
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,paddingTop:16,paddingBottom:16 }}>
              <Field label="Library Name"><Input defaultValue="Lexis Loft Public Library"/></Field>
              <Field label="Website URL"><Input defaultValue="https://lexisloft.co.uk"/></Field>
              <Field label="Contact Email"><Input defaultValue="admin@lexisloft.co.uk"/></Field>
              <Field label="Phone Number"><Input defaultValue="+44 20 7946 0000"/></Field>
              <Field label="Address" style={{ gridColumn:'1/-1' }}><Textarea defaultValue="123 Reading Lane, London, EC1A 1AA" style={{ minHeight:60 }}/></Field>
              <Field label="Time Zone"><Select value="Europe/London" onChange={()=>{}} options={['Europe/London','Europe/Paris','America/New_York','America/Los_Angeles']}/></Field>
              <Field label="Currency"><Select value="GBP" onChange={()=>{}} options={['GBP — British Pound','USD — US Dollar','EUR — Euro']}/></Field>
            </div>
          </SCard>}

          {tab==='lending'&&<SCard title="Lending Rules">
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,paddingTop:16,paddingBottom:4 }}>
              <Field label="Default Loan Duration (days)"><Input type="number" defaultValue="14"/></Field>
              <Field label="Max Renewals per Loan"><Input type="number" defaultValue="2"/></Field>
              <Field label="Max Active Loans (Standard)"><Input type="number" defaultValue="5"/></Field>
              <Field label="Max Active Loans (Gold)"><Input type="number" defaultValue="10"/></Field>
              <Field label="Max Active Loans (Premium)"><Input type="number" defaultValue="15"/></Field>
              <Field label="Daily Overdue Fine (£)"><Input type="number" defaultValue="0.20"/></Field>
              <Field label="Max Fine Cap (£)"><Input type="number" defaultValue="10.00"/></Field>
              <Field label="Hold Expiry (days)" hint="Cancel hold if not collected after N days"><Input type="number" defaultValue="7"/></Field>
            </div>
            <ToggleRow label="Allow Digital Lending" sub="Members can borrow eBooks and audiobooks"/>
            <ToggleRow label="Auto-Renew Loans" sub="Automatically renew if no waitlist" defaultOn={false}/>
            <ToggleRow label="Send Overdue Reminders" sub="Email patrons when loan is overdue"/>
            <ToggleRow label="Apply Fines Automatically" sub="Accrue daily fines on overdue loans"/>
          </SCard>}

          {tab==='payments'&&<SCard title="Payment Configuration">
            <div style={{ paddingTop:4 }}>
              <ToggleRow label="Stripe Payments" sub="Accept card payments via Stripe"/>
              <ToggleRow label="PayPal" sub="Accept PayPal checkout"/>
              <ToggleRow label="Apple Pay / Google Pay" sub="Enable wallet payments" defaultOn={false}/>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,paddingTop:16,paddingBottom:16 }}>
              <Field label="Stripe Public Key" hint="Starts with pk_"><Input placeholder="pk_live_…"/></Field>
              <Field label="Stripe Secret Key" hint="Starts with sk_"><Input type="password" placeholder="sk_live_…"/></Field>
              <Field label="Webhook Secret"><Input type="password" placeholder="whsec_…"/></Field>
              <Field label="VAT Rate (%)"><Input type="number" defaultValue="20" min="0" max="100"/></Field>
            </div>
          </SCard>}

          {tab==='users'&&(
            <div>
              <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',marginBottom:16,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
                <div style={{ padding:'14px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center',background:'#FAFCFF' }}>
                  <span style={{ fontSize:13,fontWeight:600,color:C.textPrimary }}>Admin Users</span>
                  <Btn variant="primary" size="sm" icon="plus" onClick={()=>setInviteAdminModal(true)}>Invite Admin</Btn>
                </div>
                <table style={{ width:'100%',borderCollapse:'collapse' }}>
                  <thead><tr><TH>User</TH><TH>Role</TH><TH>Last Login</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
                  <tbody>
                    {admins.map(a=>(
                      <tr key={a.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                        <TD>
                          <div style={{ display:'flex',gap:10,alignItems:'center' }}>
                            <Avatar name={a.name} size={30}/>
                            <div><div style={{ fontSize:13,fontWeight:500 }}>{a.name}</div><div style={{ fontSize:11,color:C.textMuted }}>{a.email}</div></div>
                          </div>
                        </TD>
                        <TD>
                          <span style={{ fontSize:12,padding:'3px 8px',borderRadius:20,fontWeight:600,
                            background:a.role==='Administrator'?C.accentLight:a.role==='Editor'?C.infoBg:C.bg,
                            color:a.role==='Administrator'?C.accent:a.role==='Editor'?C.info:C.slateText }}>
                            {a.role}
                          </span>
                        </TD>
                        <TD style={{ fontSize:12,color:C.textMuted }}>{a.lastLogin}</TD>
                        <TD><Badge s={a.status.toLowerCase()}/></TD>
                        <TD><TableActions items={[
                          {label:'Change Role',icon:'sliders',onClick:()=>{}},
                          {label:'Resend Invite',icon:'mail',onClick:()=>{}},
                          '---',
                          {label:'Remove Access',icon:'ban',danger:true,onClick:()=>setAdmins(as=>as.filter(x=>x.id!==a.id))},
                        ]}/></TD>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
                <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:12 }}>Role Permissions</div>
                <table style={{ width:'100%',borderCollapse:'collapse',fontSize:12 }}>
                  <thead><tr><TH>Permission</TH><TH>Administrator</TH><TH>Editor</TH><TH>Viewer</TH></tr></thead>
                  <tbody>
                    {[['View dashboard','✓','✓','✓'],['Manage catalogue','✓','✓','—'],['Process orders','✓','✓','—'],['Manage patrons','✓','✓','—'],['View reports','✓','✓','✓'],['Manage settings','✓','—','—'],['Manage admin users','✓','—','—']].map(([perm,...vals])=>(
                      <tr key={perm}>
                        <TD style={{ fontSize:12 }}>{perm}</TD>
                        {vals.map((v,i)=><TD key={i} style={{ fontSize:12,textAlign:'center',color:v==='✓'?C.success:C.textMuted,fontWeight:v==='✓'?600:400 }}>{v}</TD>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab==='security'&&<SCard title="Security Settings">
            <div style={{ paddingTop:4 }}>
              <ToggleRow label="Two-Factor Authentication" sub="Require 2FA for all admin accounts"/>
              <ToggleRow label="Session Timeout" sub="Auto-logout after 30 minutes of inactivity"/>
              <ToggleRow label="Login Attempt Limiting" sub="Lock accounts after 5 failed attempts"/>
              <ToggleRow label="Audit Logging" sub="Log all admin actions for compliance"/>
              <ToggleRow label="IP Allowlist" sub="Restrict admin access to approved IPs" defaultOn={false}/>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,paddingTop:16,paddingBottom:16 }}>
              <Field label="Session Duration (minutes)"><Input type="number" defaultValue="30"/></Field>
              <Field label="Password Policy"><Select value="" onChange={()=>{}} options={['Standard (8+ chars)','Strong (12+ chars, symbols)','Custom']}/></Field>
            </div>
          </SCard>}

          {tab==='integrations'&&(
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14 }}>
              {integrations.map(ig=>(
                <div key={ig.name} style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:16,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
                  <div style={{ display:'flex',gap:12,alignItems:'center',marginBottom:12 }}>
                    <div style={{ width:36,height:36,borderRadius:8,background:`${ig.color}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                      <Ic n={ig.icon} s={17} c={ig.color}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary }}>{ig.name}</div>
                      <div style={{ fontSize:12,color:C.textMuted }}>{ig.desc}</div>
                    </div>
                    <Badge s={ig.connected?'active':'draft'} label={ig.connected?'Connected':'Not connected'}/>
                  </div>
                  <Btn variant={ig.connected?'secondary':'primary'} size="sm" icon={ig.connected?'x':'globe'} style={{ width:'100%',justifyContent:'center' }}>
                    {ig.connected?'Disconnect':'Connect'}
                  </Btn>
                </div>
              ))}
            </div>
          )}

          {tab==='advanced'&&<SCard title="Advanced Settings">
            <div style={{ paddingTop:4 }}>
              <ToggleRow label="Maintenance Mode" sub="Temporarily disable public-facing website" defaultOn={false}/>
              <ToggleRow label="Debug Logging" sub="Log verbose data for troubleshooting" defaultOn={false}/>
              <ToggleRow label="Auto-Archive Old Loans" sub="Archive loans older than 2 years"/>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,paddingTop:16,paddingBottom:16 }}>
              <Field label="Auto-Archive After (days)"><Input type="number" defaultValue="730"/></Field>
              <Field label="Max Upload Size (MB)"><Input type="number" defaultValue="50"/></Field>
            </div>
            <div style={{ paddingBottom:16 }}>
              <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:10 }}>Danger Zone</div>
              <div style={{ border:`1px solid ${C.danger}33`,borderRadius:8,padding:14,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                <div><div style={{ fontSize:13,fontWeight:500,color:C.dangerText }}>Clear All Cache</div><div style={{ fontSize:12,color:C.textMuted }}>Forces a full system refresh — brief downtime possible</div></div>
                <Btn variant="danger" size="sm">Clear Cache</Btn>
              </div>
            </div>
          </SCard>}
        </div>
      </div>

      {/* Invite Admin Modal */}
      <Modal open={inviteAdminModal} onClose={()=>{setInviteAdminModal(false);setInviteErrors({});}} title="Invite Admin User" width={440}
        actions={[<Btn key="1" variant="secondary" onClick={()=>{setInviteAdminModal(false);setInviteErrors({});}}>Cancel</Btn>,<Btn key="2" variant="primary" icon="mail" onClick={handleInvite}>Send Invite</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Full Name" required error={inviteErrors.name}><Input value={inviteForm.name} onChange={e=>setInviteForm(f=>({...f,name:e.target.value}))} placeholder="Admin's full name" error={inviteErrors.name}/></Field>
          <Field label="Email Address" required error={inviteErrors.email}><Input type="email" value={inviteForm.email} onChange={e=>setInviteForm(f=>({...f,email:e.target.value}))} placeholder="admin@lexisloft.co.uk" error={inviteErrors.email}/></Field>
          <Field label="Role" hint="Determines what they can access">
            <Select value={inviteForm.role} onChange={v=>setInviteForm(f=>({...f,role:v}))} options={['Administrator','Editor','Viewer']}/>
          </Field>
          <div style={{ padding:'10px 12px',background:C.infoBg,borderRadius:8,fontSize:12,color:C.infoText,display:'flex',gap:8 }}>
            <Ic n="mail" s={14} c={C.info}/>An invite email with a setup link will be sent. The link expires in 48 hours.
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ── ACTIVITY LOGS ─────────────────────────────────────────────────────────────
const ActivityScreen = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [page, setPage] = useState(1);
  const logs=[
    {id:1,user:'Sarah Chen',action:'Published book',target:'The Midnight Library',type:'Catalogue',time:'2026-06-01 14:52',ip:'192.168.1.4',level:'info'},
    {id:2,user:'Sarah Chen',action:'Approved review',target:'Review #4821 on Dune',type:'Reviews',time:'2026-06-01 14:38',ip:'192.168.1.4',level:'info'},
    {id:3,user:'James Admin',action:'Deleted patron account',target:'User #2341 — Rachel Green',type:'Patrons',time:'2026-06-01 13:22',ip:'10.0.0.15',level:'warning'},
    {id:4,user:'Sarah Chen',action:'Issued refund',target:'Order #ORD-2845 — £29.98',type:'Orders',time:'2026-06-01 12:05',ip:'192.168.1.4',level:'warning'},
    {id:5,user:'James Admin',action:'Updated lending rules',target:'Loan duration set to 14 days',type:'Settings',time:'2026-06-01 11:00',ip:'10.0.0.15',level:'info'},
    {id:6,user:'Sarah Chen',action:'Bulk imported books',target:'247 books from catalogue.csv',type:'Catalogue',time:'2026-06-01 10:31',ip:'192.168.1.4',level:'info'},
    {id:7,user:'System',action:'Overdue fine applied',target:'Patron #1203 — Amelia Patel',type:'Lending',time:'2026-06-01 09:00',ip:'—',level:'info'},
    {id:8,user:'James Admin',action:'Failed login attempt',target:'admin@lexisloft.co.uk',type:'Security',time:'2026-05-31 23:47',ip:'81.26.14.100',level:'critical'},
    {id:9,user:'Sarah Chen',action:'Archived book',target:'Intermezzo (2022 edition)',type:'Catalogue',time:'2026-05-31 17:22',ip:'192.168.1.4',level:'info'},
    {id:10,user:'System',action:'Daily backup completed',target:'Database + media assets',type:'System',time:'2026-05-31 02:00',ip:'—',level:'info'},
  ];
  const levelColor={info:C.accent,warning:C.warning,critical:C.danger};
  const filtered=logs.filter(l=>{
    if (search&&!`${l.user} ${l.action} ${l.target}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter&&l.type!==typeFilter) return false;
    if (levelFilter&&l.level!==levelFilter.toLowerCase()) return false;
    return true;
  });
  return (
    <div>
      <PageHeader title="Activity Logs" sub="Audit trail of all admin actions and system events"
        actions={[<Btn key="1" variant="secondary" icon="download">Export Logs</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Actions Today" value="47" icon="activity" color={C.accent} trend={0}/>
        <StatCard label="Warnings Today" value="3" icon="alertcirc" color={C.warning} trend={0}/>
        <StatCard label="Critical Events" value="1" icon="shield" color={C.danger} trend={0}/>
        <StatCard label="Active Admins" value="2" icon="users" color={C.info} trend={0}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:10,flexWrap:'wrap' }}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search user, action, target…" style={{ flex:'1 1 220px' }}/>
          <Select value={typeFilter} onChange={setTypeFilter} placeholder="All Types" options={['Catalogue','Orders','Lending','Patrons','Reviews','Settings','Security','System']} style={{ width:140 }}/>
          <Select value={levelFilter} onChange={setLevelFilter} placeholder="All Levels" options={['Info','Warning','Critical']} style={{ width:130 }}/>
          <Btn variant="secondary" icon="calendar" size="sm">Date Range</Btn>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH style={{ width:16 }}></TH><TH>User</TH><TH>Action</TH><TH>Target</TH><TH>Module</TH><TH>Timestamp</TH><TH>IP Address</TH></tr></thead>
            <tbody>
              {filtered.map(l=>(
                <tr key={l.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD style={{ padding:'11px 8px 11px 14px' }}><div style={{ width:8,height:8,borderRadius:'50%',background:levelColor[l.level]||C.accent }}/></TD>
                  <TD><div style={{ display:'flex',gap:7,alignItems:'center' }}><Avatar name={l.user} size={26} color={l.user==='System'?C.slate:C.accent}/><span style={{ fontSize:12,fontWeight:500 }}>{l.user}</span></div></TD>
                  <TD style={{ fontSize:13 }}>{l.action}</TD>
                  <TD style={{ fontSize:12,color:C.textSecondary,maxWidth:220,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{l.target}</TD>
                  <TD><span style={{ fontSize:11,padding:'2px 8px',borderRadius:20,background:C.bg,color:C.slateText,fontWeight:500 }}>{l.type}</span></TD>
                  <TD style={{ fontSize:12,color:C.textMuted,whiteSpace:'nowrap' }}>{l.time}</TD>
                  <TD style={{ fontSize:11,color:C.textMuted,fontFamily:'monospace' }}>{l.ip}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length===0&&<EmptyState icon="activity" title="No logs found" sub="Adjust your search or filter"/>}
        <Pagination page={page} total={2840} perPage={10} onChange={setPage}/>
      </div>
    </div>
  );
};

Object.assign(window, { ReportsScreen, NotificationsScreen, SettingsScreen, ActivityScreen });
