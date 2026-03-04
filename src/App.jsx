import { useState } from "react";

const initialData = [
  { id: "REQ-20240001", customer: "Priya Sharma",  phone: "+91 98765 43210", amountDue: 25000, amountPaid: 0,     paymentType: "—",           status: "Pending", sentOn: "19 Feb 2026", dueDate: "28 Feb 2026" },
  { id: "REQ-20240002", customer: "Rajan Mehta",   phone: "+91 91234 56789", amountDue: 50000, amountPaid: 20000, paymentType: "Part Payment", status: "Partial", sentOn: "15 Feb 2026", dueDate: "25 Feb 2026" },
  { id: "REQ-20240003", customer: "Anita Desai",   phone: "+91 99887 76655", amountDue: 12500, amountPaid: 12500, paymentType: "Full Payment", status: "Paid",    sentOn: "10 Feb 2026", dueDate: "20 Feb 2026" },
  { id: "REQ-20240004", customer: "Suresh Iyer",   phone: "+91 77665 54433", amountDue: 8000,  amountPaid: 0,     paymentType: "—",           status: "Failed",  sentOn: "05 Feb 2026", dueDate: "12 Feb 2026" },
  { id: "REQ-20240005", customer: "Deepa Nair",    phone: "+91 65432 10987", amountDue: 45000, amountPaid: 0,     paymentType: "—",           status: "Pending", sentOn: "01 Feb 2026", dueDate: "10 Feb 2026" },
  { id: "REQ-20240006", customer: "Vikram Singh",  phone: "+91 54321 09876", amountDue: 20000, amountPaid: 20000, paymentType: "Full Payment", status: "Paid",    sentOn: "28 Jan 2026", dueDate: "07 Feb 2026" },
];

const fmt = (n) => `₹ ${n.toLocaleString("en-IN")}`;

const todayStr = () => {
  const d = new Date();
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono&family=Syne:wght@700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--navy:#0f3460;--red:#e94560;--bg:#f0f2f7;--side:#16213e;--border:#e2e8f0;--white:#fff;--muted:#6b7280;--trans:0.25s cubic-bezier(.4,0,.2,1)}
.app{display:grid;grid-template-columns:240px 1fr;grid-template-rows:54px 1fr;height:100vh;font-family:"DM Sans",sans-serif;background:var(--bg);overflow:hidden}
.topbar{grid-column:1/-1;background:var(--side);display:flex;align-items:center;padding:0 20px;gap:16px;border-bottom:1px solid rgba(255,255,255,.07)}
.tb-logo{font-family:"Syne",sans-serif;font-weight:800;font-size:.95rem;color:#fff;letter-spacing:-.3px;min-width:160px;display:flex;align-items:center;gap:8px}
.tb-logo-pill{background:var(--red);color:#fff;font-size:.58rem;font-weight:700;padding:2px 7px;border-radius:20px;letter-spacing:.8px;text-transform:uppercase}
.tb-progress{flex:1;max-width:440px;height:3px;background:rgba(255,255,255,.1);border-radius:20px;overflow:hidden}
.tb-fill{height:100%;width:14%;background:linear-gradient(90deg,var(--red),#ff7a8a);border-radius:20px}
.tb-label{color:rgba(255,255,255,.4);font-size:.72rem;font-family:"DM Mono",monospace;white-space:nowrap}
.tb-right{margin-left:auto;display:flex;gap:8px}
.tb-btn{font-family:"DM Sans",sans-serif;font-size:.75rem;font-weight:600;padding:5px 13px;border-radius:7px;cursor:pointer;border:1.5px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:rgba(255,255,255,.65);transition:all .15s}
.tb-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.tb-btn.accent{background:var(--red);border-color:var(--red);color:#fff}
.sidebar{background:var(--side);overflow-y:auto;padding:12px 0 20px;border-right:1px solid rgba(255,255,255,.05);scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.08) transparent}
.sidebar::-webkit-scrollbar{width:3px}
.sidebar::-webkit-scrollbar-thumb{background:rgba(255,255,255,.08);border-radius:20px}
.nav-group{margin-bottom:2px}
.nav-group-label{padding:8px 18px 4px;font-size:.62rem;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:rgba(255,255,255,.28);display:flex;align-items:center;gap:6px}
.nav-item{display:flex;align-items:center;gap:9px;padding:7px 14px 7px 18px;cursor:pointer;border-left:3px solid transparent;transition:all .14s;user-select:none}
.nav-item:hover{background:rgba(255,255,255,.05)}
.nav-item.active{background:rgba(233,69,96,.14);border-left-color:var(--red)}
.nav-item.active .nav-num{color:var(--red)}
.nav-item.active .nav-name{color:#fff;font-weight:600}
.nav-num{font-family:"DM Mono",monospace;font-size:.62rem;color:rgba(255,255,255,.22);min-width:20px}
.nav-name{font-size:.76rem;color:rgba(255,255,255,.5);line-height:1.3}
.main{overflow:hidden;position:relative;background:var(--bg)}
.panel{position:absolute;inset:0;display:flex;flex-direction:column;overflow:hidden}
.panel-meta{display:flex;align-items:center;gap:10px;padding:8px 16px;background:#fff;border-bottom:1px solid var(--border);flex-shrink:0}
.meta-tag{background:var(--red);color:#fff;font-size:.6rem;font-weight:700;letter-spacing:.8px;text-transform:uppercase;padding:3px 9px;border-radius:20px;white-space:nowrap}
.meta-title{font-size:.81rem;font-weight:600;color:var(--navy);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.panel-frame{flex:1;overflow-y:auto;overflow-x:hidden;padding:10px 16px 4px;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.panel-frame::-webkit-scrollbar{width:4px}
.panel-frame::-webkit-scrollbar-thumb{background:var(--border);border-radius:20px}
.panel-foot{display:flex;align-items:center;justify-content:space-between;padding:7px 16px 9px;background:#fff;border-top:1px solid var(--border);flex-shrink:0;gap:10px}
.nav-btn{font-family:"DM Sans",sans-serif;font-size:.75rem;font-weight:600;padding:6px 15px;border-radius:7px;cursor:pointer;border:1.5px solid var(--border);background:#fff;color:var(--navy);min-width:80px;transition:all .14s}
.nav-btn:hover:not(:disabled){border-color:var(--navy);background:var(--navy);color:#fff}
.nav-btn.primary{background:var(--navy);border-color:var(--navy);color:#fff}
.nav-btn.primary:hover:not(:disabled){background:#0d2a4f}
.nav-btn:disabled{opacity:.3;cursor:not-allowed}
.dots{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;flex:1;max-width:420px}
.dot{width:5px;height:5px;border-radius:50%;background:var(--border);cursor:pointer;transition:all .16s;flex-shrink:0}
.dot:hover{background:var(--muted);transform:scale(1.3)}
.dot.active{background:var(--red);transform:scale(1.4)}
.screen{background:#fff;border-radius:14px;box-shadow:0 4px 24px rgba(0,0,0,.1);overflow:hidden;border:1px solid #e2e8f0;width:100%}
.s-nav{background:#0f3460;display:flex;align-items:center;gap:20px;padding:0 20px;height:50px;flex-shrink:0}
.s-nav .logo{color:#fff;font-weight:800;font-size:.95rem;letter-spacing:-.5px;white-space:nowrap}
.s-nav a{color:#a8b4d0;font-size:.78rem;text-decoration:none;white-space:nowrap;padding:4px 0}
.s-nav a.active{color:#fff;border-bottom:2px solid #e94560;padding-bottom:2px}
.s-nav .right{margin-left:auto;display:flex;align-items:center;gap:10px}
.avatar{width:28px;height:28px;border-radius:50%;background:#e94560;color:#fff;font-size:.7rem;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0}
.page-header{padding:18px 22px 0;display:flex;align-items:center;justify-content:space-between}
.page-title{font-size:1.15rem;font-weight:700;color:#1a1a2e}
.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 15px;border-radius:7px;font-size:.8rem;font-weight:600;cursor:pointer;border:none;font-family:"DM Sans",sans-serif;transition:all .15s}
.btn:hover{filter:brightness(1.07);transform:translateY(-1px)}
.btn-primary{background:#e94560;color:#fff}
.btn-secondary{background:#f0f4ff;color:#0f3460;border:1px solid #c7d2f0}
.pill{display:inline-block;padding:2px 10px;border-radius:20px;font-size:.75rem;font-weight:700}
.pill-pending{background:#fff3cd;color:#856404}
.pill-partial{background:#cfe2ff;color:#084298}
.pill-paid{background:#d1e7dd;color:#0a3622}
.pill-failed{background:#f8d7da;color:#842029}
.stats-row{display:flex;gap:16px;padding:0 24px 16px;flex-wrap:wrap}
.stat-box{flex:1;min-width:110px;background:#f5f7fb;border-radius:10px;padding:14px 16px}
.stat-box .val{font-size:1.4rem;font-weight:800;color:#0f3460;font-family:"apple-system",sans-serif}
.stat-box .lbl{font-size:.72rem;color:#888;margin-top:2px}
.stat-box .sub{font-size:.68rem;color:#bbb;margin-top:3px}
.tabs{display:flex;padding:18px 24px 0;border-bottom:1.5px solid #e9ecef}
.tab{padding:8px 18px;font-size:.83rem;font-weight:600;color:#666;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1.5px;transition:color .14s}
.tab.active{color:#0f3460;border-bottom-color:#e94560}
.tab:hover:not(.active){color:#0f3460}
.filter-bar{display:flex;gap:10px;padding:16px 24px;align-items:center}
.search-box{flex:1;background:#f5f7fb;border:1px solid #dde1ea;border-radius:8px;padding:8px 14px;font-size:.83rem;color:#888;display:flex;align-items:center;gap:8px}
.search-input{flex:1;border:none;background:transparent;font-size:.83rem;color:#333;outline:none;font-family:"DM Sans",sans-serif}
.search-input::placeholder{color:#aaa}
.filter-chip{padding:6px 14px;border-radius:20px;font-size:.78rem;font-weight:600;border:1px solid #dde1ea;background:#fff;color:#555;cursor:pointer}
.filter-chip.active{background:#0f3460;color:#fff;border-color:#0f3460}
.tbl{width:100%;border-collapse:collapse;font-size:.82rem}
.tbl th{background:#f8faff;color:#0f3460;font-weight:700;padding:10px 14px;text-align:left;border-bottom:1.5px solid #e2e8f0;font-size:.75rem;text-transform:uppercase;letter-spacing:.6px}
.tbl td{padding:11px 14px;border-bottom:1px solid #f0f2f7;color:#333;vertical-align:middle}
.tbl tr:last-child td{border-bottom:none}
.tbl tr:hover td{background:#f8f9ff}
.act-link{font-size:.78rem;background:none;border:none;cursor:pointer;font-family:"DM Sans",sans-serif;padding:0;font-weight:400}

/* ── MODAL ── */
.modal-overlay{position:fixed;inset:0;background:rgba(15,22,46,.55);backdrop-filter:blur(3px);z-index:1000;display:flex;align-items:center;justify-content:center;animation:fadeIn .18s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.modal{background:#fff;border-radius:16px;width:520px;max-width:95vw;max-height:92vh;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.22);animation:slideUp .22s cubic-bezier(.4,0,.2,1)}
@keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
.modal-header{background:var(--navy);padding:18px 22px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.modal-header-left{display:flex;align-items:center;gap:10px}
.modal-title{font-family:"Syne",sans-serif;font-weight:800;font-size:1rem;color:#fff;letter-spacing:-.3px}
.modal-subtitle{font-size:.72rem;color:rgba(255,255,255,.45);margin-top:2px}
.modal-close{background:rgba(255,255,255,.1);border:none;color:rgba(255,255,255,.7);font-size:1.1rem;width:30px;height:30px;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .14s;line-height:1}
.modal-close:hover{background:rgba(233,69,96,.5);color:#fff}
.modal-body{padding:22px;overflow-y:auto;flex:1;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.modal-body::-webkit-scrollbar{width:4px}
.modal-body::-webkit-scrollbar-thumb{background:var(--border);border-radius:20px}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.form-field{display:flex;flex-direction:column;gap:5px}
.form-field.full{grid-column:1/-1}
.form-label{font-size:.73rem;font-weight:700;color:#444;letter-spacing:.3px;text-transform:uppercase;display:flex;align-items:center;gap:4px}
.form-label .req{color:var(--red);font-size:.8rem;line-height:1}
.form-input{font-family:"DM Sans",sans-serif;font-size:.83rem;color:#1a1a2e;background:#f8faff;border:1.5px solid #dde3f0;border-radius:8px;padding:9px 12px;outline:none;transition:border-color .15s,box-shadow .15s}
.form-input:focus{border-color:var(--navy);box-shadow:0 0 0 3px rgba(15,52,96,.1);background:#fff}
.form-input::placeholder{color:#bbb}
.form-input.error{border-color:var(--red);box-shadow:0 0 0 3px rgba(233,69,96,.1)}
.form-error{font-size:.7rem;color:var(--red);font-weight:600}
.form-hint{font-size:.7rem;color:#aaa}
select.form-input{cursor:pointer;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23888' d='M6 8L0 0h12z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:32px}
.modal-divider{height:1px;background:var(--border);margin:6px -22px 14px}
.modal-section-label{font-size:.68rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--red);margin-bottom:12px;display:flex;align-items:center;gap:6px}
.modal-section-label::after{content:"";flex:1;height:1px;background:#f0e8ea}
.modal-footer{padding:14px 22px;border-top:1.5px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;background:#fafbfd}
.modal-footer-info{font-size:.72rem;color:#aaa}
.modal-actions{display:flex;gap:8px}
.modal-btn{font-family:"DM Sans",sans-serif;font-size:.8rem;font-weight:600;padding:8px 20px;border-radius:8px;cursor:pointer;transition:all .15s;border:1.5px solid transparent}
.modal-btn-cancel{background:#fff;color:#666;border-color:var(--border)}
.modal-btn-cancel:hover{border-color:#aaa;color:#333}
.modal-btn-submit{background:var(--red);color:#fff;border-color:var(--red)}
.modal-btn-submit:hover{background:#d63652;transform:translateY(-1px);box-shadow:0 4px 14px rgba(233,69,96,.35)}
.modal-btn-submit:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}
.toast{position:fixed;bottom:28px;right:28px;background:#0f3460;color:#fff;padding:12px 20px;border-radius:10px;font-size:.82rem;font-weight:600;z-index:2000;display:flex;align-items:center;gap:8px;box-shadow:0 8px 32px rgba(0,0,0,.2);animation:toastIn .22s cubic-bezier(.4,0,.2,1)}
@keyframes toastIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.toast-icon{width:20px;height:20px;background:var(--red);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.65rem;flex-shrink:0}
`;

const sidebarItems = [
  { num: "01", name: "Dashboard Overview" },
  { num: "02", name: "Collect Payments", active: true },
  { num: "03", name: "Upload Excel" },
  { num: "04", name: "New Request Form" },
  { num: "05", name: "Request Detail" },
  { num: "06", name: "Customers" },
  { num: "07", name: "Reports" },
];

const StatusBadge = ({ status }) => {
  const cls = { Pending: "pill-pending", Partial: "pill-partial", Paid: "pill-paid", Failed: "pill-failed" };
  return <span className={`pill ${cls[status]}`}>{status}</span>;
};

const PayTypeBadge = ({ type }) => {
  if (type === "—") return <span style={{ color: "#999" }}>—</span>;
  return <span className={`pill ${type === "Part Payment" ? "pill-partial" : "pill-paid"}`}>{type}</span>;
};

const emptyForm = { customerName: "", phone: "", email: "", amountDue: "", description: "", dueDate: "", notifyVia: "whatsapp" };

function NewRequestModal({ onClose, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = "Customer name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-]{8,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.amountDue || isNaN(form.amountDue) || Number(form.amountDue) <= 0) e.amountDue = "Enter a valid amount";
    if (!form.dueDate) e.dueDate = "Due date is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    setTimeout(() => {
      const newReq = {
        id: `REQ-${Math.floor(Math.random() * 90000 + 10000)}`,
        customer: form.customerName.trim(),
        phone: form.phone.trim(),
        amountDue: Number(form.amountDue),
        amountPaid: 0,
        paymentType: "—",
        status: "Pending",
        sentOn: todayStr(),
        dueDate: new Date(form.dueDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      };
      onAdd(newReq);
      setSubmitting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-header-left">
            <div>
              <div className="modal-title">New Payment Request</div>
              <div className="modal-subtitle">Fill in the details to send a request</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-section-label">Customer Info</div>
          <div className="form-grid">
            <div className="form-field full">
              <label className="form-label">Customer Name <span className="req">*</span></label>
              <input className={`form-input${errors.customerName ? " error" : ""}`} placeholder="e.g. Priya Sharma" value={form.customerName} onChange={e => set("customerName", e.target.value)} />
              {errors.customerName && <span className="form-error">{errors.customerName}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Phone Number <span className="req">*</span></label>
              <input className={`form-input${errors.phone ? " error" : ""}`} placeholder="+91 98765 43210" value={form.phone} onChange={e => set("phone", e.target.value)} />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Email <span style={{color:"#bbb",fontWeight:400,fontSize:".68rem",textTransform:"none",letterSpacing:0}}>(optional)</span></label>
              <input className="form-input" type="email" placeholder="priya@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
            </div>
          </div>

          <div className="modal-divider" />
          <div className="modal-section-label">Payment Details</div>
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Amount Due (₹) <span className="req">*</span></label>
              <input className={`form-input${errors.amountDue ? " error" : ""}`} type="number" min="1" placeholder="e.g. 25000" value={form.amountDue} onChange={e => set("amountDue", e.target.value)} />
              {errors.amountDue && <span className="form-error">{errors.amountDue}</span>}
              {form.amountDue && !errors.amountDue && <span className="form-hint">= {fmt(Number(form.amountDue))}</span>}
            </div>
            <div className="form-field">
              <label className="form-label">Due Date <span className="req">*</span></label>
              <input className={`form-input${errors.dueDate ? " error" : ""}`} type="date" min={new Date().toISOString().split("T")[0]} value={form.dueDate} onChange={e => set("dueDate", e.target.value)} />
              {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
            </div>
            <div className="form-field full">
              <label className="form-label">Description <span style={{color:"#bbb",fontWeight:400,fontSize:".68rem",textTransform:"none",letterSpacing:0}}>(optional)</span></label>
              <input className="form-input" placeholder="e.g. Invoice #1042 for web design services" value={form.description} onChange={e => set("description", e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Notify Via</label>
              <select className="form-input" value={form.notifyVia} onChange={e => set("notifyVia", e.target.value)}>
                <option value="whatsapp">WhatsApp</option>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
                <option value="whatsapp_sms">WhatsApp + SMS</option>
              </select>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <span className="modal-footer-info">Fields marked <span style={{color:"var(--red)"}}>*</span> are required</span>
          <div className="modal-actions">
            <button className="modal-btn modal-btn-cancel" onClick={onClose}>Cancel</button>
            <button className="modal-btn modal-btn-submit" onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Sending…" : "➤ Send Request"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PayCollect() {
  const [mockData, setMockData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("All Requests");
  const [activePeriod, setActivePeriod] = useState("30 Days");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);

  const tabs = ["All Requests", "Pending", "Partial", "Paid", "Failed"];
  const periods = ["Today", "7 Days", "30 Days", "90 Days", "6 Months", "1 Year"];

  const filtered = mockData.filter((r) => {
    const matchTab = activeTab === "All Requests" || r.status === activeTab;
    const matchSearch = search === "" ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.phone.includes(search) ||
      r.id.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const toggleAll = () => {
    if (selectAll) { setSelected([]); setSelectAll(false); }
    else { setSelected(filtered.map((r) => r.id)); setSelectAll(true); }
  };
  const toggleRow = (id) =>
    setSelected((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);

  const handleAdd = (newReq) => {
    setMockData(prev => [newReq, ...prev]);
    setToast({ msg: `Request sent to ${newReq.customer}`, id: newReq.id });
    setTimeout(() => setToast(null), 3500);
  };

  const stats = [
    { value: String(mockData.length + 136), label: "Total Requests",   color: "#0f3460" },
    { value: String(mockData.filter(r=>r.status==="Pending").length + 56), label: "Pending", color: "#856404" },
    { value: String(mockData.filter(r=>r.status==="Partial").length + 23), label: "Partial Payments", color: "#084298" },
    { value: String(mockData.filter(r=>r.status==="Paid").length + 52), label: "Fully Paid",   color: "#0a3622" },
    { value: "6",          label: "Failed / Expired", color: "#842029" },
    { value: "₹ 8,42,500", label: "Total Outstanding",color: "#0f3460" },
  ];

  return (
    <>
      <style>{CSS}</style>
      <div className="app">

        {/* ── TOPBAR ── */}
        <div className="topbar">
          <div className="tb-logo">
            PayCollect
            <span className="tb-logo-pill">Beta</span>
          </div>
          <div className="tb-progress"><div className="tb-fill" /></div>
          <span className="tb-label">Screen 2 of 14</span>
          <div className="tb-right">
            <button className="tb-btn">← Back</button>
            <button className="tb-btn accent">Next →</button>
          </div>
        </div>

        {/* ── SIDEBAR ── */}
        <div className="sidebar">
          <div className="nav-group">
            <div className="nav-group-label">Screens</div>
            {sidebarItems.map((item) => (
              <div key={item.num} className={`nav-item${item.active ? " active" : ""}`}>
                <span className="nav-num">{item.num}</span>
                <span className="nav-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="main">
          <div className="panel">

            {/* Panel meta */}
            <div className="panel-meta">
              <span className="meta-tag">Screen 1 of 6</span>
              <span className="meta-title">Collect Payments — Request List &amp; Status Overview</span>
            </div>

            {/* Panel frame */}
            <div className="panel-frame">
              <div className="screen">

                {/* Inner nav */}
                <div className="s-nav">
                  <span className="logo">PayCollect</span>
                  <a href="#">⬛ Dashboard</a>
                  <a href="#" className="active">💳 Collect Payments</a>
                  <a href="#">👥 Customers</a>
                  <a href="#">📊 Reports</a>
                  <div className="right">
                    <div style={{ position: "relative", cursor: "pointer", marginRight: "4px" }}>
                      <span style={{ fontSize: ".9rem", color: "#a8b4d0" }}>🔔</span>
                      <span style={{ position: "absolute", top: 0, right: 0, width: "6px", height: "6px", background: "#e94560", borderRadius: "50%", border: "1.5px solid #16213e" }} />
                    </div>
                    <span style={{ fontSize: ".74rem", color: "#a8b4d0", padding: "0 10px", borderLeft: "1px solid rgba(255,255,255,.12)" }}>Maria A.</span>
                    <div className="avatar">MA</div>
                  </div>
                </div>

                {/* Page header */}
                <div className="page-header">
                  <div className="page-title">Collect Payments</div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn btn-secondary">⬆ Upload Excel</button>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Request</button>
                  </div>
                </div>

                {/* Time Period */}
                <div style={{ padding: "14px 24px 0", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.7px", whiteSpace: "nowrap" }}>Time Period:</span>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {periods.map((p) => (
                      <div key={p} onClick={() => setActivePeriod(p)} style={{
                        padding: "5px 13px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer",
                        background: activePeriod === p ? "#0f3460" : "#f5f7fb",
                        color: activePeriod === p ? "#fff" : "#555",
                        border: `1.5px solid ${activePeriod === p ? "#0f3460" : "#dde1ea"}`,
                      }}>{p}</div>
                    ))}
                  </div>
                  <div style={{ width: "1px", height: "24px", background: "#dde1ea", margin: "0 4px" }} />
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f5f7fb", border: "1.5px solid #dde1ea", borderRadius: "8px", padding: "5px 12px" }}>
                    <span style={{ fontSize: "0.75rem", color: "#888", fontWeight: 600 }}>Custom:</span>
                    <input type="date" defaultValue="2026-01-24" style={{ border: "none", background: "transparent", fontSize: "0.78rem", color: "#0f3460", fontWeight: 600, outline: "none", width: "115px" }} />
                    <span style={{ fontSize: "0.75rem", color: "#aaa" }}>→</span>
                    <input type="date" defaultValue="2026-02-23" style={{ border: "none", background: "transparent", fontSize: "0.78rem", color: "#0f3460", fontWeight: 600, outline: "none", width: "115px" }} />
                    <button style={{ background: "#e94560", color: "#fff", border: "none", borderRadius: "6px", padding: "3px 10px", fontSize: "0.75rem", fontWeight: 700, cursor: "pointer" }}>Apply</button>
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "#aaa", whiteSpace: "nowrap" }}>Min: 1 day &nbsp;·&nbsp; Max: 1 year</span>
                </div>

                {/* Period banner */}
                <div style={{ padding: "8px 24px 0", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "0.75rem", color: "#0f3460", fontWeight: 700 }}>📅 Showing data for:</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#e94560", background: "#fff0f3", padding: "2px 10px", borderRadius: "20px", border: "1px solid #f5b8c4" }}>
                    24 Jan 2026 — 23 Feb 2026 &nbsp;(30 days)
                  </span>
                  <span style={{ fontSize: "0.72rem", color: "#aaa" }}>Stats and table reflect requests created within this period.</span>
                </div>

                {/* Stats */}
                <div className="stats-row" style={{ marginTop: "14px" }}>
                  {stats.map((s) => (
                    <div key={s.label} className="stat-box">
                      <div className="val" style={{ color: s.color }}>{s.value}</div>
                      <div className="lbl">{s.label}</div>
                      <div className="sub">in period</div>
                    </div>
                  ))}
                </div>

                {/* Tabs */}
                <div className="tabs">
                  {tabs.map((t) => (
                    <div key={t} className={`tab${activeTab === t ? " active" : ""}`} onClick={() => setActiveTab(t)}>{t}</div>
                  ))}
                </div>

                {/* Filter bar */}
                <div className="filter-bar">
                  <div className="search-box">
                    🔍
                    <input className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by customer name, phone, reference…" />
                  </div>
                  <div className="filter-chip">Amount ▾</div>
                  <div className="filter-chip active">Status ▾</div>
                  <button className="btn btn-secondary" style={{ fontSize: "0.78rem", padding: "6px 12px" }}>Export CSV</button>
                </div>

                {/* Table */}
                <div style={{ padding: "0 24px 24px", overflowX: "auto" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th><input type="checkbox" checked={selectAll} onChange={toggleAll} style={{ cursor: "pointer" }} /></th>
                        <th>Reference ID</th><th>Customer</th><th>Amount Due</th><th>Amount Paid</th>
                        <th>Payment Type</th><th>Status</th><th>Sent On</th><th>Due Date</th><th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => (
                        <tr key={row.id}>
                          <td><input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} style={{ cursor: "pointer" }} /></td>
                          <td style={{ fontWeight: 600, color: "#0f3460" }}>{row.id}</td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{row.customer}</div>
                            <div style={{ fontSize: "0.72rem", color: "#888" }}>{row.phone}</div>
                          </td>
                          <td>{fmt(row.amountDue)}</td>
                          <td>{row.amountPaid === 0 ? "₹ 0" : fmt(row.amountPaid)}</td>
                          <td><PayTypeBadge type={row.paymentType} /></td>
                          <td><StatusBadge status={row.status} /></td>
                          <td>{row.sentOn}</td>
                          <td>{row.dueDate}</td>
                          <td style={{ whiteSpace: "nowrap" }}>
                            <button className="act-link" style={{ color: "#0f3460" }}>View</button>
                            &nbsp;
                            {row.status === "Paid"
                              ? <button className="act-link" style={{ color: "#999", pointerEvents: "none" }}>Remind</button>
                              : row.status === "Failed"
                              ? <button className="act-link" style={{ color: "#0f3460" }}>Resend</button>
                              : <button className="act-link" style={{ color: "#e94560" }}>Remind</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filtered.length === 0 && (
                    <div style={{ textAlign: "center", padding: "40px", color: "#aaa", fontSize: "14px" }}>No records found.</div>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}>
                    <span style={{ fontSize: "0.78rem", color: "#888" }}>Showing 1–{filtered.length} of {mockData.length + 136} requests</span>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button className="btn btn-secondary" style={{ padding: "5px 12px", fontSize: "0.78rem" }}>← Prev</button>
                      <button className="btn btn-primary" style={{ padding: "5px 12px", fontSize: "0.78rem" }}>Next →</button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Panel foot */}
            <div className="panel-foot">
              <button className="nav-btn" disabled>← Prev</button>
              <div className="dots">
                {Array.from({ length: 28 }, (_, i) => (
                  <span key={i} className={`dot${i === 0 ? " active" : ""}`} />
                ))}
              </div>
              <button className="nav-btn primary">Next →</button>
            </div>

          </div>
        </div>

      </div>

      {/* ── NEW REQUEST MODAL ── */}
      {showModal && (
        <NewRequestModal
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
        />
      )}

      {/* ── TOAST ── */}
      {toast && (
        <div className="toast">
          <div className="toast-icon">✓</div>
          <span><strong>{toast.id}</strong> — Request sent successfully!</span>
        </div>
      )}
    </>
  );
}