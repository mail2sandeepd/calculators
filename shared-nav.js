// shared-nav.js
// Central category taxonomy, navigation data, and shared UI helpers for all calculators.

const calculatorCategories = [
  {
    id: 'wealth',
    label: 'Wealth & Investing',
    description: 'Grow, plan, and track market investments across timelines and goals.'
  },
  {
    id: 'retirement',
    label: 'Retirement & Pension',
    description: 'Build retirement income streams and model sustainable withdrawal strategies.'
  },
  {
    id: 'fixed-income',
    label: 'Fixed Income & Schemes',
    description: 'Safe compounding deposits and government-backed small savings schemes.'
  },
  {
    id: 'loans',
    label: 'Loans & Real Estate',
    description: 'Compare EMIs, prepayment savings, affordability, and housing decisions.'
  },
  {
    id: 'tax',
    label: 'Tax & Salary',
    description: 'India FY 2026–27 income tax, capital gains, and salary take-home planners.'
  },
  {
    id: 'foundations',
    label: 'Protection & Foundations',
    description: 'Core financial resilience tools for reserves, insurance, and net worth.'
  }
];

const sharedCalculators = [
  {
    id: 'wealth',
    label: 'Wealth Projection',
    title: 'SD Wealth Projection',
    category: 'wealth',
    badge: 'Studio',
    href: 'wealth-projection/',
    description: 'Model lumpsum, SIP with step-up, compounding phase, and SWP withdrawals with live charts and downloadable report.',
    keywords: ['wealth', 'projection', 'studio', 'sip', 'lumpsum', 'swp', 'step-up', 'compounding', 'retirement', 'corpus', 'portfolio', 'report'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 17l6-6 4 4 8-8" /><path stroke-linecap="round" stroke-linejoin="round" d="M14 7h7v7" /></svg>`
  },
  {
    id: 'sip',
    label: 'SIP Calculator',
    title: 'SIP Calculator',
    category: 'wealth',
    badge: 'Quick',
    href: 'sip-calculator/',
    description: 'Quickly calculate the future value of monthly SIP investments with annual step-up.',
    keywords: ['sip', 'systematic investment plan', 'monthly', 'mutual fund', 'step-up', 'stepup', 'compounding', 'future value', 'quick'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  },
  {
    id: 'lumpsum',
    label: 'Lumpsum Calculator',
    title: 'Lumpsum Calculator',
    category: 'wealth',
    badge: 'Quick',
    href: 'lumpsum-calculator/',
    description: 'Quickly calculate the future value of a one-time investment over time.',
    keywords: ['lumpsum', 'one-time', 'cagr', 'compounding', 'future value', 'mutual fund', 'investment', 'quick'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>`
  },
  {
    id: 'goal',
    label: 'Goal Based',
    title: 'Goal Based Calculator',
    category: 'wealth',
    href: 'goal-calculator/',
    description: 'Calculate the monthly SIP or lumpsum required to achieve a specific financial goal.',
    keywords: ['goal', 'target', 'corpus', 'sip', 'lumpsum', 'education', 'marriage', 'milestone', 'financial planning'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /></svg>`
  },
  {
    id: 'stock',
    label: 'Stock Average',
    title: 'Stock Average Calculator',
    category: 'wealth',
    href: 'stock-average-calculator/',
    description: 'Compute average price after multiple stock purchases.',
    keywords: ['stock', 'average', 'equity', 'shares', 'buy price', 'cost basis', 'dca', 'trading'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`
  },
  {
    id: 'xirr',
    label: 'XIRR Calculator',
    title: 'XIRR Calculator',
    category: 'wealth',
    href: 'xirr-calculator/',
    description: 'Calculate annualized returns for irregular cash flows.',
    keywords: ['xirr', 'irr', 'annualized return', 'cashflow', 'cash flow', 'portfolio', 'mutual fund', 'returns'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>`
  },
  {
    id: 'cagr',
    label: 'CAGR & Real Return',
    title: 'CAGR & Real Return',
    category: 'wealth',
    href: 'cagr-real-return-calculator/',
    description: 'Compute nominal, post-tax, and inflation-adjusted real CAGR plus Rule of 72 doubling time and forward projections.',
    keywords: ['cagr', 'real return', 'inflation', 'rule of 72', 'doubling time', 'post tax', 'fisher', 'annualized', 'returns'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M6 15l4-4 3 3 5-6" /><circle cx="18" cy="8" r="1.5" fill="currentColor" stroke="none" /></svg>`
  },
  {
    id: 'stp',
    label: 'STP Calculator',
    title: 'STP Calculator',
    category: 'wealth',
    href: 'stp-calculator/',
    description: 'Plan phased Systematic Transfer Plans from liquid/debt funds into equity and compare against lumpsum investing.',
    keywords: ['stp', 'systematic transfer plan', 'liquid to equity', 'debt to equity', 'mutual fund', 'transfer', 'phased investing'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-4-4l4 4-4 4" /><circle cx="5" cy="12" r="2" /></svg>`
  },
  {
    id: 'rebalancer',
    label: 'Portfolio Rebalancer',
    title: 'Portfolio Rebalancer',
    category: 'wealth',
    href: 'portfolio-rebalancer/',
    description: 'Rebalance asset allocation via buy/sell or tax-free cash-flow-only mode with drift alerts and preset templates.',
    keywords: ['rebalance', 'rebalancer', 'asset allocation', 'portfolio', 'drift', 'equity debt gold', 'diversification', 'buy sell'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path stroke-linecap="round" stroke-linejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>`
  },
  {
    id: 'swp',
    label: 'SWP Calculator',
    title: 'SWP Calculator',
    category: 'retirement',
    badge: 'Quick',
    href: 'swp-calculator/',
    description: 'Quickly plan systematic monthly withdrawals from your investment corpus.',
    keywords: ['swp', 'systematic withdrawal plan', 'withdrawal', 'retirement', 'monthly income', 'pension', 'corpus', 'quick'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>`
  },
  {
    id: 'nps',
    label: 'NPS Calculator',
    title: 'NPS Calculator',
    category: 'retirement',
    href: 'nps-calculator/',
    description: 'Estimate your retirement corpus and monthly pension using the National Pension System.',
    keywords: ['nps', 'national pension system', 'pension', 'annuity', 'retirement', 'tier 1', 'tax', '80ccd'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z" /><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4" /></svg>`
  },
  {
    id: 'epfvpf',
    label: 'EPF & Gratuity',
    title: 'EPF, VPF & Gratuity',
    category: 'retirement',
    href: 'epf-vpf-calculator/',
    description: 'Project EPF/VPF corpus with EPS split at 8.25% p.a., ₹2.5L tax threshold, and statutory Gratuity payout with ₹20L exemption.',
    keywords: ['epf', 'vpf', 'pf', 'eps', 'provident fund', 'gratuity', '8.25', 'employee provident fund', 'retirement'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7h-4V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM10 5h4v2h-4V5z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2 13h20" /></svg>`
  },
  {
    id: 'retirementbucket',
    label: '3-Bucket Retirement',
    title: '3-Bucket Retirement',
    category: 'retirement',
    href: 'retirement-bucket-calculator/',
    description: 'Plan retirement withdrawals across Liquid, Debt, and Equity buckets with inflation-adjusted refills.',
    keywords: ['bucket', '3-bucket', 'retirement', 'withdrawal', 'liquid', 'debt', 'equity', 'inflation', 'refill', 'sequence risk'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 17h4v4H4v-4zm6-6h4v10h-4V11zm6-6h4v16h-4V5z" /></svg>`
  },
  {
    id: 'fire',
    label: 'FIRE & Corpus',
    title: 'FIRE & Retirement Corpus',
    category: 'retirement',
    href: 'fire-calculator/',
    description: 'Calculate Lean, Regular, Fat, and Coast FIRE targets with inflation, step-up SIP, and post-retirement drawdown.',
    keywords: ['fire', 'financial independence', 'retire early', 'lean fire', 'fat fire', 'coast fire', 'retirement corpus', 'swr'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /></svg>`
  },
  {
    id: 'ppf',
    label: 'PPF Calculator',
    title: 'PPF Calculator',
    category: 'fixed-income',
    href: 'ppf-calculator/',
    description: 'Model 15-year PPF maturity and 5-year extensions at 7.1% p.a. using India’s monthly lowest-balance rule.',
    keywords: ['ppf', 'public provident fund', 'eee', '7.1', '80c', 'tax free', 'fixed income', 'small savings', 'extension'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>`
  },
  {
    id: 'fdrd',
    label: 'FD & RD',
    title: 'FD & RD Calculator',
    category: 'fixed-income',
    href: 'fd-rd-calculator/',
    description: 'Calculate cumulative or payout FD and quarterly-compounded RD maturity with senior citizen rates and FY 2026–27 TDS alerts.',
    keywords: ['fd', 'rd', 'fixed deposit', 'recurring deposit', 'bank deposit', 'senior citizen', 'tds', 'post tax', 'form 121', 'quarterly compounding'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M4 10l8-6 8 6M5 10v8m4-8v8m6-8v8m4-8v8M3 18h18M2 21h20" /></svg>`
  },
  {
    id: 'ssy',
    label: 'SSY Calculator',
    title: 'SSY Calculator',
    category: 'fixed-income',
    href: 'ssy-calculator/',
    description: 'Plan Sukanya Samriddhi Yojana (8.2% p.a. Q3 FY 2026–27) with 15-year deposits, 21-year maturity, and PPF comparison.',
    keywords: ['ssy', 'sukanya samriddhi', 'girl child', '8.2', 'eee', '80c', 'education', 'marriage', 'small savings', 'post office'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21c4.5-3 7.5-6.5 7.5-10.5a4.5 4.5 0 00-7.5-3.36A4.5 4.5 0 004.5 10.5C4.5 14.5 7.5 18 12 21z" /></svg>`
  },
  {
    id: 'emi',
    label: 'EMI Calculator',
    title: 'EMI Calculator',
    category: 'loans',
    badge: 'Quick',
    href: 'emi-calculator/',
    description: 'Quickly calculate monthly EMI, total interest, and total payment for home, car, or personal loans.',
    keywords: ['emi', 'loan', 'car loan', 'personal loan', 'home loan', 'interest', 'tenure', 'monthly payment', 'quick'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`
  },
  {
    id: 'homeloan',
    label: 'Home Loan',
    title: 'Home Loan Repayment',
    category: 'loans',
    href: 'home-loan-calculator/',
    description: 'Calculate your monthly EMI, total interest payable, and view a full amortization schedule with prepayment options.',
    keywords: ['home loan', 'mortgage', 'repayment', 'prepayment', 'amortization', 'schedule', 'interest savings', 'tenure', 'emi'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6M9 16h4" /></svg>`
  },
  {
    id: 'homeaffordability',
    label: 'Home Affordability',
    title: 'Home Affordability',
    category: 'loans',
    href: 'home-affordability-calculator/',
    description: 'Estimate a responsible home price using your income, existing EMIs, down payment, rate, and tenure.',
    keywords: ['home affordability', 'house', 'real estate', 'budget', 'down payment', 'foir', 'dti', 'income', 'emi'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10l9-7 9 7M5 9v10h14V9M9 19v-6h6v6" /></svg>`
  },
  {
    id: 'rentvsbuy',
    label: 'Rent vs. Buy',
    title: 'Rent vs. Buy Calculator',
    category: 'loans',
    href: 'rent-vs-buy-calculator/',
    description: 'Compare net worth from buying a home versus renting and investing the down payment and monthly savings.',
    keywords: ['rent', 'buy', 'rent vs buy', 'house', 'home', 'property', 'break even', 'opportunity cost', 'real estate'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>`
  },
  {
    id: 'balancetransfer',
    label: 'Balance Transfer',
    title: 'Loan Balance Transfer',
    category: 'loans',
    href: 'loan-balance-transfer-calculator/',
    description: 'Check refinance break-even months and net interest saved after processing, legal, and foreclosure fees.',
    keywords: ['balance transfer', 'refinance', 'switch loan', 'home loan transfer', 'processing fee', 'break even', 'interest rate'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 9h11l-3-3m8 9H9l3 3" /><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v16M20 4v16" /></svg>`
  },
  {
    id: 'debtpayoff',
    label: 'Debt Payoff',
    title: 'Debt Payoff Planner',
    category: 'loans',
    href: 'debt-payoff-calculator/',
    description: 'Compare Snowball vs. Avalanche payoff strategies across multiple loans and credit cards with extra monthly budget.',
    keywords: ['debt payoff', 'snowball', 'avalanche', 'credit card', 'personal loan', 'debt free', 'rollover', 'multiple loans'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h12M4 17h7m7-3l2 2 4-4" /></svg>`
  },
  {
    id: 'incometax',
    label: 'Income Tax',
    title: 'Income Tax (FY 2026–27)',
    category: 'tax',
    href: 'income-tax-calculator/',
    description: 'Compare Old vs. New Tax Regime side by side for FY 2026–27 with slabs, Sec 156/87A rebate, marginal relief, and surcharge.',
    keywords: ['income tax', 'old regime', 'new regime', 'fy 2026-27', 'tax year 2026-27', '87a', '156', 'slabs', '80c', 'surcharge', 'cess', 'salary'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>`
  },
  {
    id: 'capitalgains',
    label: 'Capital Gains Tax',
    title: 'Capital Gains Tax (FY 2026–27)',
    category: 'tax',
    href: 'capital-gains-calculator/',
    description: 'Compute STCG & LTCG for equity, debt funds, gold, crypto, and property with FY 2026–27 CII (384) indexation comparison.',
    keywords: ['capital gains', 'ltcg', 'stcg', 'cii', 'indexation', '384', 'equity tax', 'property tax', 'crypto tax', 'gold tax', 'debt fund'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v17M8 20h8M4 7h16M6 7l-3 6h6L6 7zm12 0l-3 6h6l-3-6z" /></svg>`
  },
  {
    id: 'salaryhra',
    label: 'CTC & HRA',
    title: 'CTC to In-Hand & HRA',
    category: 'tax',
    href: 'salary-hra-calculator/',
    description: 'Break down annual CTC into monthly take-home pay (FY 2026–27 Old vs. New Regime) and calculate metro/non-metro HRA exemption.',
    keywords: ['ctc', 'in hand', 'take home', 'salary', 'hra', 'house rent allowance', 'metro', 'tds', 'payslip', 'pf'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5zm0 0h-4a2 2 0 000 4h4m-4-2h.01" /></svg>`
  },
  {
    id: 'emergencyfund',
    label: 'Emergency Fund',
    title: 'Emergency Fund Calculator',
    category: 'foundations',
    href: 'emergency-fund-calculator/',
    description: 'Size your liquid emergency runway by household risk profile with a 3-tier parking split and build-up timeline.',
    keywords: ['emergency fund', 'contingency', 'liquid', 'rainy day', 'runway', 'sweep fd', 'safety net', 'savings'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path stroke-linecap="round" stroke-linejoin="round" d="M5.64 5.64l3.53 3.53M14.83 14.83l3.53 3.53M18.36 5.64l-3.53 3.53M9.17 14.83l-3.53 3.53" /></svg>`
  },
  {
    id: 'terminsurance',
    label: 'Term Life Cover',
    title: 'Term Life Cover',
    category: 'foundations',
    href: 'term-insurance-calculator/',
    description: 'Estimate the right term insurance cover using family living needs, liabilities, goals, existing assets, and HLV benchmarks.',
    keywords: ['term insurance', 'life cover', 'hlv', 'human life value', 'insurance', 'protection', 'dependents', 'cover'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v5c0 4.8-3.1 8.4-7 10-3.9-1.6-7-5.2-7-10V6l7-3z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 15.2s-3.2-2-3.2-4.1a1.9 1.9 0 013.2-1.35A1.9 1.9 0 0115.2 11.1c0 2.1-3.2 4.1-3.2 4.1z" /></svg>`
  },
  {
    id: 'networth',
    label: 'Net Worth & Inflation',
    title: 'Net Worth & Inflation',
    category: 'foundations',
    href: 'net-worth-inflation-calculator/',
    description: 'Track assets, liabilities, and liquid net worth alongside inflation erosion and purchasing power over time.',
    keywords: ['net worth', 'assets', 'liabilities', 'balance sheet', 'inflation', 'purchasing power', 'cpi', 'wealth tracker'],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>`
  }
];

function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value) {
  return escapeHTML(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getPopulatedCalculatorCategories() {
  return calculatorCategories
    .map(cat => ({
      ...cat,
      items: sharedCalculators.filter(calc => calc.category === cat.id)
    }))
    .filter(cat => cat.items.length > 0);
}

function buildSearchText(calc, categoryLabel) {
  const parts = [
    calc.label,
    calc.title || '',
    categoryLabel || '',
    calc.description || '',
    calc.badge || '',
    ...(Array.isArray(calc.keywords) ? calc.keywords : [])
  ];
  return parts.join(' ').toLowerCase();
}

function matchesSearchTokens(haystack, query) {
  const tokens = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  return tokens.every(token => haystack.includes(token));
}

function getChevronSVG() {
  return `<svg class="sidebar-group-chevron" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6" /></svg>`;
}

function getHomeIconSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`;
}

function getSidebarSearchHTML() {
  return `<div class="sidebar-search-wrap"><input type="search" class="sidebar-search" placeholder="Search calculators..." aria-label="Search calculators" autocomplete="off" /></div>`;
}

/**
 * Builds the grouped navigation HTML (without container wrappers).
 */
function getSharedNavHTML(activeId, rootPath = '') {
  const safeRoot = rootPath || '';
  const groups = getPopulatedCalculatorCategories();
  const activeGroup = groups.find(group => group.items.some(calc => calc.id === activeId));
  const defaultOpenId = activeGroup ? activeGroup.id : (groups[0] ? groups[0].id : null);

  let html = '';
  groups.forEach(group => {
    const isOpen = group.id === defaultOpenId;
    html += `<div class="sidebar-group${isOpen ? ' open' : ''}" data-category="${escapeAttr(group.id)}">`;
    html += `<button type="button" class="sidebar-group-toggle" aria-expanded="${isOpen ? 'true' : 'false'}">`;
    html += `<span class="sidebar-group-title">${escapeHTML(group.label)}</span>`;
    html += `<span class="sidebar-group-count">${group.items.length}</span>`;
    html += getChevronSVG();
    html += `</button>`;
    html += `<div class="sidebar-group-items">`;
    group.items.forEach(calc => {
      const activeClass = calc.id === activeId ? 'active' : '';
      const searchText = escapeAttr(buildSearchText(calc, group.label));
      const badgeHTML = calc.badge
        ? `<span class="sidebar-badge">${escapeHTML(calc.badge)}</span>`
        : '';
      html += `<a href="${escapeAttr(safeRoot + calc.href)}" class="sidebar-link ${activeClass}" data-testid="sidebar-${escapeAttr(calc.id)}" data-search="${searchText}"><span class="sidebar-icon">${calc.icon}</span><span class="sidebar-label">${escapeHTML(calc.label)}</span>${badgeHTML}</a>`;
    });
    html += `</div></div>`;
  });

  html += `<div class="sidebar-empty" hidden>No calculators match your search.</div>`;
  return html;
}

/**
 * Wires accordion toggling and live search filtering within a sidebar or drawer container.
 */
function bindSidebarInteractions(container) {
  if (!container) return;

  const groups = [...container.querySelectorAll('.sidebar-group')];
  const searchInput = container.querySelector('.sidebar-search');
  const emptyNotice = container.querySelector('.sidebar-empty');

  const savedOpenState = new Map();
  groups.forEach(group => {
    savedOpenState.set(group.dataset.category, group.classList.contains('open'));
  });

  const setGroupOpen = (group, isOpen) => {
    group.classList.toggle('open', isOpen);
    const toggle = group.querySelector('.sidebar-group-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  groups.forEach(group => {
    const toggle = group.querySelector('.sidebar-group-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const nextOpen = !group.classList.contains('open');
      setGroupOpen(group, nextOpen);
      if (!searchInput || !searchInput.value.trim()) {
        savedOpenState.set(group.dataset.category, nextOpen);
      }
    });
  });

  if (searchInput) {
    const applyFilter = () => {
      const query = searchInput.value.trim();
      const isSearching = query.length > 0;
      let totalMatches = 0;

      groups.forEach(group => {
        const links = [...group.querySelectorAll('.sidebar-link')];
        let groupMatches = 0;

        links.forEach(link => {
          const haystack = (link.dataset.search || link.textContent || '').toLowerCase();
          const matched = !isSearching || matchesSearchTokens(haystack, query);
          link.hidden = !matched;
          if (matched) groupMatches += 1;
        });

        totalMatches += groupMatches;
        const countEl = group.querySelector('.sidebar-group-count');
        if (countEl) countEl.textContent = String(isSearching ? groupMatches : links.length);

        if (isSearching) {
          group.hidden = groupMatches === 0;
          if (groupMatches > 0) setGroupOpen(group, true);
        } else {
          group.hidden = false;
          setGroupOpen(group, Boolean(savedOpenState.get(group.dataset.category)));
        }
      });

      if (emptyNotice) {
        emptyNotice.hidden = !(isSearching && totalMatches === 0);
      }
    };

    searchInput.addEventListener('input', applyFilter);
    searchInput.addEventListener('search', applyFilter);
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        applyFilter();
      }
    });
  }
}

/**
 * Injects the shared sidebar into the element with id "shared-sidebar".
 */
function injectSharedSidebar(activeId, rootPath = '') {
  const container = document.getElementById('shared-sidebar');
  if (!container) return;

  const safeRoot = rootPath || '';
  let html = getSidebarSearchHTML();
  html += '<nav class="sidebar-nav">';
  html += `<a href="${escapeAttr(safeRoot)}" class="sidebar-link sidebar-home" data-testid="sidebar-home"><span class="sidebar-icon">${getHomeIconSVG()}</span><span class="sidebar-label">Home</span></a>`;
  html += getSharedNavHTML(activeId, safeRoot);
  html += '</nav>';
  container.innerHTML = html;
  bindSidebarInteractions(container);
}

/**
 * Injects the shared navigation into a mobile drawer element.
 * Includes a close button and keeps #drawerCloseBtn compatibility.
 */
function injectMobileDrawer(activeId, rootPath = '') {
  const drawer = document.getElementById('mobileDrawer');
  if (!drawer) return;

  const safeRoot = rootPath || '';
  let html = `
    <button class="drawer-close" id="drawerCloseBtn" aria-label="Close navigation menu">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    </button>
  `;
  html += getSidebarSearchHTML();
  html += '<nav class="sidebar-nav">';
  html += `<a href="${escapeAttr(safeRoot)}" class="sidebar-link sidebar-home" data-testid="drawer-home"><span class="sidebar-icon">${getHomeIconSVG()}</span><span class="sidebar-label">Home</span></a>`;
  html += getSharedNavHTML(activeId, safeRoot);
  html += '</nav>';
  drawer.innerHTML = html;

  const closeBtn = drawer.querySelector('#drawerCloseBtn');
  if (closeBtn && closeBtn.dataset.closeBound !== 'true') {
    closeBtn.dataset.closeBound = 'true';
    closeBtn.addEventListener('click', () => toggleMobileDrawer(true));
  }

  bindSidebarInteractions(drawer);
}

/**
 * Renders and wires the grouped, searchable calculator catalog on the home page.
 */
function injectHomeCatalog(options = {}) {
  const {
    catalogId = 'calculatorCatalog',
    filtersId = 'categoryFilters',
    searchId = 'catalogSearch',
    countId = 'catalogCount',
    clearId = 'catalogSearchClear',
    rootPath = './'
  } = options;

  const catalogEl = document.getElementById(catalogId);
  if (!catalogEl) return;

  const filtersEl = document.getElementById(filtersId);
  const searchEl = document.getElementById(searchId);
  const countEl = document.getElementById(countId);
  const clearEl = document.getElementById(clearId);
  const safeRoot = rootPath || './';
  const populatedCategories = getPopulatedCalculatorCategories();
  const totalCount = sharedCalculators.length;

  let activeCategory = 'all';
  let searchQuery = searchEl ? searchEl.value : '';

  const renderFilters = () => {
    if (!filtersEl) return;
    const pills = [
      { id: 'all', label: 'All', count: totalCount },
      ...populatedCategories.map(cat => ({ id: cat.id, label: cat.label, count: cat.items.length }))
    ];

    filtersEl.innerHTML = pills.map(pill => {
      const isActive = pill.id === activeCategory;
      return `<button type="button" class="category-pill${isActive ? ' active' : ''}" data-category="${escapeAttr(pill.id)}" aria-pressed="${isActive ? 'true' : 'false'}">${escapeHTML(pill.label)} <span class="category-pill-count">${pill.count}</span></button>`;
    }).join('');
  };

  const renderCard = (calc) => {
    const badgeHTML = calc.badge
      ? `<span class="card-badge badge-${escapeAttr(calc.badge.toLowerCase())}">${escapeHTML(calc.badge)}</span>`
      : '';
    return `
      <div class="calc-card" data-calculator-id="${escapeAttr(calc.id)}" data-category="${escapeAttr(calc.category)}">
        <div class="calc-card-top">
          <div class="calc-card-icon">${calc.icon}</div>
          ${badgeHTML}
        </div>
        <h2>${escapeHTML(calc.title || calc.label)}</h2>
        <p>${escapeHTML(calc.description)}</p>
        <a href="${escapeAttr(safeRoot + calc.href)}">Open Calculator</a>
      </div>
    `;
  };

  const renderCatalog = () => {
    const trimmedQuery = searchQuery.trim();
    const sections = populatedCategories
      .filter(cat => activeCategory === 'all' || cat.id === activeCategory)
      .map(cat => ({
        ...cat,
        visibleItems: cat.items.filter(calc => matchesSearchTokens(buildSearchText(calc, cat.label), trimmedQuery))
      }))
      .filter(cat => cat.visibleItems.length > 0);

    const visibleCount = sections.reduce((sum, cat) => sum + cat.visibleItems.length, 0);

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${totalCount} calculator${totalCount === 1 ? '' : 's'}`;
    }

    if (clearEl) {
      clearEl.hidden = trimmedQuery.length === 0;
    }

    if (visibleCount === 0) {
      catalogEl.innerHTML = `
        <div class="catalog-empty">
          <p>No calculators match your current search or category filter.</p>
          <button type="button" class="btn btn-outline catalog-empty-btn">Reset Filters</button>
        </div>
      `;
      const resetBtn = catalogEl.querySelector('.catalog-empty-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          searchQuery = '';
          if (searchEl) searchEl.value = '';
          renderFilters();
          renderCatalog();
          if (searchEl) searchEl.focus();
        });
      }
      return;
    }

    catalogEl.innerHTML = sections.map(cat => `
      <section class="category-section" data-category="${escapeAttr(cat.id)}">
        <div class="category-section-header">
          <div class="category-section-title-row">
            <h2 class="category-section-title">${escapeHTML(cat.label)}</h2>
            <span class="category-section-meta">${cat.visibleItems.length} ${cat.visibleItems.length === 1 ? 'tool' : 'tools'}</span>
          </div>
          <p class="category-section-desc">${escapeHTML(cat.description)}</p>
        </div>
        <div class="card-grid">
          ${cat.visibleItems.map(renderCard).join('')}
        </div>
      </section>
    `).join('');
  };

  if (filtersEl && filtersEl.dataset.catalogBound !== 'true') {
    filtersEl.dataset.catalogBound = 'true';
    filtersEl.addEventListener('click', (event) => {
      const pill = event.target.closest('.category-pill');
      if (!pill || !filtersEl.contains(pill)) return;
      activeCategory = pill.dataset.category || 'all';
      renderFilters();
      renderCatalog();
    });
  }

  if (searchEl && searchEl.dataset.catalogBound !== 'true') {
    searchEl.dataset.catalogBound = 'true';
    const handleSearch = () => {
      searchQuery = searchEl.value;
      renderCatalog();
    };
    searchEl.addEventListener('input', handleSearch);
    searchEl.addEventListener('search', handleSearch);
    searchEl.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && searchEl.value) {
        searchEl.value = '';
        searchQuery = '';
        renderCatalog();
      }
    });
  }

  if (clearEl && clearEl.dataset.catalogBound !== 'true') {
    clearEl.dataset.catalogBound = 'true';
    clearEl.addEventListener('click', () => {
      searchQuery = '';
      if (searchEl) {
        searchEl.value = '';
        searchEl.focus();
      }
      renderCatalog();
    });
  }

  renderFilters();
  renderCatalog();
}

/**
 * Toggles the mobile drawer open/closed.
 */
function toggleMobileDrawer(forceClose = false) {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  if (forceClose) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  } else {
    drawer.classList.toggle('open');
    overlay.classList.toggle('open');
  }
}

/**
 * Displays the current local system time in the shared header.
 */
function initSharedClock() {
  const clock = document.getElementById('systemTime');
  if (!clock) return;

  const updateClock = () => {
    clock.textContent = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'medium'
    }).format(new Date());
  };

  updateClock();
  window.setInterval(updateClock, 1000);
  initAmountWords();
  initSharedSliders();
}

function initSharedSliders() {
  const sliders = [...document.querySelectorAll('input[type="range"]')];
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    if (slider.dataset.sharedSliderReady === 'true') return;
    slider.dataset.sharedSliderReady = 'true';
  });
}

function formatIndianAmountWords(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '';
  const absolute = Math.abs(amount);
  if (absolute >= 10000000) return `${(amount / 10000000).toFixed(2)} Cr`;
  if (absolute >= 100000) return `${(amount / 100000).toFixed(2)} Lakh`;
  if (absolute >= 1000) return `${(amount / 1000).toFixed(2)} K`;
  return amount.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function addAmountWords(input) {
  if (input.dataset.amountWordsReady === 'true') return;
  const field = input.closest('.field, .param-row') || input.parentElement;
  if (!field) return;

  const hasCustomCompactValue = field.querySelector('.compact, .param-compact');
  if (hasCustomCompactValue) return;

  const idText = `${input.id || ''} ${input.name || ''}`.toLowerCase();
  const skipPattern = /(birth.*year|year|age|rate|percent|return|step[- ]?up|stepup|stop|duration|tenure|horizon|annuity.*percent|expected.*return|withdrawal.*start|loan.*tenure|interest.*rate)/i;
  if (skipPattern.test(idText)) return;

  const amountPattern = /(amount|investment|invest|contribution|savings|lumpsum|prepayment|cashflow|price|cost|principal|sip|monthly.*(sip|invest|contribution)|existing.*(nps|savings)|current.*(expense|savings)|loan.*amount|purchase.*price)/i;
  if (!amountPattern.test(idText)) return;

  const words = document.createElement('div');
  words.className = 'amount-words';
  input.dataset.amountWordsReady = 'true';
  field.appendChild(words);

  const update = () => {
    words.textContent = formatIndianAmountWords(input.value);
  };
  input.addEventListener('input', update);
  update();
}

function initAmountWords() {
  if (document.getElementById('root')) return;
  if (document.querySelector('.compact, .param-compact')) return;

  document.querySelectorAll('input[type="number"]').forEach(input => {
    const idText = `${input.id || ''} ${input.name || ''}`.toLowerCase();
    const skipPattern = /(birth.*year|year|age|rate|percent|return|step[- ]?up|stepup|stop|duration|tenure|horizon|annuity.*percent|expected.*return|withdrawal.*start|loan.*tenure|interest.*rate)/i;
    if (skipPattern.test(idText)) return;

    const amountPattern = /(amount|investment|invest|contribution|savings|lumpsum|prepayment|cashflow|price|cost|principal|sip|monthly.*(sip|invest|contribution)|existing.*(nps|savings)|current.*(expense|savings)|loan.*amount|purchase.*price)/i;
    if (amountPattern.test(idText)) addAmountWords(input);
  });
}
