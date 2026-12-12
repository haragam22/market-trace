"""Render the local jury edition from its Markdown and actual application captures."""
from pathlib import Path
import re
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph

folder=Path(__file__).resolve().parent
shots=folder.parent/'screenshots'
source=(folder/'MarketTrace.md').read_text(encoding='utf-8-sig')
for name,file in [('Body','segoeui'),('Bold','segoeuib'),('Display','georgia'),('Mono','consola')]:
    pdfmetrics.registerFont(TTFont(name,'C:/Windows/Fonts/'+file+'.ttf'))
pdf=canvas.Canvas(str(folder/'MarketTrace.pdf'),pagesize=(720,810),pageCompression=1)
pdf.setAuthor('Haragam Deep Singh'); pdf.setTitle('MarketTrace — Make the next rupee count')
ink='#201D25'; violet='#6947BE'; ivory='#F6F3ED'; muted='#605A65'
def rect(x,y,w,h,color):
    pdf.setFillColor(HexColor(color));pdf.rect(x,y,w,h,fill=1,stroke=0)
def label(x,y,s,size=10,color=ink,font='Mono'):
    pdf.setFont(font,size);pdf.setFillColor(HexColor(color));pdf.drawString(x,y,s)
def para(x,top,s,width=622,size=13,color=ink):
    p=Paragraph(escape(s),ParagraphStyle('body',fontName='Body',fontSize=size,leading=size*1.5,textColor=HexColor(color)))
    _,h=p.wrap(width,750);p.drawOn(pdf,x,top-h);return top-h-13
def page(n,title,section):
    rect(0,0,720,810,ivory);label(46,775,'MARKETTRACE   /   PRODUCT & ENGINEERING',10,violet)
    label(46,729,section,11,violet);label(44,677,title,34,ink,'Display')
    rect(46,46,628,1,'#DAD4DA');label(46,28,'HARAGAM DEEP SINGH    ·    SVC BUILDATHON 2026    ·    SYNTHETIC DEMO',8,muted)
    label(642,28,str(n).zfill(2),10,violet)
def image(name,x,top,width,caption):
    width=min(width,(top-75)*1440/900)
    h=width*900/1440
    rect(x-1,top-h-1,width+2,h+2,'#D9D3DC')
    pdf.drawImage(str(shots/(name+'.png')),x,top-h,width,h)
    label(x,top-h-15,caption,8,muted)
    return top-h-34
def section(n):
    m=re.search(r'^## '+str(n)+r'\. [^\n]+\n(.*?)(?=^## |\Z)',source,re.M|re.S)
    return [p.strip() for p in m[1].split('\n\n') if p.strip() and not p.strip().startswith(('!','---','**','|','¹'))]
def block(n,x,y,width=625,size=12.5):
    for s in section(n):y=para(x,y,s,width,size)
    return y
def heading(x,y,s):label(x,y,s,18,ink,'Display');return y-14
def finish():pdf.showPage()

rect(0,0,720,810,'#211B2A');label(44,765,'SVC BUILDATHON 2026   /   PS 02',12,'#D3B6FA')
label(41,680,'MarketTrace',72,'#FAF4EB','Display')
label(45,627,'Make the next rupee count.',28,'#DCC9F3','Display')
para(46,596,'A marketing decision workspace for comparing alternative futures, tracing their evidence and deciding what to fund.',590,16,'#E5DBEC')
image('parallel-desktop',46,501,628,'')
label(46,77,'HARAGAM DEEP SINGH    /    SOLE TEAM MEMBER',11,'#F2E8F6')
label(46,51,'AI-Powered Business Growth & Marketing Automation Platform',12,'#D6C8DE','Body');finish()

page(2,'Clicks can hide the cost of returns.','01  PROJECT OVERVIEW     /     02  PROBLEM STATEMENT')
y=block(1,46,642);y=heading(46,y-14,'The Playfield Toys decision');y=block(2,46,y)
image('command-desktop',46,min(y-8,490),565,'COMMAND CENTRE   /   Computed rollout, reserve and mature report coverage.');finish()

page(3,'From campaign evidence to a plan.','03  PROPOSED SOLUTION')
y=block(3,46,643);image('forensics',46,y-5,586,'FORENSICS   /   Inspect the source behind the apparent click leader.');finish()

page(4,'One fixture. One decision record.','04  SYSTEM ARCHITECTURE     /     05  TECHNOLOGIES AND TOOLS USED')
y=block(4,46,641)
for i,(title,sub) in enumerate([('Evidence','Records + cutoff'),('Model','Response + risk'),('Allocation','Search + verify'),('Decision','Trace + export')]):
    x=46+i*157;rect(x,y-77,143,71,'#E9E2F4' if i%2==0 else '#E2EBE6')
    label(x+10,y-34,title,18,ink,'Display');label(x+10,y-56,sub,9,muted)
    if i<3:label(x+145,y-45,'›',16,violet)
y=heading(46,y-116,'Technologies and tools');y=block(5,46,y)
y=heading(46,y-14,'06   Implementation methodology');block(6,46,y);finish()

page(5,'The range matters as much as the median.','07  AI/ML MODEL DETAILS')
y=para(46,640,section(7)[0]);rect(46,y-51,628,48,'#28212F')
label(61,y-34,'E[confirmed] = y × (1 − exp(−x/k)) / [(1 − exp(−h/k)) × (1 + s)]',12,'#E4CEF7','Mono')
y-=72
for s in section(7)[1:]:y=para(46,y,s)
for i,row in enumerate([('Strategy','Rollout','Reserve','P10 / P50 / P90'),('Equal split','₹100,000','₹0','Pending evidence'),('Click leader','₹100,000','₹0','505 / 604 / 721'),('Historical efficiency¹','₹100,000','₹0','1,056 / 1,261 / 1,496'),('MarketTrace','₹65,000','₹35,000','798 / 953 / 1,148')]):
    rect(46,y-26,628,26,'#292330' if i==0 else '#EAE4F4' if i==4 else '#FFFDF9')
    for x,t in zip([56,253,360,458],row):label(x,y-18,t,10,'#FFFFFF' if i==0 else ink,'Bold' if i in (0,4) else 'Body')
    y-=27
para(46,y-10,'¹ Evaluation-only baseline. Both single-ad baselines exceed their placement cap. Under optimized rollout, 1% of draws violated the ceiling. A 20% acquisition cost shock moved the median from 953 to 794.',size=11);finish()

page(6,'Where the evidence comes from.','08  DATASET INFORMATION     /     09  API INTEGRATIONS')
y=block(8,46,643);y=heading(46,y-10,'Live evidence ranking');y=block(9,46,y)
image('copilot',46,y-5,520,'COPILOT   /   Real local Ollama inference; figures and source IDs come from the ledger.');finish()

page(7,'One market. Multiple futures.','10  SCREENSHOTS OF THE APPLICATION')
y=image('parallel-shock',46,640,628,'PARALLEL MARKETS   /   A 20% acquisition shock moves the conditional median to 794.')
para(46,y,'The violet strands connect each origin to its direct alternatives. Duplicating a scenario creates another generation. Shared scales let the user compare two intervals while keeping failed baselines visible.')
finish()
page(8,'A proposal with a funding limit.','10  SCREENSHOTS OF THE APPLICATION   /   CONTINUED')
y=image('experiment',46,638,628,'EXPERIMENT LAB   /   Both arms and production costs are checked against reserve.')
para(46,y,'The original still and prepared opening hypothesis remain linked to a specific ad. The proposed ₹15,000 experiment is a separate decision from the ₹65,000 rollout. Decision Trace records the actual checks and exports a reproducible plan.')
finish()
page(9,'What the next campaign could teach us.','11  CHALLENGES FACED     /     12  FUTURE ENHANCEMENTS')
y=block(11,46,641);y=heading(46,y-10,'Future enhancements');y=block(12,46,y)
for title,link in [('SVC Buildathon','https://www.svctechai.com/buildathon.html'),('HackerRank Orchestrate · conceptual inspiration','https://github.com/interviewstreet/hackerrank-orchestrate-december26/blob/main/problem_statement.md')]:
    label(46,y-8,title,10,violet,'Body');pdf.linkURL(link,(46,y-12,350,y+4));y-=20
finish();pdf.save()

