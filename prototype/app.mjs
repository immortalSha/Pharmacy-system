import { DEMO_DATE, batches as fixture, suppliers } from './data.mjs';
import { batchBlock, cartIssues, alternateBatch, checkout, inventoryAlerts, supplierStatement } from './domain.mjs';

let batches = fixture.map(batch => ({...batch}));
let cart = [{id:'LOT-A01',quantity:1},{id:'LOT-D01',quantity:1}];
let view = 'pos', filter = 'all', search = '', supplierId = suppliers[0].id;
const tasks = new Set();
const root = document.querySelector('#view');
const feedback = document.querySelector('#feedback');
const money = paise => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(paise/100);
const get = id => batches.find(b => b.id===id);
const label = (text, type='') => '<span class="badge '+type+'">'+text+'</span>';
const btn = (text, action, id='', cls='', disabled=false) => '<button type="button" class="btn '+cls+'" data-action="'+action+'" data-id="'+id+'"'+(disabled?' disabled':'')+'>'+text+'</button>';
const metric = (name,value,detail='',cls='') => '<div class="metric"><span class="metric-label">'+name+'</span><strong class="metric-number '+cls+'">'+value+'</strong><span class="muted">'+detail+'</span></div>';
const header = (title,description) => '<div class="heading"><h1 tabindex="-1">'+title+'</h1><p class="muted">'+description+'</p></div>';
function announce(message='', error=false) { feedback.textContent=message; feedback.hidden=!message; feedback.classList.toggle('error',error); }
function focusAfter(action,id) {
  const matching = [...root.querySelectorAll('button[data-action]')].find(el => el.dataset.action===action && el.dataset.id===id && !el.disabled);
  (matching || root.querySelector('h1'))?.focus({preventScroll:true});
}
function catalog() {
  const list = batches.filter(b => (b.name+' '+b.sku+' '+b.id).toLowerCase().includes(search.toLowerCase()));
  return list.length ? list.map(b => {
    const reason = batchBlock(b,DEMO_DATE);
    return '<article class="list-item"><div class="item-info"><h3>'+b.name+'</h3><p class="muted">'+b.id+' · Expires '+b.expiry+'</p><div class="subline">'+label(reason||'Eligible',reason?'danger':'ok')+'<span class="muted">'+b.stock+' in stock · '+money(b.pricePaise)+'</span></div></div>'+btn(reason?'Review batch':'Add to cart','add',b.id)+'</article>';
  }).join('') : '<p class="empty">No matching products or batches.</p>';
}
function renderPOS() {
  const issues = cartIssues(cart,batches,DEMO_DATE);
  const total = cart.reduce((sum,line)=>sum+get(line.id).pricePaise*line.quantity,0);
  const items = cart.map(line => {
    const b = get(line.id), reason = issues.find(x=>x.id===line.id)?.reason;
    const alternative = reason && alternateBatch(b,batches,DEMO_DATE,line.quantity,cart);
    return '<article class="cart-line '+(reason?'blocked':'')+'"><div class="cart-main"><div class="item-info"><h3>'+b.name+'</h3><p class="muted">'+b.id+' · '+b.expiry+'</p></div><span class="price">'+money(b.pricePaise*line.quantity)+'</span></div>'+
      (reason?'<p class="line-warning">⛔ '+reason+' — checkout blocked.</p>':'')+
      '<div class="actions"><div class="quantity">'+btn('−','minus',b.id,'',line.quantity<=1)+'<strong>'+line.quantity+'</strong>'+btn('+','plus',b.id,'',!!reason||line.quantity>=b.stock)+'</div>'+btn('Remove','remove',b.id,'text danger')+(alternative?btn('Swap to '+alternative.id,'swap',b.id,'primary'):'')+'</div></article>';
  }).join('');
  root.innerHTML = header('Point of sale','Review exact batches before completing the example checkout.')+
    '<div class="metrics">'+metric('Cart units',cart.reduce((sum,l)=>sum+l.quantity,0),'Across '+cart.length+' batches')+metric('Blocked lines',issues.length,'Checkout requires resolution',issues.length?'danger':'')+metric('Cart total',money(total),'Includes blocked items')+'</div>'+
    '<div class="pos-grid"><section class="panel"><div class="panel-head"><h2>Product catalog</h2><span class="muted">'+batches.length+' batches</span></div><label class="search">Find product or batch<input id="catalog-search" type="search" placeholder="Search SKU or batch ID" autocomplete="off"></label><div class="list" id="catalog">'+catalog()+'</div></section>'+
    '<section class="panel"><div class="panel-head"><h2>Sale cart</h2>'+label(issues.length?'Action required':'Eligible',issues.length?'danger':'ok')+'</div>'+
    (items||'<p class="empty">Cart is empty. Add a product to start a sale.</p>')+
    '<div class="cart-summary"><div class="total"><span>Cart total</span><span>'+money(total)+'</span></div>'+
    (issues.length?'<p class="line-warning">Remove or swap all blocked lines before checkout.</p>':'<p class="muted">Demo checkout updates only the in-memory sample inventory.</p>')+
    btn('Complete demo sale','checkout','','primary full',!cart.length||issues.length>0)+'</div></section></div>';
  const input = document.querySelector('#catalog-search'); input.value=search;
  input.addEventListener('input', () => { search=input.value; document.querySelector('#catalog').innerHTML=catalog(); });
  // Give compact quantity controls explicit accessible names.
  root.querySelectorAll('[data-action="minus"],[data-action="plus"]').forEach(el=>el.setAttribute('aria-label',(el.dataset.action==='plus'?'Increase':'Decrease')+' quantity for '+el.dataset.id));
}
function renderAlerts() {
  const alerts = inventoryAlerts(batches,DEMO_DATE);
  const severities = ['Act today','This week','Monitor'];
  const rows=alerts.filter(a=>filter==='all'||String(a.severity)===filter);
  root.innerHTML=header('Inventory alerts','Prioritized by risk, with a clear next action for each batch.')+
    '<div class="metrics">'+severities.map((name,i)=>metric(name,alerts.filter(a=>a.severity===i).length,'Open alerts',i===0?'danger':'')).join('')+'</div>'+
    '<section class="panel"><div class="panel-head"><h2>Alert queue</h2><div class="alert-filters">'+['All','Act today','This week','Monitor'].map((name,i)=>btn(name,'filter',i===0?'all':String(i-1),'filter '+(filter===(i===0?'all':String(i-1))?'selected':''))).join('')+'</div></div>'+
    (rows.length?rows.map(a=>'<article class="alert"><div class="item-info"><div class="actions">'+label(severities[a.severity],a.severity===0?'danger':a.severity===1?'warning':'')+label(a.title)+'</div><h3>'+a.batch.name+' · '+a.batch.id+'</h3><p class="muted">'+a.detail+' · '+a.batch.expiry+'</p>'+(tasks.has(a.id)?'<p class="muted">Draft task exists; the underlying alert remains open.</p>':'')+'</div>'+btn(tasks.has(a.id)?'Task drafted':a.action,'task',a.id,'',tasks.has(a.id))+'</article>').join(''):'<p class="empty">No alerts in this category.</p>')+
    '<div class="task-note">'+tasks.size+' example remediation task(s) drafted in this session. Drafting never changes stock or resolves an alert.</div></section>';
  root.querySelectorAll('[data-action="filter"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===filter)));
}
function renderSuppliers() {
  const supplier=suppliers.find(s=>s.id===supplierId), statement=supplierStatement(supplier,DEMO_DATE);
  const names=['Current','1–30 days','31–60 days','61+ days'], colors=['#0f6e63','#c88c36','#b3261e','#7f1d1d'];
  root.innerHTML=header('Supplier ledger','See outstanding invoices and aging for the selected fictional supplier.')+
    '<div class="metrics print-hide">'+metric('Outstanding balance',money(statement.total),'All open invoice amounts')+metric('Overdue',money(statement.total-statement.aging[0]),'Excludes current amounts')+metric('Invoices',statement.rows.length,'Sample ledger entries')+'</div>'+
    '<section class="panel"><div class="panel-head"><div><h2>Supplier statement</h2><p class="muted">As of '+DEMO_DATE+'</p></div>'+btn('Print demo statement','print','','primary')+'</div>'+
    '<div class="panel-body"><label class="supplier-select">Supplier<select id="supplier">'+suppliers.map(s=>'<option value="'+s.id+'" '+(s.id===supplierId?'selected':'')+'>'+s.name+'</option>').join('')+'</select></label><div class="print-only"><strong>'+supplier.name+'</strong><p>Illustrative only — not a financial document.</p></div><div class="aging-track" aria-hidden="true">'+statement.aging.map((n,i)=>'<span style="width:'+(statement.total?n/statement.total*100:0)+'%;background:'+colors[i]+'"></span>').join('')+'</div><div class="aging">'+statement.aging.map((n,i)=>'<div><span class="muted">'+names[i]+'</span><strong>'+money(n)+'</strong></div>').join('')+'</div></div>'+
    '<div class="table-wrap" tabindex="0" role="region" aria-label="Supplier invoice statement"><table><thead><tr><th scope="col">Invoice</th><th scope="col">Due date</th><th scope="col" class="amount">Invoiced</th><th scope="col" class="amount">Paid</th><th scope="col" class="amount">Outstanding</th><th scope="col">Aging</th></tr></thead><tbody>'+statement.rows.map(r=>'<tr><td>'+r.id+'</td><td>'+r.due+'</td><td class="amount">'+money(r.amountPaise)+'</td><td class="amount">'+money(r.paidPaise)+'</td><td class="amount">'+money(r.outstanding)+'</td><td>'+label(names[r.band],r.band>1?'danger':r.band===1?'warning':'ok')+'</td></tr>').join('')+'</tbody><tfoot><tr><td colspan="4">Total outstanding</td><td class="amount">'+money(statement.total)+'</td><td></td></tr></tfoot></table></div></section><p class="muted" style="margin-top:12px">Fictional statement for design validation only. No payments, GST calculations or accounting integrations.</p>';
  document.querySelector('#supplier').addEventListener('change',e=>{supplierId=e.target.value;announce('Supplier statement updated.');renderSuppliers();document.querySelector('#supplier').focus();});
}
function render() { if(view==='pos')renderPOS();else if(view==='alerts')renderAlerts();else renderSuppliers(); }
document.querySelector('nav').addEventListener('click',e=>{
  const button=e.target.closest('[data-view]');if(!button)return;
  view=button.dataset.view;
  document.querySelectorAll('[data-view]').forEach(el=>{el.classList.toggle('active',el===button);if(el===button)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  announce(); render(); root.querySelector('h1').focus({preventScroll:true});
});
root.addEventListener('click',e=>{
  const button=e.target.closest('button[data-action]'); if(!button||button.disabled)return;
  const {action,id}=button.dataset;
  const line=cart.find(l=>l.id===id), b=get(id);
  switch(action){
    case 'add': {
      if(!b)return;
      const reason=batchBlock(b,DEMO_DATE,(line?.quantity||0)+1);
      if(reason&&line){announce(reason+' — review the existing cart line.',true);return;}
      if(line)line.quantity++;else cart.push({id,quantity:1});
      announce(reason?reason+' — resolve this line to continue.':'Batch added to cart.',!!reason);break;
    }
    case 'minus': if(line&&line.quantity>1)line.quantity--;break;
    case 'plus': if(line&&!batchBlock(b,DEMO_DATE,line.quantity+1))line.quantity++;break;
    case 'remove': cart=cart.filter(l=>l.id!==id);announce('Batch removed from cart.');break;
    case 'swap': {
      const replacement=line&&alternateBatch(b,batches,DEMO_DATE,line.quantity,cart);
      if(!replacement){announce('No eligible alternative is available.',true);return;}
      const existing=cart.find(l=>l.id===replacement.id);
      if(existing){existing.quantity+=line.quantity;cart=cart.filter(l=>l.id!==id);}else line.id=replacement.id;
      announce('Swapped '+id+' to eligible batch '+replacement.id+'.');break;
    }
    case 'checkout': {
      const result=checkout(cart,batches,DEMO_DATE);
      if(!result.ok){announce(result.reason,true);return;}
      batches=result.batches;cart=[];announce('Demo sale completed: '+money(result.totalPaise)+'. Sample stock updated.');break;
    }
    case 'filter': filter=id;announce();break;
    case 'task': if(inventoryAlerts(batches,DEMO_DATE).some(a=>a.id===id)){tasks.add(id);announce('Remediation task drafted. Alert remains open.');}break;
    case 'print': window.print();return;
    default:return;
  }
  render();focusAfter(action,id);
});
render();
