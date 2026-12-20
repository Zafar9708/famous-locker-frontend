const moneyAmount=v=>{if(!Number.isSafeInteger(v))throw Error('Invalid server monetary amount');return v/100;};
const requiredArray=(v)=>{if(!Array.isArray(v))throw Error('Invalid accounting report');return v;};
export function postedAccountingView(report){
 if(report?.currency!=='INR'||report.units!=='paise'||report.scope!=='own business'||report.completeness!=='partial-posted-journal-only')throw Error('Unsupported accounting report');
 const accounts=requiredArray(report.accounts),trial=requiredArray(report.trialBalance),journal=requiredArray(report.journal),bs=report.balanceSheet,cf=report.cashFlow,pl=report.profitLoss;
 if(!bs||!cf||!pl||!report.coverage)throw Error('Incomplete accounting response');
 const balances=new Map();const ledger=journal.flatMap(e=>requiredArray(e.lines).map(l=>{const n=(balances.get(l.account)||0)+l.debit-l.credit;balances.set(l.account,n);return {date:e.effectiveAt,reference:String(e.sourceType)+':'+String(e.sourceId),account:l.account,debit:moneyAmount(l.debit),credit:moneyAmount(l.credit),balance:moneyAmount(n)};}));
 const totals=(section,account,amount)=>({section,account,amount:amount===null?null:moneyAmount(amount)});
 return {statements:{
 'Chart of accounts':accounts.map(a=>({code:a.code,account:a.name,type:a.type,status:'Configured'})),
 'General ledger':ledger,
 'Trial balance':trial.map(a=>({code:a.account,account:a.name,debit:moneyAmount(Math.max(0,a.balance)),credit:moneyAmount(Math.max(0,-a.balance))})),
 'Profit & loss':[...trial.filter(a=>['income','expense'].includes(a.type)).map(a=>totals(a.type,a.name,a.type==='income'?-a.balance:a.balance)),totals('Total','Income',pl.income),totals('Total','Expenses',pl.expenses),totals('Total','Posted net income',pl.net)],
 'Balance sheet':[...requiredArray(bs.assets).map(a=>totals('Asset',a.name,a.balance)),...requiredArray(bs.liabilities).map(a=>totals('Liability',a.name,-a.balance)),...requiredArray(bs.equity).map(a=>totals('Equity',a.name,-a.balance)),totals('Total','Assets',bs.assetTotal),totals('Total','Liabilities',bs.liabilityTotal),totals('Total','Equity',bs.equityTotal),totals('Total','Posted net income',bs.postedNetIncome),totals('Check','Posted equation difference',bs.postedEquationDifference)],
 'Cash flow':[...['operating','unclassified','total'].flatMap(k=>['inflow','outflow','net'].map(n=>totals(k,n,cf[k][n]))),totals('Opening','Recorded opening funding',cf.openingBalance),totals('Closing','Verified closing cash',cf.closingBalance),totals('Investing','Net',cf.investing),totals('Financing','Net',cf.financing)]},coverage:Object.entries(report.coverage).map(([type,v])=>[type,v.sourceCount,v.missing,v.orphan]),limitations:requiredArray(report.limitations),authoritative:false};
}
