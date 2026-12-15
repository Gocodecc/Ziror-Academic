(()=>{
const select=d3.select, range=d3.range, fmt=d3.format('.2e')
const palette=['#2056bc','#087771','#7351ac','#52647c']
const round=select('#step')
if(!round.empty()){
 const calculate=()=>{
 const b=+round.property('value'),v=Math.round(.375*2**b)/2**b,sum=Math.round(.75*2**b)/2**b
 select('#round output').text(b)
 select('#steps').html('<p>Round first<br><strong>'+v+' + '+v+' = '+(2*v)+'</strong></p><p>Add first<br><strong>Round(0.375 + 0.375) = '+sum+'</strong></p>Difference · '+Math.abs(sum-2*v))
 }
 round.on('input',calculate);calculate()
}
function mark(){
 const sections=[...document.querySelectorAll('.chapter')]
 const active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.38).pop()||sections[0]
 select('.jump').selectAll('a').attr('aria-current',(_,i)=>sections[i]===active?'location':null)
}
mark();window.addEventListener('scroll',mark,{passive:true})
const flow=select('#flow')
if(!flow.empty()){
 const stages=[['Norm + √',92,'Compute the column norm and its square root.'],['Reflector',44,'Build the Householder vector and coefficient.'],['Apply H',78,'Apply the reflection to the trailing matrix.'],['Update R',26,'Write the updated entries back to memory.']]
 const bar=flow.append('div').attr('class','budget')
 const keys=flow.append('div').attr('class','stage-list').selectAll('button').data(stages).join('button').style('--swatch',(_,i)=>palette[i]).text(d=>d[0]).on('click',(_,d)=>show(d))
 const info=flow.append('div').attr('aria-live','polite')
 const buttons=bar.selectAll('button').data(stages).join('button').style('flex',d=>d[1]).style('background',(_,i)=>palette[i]).text(d=>d[1]).attr('aria-label',d=>d[0]+', '+d[1]+' cycles').on('click focus pointerenter',(_,d)=>show(d))
 function show(d){keys.attr('aria-pressed',v=>v===d);buttons.attr('aria-pressed',v=>v===d);info.html('<strong>'+d[0]+' · '+d[1]+' / 240 cycles · '+d3.format('.1%')(d[1]/240)+'</strong><br>'+d[2])}
 show(stages[0])
}
const lab=select('#lab'), heat=lab.classed('heat')
const bits=range(10,29), ks=[2,12,100], series=ks.map(k=>FPQR.sweep(k,bits))
const control=lab.append('div').attr('class','control')
control.append('label').attr('for','precision').text('Fractional bits')
const slider=control.append('input').attr('type','range').attr('id','precision').attr('min',10).attr('max',28).property('value',20).on('input',draw)
const output=control.append('output').attr('for','precision')
const picks=lab.append('div').attr('class','picks')
let k=100
const btn=picks.selectAll('button').data(ks).join('button').on('click',(_,d)=>{k=d;draw()})
const svg=lab.append('svg').attr('role','img')
if(heat)lab.append('div').attr('class','ramp').html('10⁻⁹<i></i>1')
let chosen=null
const note=lab.append('div').attr('class','note').attr('aria-live','polite')
function draw(){
 const b=+slider.property('value')
 output.text(b)
 btn.attr('aria-pressed',d=>k===d).style('border-color',(_,i)=>palette[i]).html((d,i)=>'s = '+d+(heat?'':'<br><strong>'+fmt(series[i][b-10].err)+'</strong>'))
 svg.selectAll('*').remove()
 const w=Math.max(240,Math.round(svg.node().getBoundingClientRect().width))
 if(heat){
  const size=Math.min(350,w-12),cell=size/8
  svg.attr('viewBox','0 0 '+size+' '+size).attr('aria-label','Absolute orthogonality errors for sample 1')
  const m=FPQR.gramSchmidtMap(FPQR.matrixFor(k),b)
  if(!m){note.text('The rounded column norm vanished. Increase precision to recover Q.');svg.attr('viewBox','0 0 320 20');return}
  const colors=d3.scaleSequentialLog([1e-9,1],d3.interpolateYlOrRd).clamp(true)
  const cells=m.E.flatMap((r,i)=>r.map((v,j)=>({v,i,j})))
  const squares=svg.selectAll('rect').data(cells).join('rect').attr('x',d=>cell*d.j+2).attr('y',d=>cell*d.i+2).attr('width',cell-4).attr('height',cell-4).attr('rx',3).attr('fill',d=>colors(Math.max(1e-9,d.v))).on('pointerenter click',(_,d)=>{chosen=8*d.i+d.j;inspect(d)})
  function inspect(d){squares.attr('stroke',p=>p===d?'currentColor':'none').attr('stroke-width',2);note.text('Row '+(d.i+1)+' · Column '+(d.j+1)+'   |   Error '+fmt(d.v))}
  inspect(chosen===null?d3.greatest(cells,d=>d.v):cells[chosen]);return
 }
 const x=d3.scaleLinear([10,28],[47,w-14]),y=d3.scaleLog([1e-8,1],[222,14])
 svg.attr('viewBox','0 0 '+w+' 260').attr('aria-label','Worst orthogonality error on a log scale by fractional bits')
 svg.append('g').attr('transform','translate(47,0)').call(d3.axisLeft(y).tickValues([1,1e-2,1e-4,1e-6,1e-8]).tickFormat(d=>d===1?'1':fmt(d).replace('.00','')).tickSize(58-w)).call(g=>g.selectAll('line').attr('stroke','var(--line)'))
 svg.append('g').attr('transform','translate(0,222)').call(d3.axisBottom(x).tickValues(range(10,29,w>420?2:3)))
 svg.selectAll('.domain').remove()
 svg.append('path').attr('d','M'+x(b)+' 10V222').attr('stroke','currentColor').attr('stroke-dasharray','3 4')
 svg.append('text').attr('x',w/2).attr('y',256).attr('text-anchor','middle').attr('font-size',12).attr('fill','currentColor').text('Fractional bits')
 const line=d3.line().x(p=>x(p.b)).y(p=>y(p.err))
 series.forEach((s,i)=>{
  const active=k===ks[i]
  svg.append('path').attr('d',line(s)).attr('stroke',palette[i]).attr('stroke-width',active?3:1.7).attr('opacity',active?1:.58).attr('fill','none')
  svg.append('circle').attr('cx',x(b)).attr('cy',y(s[b-10].err)).attr('r',active?6:4).attr('fill',palette[i]).attr('stroke','var(--bg)').attr('stroke-width',1.5)
 })
 const v=series[ks.indexOf(k)][b-10].err
 note.text('s = '+k+' · '+b+' bits · '+(v===1?'Error capped at 1 or factorisation failed.':'Worst error '+fmt(v)))
 svg.on('pointerdown pointermove',e=>{const n=Math.round(x.clamp(true).invert(d3.pointer(e,svg.node())[0]));if(n!==b){slider.property('value',n);draw()}})
}
draw();window.addEventListener('resize',draw)
})()
