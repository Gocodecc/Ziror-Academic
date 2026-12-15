(()=>{
const $=d3.select, p=window.profileData, name=p.name.trim()||'Ziror'
document.title=document.title.replace(/^Ziror/,name)
$('.brand').node().lastChild.nodeValue=name
$('footer').node().firstChild.nodeValue=name
if(!$('.academic').empty()){
 $('.person h1').text(name)
 $('.role').text(p.position).attr('hidden',p.position?null:true)
 $('#bio').text(p.bio)
 const portrait=$('.portrait').text(Array.from(name)[0].toUpperCase())
 if(p.avatar)portrait.append('img').attr('alt','').on('error',function(){this.remove()}).attr('src',p.avatar)
 const facts=[
  ['Department',p.department,'M3 4h7q2 0 2 2 0-2 2-2h7v15h-7q-2 0-2 2 0-2-2-2H3ZM12 6v15'],
  ['Institution',p.university,'M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20'],
  ['Location',p.location,'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
  ['Email',p.email,'M2 5h20v14H2ZM2 6l10 8 10-8']
 ].filter(d=>d[1]?.trim())
 const fact=$('.facts').selectAll('div').data(facts).join('div')
 fact.append('svg').attr('viewBox','0 0 24 24').attr('aria-hidden',true).append('path').attr('d',d=>d[2])
 fact.each(function([label,v]){const mail=label==='Email'&&!v.endsWith('@example.edu');$(this).append(mail?'a':'span').attr('href',mail?'mailto:'+v:null).attr('title',label).text(v)})
 $('.interests ul').selectAll('li').data(p.interests.filter(Boolean)).join('li').text(d=>d)
 if(!$(".interests li").size())$('.interests').remove()
 const topics=[
 ['All work','What do you work on?','Systems whose output can be checked: retrieval agents that declare what they could not satisfy, reasoning traces that are re-executed before they are trusted, and routers that report what each model actually delivered.'],
 ['Retrieval','Can a retrieval system say what it could not satisfy?','Ranking returns k items whether or not they meet the request. Both of these submissions replace that with something a reader can audit: a certificate per constraint, and retrieval history that limits how a claim becomes established.'],
 ['Reasoning','Did the reasoning produce the answer?','A correct answer does not prove the steps behind it. TRACE makes each step an executable typed transition and re-runs the program on counterfactual graphs to check the answer still follows.'],
 ['Software','Where do implicit assumptions break integration?','Most integration failures are not merge conflicts. ADGAlign models requirements, code, tests and CI outcomes as one dependency graph, so a violated interface contract is a violated edge.'],
 ['Routing','Which model should answer, and at what cost?','A routing decision is only as good as the evidence behind it. Model Metropolis keeps a live record of what each model has delivered at each difficulty, then trades cost against that measure.'],
 ['Multimodal','What is missing when a view is missing?','A missing view interrupts a reasoning chain rather than only weakening a representation. Latent view completion locates the break and retrieves a fragment to repair it.']]
 const records=[
 {path:'writing/core.html',essay:true,figure:'assets/figures/core.png',title:'The list is not an answer',summary:'A retrieval agent returns a certificate per constraint, a priced concession, or an abstention — never a silent top-5 list.',topics:[1],more:'CORE reads a request as a contract of constraints (temporal, source and qualifier obligations) plus a bounded effort budget. On the TREC Clinical Trials corpus it keeps refusal precision above 99%, while undeclared violations fall from 0.788 for the strongest baseline to 0.000.',links:[]},
 {path:'writing/trace.html',essay:true,figure:'assets/figures/trace.png',title:'Every step has to be executable',summary:'Every reasoning step is an executable typed state transition, audited by re-running the program on counterfactual graphs.',topics:[2],more:'An 8B model reaches 87.8% on TRACE-BENCH — 32.8 points above chain-of-thought — with fewer than 3% of its correct answers being spuriously correct.',links:[]},
 {path:'papers.html#adgalign',figure:'assets/figures/adgalign.png',title:'Detecting implicit assumption mismatches',summary:'Requirements, code, tests and CI outcomes modelled as one dependency graph, so a violated interface contract becomes a violated edge.',topics:[3],more:'ADGRecover mines the graph from six public benchmarks and ADGLocalise routes a code model to the edges that actually conflict: +4.9 to +11.5 points over the strongest baseline, reading an order of magnitude fewer candidate files.',links:[]},
 {path:'papers.html#metropolis',figure:'assets/figures/metropolis.png',title:'Model Metropolis: difficulty-aware routing',summary:'A live twin of what each model has actually delivered per difficulty, feeding a contextual-bandit router.',topics:[4],more:'On a 30-model production gateway, hard-query delivery rises from 73% to 91% and expert from 69% to 85%, at 0.44× the cost of always calling the strongest model.',links:[]},
 {path:'writing/latent-view.html',figure:'assets/figures/latent.png',title:'Repair the chain, not the encoder',summary:'A missing view breaks a reasoning chain rather than only weakening a representation: locate the break, retrieve a fragment, gate it back in.',topics:[5],more:'A lightweight prompted-gated completion module leaves the backbone untouched and injects a minimal residual at the layer where the mechanism is under-specified.',links:[]}]
 const tabs=$('#topics').selectAll('button').data(topics).join('button').text(d=>d[0]).on('click',(_,d)=>render(topics.indexOf(d)))
 const shortMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 function reveal(sel){if(!shortMotion)sel.interrupt().style('opacity',.35).transition().duration(220).style('opacity',1)}
 function render(i){
  tabs.attr('aria-pressed',t=>t===topics[i])
  const story=$('#story').selectAll('article').data([topics[i]],d=>d[0]).join('article')
  story.html('').append('h3').text(d=>d[1]);story.append('p').text(d=>d[2]);reveal(story)
  for(const [id,items] of [['#projects',records.filter(d=>!d.essay||d.research)],['#essays',records.filter(d=>d.essay)]]){
   const data=items.filter(d=>!i||d.topics.includes(i))
   const parent=$(id)
   const rows=parent.selectAll('article').data(data,d=>d.path).join(enter=>{
    const row=enter.append('article')
    row.filter(d=>d.figure).insert('a','h3').attr('class','figlink').attr('href',d=>d.path).append('img').attr('class','fig').attr('src',d=>d.figure).attr('alt',d=>d.title+' — figure from the paper')
    row.append('h3').append('a').attr('href',d=>d.path).text(d=>d.title)
    row.append('p').text(d=>d.summary)
    const detail=row.append('details')
    detail.append('summary').text('Quick read')
    detail.append('p').text(d=>d.more)
    detail.append('div').attr('class','shortcuts').selectAll('a').data(d=>d.links.map(([t,h])=>[t,d.path+'#'+h])).join('a').attr('href',d=>d[1]).text(d=>d[0])
    return row
   })
   rows.select('details').property('open',false);reveal(rows)
   parent.selectAll('.empty').data(data.length?[]:[0]).join('button').attr('class','empty').text('No essays on this topic yet. Show all work →').on('click',()=>render(0))
  }
 }
 render(0)
 $('nav a[href$="#posts"]').on('click',()=>render(0))
}
const headings=d3.selectAll('.read h2').nodes()
if(headings.length>2){
 const reader=$('main').classed('reader',true)
 const rail=reader.insert('div',':first-child').attr('class','outline')
 rail.append('small').text('On this page')
 const links=rail.selectAll('a').data(headings).join('a').text(d=>d.textContent).attr('href',(d,i)=>{d.id='part-'+(i+1);return '#'+d.id})
 const bar=$('body').append('div').attr('class','progress')
 function update(){
 const active=headings.filter(h=>h.getBoundingClientRect().top<innerHeight*.3).pop()
 links.attr('aria-current',h=>active===h?'location':null)
 bar.style('width',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%')
 }
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
 if(/^#part-\d+$/.test(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView()
 update()
}
})()
