from playwright.sync_api import sync_playwright
import re,sys
Q='''find the inverse of the matrix [2 1; 5 3]=>Inverse =
if A = [1 2; 3 4] and B = [5 6; 7 8] find AB=>43 50
differentiate 3x^2 + 5x - 2=>6x + 5
find the turning points of y = x^3 - 3x + 2=>Maximum
integrate x^2 from 0 to 3=>9
the bearing of B from A is 060. find the bearing of A from B=>240
a man walks 6 km east then 8 km north. how far is he from the start=>10 km
a trader bought a phone for 400 cedis and sold it for 500. find the percentage profit=>25%
a car travels 150 km in 2 hours 30 minutes. find its speed=>60 km/h
in a class of 40, 25 like maths, 20 like science and 8 like both. how many like neither=>neither = 3
find the 10th term of 3, 7, 11, 15, ...=>39
find the mean of 4, 7, 9 and 12=>8
what is differentiation=>
what is a bearing=>
convert 1101two to base ten=>13
write 45000 in standard form=>4.5 × 104
y varies inversely as x. if y = 12 when x = 5 find y when x = 4=>y = 15
find the gradient of the line joining (4, -1) and (6, -3)=>Gradient = −1
simplify √50 + √18=>8√2
a current of 2 A flows through a 6 ohm resistor. find the voltage=>12 V
a stone is dropped from a height of 45 m. how long does it take to reach the ground=>3 s
how many moles are in 8 g of NaOH=>0.2 mol
find the ph of 0.01 M HCl=>pH = 2
what is the difference between speed and velocity=>direction
what is ohms law=>
what is a mole in chemistry=>
state the law of conservation of energy=>
what is density=>
balance H2 + O2 -> H2O=>2H₂ + O₂ → 2H₂O
CaCO3 → CaO + CO2. what mass of CaO is formed from 25 g of CaCO3=>14 g
25 cm3 of NaOH is neutralised by 20 cm3 of 0.1 mol/dm3 HCl. find the concentration of the NaOH=>0.08
fixed costs are 60000, selling price is 40 per unit and variable cost is 25 per unit. find the break-even point=>4,000 units
opening stock 8000, purchases 52000, closing stock 10000. find cost of sales=>50,000
price rises from 10 to 12 and quantity demanded falls from 100 to 70. find the price elasticity of demand=>1.5
what is break even point=>
what is marginal costing=>
what is an oxidising agent=>
what is a verb in english=>shows an action
how do i form plurals in twi=>Nouns & Plurals
what is photosinthesis=>photosynthesis
what is the difference between osmosis and diffusion=>water
please can you explain to me how the heart pumps blood round the body=>blood
why do leaves of plants look green in colour=>chlorophyll
what are the causes of soil erosion and how can we prevent it=>erosion
who was the first president of ghana=>Prime Minister at
who led the asante war against the british in 1900=>Asantewaa
what is the function of the red blood cells in human beings=>oxygen
state newton's second law of motion=>force
how do you find the area of a circle=>r
what is the formula for calculating simple interest=>PRT
what is 15% of 200=>30
solve 2x + 3 = 11=>x = 4
3/4 + 1/2=>1.25
12 x (4 + 6)=>120
what is a tenant?  what is a simile?=>like
explain the meaning of democracy in government=>people
what is the chemical symbol for sodium=>Na
what happens when an acid reacts with a base=>salt
difference between a memo and a letter=>within
how to write a formal letter in english=>
what is the capital of togo=>Lom
teach me about the respiratory system=>lungs
i dont understand quadratic equations=>
what is the work of the okyeame in the chief's palace=>chief
name the parts of a flower that make pollen=>anther
what do we call money paid to shareholders of a company=>dividend
which vitamin prevents scurvy=>C
what is the unit of electrical resistance=>ohm
how many sides does a hexagon have=>6
what is a verb=>shows an action
what is osmosis=>water
what is the meaning of ti koro nko agyina=>advice
what is a widow=>husband
how to cook jollof=>do not have
hello=>do not have
who won the world cup in 2022=>do not have
what is my name=>do not have
solve x^2 - 5x + 6 = 0=>x = 3 or x = 2
2x + 3y = 13 and 3x - 2y = 0=>x = 2, y = 3
factorise x^2 + 7x + 12=>(x + 3)(x + 4)
expand (2x-1)^2=>4x
find the lcm of 12 and 18=>36
5 - 2x < 11=>x > −3
what are quadratic equations=>Quadratic
what is a hybrid=>offspring
log2 8=>3
solve log2 (x + 3) = 4=>x = 13
log 4 + log 25=>2
what is a logarithm=>
sin 150=>1/2
solve 2 sin x = 1=>30° or 150°
if sin θ = 3/5 find cos θ and tan θ=>4/5
find the hypotenuse if opposite is 3 and adjacent is 4=>5
what is the hypotenuse=>longest side
2^(x+1) = 16=>x = 3
8^(2/3)=>4
in a right angled triangle the hypotenuse is 10 cm and one angle is 30 degrees. find the opposite side=>opposite = 5
what is upwelling=>nutrients
find the mean of 4, 6 and 11=>= 7
median of 9 2 5 4=>4.5
mode of 2,2,3,5=>Mode = 2
what does it mean to be honest=>
how do i study for wassce=>mock
how do i prepare a solution of salt=>
accomodation=>double c
difference between weather and climate=>average
how does malaria spread=>Anopheles
what are the colors of the ghana flag=>gold
Who wrote the ghana national anthem=>
how can i pass my exams=>
what is the diffrence between mitosis and meiosis=>identical
find the median of 3, 5, 7=>Median = 5
what is a noun and what is a pronoun=>in place of a noun
break even point=>
who founded the CPP=>Nkrumah
simplify 2(3+4)^2=>98
what is 20 percent of 50=>10
3x - 4 = 11=>5
what is the plural of child in fante=>mbofra
explain kana and inna=>nominative
what is inflation and what causes it=>price
describe how electricity is generated at akosombo=>water
what is an adverb and give examples=>quickly
why is it important to keep the environment clean=>disease
what is the role of the queen mother in choosing a chief=>nominat
what is the past tense of go=>went'''.split('\n')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/w/out/index.html');g.wait_for_timeout(500);g.click('.nav [data-help]');bad=0
    for l in Q:
        q,x=l.split('=>');g.fill('#ask',q);g.press('#ask','Enter');g.wait_for_timeout(60);t=g.locator('.say').last.inner_text().replace('\n',' ')
        ok=x.lower() in t.lower();bad+=not ok
        if not ok or not x or len(sys.argv)>1:print('  ' if ok else 'XX',q,'=>',t[:230])
    print('bad',bad,'of',len(Q),er)
