// Past papers stay on WAEC's own free site and are shown live from it. [WAEC page for the subject, school-candidate papers by year,
// number of questions in each paper (0: unknown; o: WAEC's older, wide page; name*n: question pages have another name)]
const WAEC='https://waeconline.org.ng/e-learning/';
const PAPERS={
 maths:['Mathematics/mathsmain.html','2023:maths240mc 2022:maths235mc 2021:maths233mc 2020:maths231mc 2019:maths228mc 2018:maths227mc 2017:maths226mc 2016:maths225mc 2015:maths224mc 2014:maths223mc 2013:maths222mc 2012:maths221mc 2011:maths220mc 2010:maths219mc 2009:maths218mc 2008:maths217mc','13,13,13,13,13,13,13,13,13,13o,13o,13o,13o,13o,13o,13o'],
 english:['English/Englmain.html','2023:Engl240mc 2022:Engl255mc 2021:Engl232Mc 2020:Engl230mc 2019:Engl228mc 2018:Engl227mc 2017:Engl226mc 2016:Engl225mc 2015:Engl224mc 2014:Engl223mc 2013:Engl122mc 2012:Engl121mc 2011:Engl120mc 2010:Engl119mc 2009:Engl218mc 2008:Engl117mc','7,7,7,7,7,7,7,7,7,8o,8o,8o,8o,8o,8o,8o'],
 physics:['Physics/physmain.html','2023:Phys240mc 2021:Phys231mc 2020:Phys230mc 2019:phys228mc 2018:Phys227mc 2017:Phys226mc 2016:Phys225mc 2015:Phys224mc 2014:Phys223mc 2013:Phys222mc 2012:Phys221mc 2011:Phys220mc 2010:Phys219mc 2009:Phys218mc 2008:Phys217mc','12,12,12,12,12,12,12,12,12o,15o,15o,0o,15o,15o,6o'],
 chemistry:['Chemistry/chemmain.html','2023:chem240mc 2022:chem235mc 2020:chem230mc 2019:chem228mc 2018:chem227mc 2017:chem226mc 2016:chem225mc 2015:chem324mc 2014:chem223mc 2013:chem222mc 2012:chem221mc 2011:chem220mc 2010:chem219mc 2008:chem217mc','5,5,5,5,5,5,5,0,5o,8o,8o,8o,8o,8o'],
 biology:['Biology/Biomain.html','2023:Bio240mc 2022:Bio255mc 2019:bio229mc 2018:Bio227mc 2017:Bio226mc 2016:Bio225mc 2015:Bio224mc 2014:Bio223mc 2013:Bio222mc 2012:Bio221mc 2011:Bio220mc 2010:Bio219mc 2009:Bio218mc 2008:Bio217Mc','5,5,bio229mc*6,6,6,6,6,0o,8o,8o,8o,8o,8o,8o'],
 
 emaths:['Further/Furthmain.html','2022:furth235mc 2019:furth228mc 2018:furth227mc 2017:furth226mc 2016:furth225mc 2015:furth224mc 2014:furth223mc 2013:furth222mc 2011:furth220mc 2009:furth218mc','15,15,15,15,15,15,15o,18o,18o,18o'],
 accounting:['Financial/FAmain.html','2023:FA240mc 2022:FA235mc 2017:FA226mc 2016:FA225Mc 2015:FA224Mc 2014:FA223Mc 2013:FA222Mc 2012:FA221Mc 2011:FA220Mc 2010:FA219Mc 2009:FA118Mc 2008:FA217Mc','9,9,9,9,9,9o,9o,9o,9o,9o,9o,9o'],
 economics:['Economics/econsmain.html','2023:econs240mc 2020:econs230mc 2019:econs228mc 2018:econs227mc 2017:econs226mc 2016:econs225mc 2015:econs224mc 2013:econs222mc 2012:econs221mc 2011:econs220mc 2010:econs219mc 2009:econs218mc 2008:econs217mc','8,8,8,8,8,8,8,12o,12o,12o,12o,12o,0o'],
 government:['Government/Govtmain.html','2023:Govt240mc 2022:Govt235mc 2021:Govt233mc 2020:Govt230mc 2018:Govt227mc 2017:Govt226mc 2016:Govt225mc 2015:Govt224mc 2014:Govt223mc 2013:Govt222mc 2012:Govt221mc 2011:Govt220mc 2010:Govt219mc 2009:Govt218mc 2008:Govt217mc','10,10,10,10,10,10,10,10,10o,12o,12o,12o,12o,12o,10o'],
 geography:['Geography/Geomain.html','2021:Geo231mc 2020:Geo230mc 2018:Geo227mc 2017:Geo226mc 2016:Geo225mc 2015:Geo224mc 2014:Geo223mc 2013:Geo222mc 2012:Geo221mc 2011:Geo220mc 2010:Geo219mc 2009:Geo218mc 2008:Geo217mc','6,6,6,6,6,6,6o,9o,9o,9o,9o,9o,8o'],
 history:['History/histmain.html','2022:Hist235mc 2021:hist233mc 2020:Hist230mc 2017:Hist226mc 2016:Hist225mc 2015:Hist224mc 2014:Hist223mc 2012:hist221mc 2010:Hist219mc 2009:Hist218mc 2008:Hist217mc','9,9,9,9,9,9,9o,12o,12o,12o,12o'],
 literature:['Literature/litEmain.html','2023:litE240mc 2022:litE255mc 2020:litE230mc 2019:litE228mc 2018:litE227mc 2017:litE226mc 2016:litE225mc 2015:litE224mc 2014:litE223mc 2013:litE222mc 2012:litE221mc 2011:litE220mc 2010:litE219mc 2009:litE218mc 2008:litE217mc','8,8,8,8,8,8,6,8,8o,12o,12o,12o,12o,12o,12o'],
 crs:['CRK/CRSmain.html','2021:CRS230mc 2019:CRS228mc 2018:CRS227mc 2017:CRS226mc 2016:CRS225mc 2015:CRS224mc 2014:CRS223mc 2012:CRS221mc 2010:CRS219mc 2009:CRS218mc 2008:CRS217mc','9,9,9,9,9,9,0o,12o,12o,12o,12o'],
 irs:['Islamic/IRKmain.html','2023:IRK240mc 2020:IRK230mc 2019:IRK228mc 2018:IRK227mc 2017:IRK226mc 2016:IRK225mc 2015:IRK224mc 2014:IRK223mc 2013:IRK222mc 2012:IRK221mc 2011:IRK220mc 2010:IRK219mc 2009:IRK218mc 2008:IRK217mc','6,6,6,6,0,6,6,6o,8o,8o,8o,8o,8o,8o'],
 agric:['Agriculture/Agricmain.html','2022:Agric235mc 2021:Agric230mc 2018:Agric227mc 2017:Agric226mc 2016:Agric225mc 2015:Agric224mc 2014:Agric223mc 2013:Agric222mc 2011:Agric220mc 2010:Agric219mc 2009:Agric218mc 2008:Agric217mc','6,6,6,6,6,6,6o,4o,10o,10o,10o,10o'],
 ict:['Computer/Compmain.html','2023:Comp340mc 2022:Comp235mc 2021:Comp230mc 2019:Comp228mc 2018:Comp227mc 2017:Comp226mc 2016:Comp225mc 2015:Comp224mc 2014:Comp223mc','3,5,5,5,5,5,5,5,5o'],
 living:['Home/Homemain.html','2023:Home240mc 2021:Home233mc 2020:Home230mc 2019:Home228mc 2017:Home226mc 2016:Home225mc 2015:Home224mc 2014:Home223mc 2013:Home222mc 2012:Home221mc 2011:Home220mc 2010:Home219mc 2009:Home218mc','6,6,6,6,6,6,6,6o,6o,6o,6o,6o,6o'],
 foods:['Food/foodsmain.html','2023:Foods240mc 2022:Foods235mc 2021:Foods230mc 2020:Food231mc 2019:Foods229mc 2017:Foods226mc 2016:Foods225mc 2015:Foods224mc 2014:foods223Mc 2013:foods222Mc 2011:foods220Mc 2010:foods219Mc 2009:foods218Mc 2008:foods217mc','6,6,6,6,6,6,6,6,6o,6o,6o,6o,6o,6o'],
 gka:['Visual/VArtmain.html','2023:vart240mc 2022:vart235mc 2019:vart228mc 2016:vart225mc 2015:vart224mc 2013:vart222mc 2012:vart221mc 2011:vart220mc 2010:vart219mc 2009:vart118mc 2008:vart117mc','8,8,8,8,8,3o,3o,3o,3o,8o,8o'],
 techdraw:['Technical/TDmain.html','2023:Td240mc 2021:Td233mc 2020:Td230mc 2019:Td228mc 2018:Td227mc 2017:Td226mc 2016:Td225mc 2015:Td224mc 2014:Td223mc 2013:Td222Mc 2012:Td221Mc 2011:Td220Mc 2010:Td219mc 2009:Td218mc 2008:Td217mc','4,4,4,4,4,4,4,4,0o,10o,10o,10o,10o,10o,13o'],
 building:['Building/Buildmain.html','2023:Build240mc 2021:build233mc 2019:Build228mc 2018:Build227mc 2017:Build226mc 2016:Build225mc 2015:Build224mc','5,5,5,5,5,5,5'],
 wood:['Wood/woodmain.html','2023:wood240mc 2021:wood233mc 2020:wood230mc 2018:wood227mc 2017:wood226mc 2016:wood225mc 2015:wood224mc','3,4,3,3,3,3,3'],
 metal:['Metal/metalmain.html','2023:Metal240mc 2021:Metal233mc 2020:Metal230mc 2018:Metal227mc 2017:Metal226mc 2015:Metal224mc','5,5,5,5,5,5'],
 clothing:['Clothing/Clothmain.html','2023:Cloth240mc 2022:Cloth235mc 2021:Cloth233mc 2020:Cloth230mc 2019:Cloth228mc 2017:Cloth226mc 2016:Cloth225mc 2015:Cloth224mc','6,6,6,6,6,6,6,6'],
 elec:['Applied/Applmain.html','2021:Appl230mc 2019:Appl228mc 2018:Appl227mc 2017:Appl226mc 2016:Appl225mc 2015:Appl224mc','7,7,7,7,7,7'],
 electron:['Electronics/electmain.html','2023:Elect240mc 2022:Elect235mc 2021:Elect233mc 2019:Elect228mc 2017:Elect226mc 2016:Elect225mc 2015:Elect224mc','7,7,7,7,6,6,7'],
 auto:['Auto/Automain.html','2023:Auto240mc 2020:Auto230mc 2018:Auto227mc 2017:Auto226mc 2016:Auto225mc','5,5,4,5,5'],
 animal:['AHusbandry/AHusbandrymain.html','2023:AHusbandry240mc 2022:AHusbandry235mc 2021:AHusbandry230mc 2018:AHusbandry227mc 2017:AHusbandry226mc 2016:AHusbandry225mc 2015:AHusbandry224mc','6,6,6,6,6,6,6'],
 fisheries:['Fisheries/Fishmain.html','2023:Fish240mc 2022:Fish235mc 2021:Fish230mc 2019:Fish228mc 2018:Fish227mc 2017:Fish226mc 2016:Fish225mc 2014:Fish223mc','6,6,6,6,6,6,6,6o'],
 leather:['Leather/Leathermain.html','2023:Leather240mc 2022:Leather235mc 2021:Leather230mc 2019:Leather228mc 2018:Leather227mc 2017:Leather226mc 2016:Leather225mc 2015:Leather224mc 2014:Leather223mc','6,6,6,6,6,6,6,6,4o'],
 music:['Music/Musicmain.html','2023:music240mc 2020:music230mc 2019:music228mc 2015:music224mc 2014:music223mc 2012:music221mc','5,5,5,5,5o,5o'],
 clerical:['Office/Officemain.html','2023:Office240mc 2022:Office235mc 2019:Office228mc 2018:Office227mc 2017:Office226mc 2016:Office225mc 2015:Office224mc','7,7,7,7,7,7,7']};
const GHREPORT='https://waecgh.org/chief-examiners-report/';
const ALIAS={clerical:'Office Practice',leather:'Leather Goods Manufacturing and Repairs',elec:'Basic Electricity',electron:'Basic Electronics',emaths:'Further Mathematics',living:'Home Management',gka:'Visual Art',ict:'Computer Studies',agric:'Agricultural Science',maths:'General Mathematics'};
// WAEC's pages open inside the app's reader on the live site. Where another site cannot be shown in the page, the year is a plain link.
const READER=/github\.io$|^localhost$/.test(location.hostname);
const paperList=s=>{const[p,y,q]=PAPERS[s],dir=WAEC+p.split('/')[0]+'/',c=q.split(',');return y.split(' ').map((x,i)=>{const[year,f]=x.split(':'),m=c[i].match(/^(?:(.+)\*)?(\d+)(o?)$/);return{year,n:+m[2],old:!!m[3],main:dir+f+'.html',at:k=>k?dir+(m[1]||f.replace(/c$/,'q'))+k+'.html':dir+f+'.html'}})};
function papers(s){
  const a=(u,t)=>`<a class="b sec" target="_blank" rel="noopener" href="${u}">${t}</a>`;
  return`<h2 class="gap" id="papers">Past papers by year</h2>
    ${PAPERS[s]?`<div class="years">${paperList(s).map((x,i)=>READER?`<button class="sec" data-paper="${i}">${x.year}</button>`:a(x.main,x.year)).join('')}</div>
    <p class="soft">Real questions with the examiners’ comments, shown live from WAEC’s website, so you need data. Most are theory papers from WAEC Nigeria, and some questions differ from Ghana’s.${ALIAS[s]?` WAEC calls this subject ${ALIAS[s]} there.`:''}</p>`
    :'<p class="soft">WAEC’s free past-paper site has no page for this subject. Use the Ghana examiners’ reports.</p>'}
    <div class="row">${a(GHREPORT,'WAEC Ghana examiners’ reports')}</div>`;
}
