// Past papers stay on WAEC's own free site. [WAEC page for the subject, school-candidate papers by year]
const WAEC='https://waeconline.org.ng/e-learning/';
const PAPERS={
 maths:['Mathematics/mathsmain.html','2023:maths240mc 2022:maths235mc 2021:maths233mc 2020:maths231mc 2019:maths228mc 2018:maths227mc 2017:maths226mc 2016:maths225mc 2015:maths224mc 2014:maths223mc 2013:maths222mc 2012:maths221mc 2011:maths220mc 2010:maths219mc 2009:maths218mc 2008:maths217mc'],
 english:['English/Englmain.html','2023:Engl240mc 2022:Engl255mc 2021:Engl232Mc 2020:Engl230mc 2019:Engl228mc 2018:Engl227mc 2017:Engl226mc 2016:Engl225mc 2015:Engl224mc 2014:Engl223mc 2013:Engl122mc 2012:Engl121mc 2011:Engl120mc 2010:Engl119mc 2009:Engl218mc 2008:Engl117mc'],
 physics:['Physics/physmain.html','2023:Phys240mc 2021:Phys231mc 2020:Phys230mc 2019:phys228mc 2018:Phys227mc 2017:Phys226mc 2016:Phys225mc 2015:Phys224mc 2014:Phys223mc 2013:Phys222mc 2012:Phys221mc 2011:Phys220mc 2010:Phys219mc 2009:Phys218mc 2008:Phys217mc'],
 chemistry:['Chemistry/chemmain.html','2023:chem240mc 2022:chem235mc 2020:chem230mc 2019:chem228mc 2018:chem227mc 2017:chem226mc 2016:chem225mc 2015:chem324mc 2014:chem223mc 2013:chem222mc 2012:chem221mc 2011:chem220mc 2010:chem219mc 2008:chem217mc'],
 biology:['Biology/Biomain.html','2023:Bio240mc 2022:Bio255mc 2019:bio229mc 2018:Bio227mc 2017:Bio226mc 2016:Bio225mc 2015:Bio224mc 2014:Bio223mc 2013:Bio222mc 2012:Bio221mc 2011:Bio220mc 2010:Bio219mc 2009:Bio218mc 2008:Bio217Mc'],
 
 emaths:['Further/Furthmain.html','2022:furth235mc 2019:furth228mc 2018:furth227mc 2017:furth226mc 2016:furth225mc 2015:furth224mc 2014:furth223mc 2013:furth222mc 2011:furth220mc 2009:furth218mc'],
 accounting:['Financial/FAmain.html','2023:FA240mc 2022:FA235mc 2017:FA226mc 2016:FA225Mc 2015:FA224Mc 2014:FA223Mc 2013:FA222Mc 2012:FA221Mc 2011:FA220Mc 2010:FA219Mc 2009:FA118Mc 2008:FA217Mc'],
 economics:['Economics/econsmain.html','2023:econs240mc 2020:econs230mc 2019:econs228mc 2018:econs227mc 2017:econs226mc 2016:econs225mc 2015:econs224mc 2013:econs222mc 2012:econs221mc 2011:econs220mc 2010:econs219mc 2009:econs218mc 2008:econs217mc'],
 government:['Government/Govtmain.html','2023:Govt240mc 2022:Govt235mc 2021:Govt233mc 2020:Govt230mc 2018:Govt227mc 2017:Govt226mc 2016:Govt225mc 2015:Govt224mc 2014:Govt223mc 2013:Govt222mc 2012:Govt221mc 2011:Govt220mc 2010:Govt219mc 2009:Govt218mc 2008:Govt217mc'],
 geography:['Geography/Geomain.html','2021:Geo231mc 2020:Geo230mc 2018:Geo227mc 2017:Geo226mc 2016:Geo225mc 2015:Geo224mc 2014:Geo223mc 2013:Geo222mc 2012:Geo221mc 2011:Geo220mc 2010:Geo219mc 2009:Geo218mc 2008:Geo217mc'],
 history:['History/histmain.html','2022:Hist235mc 2021:hist233mc 2020:Hist230mc 2017:Hist226mc 2016:Hist225mc 2015:Hist224mc 2014:Hist223mc 2012:hist221mc 2010:Hist219mc 2009:Hist218mc 2008:Hist217mc'],
 literature:['Literature/litEmain.html','2023:litE240mc 2022:litE255mc 2020:litE230mc 2019:litE228mc 2018:litE227mc 2017:litE226mc 2016:litE225mc 2015:litE224mc 2014:litE223mc 2013:litE222mc 2012:litE221mc 2011:litE220mc 2010:litE219mc 2009:litE218mc 2008:litE217mc'],
 crs:['CRK/CRSmain.html','2021:CRS230mc 2019:CRS228mc 2018:CRS227mc 2017:CRS226mc 2016:CRS225mc 2015:CRS224mc 2014:CRS223mc 2012:CRS221mc 2010:CRS219mc 2009:CRS218mc 2008:CRS217mc'],
 irs:['Islamic/IRKmain.html','2023:IRK240mc 2020:IRK230mc 2019:IRK228mc 2018:IRK227mc 2017:IRK226mc 2016:IRK225mc 2015:IRK224mc 2014:IRK223mc 2013:IRK222mc 2012:IRK221mc 2011:IRK220mc 2010:IRK219mc 2009:IRK218mc 2008:IRK217mc'],
 agric:['Agriculture/Agricmain.html','2022:Agric235mc 2021:Agric230mc 2018:Agric227mc 2017:Agric226mc 2016:Agric225mc 2015:Agric224mc 2014:Agric223mc 2013:Agric222mc 2011:Agric220mc 2010:Agric219mc 2009:Agric218mc 2008:Agric217mc'],
 ict:['Computer/Compmain.html','2023:Comp340mc 2022:Comp235mc 2021:Comp230mc 2019:Comp228mc 2018:Comp227mc 2017:Comp226mc 2016:Comp225mc 2015:Comp224mc 2014:Comp223mc'],
 living:['Home/Homemain.html','2023:Home240mc 2021:Home233mc 2020:Home230mc 2019:Home228mc 2017:Home226mc 2016:Home225mc 2015:Home224mc 2014:Home223mc 2013:Home222mc 2012:Home221mc 2011:Home220mc 2010:Home219mc 2009:Home218mc'],
 foods:['Food/foodsmain.html','2023:Foods240mc 2022:Foods235mc 2021:Foods230mc 2020:Food231mc 2019:Foods229mc 2017:Foods226mc 2016:Foods225mc 2015:Foods224mc 2014:foods223Mc 2013:foods222Mc 2011:foods220Mc 2010:foods219Mc 2009:foods218Mc 2008:foods217mc'],
 gka:['Visual/VArtmain.html','2023:vart240mc 2022:vart235mc 2019:vart228mc 2016:vart225mc 2015:vart224mc 2013:vart222mc 2012:vart221mc 2011:vart220mc 2010:vart219mc 2009:vart118mc 2008:vart117mc'],
 techdraw:['Technical/TDmain.html','2023:Td240mc 2021:Td233mc 2020:Td230mc 2019:Td228mc 2018:Td227mc 2017:Td226mc 2016:Td225mc 2015:Td224mc 2014:Td223mc 2013:Td222Mc 2012:Td221Mc 2011:Td220Mc 2010:Td219mc 2009:Td218mc 2008:Td217mc']};
const GHREPORT='https://waecgh.org/chief-examiners-report/';
const ALIAS={emaths:'Further Mathematics',living:'Home Management',gka:'Visual Art',ict:'Computer Studies',agric:'Agricultural Science',maths:'General Mathematics'};
function papers(s){
  const[p,y]=PAPERS[s]||[],a=(u,t)=>`<a class="b sec" target="_blank" rel="noopener" href="${u}">${t}</a>`;
  return`<h2 style="margin-top:14px">Past papers by year</h2>
    ${y?`<div class="years">${y.split(' ').map(x=>{const[n,f]=x.split(':');return a(WAEC+p.split('/')[0]+'/'+f+'.html',n)}).join('')}</div>
    <p class="soft">Each year opens on WAEC’s own free site and needs data. Tap the question numbers there to read each question and the examiners’ comments. Most are theory papers from WAEC Nigeria, so some questions differ from Ghana’s.${ALIAS[s]?` WAEC calls this subject ${ALIAS[s]} there.`:''}</p>`
    :'<p class="soft">WAEC’s free past-paper site has no page for this subject. Use the Ghana examiners’ reports.</p>'}
    <div class="row">${a(GHREPORT,'WAEC Ghana examiners’ reports')}</div>`;
}
