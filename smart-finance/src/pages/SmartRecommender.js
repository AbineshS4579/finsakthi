import React, { useState } from 'react';
import Card from '../components/Card';
import { speak, stopSpeaking } from '../hooks/useVoice';

const GOVERNMENT_SCHEMES = [
  {
    id:'pmjdy', name:'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
    ministry:'Ministry of Finance', category:'Banking', minScore:0,
    icon:'🏦', color:'blue',
    benefit:'Zero-balance savings account + ₹2L accident cover',
    details:'Zero-balance bank account with RuPay Debit Card, ₹2 lakh accident insurance, ₹30,000 life cover, and overdraft up to ₹10,000.',
    eligibility:'All Indian citizens above 10 years of age',
    documents:['Aadhaar Card','Passport Photo'],
    applyAt:'Any nationalized bank branch',
    tag:'Essential First Step',
    links:[
      { label:'Official Portal', url:'https://pmjdy.gov.in', icon:'🌐' },
      { label:'Apply at SBI', url:'https://sbi.co.in/web/personal-banking/accounts/saving-account/pmjdy', icon:'🏦' },
      { label:'Check Eligibility', url:'https://pmjdy.gov.in/scheme', icon:'✅' },
    ],
  },
  {
    id:'mudra_shishu', name:'PM Mudra Yojana – Shishu',
    ministry:'Ministry of Finance / SIDBI', category:'Loan', minScore:30,
    icon:'🌱', color:'green',
    benefit:'Loan up to ₹50,000 — No collateral required',
    details:'For micro-entrepreneurs starting new ventures. No collateral. Interest 9–12%. Repayment up to 5 years.',
    eligibility:'Women entrepreneurs, SHG members, First-time borrowers',
    documents:['Aadhaar','PAN','Business plan','Bank statement (6 months)'],
    applyAt:'Any PSU bank or MFI',
    tag:'No Collateral',
    links:[
      { label:'Mudra Portal', url:'https://www.mudra.org.in', icon:'🌐' },
      { label:'SBI Mudra Loan', url:'https://sbi.co.in/web/personal-banking/loans/micro-credit/pmmy', icon:'🏦' },
      { label:'SIDBI', url:'https://www.sidbi.in/en/products/mudra-loans', icon:'📋' },
    ],
  },
  {
    id:'mudra_kishor', name:'PM Mudra Yojana – Kishor',
    ministry:'Ministry of Finance / SIDBI', category:'Loan', minScore:50,
    icon:'📈', color:'teal',
    benefit:'Loan ₹50,000 to ₹5 Lakh',
    details:'For established micro-businesses seeking expansion. No collateral up to ₹1.6L. Flexible repayment.',
    eligibility:'Existing small businesses, Women entrepreneurs',
    documents:['Aadhaar','PAN','GST if applicable','ITR 2 years','Bank statements'],
    applyAt:'PSU banks, Private banks',
    tag:'Business Growth',
    links:[
      { label:'Mudra Portal', url:'https://www.mudra.org.in', icon:'🌐' },
      { label:'Canara Bank', url:'https://www.canarabank.com/User_page.aspx?othlink=49', icon:'🏦' },
      { label:'Bank of Baroda', url:'https://www.bankofbaroda.in/personal-banking/loans/mudra-loan', icon:'🏦' },
    ],
  },
  {
    id:'mudra_tarun', name:'PM Mudra Yojana – Tarun',
    ministry:'Ministry of Finance / SIDBI', category:'Loan', minScore:70,
    icon:'🚀', color:'purple',
    benefit:'Loan ₹5 Lakh to ₹10 Lakh',
    details:'For growing businesses needing higher capital. Standard collateral norms. Competitive rates.',
    eligibility:'Established businesses with good repayment history',
    documents:['Aadhaar','PAN','Business proof','ITR 3 years','Collateral docs'],
    applyAt:'Any scheduled commercial bank',
    tag:'High Capital',
    links:[
      { label:'Mudra Portal', url:'https://www.mudra.org.in', icon:'🌐' },
      { label:'PNB Mudra', url:'https://www.pnbindia.in/mudra-loan.html', icon:'🏦' },
      { label:'HDFC Mudra', url:'https://www.hdfcbank.com/personal/borrow/popular-loans/mudra-loan', icon:'🏦' },
    ],
  },
  {
    id:'standup', name:'Stand-Up India Scheme',
    ministry:'SIDBI / Dept. of Financial Services', category:'Loan', minScore:70,
    icon:'🏆', color:'amber',
    benefit:'Loan ₹10 Lakh to ₹1 Crore — Women Exclusive',
    details:'Composite loan for women entrepreneurs for greenfield enterprise in manufacturing, services or trading.',
    eligibility:'Women above 18 years for greenfield projects',
    documents:['Aadhaar','PAN','Detailed project report','Property documents'],
    applyAt:'standupmitra.in or nearest bank branch',
    tag:'Women Exclusive',
    links:[
      { label:'Stand-Up Mitra', url:'https://www.standupmitra.in', icon:'🌐' },
      { label:'Apply Online', url:'https://www.standupmitra.in/Login/RegisterPage', icon:'📝' },
      { label:'SIDBI Guidelines', url:'https://www.sidbi.in/en/products/stand-up-india', icon:'📋' },
    ],
  },
  {
    id:'pmegp', name:'PM Employment Generation Programme (PMEGP)',
    ministry:'Ministry of MSME / KVIC', category:'Grant + Loan', minScore:40,
    icon:'🏭', color:'rose',
    benefit:'15–35% Government Subsidy on project cost',
    details:'Subsidy 15% urban to 35% rural on project up to ₹25L manufacturing / ₹10L services.',
    eligibility:'Women above 18 years, BPL preferred',
    documents:['Aadhaar','PAN','EDP Training Certificate','Project Report','8th pass certificate'],
    applyAt:'kviconline.gov.in or KVIC office',
    tag:'Government Subsidy',
    links:[
      { label:'KVIC Online', url:'https://www.kviconline.gov.in', icon:'🌐' },
      { label:'Apply PMEGP', url:'https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp', icon:'📝' },
      { label:'MSME Info', url:'https://msme.gov.in/1-prime-minister-s-employment-generation-programme-pmegp', icon:'📋' },
    ],
  },
  {
    id:'nrlm', name:'National Rural Livelihood Mission (DAY-NRLM)',
    ministry:'Ministry of Rural Development', category:'SHG Loan', minScore:0,
    icon:'👭', color:'pink',
    benefit:'SHG loans at 7% interest (4% for prompt payers)',
    details:'Supports SHG members with revolving fund, Community Investment Fund, and bank linkage.',
    eligibility:'Rural women SHG members across India',
    documents:['SHG membership proof','Aadhaar','Bank passbook'],
    applyAt:'Block Development Office or aajeevika.gov.in',
    tag:'SHG Members',
    links:[
      { label:'Aajeevika Portal', url:'https://aajeevika.gov.in', icon:'🌐' },
      { label:'SHG Registration', url:'https://nrlm.gov.in', icon:'📝' },
      { label:'State NRLMs', url:'https://aajeevika.gov.in/en/content/state-rural-livelihood-missions', icon:'📋' },
    ],
  },
  {
    id:'wdc', name:'Mahila Shakti Kendra Scheme',
    ministry:'Ministry of Women & Child Development', category:'Empowerment', minScore:0,
    icon:'💪', color:'indigo',
    benefit:'Free skill training, legal aid & digital literacy',
    details:'One-stop support for rural women — skill development, digital literacy, health awareness at block level.',
    eligibility:'All rural women in India',
    documents:['Aadhaar Card'],
    applyAt:'Nearest Anganwadi or Block office',
    tag:'Free Training',
    links:[
      { label:'WCD Ministry', url:'https://wcd.nic.in', icon:'🌐' },
      { label:'Mahila e-Haat', url:'https://mahilaehaat-rmk.gov.in', icon:'🛍️' },
      { label:'Skill India', url:'https://www.skillindia.gov.in', icon:'📚' },
    ],
  },
];

const INSURANCE_POLICIES = [
  {
    id:'pmjjby', name:'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    company:'Government of India / LIC', category:'Life Insurance', minScore:0,
    icon:'🛡️', color:'blue',
    premium:'₹436 / year (₹1.19/day)', cover:'₹2 Lakh life cover',
    details:'Death cover of ₹2 lakh for any cause. Auto-renewed annually. Ages 18–50.',
    eligibility:'Age 18–50 years with a savings bank account',
    documents:['Bank account with auto-debit','Aadhaar'],
    applyAt:'Your bank branch or internet banking',
    tag:'Most Affordable',
    links:[
      { label:'Jan Suraksha', url:'https://jansuraksha.gov.in', icon:'🌐' },
      { label:'SBI PMJJBY', url:'https://www.sbilife.co.in', icon:'🏦' },
      { label:'LIC Portal', url:'https://licindia.in', icon:'🏛️' },
    ],
  },
  {
    id:'pmsby', name:'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
    company:'Government of India', category:'Accident Insurance', minScore:0,
    icon:'⛑️', color:'green',
    premium:'₹20 / year', cover:'₹2 Lakh accident death + ₹1 Lakh disability',
    details:'Accident insurance at just ₹20/year. Ages 18–70. Annual auto-debit.',
    eligibility:'Age 18–70 years with savings bank account',
    documents:['Bank account','Aadhaar'],
    applyAt:'Your bank or jansuraksha.gov.in',
    tag:'₹20/Year Only',
    links:[
      { label:'Jan Suraksha', url:'https://jansuraksha.gov.in', icon:'🌐' },
      { label:'Apply at Bank', url:'https://jansuraksha.gov.in/Files/PMSBY/English/APPLICATION.pdf', icon:'📝' },
      { label:'FAQ', url:'https://jansuraksha.gov.in/Files/PMSBY/English/FAQ.pdf', icon:'❓' },
    ],
  },
  {
    id:'ayushman', name:'Ayushman Bharat – PM Jan Arogya Yojana',
    company:'National Health Authority', category:'Health Insurance', minScore:0,
    icon:'🏥', color:'rose',
    premium:'₹0 — Completely FREE', cover:'₹5 Lakh health cover per family per year',
    details:'Cashless treatment at 25,000+ empanelled hospitals. 1,929 procedures. No age limit. Covers pre-existing conditions.',
    eligibility:'Families listed in SECC 2011 data (BPL/vulnerable)',
    documents:['Aadhaar','Ration card'],
    applyAt:'mera.pmjay.gov.in or nearest CSC center',
    tag:'Completely Free',
    links:[
      { label:'PM-JAY Portal', url:'https://pmjay.gov.in', icon:'🌐' },
      { label:'Check Eligibility', url:'https://mera.pmjay.gov.in', icon:'✅' },
      { label:'Find Hospital', url:'https://hospitals.pmjay.gov.in', icon:'🏥' },
    ],
  },
  {
    id:'lic_aadhar', name:'LIC Aadhaar Shila (For Women)',
    company:'Life Insurance Corporation of India', category:'Life + Savings', minScore:30,
    icon:'🌸', color:'purple',
    premium:'₹500–₹2,000 / month', cover:'Life cover + Maturity bonus',
    details:'Endowment plan exclusively for women. Sum assured ₹75,000–₹3,00,000. Loan after 3 years.',
    eligibility:'Women aged 8–55 years',
    documents:['Aadhaar','PAN','Medical reports if needed'],
    applyAt:'LIC branch or licindiaonline.in',
    tag:'Women Only',
    links:[
      { label:'LIC India', url:'https://licindia.in', icon:'🌐' },
      { label:'Aadhaar Shila Details', url:'https://licindia.in/products/endowment-plans/lic-s-aadhaar-shila', icon:'📋' },
      { label:'Apply Online', url:'https://ebiz.licindia.in', icon:'📝' },
    ],
  },
  {
    id:'mahila_samman', name:'Mahila Samman Savings Certificate',
    company:'Ministry of Finance / Post Office', category:'Savings', minScore:20,
    icon:'💎', color:'teal',
    premium:'₹1,000 minimum deposit', cover:'7.5% fixed interest per year',
    details:'2-year fixed deposit for women. Fixed 7.5% p.a. Partial withdrawal after 1 year. Max ₹2 lakh.',
    eligibility:'Any woman or girl in India',
    documents:['Aadhaar','PAN','Passport photo'],
    applyAt:'Any post office in India',
    tag:'7.5% Interest',
    links:[
      { label:'India Post', url:'https://www.indiapost.gov.in', icon:'🌐' },
      { label:'Post Office Savings', url:'https://www.indiapost.gov.in/Financial/Pages/Content/PostOfficeSchemes.aspx', icon:'📋' },
      { label:'Find Post Office', url:'https://www.indiapost.gov.in/MBE/Pages/Content/Find-Post-Office.aspx', icon:'📍' },
    ],
  },
  {
    id:'sukanya', name:'Sukanya Samriddhi Yojana (SSY)',
    company:'Ministry of Finance / Post Office', category:'Girl Child Savings', minScore:0,
    icon:'👧', color:'pink',
    premium:'₹250/year minimum, ₹1.5L maximum', cover:'8.2% interest + Tax-free maturity',
    details:'For girl child below 10 years. Highest interest among small savings (8.2%). Full EEE tax exemption.',
    eligibility:'Parents / guardians of girl child below 10 years',
    documents:["Girl's birth certificate","Parent's Aadhaar","PAN"],
    applyAt:'Post office or authorized banks',
    tag:'8.2% Tax-Free',
    links:[
      { label:'India Post SSY', url:'https://www.indiapost.gov.in/Financial/pages/content/sukanya.aspx', icon:'🌐' },
      { label:'SBI SSY', url:'https://sbi.co.in/web/personal-banking/investments-deposits/govt-schemes/sukanya-samridhi', icon:'🏦' },
      { label:'Calculate Returns', url:'https://www.nseindia.com/calculators', icon:'🧮' },
    ],
  },
  {
    id:'atal_pension', name:'Atal Pension Yojana (APY)',
    company:'PFRDA', category:'Pension', minScore:20,
    icon:'👴', color:'amber',
    premium:'₹42–₹1,454 / month', cover:'₹1,000–₹5,000 guaranteed monthly pension after 60',
    details:'Guaranteed pension after 60. Government co-contributes 50% for non-income-tax payers (first 5 years).',
    eligibility:'Age 18–40 years with savings bank account',
    documents:['Aadhaar','Bank account','Mobile number'],
    applyAt:'Your bank branch or APY portal',
    tag:'Guaranteed Pension',
    links:[
      { label:'NPS / APY Portal', url:'https://npscra.nsdl.co.in', icon:'🌐' },
      { label:'Apply at Bank', url:'https://enps.nsdl.com/eNPS/NationalPensionSystem.html', icon:'📝' },
      { label:'APY Calculator', url:'https://npscra.nsdl.co.in/nps-resource-center-atal-pension-yojana.php', icon:'🧮' },
    ],
  },
  {
    id:'pmfby', name:'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    company:'Agriculture Insurance Company', category:'Crop Insurance', minScore:0,
    icon:'🌾', color:'green',
    premium:'2% Kharif / 1.5% Rabi of sum insured', cover:'Full crop loss coverage',
    details:'Comprehensive crop insurance for farmers against natural calamities, pests. Covers sowing to post-harvest.',
    eligibility:'All farmers growing notified crops',
    documents:['Land records (Khasra/Khatauni)','Aadhaar','Bank passbook','Sowing certificate'],
    applyAt:'CSC centers, bank branches, or pmfby.gov.in',
    tag:'For Farmers',
    links:[
      { label:'PMFBY Portal', url:'https://pmfby.gov.in', icon:'🌐' },
      { label:'Apply Online', url:'https://pmfby.gov.in/farmerRegistrationForm', icon:'📝' },
      { label:'Claim Status', url:'https://pmfby.gov.in/grievance', icon:'📋' },
    ],
  },
];

const colorMap = {
  blue:   { bg:'#EFF6FF', border:'#2563EB', text:'#1D4ED8', badge:'#DBEAFE' },
  green:  { bg:'#F0FDF4', border:'#16A34A', text:'#15803D', badge:'#DCFCE7' },
  teal:   { bg:'#F0FDFA', border:'#0D9488', text:'#0F766E', badge:'#CCFBF1' },
  purple: { bg:'#F5F3FF', border:'#7C3AED', text:'#6D28D9', badge:'#EDE9FE' },
  amber:  { bg:'#FFFBEB', border:'#D97706', text:'#B45309', badge:'#FEF3C7' },
  rose:   { bg:'#FFF1F2', border:'#E11D48', text:'#BE123C', badge:'#FFE4E6' },
  pink:   { bg:'#FDF2F8', border:'#DB2777', text:'#9D174D', badge:'#FCE7F3' },
  indigo: { bg:'#EEF2FF', border:'#4F46E5', text:'#4338CA', badge:'#E0E7FF' },
};

function getRecommendations(score) {
  const schemes   = GOVERNMENT_SCHEMES.filter(s => score >= s.minScore);
  const insurance = INSURANCE_POLICIES.filter(i => score >= i.minScore);
  let priority = [], message = '';
  if (score < 30) {
    message = 'Your credit score is low. Start with free government schemes and basic insurance to build your financial foundation.';
    priority = ['pmjdy','pmsby','pmjjby','nrlm','wdc','ayushman'];
  } else if (score < 50) {
    message = 'Good start! Focus on building savings and credit history with these schemes.';
    priority = ['mudra_shishu','pmegp','pmjjby','pmsby','mahila_samman','atal_pension'];
  } else if (score < 70) {
    message = 'Medium credit score. You qualify for business loans and better financial products.';
    priority = ['mudra_kishor','pmegp','lic_aadhar','mahila_samman','ayushman','sukanya'];
  } else if (score < 80) {
    message = 'Great credit profile! You qualify for most loan schemes and premium products.';
    priority = ['mudra_tarun','standup','mudra_kishor','lic_aadhar','atal_pension','sukanya'];
  } else {
    message = 'Excellent score! You are eligible for all major schemes including high-value loans.';
    priority = ['standup','mudra_tarun','lic_aadhar','mahila_samman','sukanya','atal_pension'];
  }
  return { schemes, insurance, priority, message };
}

function SchemeCard({ item, isPriority }) {
  const [expanded, setExpanded] = useState(false);
  const c = colorMap[item.color] || colorMap.blue;

  return (
    <div className="smart-card" style={{ borderColor: isPriority ? c.border : '#E9D5FF', background: isPriority ? c.bg : '#fff' }}>
      {isPriority && (
        <div className="smart-priority-badge">⭐ Recommended</div>
      )}
      <div className="smart-card-header">
        <span className="smart-card-icon">{item.icon}</span>
        <div className="smart-card-title-group">
          <h3 className="smart-card-name">{item.name}</h3>
          <span className="smart-card-ministry">{item.ministry || item.company}</span>
        </div>
        <span className="smart-tag" style={{ background: c.badge, color: c.text }}>{item.tag}</span>
      </div>

      <div className="smart-card-benefit">
        <span className="benefit-label">Benefit</span>
        <strong className="benefit-value">{item.benefit || item.cover}</strong>
      </div>

      {item.premium && (
        <div className="smart-card-premium">
          <span className="premium-label">Premium / Cost</span>
          <strong className="premium-value">{item.premium}</strong>
        </div>
      )}

      <p className="smart-card-desc">{item.details}</p>

      {/* Reference Links — always visible */}
      <div className="ref-links">
        {item.links.map(link => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="ref-link">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            {link.icon} {link.label}
          </a>
        ))}
      </div>

      <button className="smart-expand-btn" onClick={() => setExpanded(!expanded)}>
        {expanded ? '▲ Hide Details' : '▼ Eligibility & Documents'}
      </button>

      {expanded && (
        <div className="smart-expanded">
          <div className="smart-detail-row">
            <span className="detail-label">✅ Eligibility</span>
            <p>{item.eligibility}</p>
          </div>
          <div className="smart-detail-row">
            <span className="detail-label">📄 Documents Needed</span>
            <div className="doc-chips">
              {item.documents.map(d => <span key={d} className="doc-chip">{d}</span>)}
            </div>
          </div>
          <div className="smart-detail-row">
            <span className="detail-label">📍 Where to Apply</span>
            <p>{item.applyAt}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SmartRecommender({ profile }) {
  const [form, setForm] = useState({
    income: profile?.monthlyIncome || '',
    savings: '',
    pmjdy: profile?.pmjdy || 'no',
    existingLoan: profile?.existingLoan || 'no',
  });
  const [result, setResult]             = useState(null);
  const [activeTab, setActiveTab]       = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [autoSpeak, setAutoSpeak]       = useState(true);

  const calcScore = () => {
    let s = 0;
    const inc = parseFloat(form.income) || 0;
    const sav = parseFloat(form.savings) || 0;
    if (inc > 0 && sav / inc >= 0.2) s += 40;
    if (form.existingLoan === 'no') s += 30;
    if (inc >= 5000) s += 20;
    if (form.pmjdy === 'yes') s += 10;
    return s;
  };

  const handleGenerate = () => {
    const score = calcScore();
    const rec   = getRecommendations(score);
    setResult({ score, ...rec });
    if (autoSpeak) speak(`Your credit score is ${score} out of 100. ${rec.message} You qualify for ${rec.schemes.length} government schemes and ${rec.insurance.length} insurance products.`);
  };

  const scoreColor = result
    ? result.score >= 80 ? '#16A34A' : result.score >= 50 ? '#D97706' : '#DC2626'
    : '#E9D5FF';

  const allItems     = result ? [...result.schemes, ...result.insurance] : [];
  const categories   = ['All', ...new Set(allItems.map(i => i.category))];
  const visibleItems = activeTab === 'schemes' ? result?.schemes
    : activeTab === 'insurance' ? result?.insurance : allItems;
  const filteredItems = categoryFilter === 'All' ? visibleItems
    : visibleItems?.filter(i => i.category === categoryFilter);

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>⭐ Smart Scheme &amp; Insurance Matcher</h1>
            <p>Real government schemes and insurance matched to your financial profile — with official links</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }}/>
            <span className="toggle-slider"></span>
            <span>🔊 Voice</span>
          </label>
        </div>
      </div>

      {/* Input form */}
      <Card icon="📝" title="Your Financial Profile">
        <div className="smart-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Monthly Income (₹)</label>
              <input type="number" value={form.income} onChange={e => setForm({...form, income: e.target.value})} className="form-input" placeholder="e.g. 15000" min="0"/>
            </div>
            <div className="form-group">
              <label className="form-label">Monthly Savings (₹)</label>
              <input type="number" value={form.savings} onChange={e => setForm({...form, savings: e.target.value})} className="form-input" placeholder="e.g. 3000" min="0"/>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">PMJDY Account?</label>
              <div className="radio-group">
                {['yes','no'].map(v => (
                  <label key={v} className={`radio-card ${form.pmjdy === v ? 'selected' : ''}`}>
                    <input type="radio" value={v} checked={form.pmjdy === v} onChange={() => setForm({...form, pmjdy: v})}/>
                    <span>{v === 'yes' ? '✅ Yes' : '❌ No'}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Existing Loan?</label>
              <div className="radio-group">
                {['yes','no'].map(v => (
                  <label key={v} className={`radio-card ${form.existingLoan === v ? 'selected' : ''}`}>
                    <input type="radio" value={v} checked={form.existingLoan === v} onChange={() => setForm({...form, existingLoan: v})}/>
                    <span>{v === 'yes' ? '✅ Yes' : '❌ No'}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button className="btn btn-primary btn-full" onClick={handleGenerate}>
            🔍 Find My Schemes &amp; Insurance
          </button>
        </div>
      </Card>

      {/* Results */}
      {result && (
        <div className="smart-results">
          {/* Score banner */}
          <div className="smart-score-banner">
            <div className="smart-score-left">
              <div className="smart-score-circle" style={{ borderColor: scoreColor }}>
                <span style={{ color: scoreColor }}>{result.score}</span>
                <small>/100</small>
              </div>
              <div>
                <h3>Credit Score: <span style={{ color: scoreColor }}>
                  {result.score >= 80 ? 'Excellent' : result.score >= 50 ? 'Medium' : 'Low'}
                </span></h3>
                <p>{result.message}</p>
              </div>
            </div>
            <div className="smart-score-right">
              <div className="smart-count-badge smart-count-blue">{result.schemes.length} Schemes</div>
              <div className="smart-count-badge smart-count-green">{result.insurance.length} Insurance</div>
              <button className="speak-result-btn" style={{marginTop:0, width:'auto', padding:'6px 12px'}}
                onClick={() => speak(result.message)}>🔊 Hear</button>
            </div>
          </div>

          {/* Score guide */}
          <div className="score-guide-strip">
            {[
              { label:'Low (0–49)', color:'#DC2626', bg:'#FEE2E2' },
              { label:'Medium (50–69)', color:'#D97706', bg:'#FEF3C7' },
              { label:'Good (70–79)', color:'#7C3AED', bg:'#EDE9FE' },
              { label:'Excellent (80+)', color:'#16A34A', bg:'#DCFCE7' },
            ].map(g => (
              <div key={g.label} className="score-guide-item" style={{ background: g.bg, borderColor: g.color, color: g.color }}>
                {g.label}
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="smart-tabs">
            {[['all','📋 All'],['schemes','🏛️ Govt Schemes'],['insurance','🛡️ Insurance & Savings']].map(([v,l]) => (
              <button key={v} className={`smart-tab ${activeTab === v ? 'smart-tab-active' : ''}`} onClick={() => setActiveTab(v)}>{l}</button>
            ))}
          </div>

          {/* Category filter */}
          <div className="smart-cat-filter">
            {categories.map(cat => (
              <button key={cat} className={`smart-cat-chip ${categoryFilter === cat ? 'active' : ''}`} onClick={() => setCategoryFilter(cat)}>{cat}</button>
            ))}
          </div>

          {/* Cards */}
          <div className="smart-cards-grid">
            {filteredItems?.map(item => (
              <SchemeCard key={item.id} item={item} isPriority={result.priority.includes(item.id)}/>
            ))}
            {filteredItems?.length === 0 && (
              <div className="smart-empty"><span>🔍</span><p>No items in this category.</p></div>
            )}
          </div>

          {/* Improve score */}
          {result.score < 80 && (
            <div className="improve-score-banner">
              <h3>📈 Improve Your Score to Unlock More Schemes</h3>
              <div className="improve-score-steps">
                {result.score < 10 && <div className="improve-step">🏦 Open a PMJDY account → <strong>+10 points</strong></div>}
                {(parseFloat(form.savings) / parseFloat(form.income)) < 0.2 && <div className="improve-step">💰 Save 20%+ of income monthly → <strong>+40 points</strong></div>}
                {form.existingLoan === 'yes' && <div className="improve-step">✅ Clear existing loan → <strong>+30 points</strong></div>}
                {parseFloat(form.income) < 5000 && <div className="improve-step">📊 Build stable income ≥₹5,000 → <strong>+20 points</strong></div>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Browse all (before submitting) */}
      {!result && (
        <div className="smart-catalogue">
          <h2 className="section-title">📚 All Schemes &amp; Policies — Browse &amp; Apply</h2>
          <p className="catalogue-sub">Fill your details above to get personalized recommendations, or browse all official schemes below:</p>
          <div className="smart-tabs" style={{marginBottom:16}}>
            {[['all','📋 All'],['schemes','🏛️ Govt Schemes'],['insurance','🛡️ Insurance & Savings']].map(([v,l]) => (
              <button key={v} className={`smart-tab ${activeTab === v ? 'smart-tab-active' : ''}`} onClick={() => setActiveTab(v)}>{l}</button>
            ))}
          </div>
          <div className="smart-cards-grid">
            {(activeTab === 'schemes' ? GOVERNMENT_SCHEMES
              : activeTab === 'insurance' ? INSURANCE_POLICIES
              : [...GOVERNMENT_SCHEMES, ...INSURANCE_POLICIES]).map(item => (
              <SchemeCard key={item.id} item={item} isPriority={false}/>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default SmartRecommender;
