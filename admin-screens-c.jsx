
const { useState } = React;

// ── PATRONS ───────────────────────────────────────────────────────────────────
const PATRONS = [
  {id:1,name:'Emily Johnson',email:'emily@email.com',phone:'+44 7700 900001',membership:'Gold',joined:'2024-03-12',loans:24,status:'Active',lastActivity:'2026-05-27'},
  {id:2,name:'Marcus Williams',email:'marcus@email.com',phone:'+44 7700 900002',membership:'Standard',joined:'2023-11-08',loans:9,status:'Active',lastActivity:'2026-05-26'},
  {id:3,name:'Sophie Chen',email:'sophie@email.com',phone:'+44 7700 900003',membership:'Gold',joined:'2024-01-20',loans:31,status:'Active',lastActivity:'2026-05-28'},
  {id:4,name:'James Okafor',email:'james@email.com',phone:'+44 7700 900004',membership:'Standard',joined:'2025-02-14',loans:5,status:'Active',lastActivity:'2026-05-25'},
  {id:5,name:'Amelia Patel',email:'amelia@email.com',phone:'+44 7700 900005',membership:'Premium',joined:'2022-08-03',loans:67,status:'Active',lastActivity:'2026-05-20'},
  {id:6,name:'Tom Hargreaves',email:'tom@email.com',phone:'+44 7700 900006',membership:'Standard',joined:'2025-05-01',loans:2,status:'Active',lastActivity:'2026-05-22'},
  {id:7,name:'Rachel Green',email:'rachel@email.com',phone:'+44 7700 900007',membership:'Gold',joined:'2023-07-15',loans:18,status:'Banned',lastActivity:'2026-04-10'},
  {id:8,name:'David Kim',email:'david@email.com',phone:'+44 7700 900008',membership:'Standard',joined:'2024-09-22',loans:11,status:'Active',lastActivity:'2026-05-24'},
];
const membershipColor = { Gold:'#F59E0B', Premium:C.purple, Standard:C.info };

const PatronsScreen = ({ onViewPatron }) => {
  const [search, setSearch] = useState('');
  const [membershipF, setMembershipF] = useState('');
  const [statusF, setStatusF] = useState('');
  const [page, setPage] = useState(1);
  const [inviteModal, setInviteModal] = useState(false);
  const [banModal, setBanModal] = useState(null);
  const [unbanModal, setUnbanModal] = useState(null);
  const [banReason, setBanReason] = useState('');
  const [patronForm, setPatronForm] = useState({first:'',last:'',email:'',phone:'',membership:'Standard',welcome:true});
  const [patronErrors, setPatronErrors] = useState({});
  const setPF = (k,v) => setPatronForm(f=>({...f,[k]:v}));

  const filtered = PATRONS.filter(p=>{
    if (search && !`${p.name} ${p.email}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (membershipF && p.membership!==membershipF) return false;
    if (statusF && p.status!==statusF) return false;
    return true;
  });

  const validatePatron = () => {
    const e={};
    if (!patronForm.first.trim()) e.first='First name is required';
    if (!patronForm.last.trim()) e.last='Last name is required';
    if (!patronForm.email.trim()) e.email='Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patronForm.email)) e.email='Enter a valid email address';
    return e;
  };
  const handleCreatePatron = () => {
    const e=validatePatron();
    if (Object.keys(e).length) { setPatronErrors(e); return; }
    setInviteModal(false); setPatronForm({first:'',last:'',email:'',phone:'',membership:'Standard',welcome:true}); setPatronErrors({});
  };

  return (
    <div>
      <PageHeader title="Patrons" sub="Manage library members and their accounts"
        actions={[
          <Btn key="1" variant="secondary" icon="download">Export</Btn>,
          <Btn key="2" variant="primary" icon="plus" onClick={()=>setInviteModal(true)}>Add Patron</Btn>,
        ]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Total Patrons" value="8,234" icon="users" color={C.accent} trend={5.1}/>
        <StatCard label="Gold Members" value="1,204" icon="star" color="#F59E0B" trend={8.2}/>
        <StatCard label="Premium Members" value="387" icon="shield" color={C.purple} trend={12.4}/>
        <StatCard label="Banned Accounts" value="14" icon="ban" color={C.danger} trend={0}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:10,flexWrap:'wrap' }}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search name or email…" style={{ flex:'1 1 220px',minWidth:180 }}/>
          <Select value={membershipF} onChange={setMembershipF} placeholder="All Memberships" options={['Gold','Premium','Standard']} style={{ width:150 }}/>
          <Select value={statusF} onChange={setStatusF} placeholder="All Statuses" options={['Active','Banned']} style={{ width:130 }}/>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr>
              <TH>Patron</TH><TH>Phone</TH><TH>Membership</TH>
              <TH>Joined</TH><TH>Total Loans</TH><TH>Last Active</TH><TH>Status</TH><TH>Actions</TH>
            </tr></thead>
            <tbody>
              {filtered.map(p=>(
                <tr key={p.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD>
                    <div style={{ display:'flex',gap:10,alignItems:'center' }}>
                      <Avatar name={p.name} size={32} color={membershipColor[p.membership]||C.accent}/>
                      <div>
                        <div style={{ fontSize:13,fontWeight:500,color:C.accent,cursor:'pointer' }} onClick={()=>onViewPatron(p)}>{p.name}</div>
                        <div style={{ fontSize:11,color:C.textMuted }}>{p.email}</div>
                      </div>
                    </div>
                  </TD>
                  <TD style={{ fontSize:12,color:C.textSecondary }}>{p.phone}</TD>
                  <TD>
                    <span style={{ fontSize:12,padding:'3px 8px',borderRadius:20,fontWeight:600,background:`${membershipColor[p.membership]||C.info}18`,color:membershipColor[p.membership]||C.info }}>
                      {p.membership}
                    </span>
                  </TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{p.joined}</TD>
                  <TD style={{ fontSize:13,fontWeight:500 }}>{p.loans}</TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{p.lastActivity}</TD>
                  <TD><Badge s={p.status.toLowerCase()}/></TD>
                  <TD><TableActions items={[
                    {label:'View Profile',icon:'eye',onClick:()=>onViewPatron(p)},
                    {label:'Send Email',icon:'mail',onClick:()=>{}},
                    {label:'View Loans',icon:'lending',onClick:()=>{}},
                    '---',
                    p.status==='Active'
                      ? {label:'Ban Patron',icon:'ban',danger:true,onClick:()=>setBanModal(p)}
                      : {label:'Unban Patron',icon:'checkcirc',onClick:()=>setUnbanModal(p)},
                  ]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} total={8234} perPage={8} onChange={setPage}/>
      </div>

      {/* Add Patron Modal */}
      <Modal open={inviteModal} onClose={()=>{setInviteModal(false);setPatronErrors({});}} title="Add New Patron" width={480}
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>{setInviteModal(false);setPatronErrors({});}}>Cancel</Btn>,
          <Btn key="2" variant="primary" icon="plus" onClick={handleCreatePatron}>Create Account</Btn>,
        ]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="First Name" required error={patronErrors.first}>
              <Input value={patronForm.first} onChange={e=>setPF('first',e.target.value)} placeholder="First name" error={patronErrors.first}/>
            </Field>
            <Field label="Last Name" required error={patronErrors.last}>
              <Input value={patronForm.last} onChange={e=>setPF('last',e.target.value)} placeholder="Last name" error={patronErrors.last}/>
            </Field>
          </div>
          <Field label="Email Address" required error={patronErrors.email}>
            <Input type="email" value={patronForm.email} onChange={e=>setPF('email',e.target.value)} placeholder="patron@email.com" error={patronErrors.email}/>
          </Field>
          <Field label="Phone Number">
            <Input value={patronForm.phone} onChange={e=>setPF('phone',e.target.value)} placeholder="+44 7700 000000"/>
          </Field>
          <Field label="Membership Tier">
            <Select value={patronForm.membership} onChange={v=>setPF('membership',v)} options={['Standard','Gold','Premium']}/>
          </Field>
          <div style={{ padding:'10px 14px',background:C.bg,borderRadius:8 }}>
            <div style={{ display:'flex',gap:8,alignItems:'flex-start' }}>
              <input type="checkbox" id="welcomeEmail" checked={patronForm.welcome} onChange={e=>setPF('welcome',e.target.checked)} style={{ width:15,height:15,cursor:'pointer',marginTop:1 }}/>
              <label htmlFor="welcomeEmail" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer',lineHeight:1.4 }}>
                Send welcome email with login credentials
              </label>
            </div>
          </div>
        </div>
      </Modal>

      {/* Ban Confirmation */}
      <Modal open={!!banModal} onClose={()=>{setBanModal(null);setBanReason('');}} title="Ban Patron"
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>{setBanModal(null);setBanReason('');}}>Cancel</Btn>,
          <Btn key="2" variant="danger" icon="ban" onClick={()=>{setBanModal(null);setBanReason('');}}>Ban Patron</Btn>,
        ]}>
        {banModal&&<div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <div style={{ display:'flex',gap:12,alignItems:'center',padding:'12px 14px',background:C.dangerBg,borderRadius:8 }}>
            <Avatar name={banModal.name} size={36} color={C.danger}/>
            <div><div style={{ fontSize:14,fontWeight:600,color:C.dangerText }}>{banModal.name}</div><div style={{ fontSize:12,color:C.dangerText }}>{banModal.email}</div></div>
          </div>
          <p style={{ margin:0,fontSize:13,color:C.textMuted }}>Banning this patron will immediately revoke their library access, cancel active loans, and block future borrowing.</p>
          <Field label="Reason for ban" required>
            <Select value={banReason} onChange={setBanReason} placeholder="Select reason"
              options={['Non-payment of fines','Repeated violations','Damaged library property','Abusive behaviour','Fraudulent activity','Other']}/>
          </Field>
          <Field label="Additional notes">
            <Textarea placeholder="Optional internal note (not visible to patron)…" style={{ minHeight:70 }}/>
          </Field>
          <div style={{ display:'flex',alignItems:'center',gap:8 }}>
            <input type="checkbox" defaultChecked id="notifyBan" style={{ cursor:'pointer' }}/>
            <label htmlFor="notifyBan" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer' }}>Notify patron via email</label>
          </div>
        </div>}
      </Modal>

      {/* Unban Confirmation */}
      <Modal open={!!unbanModal} onClose={()=>setUnbanModal(null)} title="Unban Patron"
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>setUnbanModal(null)}>Cancel</Btn>,
          <Btn key="2" variant="primary" icon="checkcirc" onClick={()=>setUnbanModal(null)}>Restore Access</Btn>,
        ]}>
        {unbanModal&&<div style={{ display:'flex',gap:12,alignItems:'flex-start' }}>
          <div style={{ width:40,height:40,borderRadius:10,background:C.successBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="checkcirc" s={18} c={C.success}/></div>
          <div>
            <p style={{ margin:'0 0 8px',fontSize:14,fontWeight:500,color:C.textPrimary }}>Restore access for <strong>{unbanModal.name}</strong>?</p>
            <p style={{ margin:0,fontSize:13,color:C.textMuted }}>This will reinstate their library membership at the <strong>{unbanModal.membership}</strong> tier and allow them to borrow books again.</p>
          </div>
        </div>}
      </Modal>
    </div>
  );
};

// ── PATRON DETAIL DRAWER ──────────────────────────────────────────────────────
const PatronDetailDrawer = ({ patron, onClose }) => {
  const [tab, setTab] = useState('overview');
  const [editModal, setEditModal] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [editErrors, setEditErrors] = useState({});
  const [loanModal, setLoanModal] = useState(false);

  if (!patron) return <Drawer open={false} onClose={onClose} title=""/>;

  const openEdit = () => { setEditForm({name:patron.name,email:patron.email,phone:patron.phone,membership:patron.membership}); setEditModal(true); };
  const setEF = (k,v) => setEditForm(f=>({...f,[k]:v}));
  const validateEdit = () => {
    const e={};
    if (!editForm.name?.trim()) e.name='Name is required';
    if (!editForm.email?.trim()) e.email='Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)) e.email='Invalid email';
    return e;
  };
  const handleEditSave = () => {
    const e=validateEdit();
    if (Object.keys(e).length) { setEditErrors(e); return; }
    setEditModal(false); setEditErrors({});
  };

  const loanHistory=[
    {book:'The Midnight Library',borrowed:'2026-05-14',returned:'—',status:'Loaned'},
    {book:'Project Hail Mary',borrowed:'2026-04-28',returned:'2026-05-12',status:'Completed'},
    {book:'Babel',borrowed:'2026-04-01',returned:'2026-04-18',status:'Completed'},
  ];

  return (
    <>
      <Drawer open={!!patron} onClose={onClose} title="Patron Profile" width={560}>
        <div style={{ display:'flex',gap:14,alignItems:'center',padding:'0 0 20px',borderBottom:`1px solid ${C.borderLight}`,marginBottom:20 }}>
          <Avatar name={patron.name} size={52} color={membershipColor[patron.membership]||C.accent}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:16,fontWeight:700,color:C.textPrimary }}>{patron.name}</div>
            <div style={{ fontSize:13,color:C.textMuted }}>{patron.email}</div>
            <div style={{ display:'flex',gap:8,marginTop:6 }}>
              <Badge s={patron.status.toLowerCase()}/>
              <span style={{ fontSize:12,padding:'3px 8px',borderRadius:20,fontWeight:600,background:`${membershipColor[patron.membership]||C.info}18`,color:membershipColor[patron.membership]||C.info }}>{patron.membership}</span>
            </div>
          </div>
          <div style={{ display:'flex',gap:6 }}>
            <Btn variant="secondary" size="sm" icon="lending" onClick={()=>setLoanModal(true)}>New Loan</Btn>
            <Btn variant="secondary" size="sm" icon="edit" onClick={openEdit}>Edit</Btn>
          </div>
        </div>

        <TabBar tabs={['overview','loans','notes']} active={tab} onTab={setTab}/>

        {tab==='overview'&&(
          <>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:20 }}>
              {[['Member Since',patron.joined],['Phone',patron.phone],['Total Loans',patron.loans],['Last Active',patron.lastActivity],['Open Loans','2'],['Outstanding Fines','£0.00']].map(([l,v])=>(
                <div key={l} style={{ background:C.bg,borderRadius:8,padding:'12px 14px' }}>
                  <div style={{ fontSize:11,color:C.textMuted,marginBottom:4 }}>{l}</div>
                  <div style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>{v}</div>
                </div>
              ))}
            </div>
            {patron.status==='Banned'
              ? <div style={{ background:C.dangerBg,border:`1px solid ${C.danger}33`,borderRadius:8,padding:'12px 14px',display:'flex',gap:10 }}>
                  <Ic n="ban" s={16} c={C.danger}/>
                  <div style={{ fontSize:13,color:C.dangerText }}>This account is banned. Patron cannot borrow books or access the library.</div>
                </div>
              : <div style={{ background:C.warningBg,border:`1px solid ${C.warning}33`,borderRadius:8,padding:'12px 14px',display:'flex',gap:10 }}>
                  <Ic n="alertcirc" s={16} c={C.warning}/>
                  <div style={{ fontSize:13,color:C.warningText }}>1 book overdue — reminder sent 2 days ago.</div>
                </div>}
          </>
        )}

        {tab==='loans'&&(
          <div>
            {loanHistory.map((l,i)=>(
              <div key={i} style={{ display:'flex',gap:12,alignItems:'center',padding:'12px 0',borderBottom:`1px solid ${C.borderLight}` }}>
                <div style={{ width:30,height:42,borderRadius:4,background:C.bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="book" s={13} c={C.textMuted}/></div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13,fontWeight:500 }}>{l.book}</div>
                  <div style={{ fontSize:11,color:C.textMuted }}>Borrowed {l.borrowed} · Returned {l.returned}</div>
                </div>
                <Badge s={l.status.toLowerCase()}/>
              </div>
            ))}
            <Btn variant="secondary" size="sm" style={{ marginTop:14 }}>View All Loans →</Btn>
          </div>
        )}

        {tab==='notes'&&(
          <div>
            <div style={{ padding:'12px 14px',background:C.bg,borderRadius:8,marginBottom:12,fontSize:13,color:C.textSecondary }}>
              <div style={{ fontSize:11,fontWeight:600,color:C.textMuted,marginBottom:4 }}>2026-04-15 · Sarah Chen</div>
              Patron requested membership upgrade to Gold. Documentation verified.
            </div>
            <Textarea placeholder="Add a note about this patron…" style={{ marginBottom:10 }}/>
            <Btn variant="primary" size="sm">Save Note</Btn>
          </div>
        )}
      </Drawer>

      {/* Edit Patron Modal */}
      <Modal open={editModal} onClose={()=>{setEditModal(false);setEditErrors({});}} title="Edit Patron" width={480}
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>{setEditModal(false);setEditErrors({});}}>Cancel</Btn>,
          <Btn key="2" variant="primary" icon="check" onClick={handleEditSave}>Save Changes</Btn>,
        ]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Full Name" required error={editErrors.name}>
            <Input value={editForm.name||''} onChange={e=>setEF('name',e.target.value)} error={editErrors.name}/>
          </Field>
          <Field label="Email Address" required error={editErrors.email}>
            <Input type="email" value={editForm.email||''} onChange={e=>setEF('email',e.target.value)} error={editErrors.email}/>
          </Field>
          <Field label="Phone Number">
            <Input value={editForm.phone||''} onChange={e=>setEF('phone',e.target.value)}/>
          </Field>
          <Field label="Membership Tier">
            <Select value={editForm.membership||'Standard'} onChange={v=>setEF('membership',v)} options={['Standard','Gold','Premium']}/>
          </Field>
        </div>
      </Modal>

      {/* Quick New Loan from Profile */}
      <Modal open={loanModal} onClose={()=>setLoanModal(false)} title={`New Loan for ${patron.name}`} width={460}
        actions={[<Btn key="1" variant="secondary" onClick={()=>setLoanModal(false)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="lending" onClick={()=>setLoanModal(false)}>Create Loan</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          <Field label="Book" required hint="Search by title, author, or ISBN">
            <Select value="" onChange={()=>{}} placeholder="Select book" options={['The Midnight Library','Lessons in Chemistry','Dune','Project Hail Mary','Babel','Intermezzo']}/>
          </Field>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            <Field label="Format"><Select value="Print" onChange={()=>{}} options={['Print','Digital','Audiobook']}/></Field>
            <Field label="Due Date" required><Input type="date" defaultValue="2026-06-15"/></Field>
          </div>
          <div style={{ padding:'10px 12px',background:C.infoBg,borderRadius:8,fontSize:12,color:C.infoText,display:'flex',gap:8 }}>
            <Ic n="alertcirc" s={14} c={C.info}/>
            {patron.name} currently has 2 active loans. Max allowed: {patron.membership==='Gold'?10:patron.membership==='Premium'?15:5}.
          </div>
        </div>
      </Modal>
    </>
  );
};

// ── REVIEWS ───────────────────────────────────────────────────────────────────
const REVIEWS=[
  {id:1,patron:'Emily Johnson',book:'The Midnight Library',rating:5,excerpt:'An absolutely beautiful, life-affirming read. Matt Haig at his finest.',date:'2026-05-27',status:'Approved'},
  {id:2,patron:'Marcus Williams',book:'Dune',rating:4,excerpt:'Epic world-building. Slow start but worth it. A true classic of the genre.',date:'2026-05-26',status:'Pending'},
  {id:3,patron:'Sophie Chen',book:'Fourth Wing',rating:3,excerpt:'Fun and fast-paced but the romance felt forced. Good for a quick escape.',date:'2026-05-25',status:'Pending'},
  {id:4,patron:'Tom Hargreaves',book:'Project Hail Mary',rating:5,excerpt:"Best sci-fi I've read in years. The Ryland Grace character is unforgettable.",date:'2026-05-24',status:'Approved'},
  {id:5,patron:'Rachel Green',book:'Babel',rating:1,excerpt:'Boring, pretentious, and poorly paced. Would not recommend. Waste of time.',date:'2026-05-23',status:'Reported'},
  {id:6,patron:'David Kim',book:'The Women',rating:5,excerpt:'Kristin Hannah does it again. Beautifully written historical fiction.',date:'2026-05-22',status:'Approved'},
  {id:7,patron:'Amelia Patel',book:'Intermezzo',rating:4,excerpt:"Sally Rooney's best yet. Complex, emotionally intelligent, and compelling.",date:'2026-05-21',status:'Pending'},
];

const StarRating = ({rating,size=14}) => (
  <div style={{ display:'flex',gap:2 }}>
    {[1,2,3,4,5].map(s=>(
      <svg key={s} width={size} height={size} viewBox="0 0 24 24" fill={s<=rating?'#F59E0B':'none'} stroke={s<=rating?'#F59E0B':'#CBD5E1'} strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
);

const ReviewsScreen = () => {
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [reviews, setReviews] = useState(REVIEWS);
  const [selected, setSelected] = useState(null);
  const [approveId, setApproveId] = useState(null);
  const [rejectId, setRejectId] = useState(null);
  const [safeId, setSafeId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const filtered = reviews.filter(r=>{
    if (tab==='pending'&&r.status!=='Pending') return false;
    if (tab==='approved'&&r.status!=='Approved') return false;
    if (tab==='reported'&&r.status!=='Reported') return false;
    if (search&&!`${r.patron} ${r.book}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleApprove = () => { setReviews(rs=>rs.map(r=>r.id===approveId?{...r,status:'Approved'}:r)); setApproveId(null); };
  const handleReject = () => { setReviews(rs=>rs.map(r=>r.id===rejectId?{...r,status:'Archived'}:r)); setRejectId(null); setRejectReason(''); };
  const handleMarkSafe = () => { setReviews(rs=>rs.map(r=>r.id===safeId?{...r,status:'Approved'}:r)); setSafeId(null); };

  const tabs=[
    {id:'all',label:'All Reviews',count:reviews.length},
    {id:'pending',label:'Pending',count:reviews.filter(r=>r.status==='Pending').length},
    {id:'approved',label:'Approved',count:reviews.filter(r=>r.status==='Approved').length},
    {id:'reported',label:'Reported',count:reviews.filter(r=>r.status==='Reported').length},
  ];

  return (
    <div>
      <PageHeader title="Reviews &amp; Ratings" sub="Moderate patron book reviews before they appear publicly"
        actions={[<Btn key="1" variant="secondary" icon="download">Export</Btn>]}/>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:22 }}>
        <StatCard label="Total Reviews" value="4,821" icon="star" color="#F59E0B" trend={14.2}/>
        <StatCard label="Avg. Rating" value="4.2 ★" icon="star" color={C.success} trend={2.1}/>
        <StatCard label="Pending" value={reviews.filter(r=>r.status==='Pending').length} icon="clock" color={C.warning} trend={0}/>
        <StatCard label="Reported" value={reviews.filter(r=>r.status==='Reported').length} icon="alertcirc" color={C.danger} trend={0}/>
      </div>
      <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
        <div style={{ padding:'0 16px' }}><TabBar tabs={tabs} active={tab} onTab={setTab}/></div>
        <div style={{ padding:'0 16px 12px',display:'flex',gap:10 }}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search patron or book…" style={{ flex:1,maxWidth:320 }}/>
          <Select value="" onChange={()=>{}} placeholder="All Ratings" options={['5 Stars','4 Stars','3 Stars','2 Stars','1 Star']} style={{ width:130 }}/>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Patron</TH><TH>Book</TH><TH>Rating</TH><TH style={{ minWidth:240 }}>Review</TH><TH>Date</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {filtered.map(r=>(
                <tr key={r.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD><div style={{ display:'flex',gap:8,alignItems:'center' }}><Avatar name={r.patron} size={28}/><span style={{ fontSize:13,fontWeight:500 }}>{r.patron}</span></div></TD>
                  <TD style={{ fontSize:13,maxWidth:150 }}><div style={{ overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{r.book}</div></TD>
                  <TD><StarRating rating={r.rating}/></TD>
                  <TD>
                    <div style={{ fontSize:12,color:C.textSecondary,maxWidth:240,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',cursor:'pointer' }}
                      onClick={()=>setSelected(r)} title={r.excerpt}>{r.excerpt}</div>
                  </TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{r.date}</TD>
                  <TD><Badge s={r.status.toLowerCase()}/></TD>
                  <TD>
                    <div style={{ display:'flex',gap:6,flexWrap:'wrap' }}>
                      {r.status==='Pending'&&<>
                        <Btn variant="secondary" size="sm" icon="check" onClick={()=>setApproveId(r.id)} style={{ color:C.success,borderColor:C.success+'44' }}>Approve</Btn>
                        <Btn variant="danger" size="sm" onClick={()=>setRejectId(r.id)}>Reject</Btn>
                      </>}
                      {r.status==='Reported'&&<>
                        <Btn variant="secondary" size="sm" icon="checkcirc" onClick={()=>setSafeId(r.id)} style={{ color:C.success }}>Mark Safe</Btn>
                        <Btn variant="danger" size="sm" icon="trash" onClick={()=>{}}>Delete</Btn>
                      </>}
                      {r.status==='Approved'&&<TableActions items={[{label:'View Full',icon:'eye',onClick:()=>setSelected(r)},{label:'Unpublish',icon:'archive',onClick:()=>{}},{label:'Delete',icon:'trash',danger:true,onClick:()=>{}}]}/>}
                    </div>
                  </TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length===0&&<EmptyState icon="star" title="No reviews found" sub="Try changing the filter or search query"/>}
        <Pagination page={1} total={4821} perPage={7} onChange={()=>{}}/>
      </div>

      <Modal open={!!selected} onClose={()=>setSelected(null)} title="Review Detail">
        {selected&&<>
          <div style={{ display:'flex',gap:10,alignItems:'center',marginBottom:14 }}>
            <Avatar name={selected.patron} size={36}/>
            <div><div style={{ fontWeight:600,fontSize:14 }}>{selected.patron}</div><div style={{ fontSize:12,color:C.textMuted }}>{selected.book} · {selected.date}</div></div>
            <div style={{ marginLeft:'auto' }}><StarRating rating={selected.rating} size={16}/></div>
          </div>
          <p style={{ fontSize:14,color:C.textSecondary,lineHeight:1.7,margin:'0 0 16px' }}>{selected.excerpt}</p>
          <Badge s={selected.status.toLowerCase()}/>
        </>}
      </Modal>

      <Modal open={!!approveId} onClose={()=>setApproveId(null)} title="Approve Review"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setApproveId(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="checkcirc" onClick={handleApprove}>Approve &amp; Publish</Btn>]}>
        <p style={{ margin:0,fontSize:14,color:C.textPrimary }}>This review will be published publicly on the book's page and contribute to the average rating.</p>
      </Modal>

      <Modal open={!!rejectId} onClose={()=>{setRejectId(null);setRejectReason('');}} title="Reject Review"
        actions={[<Btn key="1" variant="secondary" onClick={()=>{setRejectId(null);setRejectReason('');}}>Cancel</Btn>,<Btn key="2" variant="danger" icon="trash" onClick={handleReject}>Reject Review</Btn>]}>
        <div style={{ display:'flex',flexDirection:'column',gap:12 }}>
          <p style={{ margin:0,fontSize:13,color:C.textMuted }}>The review will be removed. The patron will be notified if a reason is provided.</p>
          <Field label="Reason for rejection">
            <Select value={rejectReason} onChange={setRejectReason} placeholder="Select reason"
              options={['Contains spoilers','Inappropriate language','Off-topic content','Spam','Violates community guidelines']}/>
          </Field>
          <Field label="Custom message to patron"><Textarea placeholder="Optional note to patron…" style={{ minHeight:70 }}/></Field>
        </div>
      </Modal>

      <Modal open={!!safeId} onClose={()=>setSafeId(null)} title="Mark Review as Safe"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setSafeId(null)}>Cancel</Btn>,<Btn key="2" variant="primary" icon="checkcirc" onClick={handleMarkSafe}>Mark Safe &amp; Publish</Btn>]}>
        <div style={{ display:'flex',gap:12,alignItems:'flex-start' }}>
          <div style={{ width:40,height:40,borderRadius:10,background:C.successBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}><Ic n="checkcirc" s={18} c={C.success}/></div>
          <div>
            <p style={{ margin:'0 0 6px',fontSize:14,fontWeight:500,color:C.textPrimary }}>Confirm this review is safe to publish?</p>
            <p style={{ margin:0,fontSize:13,color:C.textMuted }}>The report will be dismissed and the review will appear publicly. The reviewer won't be penalised.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ── CONTENT MANAGEMENT ────────────────────────────────────────────────────────
const ContentScreen = () => {
  const [tab, setTab] = useState('banners');
  const [editModal, setEditModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);

  const banners=[
    {id:1,title:'Summer Reading Challenge',location:'Homepage Hero',status:'Published',updated:'2026-05-20'},
    {id:2,title:'New Arrivals — May 2026',location:'Catalogue Banner',status:'Published',updated:'2026-05-18'},
    {id:3,title:'Pride Month Reads',location:'Homepage Hero',status:'Draft',updated:'2026-05-15'},
    {id:4,title:'Kids Summer Club',location:'Kids Section',status:'Scheduled',updated:'2026-05-12'},
  ];
  const pages=[
    {id:1,title:'About the Library',slug:'/about',lastEdited:'2026-04-30',status:'Published'},
    {id:2,title:'Membership Guide',slug:'/membership',lastEdited:'2026-05-10',status:'Published'},
    {id:3,title:'Events & Programmes',slug:'/events',lastEdited:'2026-05-14',status:'Published'},
    {id:4,title:'FAQs',slug:'/faqs',lastEdited:'2026-05-01',status:'Published'},
    {id:5,title:'Contact Us',slug:'/contact',lastEdited:'2026-04-22',status:'Published'},
  ];
  const collections=[
    {id:1,name:'Staff Picks — May',books:12,status:'Published',featured:true},
    {id:2,name:'Award Winners 2025',books:8,status:'Published',featured:false},
    {id:3,name:'New Arrivals',books:24,status:'Published',featured:true},
    {id:4,name:'Hidden Gems',books:10,status:'Draft',featured:false},
  ];

  const isBanner = editModal?.type==='banner'||editModal?.location;
  const isPage = editModal?.type==='page'||editModal?.slug;
  const isCollection = editModal?.type==='collection'||editModal?.name;

  return (
    <div>
      <PageHeader title="Content Management" sub="Manage banners, pages, and curated collections"/>
      <TabBar tabs={['banners','pages','collections','media']} active={tab} onTab={setTab}/>

      {tab==='banners'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Promotional Banners</span>
            <Btn variant="primary" size="sm" icon="plus" onClick={()=>setEditModal({type:'banner'})}>New Banner</Btn>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16,padding:16 }}>
            {banners.map(b=>(
              <div key={b.id} style={{ border:`1px solid ${C.borderLight}`,borderRadius:9,overflow:'hidden' }}>
                <div style={{ height:120,background:`linear-gradient(135deg, ${C.navy}dd, ${C.navy3}ee)`,display:'flex',alignItems:'center',justifyContent:'center',position:'relative' }}>
                  <div style={{ textAlign:'center' }}><Ic n="image" s={28} c="rgba(255,255,255,0.3)"/><div style={{ fontSize:11,color:'rgba(255,255,255,0.5)',marginTop:6 }}>Banner Preview</div></div>
                  <div style={{ position:'absolute',top:8,right:8 }}><Badge s={b.status.toLowerCase()}/></div>
                </div>
                <div style={{ padding:12 }}>
                  <div style={{ fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:4 }}>{b.title}</div>
                  <div style={{ fontSize:12,color:C.textMuted,marginBottom:10 }}>{b.location} · Updated {b.updated}</div>
                  <div style={{ display:'flex',gap:6 }}>
                    <Btn variant="secondary" size="sm" icon="edit" onClick={()=>setEditModal({...b,type:'banner'})}>Edit</Btn>
                    <Btn variant="ghost" size="sm" icon="eye">Preview</Btn>
                    <Btn variant="danger" size="sm" icon="trash" style={{ marginLeft:'auto' }} onClick={()=>setDeleteModal(b)}>Delete</Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==='pages'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Website Pages</span>
            <Btn variant="primary" size="sm" icon="fileplus" onClick={()=>setEditModal({type:'page'})}>New Page</Btn>
          </div>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Page Title</TH><TH>URL Slug</TH><TH>Last Edited</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {pages.map(p=>(
                <tr key={p.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD style={{ fontWeight:500 }}>{p.title}</TD>
                  <TD><code style={{ fontSize:12,color:C.accent,background:C.accentLight,padding:'2px 6px',borderRadius:4 }}>{p.slug}</code></TD>
                  <TD style={{ fontSize:12,color:C.textMuted }}>{p.lastEdited}</TD>
                  <TD><Badge s={p.status.toLowerCase()}/></TD>
                  <TD><TableActions items={[{label:'Edit',icon:'edit',onClick:()=>setEditModal({...p,type:'page'})},{label:'Preview',icon:'eye',onClick:()=>{}},{label:'View Live',icon:'externallink',onClick:()=>{}},{label:'Delete',icon:'trash',danger:true,onClick:()=>setDeleteModal(p)}]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==='collections'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,overflow:'hidden',boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ padding:'12px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Curated Collections</span>
            <Btn variant="primary" size="sm" icon="plus" onClick={()=>setEditModal({type:'collection'})}>New Collection</Btn>
          </div>
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead><tr><TH>Collection</TH><TH>Books</TH><TH>Featured</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {collections.map(col=>(
                <tr key={col.id} onMouseEnter={e=>e.currentTarget.style.background='#F8FAFE'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                  <TD style={{ fontWeight:500 }}>{col.name}</TD>
                  <TD style={{ fontSize:13 }}>{col.books} books</TD>
                  <TD>{col.featured?<Badge s="published" label="Featured"/>:<span style={{ fontSize:12,color:C.textMuted }}>—</span>}</TD>
                  <TD><Badge s={col.status.toLowerCase()}/></TD>
                  <TD><TableActions items={[{label:'Edit',icon:'edit',onClick:()=>setEditModal({...col,type:'collection'})},{label:'View Books',icon:'book',onClick:()=>{}},{label:'Delete',icon:'trash',danger:true,onClick:()=>setDeleteModal(col)}]}/></TD>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==='media'&&(
        <div style={{ background:C.surface,borderRadius:10,border:`1px solid ${C.borderLight}`,padding:20,boxShadow:'0 1px 4px rgba(11,22,41,0.04)' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16 }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.textPrimary }}>Media Library</span>
            <Btn variant="primary" size="sm" icon="upload">Upload Media</Btn>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))',gap:12 }}>
            {Array.from({length:12},(_,i)=>(
              <div key={i} style={{ border:`1px solid ${C.borderLight}`,borderRadius:8,overflow:'hidden',cursor:'pointer' }}
                onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent}
                onMouseLeave={e=>e.currentTarget.style.borderColor=C.borderLight}>
                <div style={{ height:90,background:C.bg,display:'flex',alignItems:'center',justifyContent:'center' }}><Ic n="image" s={24} c={C.textMuted}/></div>
                <div style={{ padding:'6px 8px',fontSize:11,color:C.textMuted,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>image_{i+1}.jpg</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Type-specific Edit Modal */}
      <Modal open={!!editModal} onClose={()=>setEditModal(null)}
        title={editModal?.id ? `Edit: ${editModal.title||editModal.name}` : `New ${editModal?.type==='banner'?'Banner':editModal?.type==='page'?'Page':'Collection'}`}
        width={580}
        actions={[
          <Btn key="1" variant="secondary" onClick={()=>setEditModal(null)}>Cancel</Btn>,
          isBanner||isPage ? <Btn key="2" variant="secondary" onClick={()=>setEditModal(null)}>Save Draft</Btn> : null,
          <Btn key="3" variant="primary" icon="check" onClick={()=>setEditModal(null)}>Publish</Btn>,
        ].filter(Boolean)}>
        {editModal&&(
          <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
            {(isBanner||(!isPage&&!isCollection))&&<>
              <Field label="Banner Title" required><Input placeholder="e.g. Summer Reading Challenge" defaultValue={editModal.title||''}/></Field>
              <Field label="Subtitle / Tagline"><Input placeholder="Short supporting text"/></Field>
              <Field label="Placement" required>
                <Select value={editModal.location||''} onChange={()=>{}} placeholder="Select placement" options={['Homepage Hero','Catalogue Banner','Kids Section','Events Page','Sidebar']}/>
              </Field>
              <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
                <Field label="CTA Button Text"><Input placeholder="e.g. Browse Books" defaultValue="Learn More"/></Field>
                <Field label="CTA Link"><Input placeholder="/catalogue" defaultValue=""/></Field>
              </div>
              <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
                <Field label="Publish Date"><Input type="datetime-local"/></Field>
                <Field label="Expiry Date"><Input type="datetime-local"/></Field>
              </div>
              <Field label="Banner Image">
                <div style={{ border:`2px dashed ${C.border}`,borderRadius:8,padding:20,textAlign:'center',background:C.bg,cursor:'pointer' }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                  <Ic n="image" s={22} c={C.textMuted}/>
                  <div style={{ fontSize:12,color:C.textMuted,marginTop:8 }}>Drop image or <span style={{ color:C.accent,cursor:'pointer' }}>browse</span> — 1920×600px recommended</div>
                </div>
              </Field>
            </>}
            {isPage&&!isBanner&&<>
              <Field label="Page Title" required><Input placeholder="Page title" defaultValue={editModal.title||''}/></Field>
              <Field label="URL Slug" required hint="e.g. /about-us"><Input placeholder="/page-slug" defaultValue={editModal.slug||''}/></Field>
              <Field label="Meta Description" hint="For SEO — 150–160 characters"><Textarea placeholder="Brief description of this page for search engines…" style={{ minHeight:70 }}/></Field>
              <Field label="Body Content"><Textarea placeholder="Page body content…" style={{ minHeight:140 }}/></Field>
            </>}
            {isCollection&&!isBanner&&!isPage&&<>
              <Field label="Collection Name" required><Input placeholder="e.g. Staff Picks — June" defaultValue={editModal.name||''}/></Field>
              <Field label="Description"><Textarea placeholder="What this collection is about…" style={{ minHeight:70 }}/></Field>
              <Field label="Add Books" hint="Search and add books to this collection">
                <Select value="" onChange={()=>{}} placeholder="Search for books to add…" options={['The Midnight Library','Lessons in Chemistry','Dune','Project Hail Mary','Babel']}/>
              </Field>
              <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                <input type="checkbox" id="featuredCol" defaultChecked={editModal.featured} style={{ cursor:'pointer' }}/>
                <label htmlFor="featuredCol" style={{ fontSize:13,color:C.textSecondary,cursor:'pointer' }}>Feature this collection on the homepage</label>
              </div>
            </>}
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!deleteModal} onClose={()=>setDeleteModal(null)} title="Delete Content"
        actions={[<Btn key="1" variant="secondary" onClick={()=>setDeleteModal(null)}>Cancel</Btn>,<Btn key="2" variant="danger" icon="trash" onClick={()=>setDeleteModal(null)}>Delete</Btn>]}>
        <p style={{ margin:0,fontSize:14,color:C.textPrimary }}>Are you sure you want to delete <strong>"{deleteModal?.title||deleteModal?.name}"</strong>? This cannot be undone.</p>
      </Modal>
    </div>
  );
};

Object.assign(window, { PatronsScreen, PatronDetailDrawer, ReviewsScreen, ContentScreen, StarRating, membershipColor, PATRONS });
