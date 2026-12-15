import React from 'react';import{createRoot}from'react-dom/client';import'./styles.css';import{BrowserRouter,useLocation,Link,useNavigate}from'react-router-dom';
type Project={id:string;title:string;type:string;statement:string;challenge:string;role:string;focus:string[];image?:string;imageAlt?:string};
const projects:Project[]=[
{id:'01',title:'MBDI University',type:'Professional education',statement:'Turning complex professional knowledge into a journey learners can see, practise and apply.',challenge:'Make construction-related professional topics practical, assessable and engaging.',role:'Learning architecture, case-based activities, interactive eLearning, assessments and LMS learner journeys.',focus:['Curriculum','Scenario learning','LMS'],image:'https://id-preview--d6c638fa-4d3e-492e-956e-70c1370492d8.lovable.app/__l5e/assets-v1/f0333b3d-be8b-4cb1-9fa8-0f53e8961492/construction-strategy-course-dashboard.png',imageAlt:'Construction strategy course dashboard'},
{id:'02',title:'AfroCloud Technologies',type:'Technical learning',statement:'Structuring technical concepts around what learners need to demonstrate—not simply remember.',challenge:'Help learners progress from technical concepts to demonstrable skills.',role:'Technical curriculum, learning objectives, practical assessments and digital learning.',focus:['Technical education','Assessment','eLearning'],image:'/portfolio/carer/01-cover.jpg',imageAlt:'Related learning demonstration — carer'},
{id:'03',title:'CloudMyTribe',type:'Cloud learning',statement:'Designing clearer pathways through technical learning and certification-oriented development.',challenge:'Make cloud learning easier to navigate and sustain.',role:'Learning paths, microlearning, onboarding and workshop learning support.',focus:['Learning paths','Microlearning','Cloud'],image:'https://id-preview--d6c638fa-4d3e-492e-956e-70c1370492d8.lovable.app/__l5e/assets-v1/1a6ecd56-ff36-492d-90d1-6963278b606f/cloudmy-tribe-cloud-security-course.png',imageAlt:'CloudMyTribe cloud security course interface'},
{id:'04',title:'Cozy Earth',type:'Workplace learning',statement:'Connecting product knowledge to the real conversations people need to have at work.',challenge:'Move beyond product facts to confident, practical sales interactions.',role:'Product education and practical onboarding experiences for brand ambassadors.',focus:['Sales enablement','Onboarding','Multimedia'],image:'/portfolio/cozy-earth/01-hero.jpg',imageAlt:'Related learning demonstration — cozy earth'},
{id:'05',title:'Can You Survive a Day Online?',type:'Cybersecurity · CyberSafe Foundation',statement:'A 20-minute game-based learning experience that helps beginners practise everyday online safety.',challenge:'Help beginners recognise online risks and make safer decisions in everyday situations.',role:'Designed a simulated phone experience covering passwords, scams, two-step verification and oversharing. Background: CyberGirls Fellow, 2023.',focus:['Cloud security','Threat awareness','Technical learning'],image:'/portfolio/day-online/01-hero.jpg',imageAlt:'Related learning demonstration — day online'},
{id:'06',title:'Find Your Spark',type:'Concept prototype · Nova Pioneer',statement:'A reflective career-exploration concept that puts the learner—not the interface—at the centre.',challenge:'Make career exploration more reflective, participatory and learner-led.',role:'Concept prototype combining video, reflection, peer learning, quizzes and AI-coach concepts.',focus:['LXD prototype','AI concepts','Youth learning'],image:'/portfolio/find-your-spark/01-hero.png',imageAlt:'Related learning demonstration — find your spark'}
];
const companies=['MBDI University','AfroCloud Technologies','CloudMyTribe','Nova Pioneer','CyberSafe Foundation','Virtually Testing Foundation','Some Fine Day Pix'];
function CvDownload(){const [available,setAvailable]=React.useState(false);React.useEffect(()=>{let active=true;fetch('/Tessa_Angelika_Mmaitsi_CV(1).pdf',{method:'HEAD'}).then(r=>{if(active)setAvailable(r.ok&&/application\\/pdf/i.test(r.headers.get('content-type')||''))}).catch(()=>{});return()=>{active=false}},[]);return available?<a className="cvDownload" href="/Tessa_Angelika_Mmaitsi_CV(1).pdf" download="Tessa_Angelika_Mmaitsi_CV.pdf">Download CV ↓</a>:null}
function Portfolio(){const navigate=useNavigate();const[filter,setFilter]=React.useState('All');React.useEffect(()=>{const els=document.querySelectorAll('.reveal');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.14});els.forEach(el=>io.observe(el));return()=>io.disconnect()},[filter]);const filters=['All','Learning design','Technical','Cybersecurity','AI'];const visible=projects.filter(p=>filter==='All'||(filter==='Cybersecurity'&&p.id==='05')||(filter==='AI'&&p.id==='06')||(filter==='Technical'&&['02','03','05'].includes(p.id))||(filter==='Learning design'&&!['05'].includes(p.id)));return <><header><a className="mark" href="#top" aria-label="Tessa Angelika home">TA</a><nav aria-label="Primary"><a href="#work">Work</a><a href="#practice">Practice</a><a href="#about">About</a></nav><div className="headerActions"><CvDownload/><a className="contactLink" href="#contact">Start a conversation</a></div></header><main id="top"><section className="hero"><div className="signal"><span></span>Available for selected collaborations</div><p className="kicker">Learning Experience Designer <i/> Cybersecurity Practitioner</p><h1>I design learning that makes <em>complexity feel clear.</em></h1><div className="heroBottom"><p>I bring end-to-end experience designing and delivering digital learning for adult learners across professional, technical and educational contexts—combining learning design, AI-assisted production and cybersecurity practice.</p><a href="#work">Explore selected work <span>↓</span></a></div><div className="heroModulePreview"><Link to="/work/real-or-rendered"><img src="/portfolio/real-or-rendered/01-hero.jpg" alt="Real or rendered? Adaptive learning module preview"/><span>Explore an interactive learning experience ↗</span></Link></div><div className="path" aria-hidden="true"><span>DISCOVER</span><b></b><span>DESIGN</span><b></b><span>DEVELOP</span><b></b><span>DELIVER</span></div></section><section className="organizationStrip" style={{background:"#fff",color:"#222",padding:"26px 0",overflow:"hidden"}} aria-label="Organizations and collaborations"><p style={{color:"#222",textAlign:"center",fontSize:11,letterSpacing:".2em",margin:"0 0 20px"}}>EXPERIENCE ACROSS</p><div className="organizationMarquee" aria-label="Organization logos"><div>{[0,1].map(copy=><div className="organizationLogoSet" key={copy} aria-hidden={copy===1}>{['0008','0009','0010','0011'].map(n=><div className="organizationLogo" key={n}><img src={'/logos/organizations/IMG-20261214-WA'+n+'.jpg'} alt={copy===0?'Organization logo '+n.slice(-2):''} decoding="async"/></div>)}</div>)}</div></div></section><section className="work reveal" id="work"><div className="sectionHead"><div><p className="index">01 / SELECTED WORK</p><h2>Work is the evidence.</h2></div><p>Each project begins with a different problem. The constant is a learner-first approach to structure, interaction and application.</p></div><div className="filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} className={filter===f?'active':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="projectCount"><span>{String(visible.length).padStart(2,'0')} projects</span><span>Click a project to explore the case study</span></div><div className="projects">{visible.map((p,i)=><article className="project reveal" key={p.id} onClick={()=>navigate(p.id==="05"?"/work/day-online":`/work/${p.id}`)} role="link" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter")navigate(p.id==="05"?"/work/day-online":`/work/${p.id}`)}}><div className="projectTop"><span>{p.id}</span><span>{p.type}</span></div><div className="projectAction" aria-hidden="true"><span>View case study</span><b>↗</b></div><div className="projectVisual">{p.image?<img src={p.image} alt={p.imageAlt||`${p.title} project preview`} loading="lazy"/>:<><span>PROJECT IMAGE</span><small>Project evidence coming soon</small></>}</div><div className="projectBody"><div><h3>{p.title}</h3><p className="statement">{p.statement}</p></div><div className="projectMeta"><dl><div><dt>Challenge</dt><dd>{p.challenge}</dd></div><div><dt>My contribution</dt><dd>{p.role}</dd></div></dl><div className="chips">{p.focus.map(x=><span key={x}>{x}</span>)}</div></div></div></article>)}</div></section><section className="work" id="demos"><div className="sectionHead"><div><p className="index">LEARNING DEMONSTRATIONS</p><h2>Experience the learning.</h2></div><p>Explore interactive learning samples and the design decisions behind them.</p></div><div className="projects"><article className="project" style={{cursor:"pointer"}} onClick={()=>navigate("/work/construction-risk")}><div className="projectTop"><span>01</span><span>Case-based learning</span></div><div className="projectBody"><div><CourseCover slug="construction-risk" title="Why Do Construction Projects Fail?"/><h3>Why Do Construction Projects Fail?</h3><p className="statement">{authoredCases["construction-risk"].card}</p><Link to="/work/construction-risk" className="actionButton actionSecondary">View case study ↗</Link></div></div></article>{demoData.map((d,i)=><article className="project" key={d[0]} style={{cursor:"pointer"}} onClick={()=>navigate("/work/"+d[0])}><div className="projectTop"><span>{String(i+2).padStart(2,"0")}</span><span>{d[2]}</span></div><div className="projectBody"><div><CourseCover slug={d[0]} title={d[1]}/><h3>{d[1]}</h3><p className="statement">{authoredCases[d[0] as AuthoredSlug].card || authoredCases[d[0] as AuthoredSlug].subtitle}</p><Link to={"/work/"+d[0]} className="actionButton actionSecondary">View case study ↗</Link></div></div></article>)}</div></section><section className="practice reveal" id="practice"><div className="sectionHead"><div><p className="index">02 / PRACTICE</p><h2>Design, technology and security.</h2></div><p>Tools matter when they help create a better learning decision. My practice combines learning architecture with modern production and technical fluency.</p></div><div className="practiceGrid"><Practice n="01" title="Learning design" copy="Learner journeys, curriculum, scenario design, assessment and performance-focused experiences." tools="Articulate Storyline 360 · Articulate Rise 360 · Vyond · Camtasia · Canva"/><Practice n="02" title="Learning platforms" copy="Delivery, QA, learner support and structured learning paths across modern LMS environments." tools="Moodle · Tovuti · Canvas"/><Practice n="03" title="AI-enhanced production" copy="AI used deliberately to accelerate ideation, media production and learning development—not replace design judgement." tools="Synthesia · HeyGen · ElevenLabs · Noiz · Mindsmith"/><Practice n="04" title="Cybersecurity education" copy="Threat awareness, cloud security and security-focused learning design informed by technical practice." tools="MITRE ATT&CK Navigator · AttackIQ · Breach & Attack Simulation · Purple Teaming · Attack Flows · Jupyter Notebooks · IAM · AWS/Azure security"/></div></section><section className="about reveal" id="about"><p className="index">03 / ABOUT</p><div className="aboutGrid"><h2>Creative thinking.<br/>Structured learning.<br/><span>Technical depth.</span></h2><div><p className="large">I work at the intersection of learning design, digital education and technology.</p><p>My background in Theatre Arts and Film Technology shapes how I think about narrative, attention and experience. I am also pursuing a BSc in Computer Science, bringing deeper systems thinking to my work in cloud and cybersecurity. That combination helps me make technical knowledge understandable without making it simplistic.</p><p>Based in Nairobi, Kenya. I work with local and international teams and am available for full-time, contract and freelance opportunities.</p></div></div></section><section className="credentials reveal"><p className="index">04 / CREDENTIALS</p><div className="sectionHead"><div><h2>Learning depth. Technical credibility.</h2></div><p>Formal training across cloud, cybersecurity, IT service management and AI complements my learning-design practice.</p></div><div className="credentialGrid"><article><span>CLOUD</span><h3>AWS Certified Cloud Practitioner</h3><p>CLF-C02 · Score 804/1000 · 2024</p></article><article><span>CLOUD</span><h3>Microsoft Azure Fundamentals</h3><p>AZ-900 · 2023</p></article><article><span>SECURITY</span><h3>CyberGirls Cloud Security</h3><p>Grade A · 76.92/100 · 2023</p></article><article><span>SECURITY</span><h3>Junior Cybersecurity Analyst</h3><p>Cisco Networking Academy · 2023</p></article><article><span>SERVICE MANAGEMENT</span><h3>ITIL v4 Foundation</h3><p>2023</p></article><article><span>AI</span><h3>Future of AI</h3><p>BlueDot Impact · 2026</p></article></div></section><section className="experience reveal"><p className="index">05 / EXPERIENCE</p><div className="sectionHead"><div><h2>Across learning and security.</h2></div><p>My experience spans professional education, cloud learning, cybersecurity validation, youth learning and media education.</p></div><div className="experienceList"><div><b>2026 — Present</b><span>Program & Learning Experience Designer</span><small>Embrace Partners / MBDI University · Remote, USA</small></div><div><b>Apr 2025 — Dec 2025</b><span>eLearning Specialist</span><small>AfroCloud Technologies · Nairobi, Kenya</small></div><div><b>2024</b><span>Cybersecurity Validation Analyst · Internship</span><small>Virtually Testing Foundation · Remote, USA</small></div><div><b>2024 — Present</b><span>Volunteer L&D Consultant</span><small>CloudMyTribe · Nairobi, Kenya</small></div><div><b>2024</b><span>Learning Experience Designer</span><small>Nova Pioneer School · Nairobi, Kenya</small></div><div><b>2023</b><span>CyberGirls Fellow</span><small>CyberSafe Foundation · Remote, Nigeria</small></div><div><b>Jan 2024 — Mar 2025</b><span>Instructional Designer & IT Support</span><small>Some Fine Day Pix · Remote, Berlin, Germany</small></div></div></section><section className="process reveal"><p className="index">06 / HOW I WORK</p><div className="steps"><Step n="01" t="Discover" c="Learners, context, performance needs and constraints."/><Step n="02" t="Design" c="Outcomes, journeys, interactions and assessment."/><Step n="03" t="Develop" c="Scenarios, content, multimedia and accessible experiences."/><Step n="04" t="Improve" c="QA, delivery, feedback and evidence-led iteration."/></div></section><section className="contact reveal" id="contact"><p className="index">07 / CONTACT</p><h2>Have a learning problem<br/>worth solving?</h2><div className="contactBottom"><p>Let’s create something clear, useful and human.</p><div><CvDownload/><a href="mailto:tessangelika@gmail.com">tessangelika@gmail.com</a><a href="https://www.linkedin.com/in/tessammaitsi/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://drive.google.com/file/d/18J3NQsnghF2cuDqK1Ruu9wg6jXyKO5ud/view?usp=sharing" target="_blank" rel="noreferrer">Portfolio PDF ↗</a></div></div></section></main><footer><span>© {new Date().getFullYear()} Tessa Angelika Mmaitsi</span><span>Learning / Experience / Security</span></footer></>};
function App(){const {pathname:path,hash}=useLocation();React.useEffect(()=>{if(hash){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());}else window.scrollTo(0,0);},[path,hash]);if(path==='/work/construction-risk')return <ConstructionCase/>;const demo=demoData.find(d=>path==='/work/'+d[0]);if(demo)return <DemoCase d={demo}/>;if(path.startsWith('/work/'))return <CaseStudy/>;return <Portfolio/>}const relatedEvidence:Record<string,{slug:string,files:string[],label:string}>={
'01':{slug:'construction-risk',files:['04-photo-flashcards.png','06-clickable-building.png','11-knowledge-check.png'],label:'Related construction learning demonstration'},
'02':{slug:'carer',files:['04-mental-health-continuum.jpg','07-colleague-conversation.jpg','09-knowledge-check.jpg'],label:'Reimagined UGHE wellbeing course'},
'03':{slug:'cloud-security',files:['04-six-controls-flip-cards.jpg','05-audit-the-cloud-account.jpg','09-knowledge-check.jpg'],label:'Related Cloud Security Essentials demonstration'},
'04':{slug:'cozy-earth',files:['03-explore-the-robe.jpg','06-role-play.jpg','11-knowledge-check.jpg'],label:'Related ambassador training demonstration'},
'05':{slug:'day-online',files:['03-scam-or-safe.jpg','05-two-step-verification.jpg','09-shield-score.jpg'],label:'Related cybersecurity learning demonstration'},
'06':{slug:'find-your-spark',files:['04-quest-levels.png','06-sneak-peek.png','10-mobile-view.png'],label:'Related Nova Pioneer concept prototype'}
};
function RelatedEvidence({id}:{id:string}){const e=relatedEvidence[id];return <section className="supplementalEvidence"><p className="index">RELATED LEARNING DESIGN EVIDENCE</p><h2>{e.label}</h2><p>These screenshots illustrate the related learning demonstration, rather than independently verified original client deliverables.</p><div className="relatedEvidenceGrid">{e.files.map(file=><figure className="mediaEvidence" key={file}><img src={'/portfolio/'+e.slug+'/'+file} alt={file.replace(/^\\d+-/,'').replace(/\\.[^.]+$/,'').replaceAll('-',' ')} loading="lazy"/><figcaption>{file.replace(/^\\d+-/,'').replace(/\\.[^.]+$/,'').replaceAll('-',' ')}</figcaption></figure>)}</div><Link className="actionButton actionSecondary" to={'/work/'+e.slug}>Explore learning demonstration ↗</Link></section>}
function CaseStudy(){const id=useLocation().pathname.split('/')[2];const navigate=useNavigate();const p=projects.find(x=>x.id===id)||projects[0];if(p.id==='01')return <MBDICase navigate={navigate}/>;if(p.id==='05')return <AuthoredCase slug="day-online"/>;if(['02','03','04'].includes(p.id))return <DeepCase p={p} navigate={navigate}/>;return <main className="case"><button className="caseBack" onClick={()=>{if(window.history.length>1)navigate(-1);else navigate("/")}} aria-label="Go back">← Back</button><Link className="caseHome" to="/">TA / Home</Link><section className="caseHero"><p className="index">CASE STUDY / {p.id}</p><p className="caseType">{p.type}</p><h1>{p.title}</h1><p className="caseLead">{p.statement}</p><div className="caseCover"><CourseCover slug="find-your-spark" title="Related Find Your Spark concept prototype"/></div></section><section className="caseStory"><aside><span>THE BRIEF</span></aside><div><h2>The challenge</h2><p>{p.challenge}</p><h2>My contribution</h2><p>{p.role}</p></div></section><RelatedEvidence id={p.id}/><section className="caseStory"><aside><span>DESIGN APPROACH</span></aside><div><h2>From complexity to a clear learning journey.</h2><p>The work is structured around learner context, meaningful outcomes, purposeful interaction and opportunities to apply knowledge. </p><div className="caseSteps">{['Discover','Structure','Prototype','Develop','Evaluate'].map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div></div></section><section className="caseOutcome"><p className="index">REFLECTION / OUTCOME</p><h2>What changed because of the design?</h2><p>The prototype illustrates the intended learning experience; measured learner outcomes are not reported.</p><Link to="/#work">Explore more work →</Link></section></main>}function DeepCase({p,navigate}:{p:Project,navigate:any}){const map:any={
'02':{label:'TECHNICAL LEARNING',headline:'Turning technical concepts into demonstrable skills.',audience:'Technical learners developing practical capability',approach:['Clarify the skill','Sequence complexity','Practise application','Assess performance'],media:['CURRICULUM / PATHWAY','PRACTICAL ACTIVITY','LEARNING INTERFACE']},
'03':{label:'CLOUD LEARNING',headline:'A clearer pathway through cloud learning.',audience:'Learners navigating technical and certification-oriented development',approach:['Map the pathway','Reduce friction','Build momentum','Support progression'],media:['LEARNING PATH','MICROLEARNING','WORKSHOP / LMS']},
'04':{label:'WORKPLACE LEARNING',headline:'From product knowledge to confident conversations.',audience:'Brand ambassadors applying product knowledge in real customer interactions',approach:['Find the moments that matter','Model the conversation','Practise decisions','Reinforce confidence'],media:['ONBOARDING','PRODUCT LEARNING','PRACTICE EXPERIENCE']},
'05':{label:'CYBERSECURITY',headline:'Technical grounding for security-aware learning.',audience:'Technical and security-aware audiences',approach:['Understand the threat context','Translate complexity','Design for judgement','Keep technical integrity'],media:['CLOUD SECURITY','THREAT AWARENESS','TECHNICAL LEARNING']}
};const d=map[p.id];return <main className="case deepCase"><button className="caseBack" onClick={()=>{if(window.history.length>1)navigate(-1);else navigate("/")}}>← Back</button><Link className="caseHome" to="/">TA / Home</Link><section className="caseHero"><p className="index">CASE STUDY / {p.id}</p><p className="caseType">{d.label}</p><h1>{d.headline}</h1><p className="caseLead">{p.statement}</p><div className="caseCover">{p.image?<img src={p.image} alt={p.imageAlt||`${p.title} project evidence`}/>:<><span>{p.title.toUpperCase()} / HERO PROJECT IMAGE</span><small>Authentic project evidence coming soon</small></>}</div></section><section className="caseFacts"><div><span>ORGANIZATION</span><p>{p.title}</p></div><div><span>AUDIENCE</span><p>{d.audience}</p></div><div><span>FOCUS</span><p>{p.focus.join(' · ')}</p></div></section><section className="caseStory"><aside><span>01 / CHALLENGE</span></aside><div><h2>{p.challenge}</h2><p>{p.role}</p></div></section><RelatedEvidence id={p.id}/><section className="caseStory soft"><aside><span>02 / APPROACH</span></aside><div><h2>Design decisions anchored in what learners need to do.</h2><div className="caseSteps">{d.approach.map((x:string,i:number)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div></div></section><section className="caseOutcome"><p className="index">04 / REFLECTION</p><h2>What did the design make possible?</h2><p>This is where I’ll share verified outcomes, stakeholder or learner feedback and my reflection on what worked, what changed and what I learned.</p><Link to="/#work">Explore more work →</Link></section></main>}
function MBDICase({navigate}:{navigate:any}){return <main className="case flagship"><button className="caseBack" onClick={()=>{if(window.history.length>1)navigate(-1);else navigate("/")}}>← Back</button><Link className="caseHome" to="/">TA / Home</Link><section className="caseHero"><p className="index">FLAGSHIP CASE STUDY / MBDI UNIVERSITY</p><p className="caseType">Professional education · Learning experience design</p><h1>Making professional knowledge practical.</h1><p className="caseLead">A learning experience designed to move construction-related professional knowledge beyond content consumption and toward understanding, practice and application.</p><div className="caseCover"><img src="https://id-preview--d6c638fa-4d3e-492e-956e-70c1370492d8.lovable.app/__l5e/assets-v1/f0333b3d-be8b-4cb1-9fa8-0f53e8961492/construction-strategy-course-dashboard.png" alt="Construction strategy course dashboard"/></div></section><section className="caseFacts"><div><span>ROLE</span><p>Learning architecture · eLearning development · assessment design</p></div><div><span>FOCUS</span><p>Scenario learning · Professional education · LMS journey</p></div><div><span>DELIVERABLES</span><p>Interactive learning · Case activities · Assessments · LMS experience</p></div></section><section className="caseStory"><aside><span>01 / THE PROBLEM</span></aside><div><h2>Knowledge needed to become something learners could use.</h2><p>The design challenge was to make construction-related professional topics practical, assessable and engaging rather than simply presenting information for learners to read or remember.</p></div></section><section className="caseStory soft"><aside><span>02 / DESIGN RESPONSE</span></aside><div><h2>Structure the journey around application.</h2><p>My contribution spans learning architecture, case-based activities, interactive eLearning, assessments and the LMS learner journey. I want this case study to show the reasoning behind those decisions—not just the final screens.</p><div className="caseSteps">{['Understand','Structure','Design','Build','Evaluate'].map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div></div></section><RelatedEvidence id="01"/><section className="caseStory"><aside><span>03 / DESIGN DECISIONS</span></aside><div><h2>Show the thinking behind the interface.</h2><div className="decisionGrid"><article><b>01</b><h3>Case-based learning</h3><p>Connect concepts to situations learners can recognise and reason through.</p></article><article><b>02</b><h3>Purposeful interaction</h3><p>Use interaction where it supports attention, practice or decision-making—not decoration.</p></article><article><b>03</b><h3>Assessment</h3><p>Give learners opportunities to demonstrate understanding rather than rely on passive completion.</p></article><article><b>04</b><h3>Learner journey</h3><p>Organise the LMS experience so progression and next actions remain clear.</p></article></div></div></section><section className="caseOutcome"><p className="index">05 / OUTCOME + REFLECTION</p><h2>Evidence over claims.</h2><p>I’ll only share outcomes, learner feedback and project evidence that I can verify. Where evidence is still being assembled, I prefer to show the work clearly rather than make unsupported performance claims.</p><Link to="/#work">Explore more work →</Link></section></main>}
type Demo=[string,string,string,string,string,string,string,string[],string,string];const demoData:Demo[]=[["real-or-rendered","Real or Rendered?","Adaptive learning · Personal project","15 minutes","Families, professionals and finance teams","Teach verification habits rather than unreliable visual glitch detection.","A diagnostic sets a personal learning route; timed scam simulation and confidence-based assessment develop judgement.",["Adaptive diagnostic","Timed scam simulation","Confidence calibration","Safe phrase generator","Spaced retrieval"],"Pause, verify and call back; recognise pressure tactics and calibrate confidence.","https://claude.ai/artifact/BGLhtNN5mdEbT1SEwstqot"],["day-online","Can You Survive a Day Online?","Gamification · CyberSafe Foundation","20 minutes","Complete beginners and everyday phone users","Make everyday cybersecurity practical and approachable.","A simulated phone presents seven daily decisions with immediate feedback and a shield score.",["Password meter","Message sorting","Phishing hotspots","Two-step verification","Safe Wi-Fi","Oversharing"],"Build safer password, verification and sharing habits.","https://claude.ai/artifact/E2DbAhEp9BAawkw1wJDBNq"],["carer","Who Cares for the Carer?","Narrative learning · Reimagined UGHE course","20 minutes","Nurses, clinicians, students and health workers","Make wellbeing training approachable and psychologically safe.","Follow a nurse through one shift, practising skills through short interactive moments.",["Mood check-in","Continuum slider","Burnout matching","Look, Listen, Link chat","Wellbeing plan"],"Recognise burnout, support colleagues and build a personal wellbeing plan.","https://claude.ai/artifact/W7C8WcUfxzacCinXmYGNki"],["cloud-security","Cloud Security Essentials","Technical learning · CloudMyTribe","25 minutes","Beginners and aspiring cloud professionals","Clarify shared responsibility and prevent common cloud misconfigurations.","Practice-first activities combine a mock console audit, real breach case and branching workplace scenarios.",["Shared responsibility sorting","Six controls","Mock console audit","Capital One case timeline","Branching scenarios"],"Identify risky configurations and apply least privilege and safe cloud habits.","https://claude.ai/artifact/Tr219xJtWYh2jcP5tmjq6W"],["cozy-earth","Cozy Earth Ambassador Training","Retail and sales enablement","20 minutes","Brand ambassadors selling the Ribbed Terry Bath Collection","Move beyond product facts to confident customer conversations.","Practice product explanations, value-based selling and realistic sales decisions.",["Product hotspots","Price challenge","Branching sales role-play","Booth sequencing","Care instructions","Knowledge check"],"Present benefits, answer questions and guide customers without pressure.","https://claude.ai/artifact/59AWqikFZJc3BF6NynHrwR"],["find-your-spark","Find Your Spark","Nova Pioneer PSP concept prototype","22 minutes","Secondary learners aged 13–17 in Kenya and South Africa","Make career exploration reflective rather than exam-like.","A strengths-based three-level quest follows Kolb’s experiential cycle, with video, reflection and AI coach concepts.",["Spot My Spark","Mirror Moments","My Next Move","Spark Snapshot","AI safety guardrails"],"Identify two or three strengths and one dated next step.",""]];function CourseCover({slug,title}:{slug:string,title:string}){const file=slug==='carer'?'01-cover.jpg':slug==='find-your-spark'?'01-hero.png':'01-hero.jpg';return <img src={'/portfolio/'+slug+'/'+file} alt={title+' — course interface'} loading="lazy" decoding="async" style={{display:'block',width:'100%',height:'auto',borderRadius:'8px',margin:'24px 0'}}/>}
const galleryFiles:Record<string,string[]> = {"carer":["02-check-in.jpg","03-why-it-matters.jpg","04-mental-health-continuum.jpg","05-burnout-match.jpg","06-psychological-first-aid.jpg","07-colleague-conversation.jpg","08-wellbeing-plan.jpg","09-knowledge-check.jpg","10-shift-complete.jpg","11-mobile-view.jpg"],"cloud-security":["02-objectives.jpg","03-whose-job-is-it.jpg","04-six-controls-flip-cards.jpg","05-audit-the-cloud-account.jpg","06-real-breach-timeline.jpg","07-what-would-you-do.jpg","08-key-message.jpg","09-knowledge-check.jpg","10-completion.jpg","11-mobile-view.jpg","00-full-module (3).jpg"],"construction-risk":["02-objectives-hanging-sign.png","03-guess-the-stat.jpg","04-photo-flashcards.png","05-drag-and-drop.png","06-clickable-building.png","07-swipe-timeline.png","08-time-slider.jpg","09-takeaway.jpg","10-accordion.png","11-knowledge-check.png","12-completion.png","13-mobile-view.png","00-full-module (2).jpg"],"cozy-earth":["02-objectives (1).jpg","03-explore-the-robe.jpg","04-product-cards.jpg","05-price-challenge.jpg","06-role-play.jpg","07-build-the-rack.jpg","08-do-or-dont.jpg","09-true-or-false.jpg","10-ambassador-tip.jpg","11-knowledge-check.jpg","12-completion.jpg","13-mobile-view.jpg","00-full-module (1).jpg"],"day-online":["02-strong-password.jpg","03-scam-or-safe.jpg","04-red-flags.jpg","05-two-step-verification.jpg","06-public-wifi.jpg","07-software-update.jpg","08-oversharing.jpg","09-shield-score.jpg","10-mobile-view.jpg","00-full-module.jpg"],"find-your-spark":["02-real-talk.png","03-what-you-get.png","04-quest-levels.png","05-brian-story.png","06-sneak-peek.png","07-safe-space.png","08-start-quest.png","09-for-teachers.png","10-mobile-view.png","00-full-page.png"],"real-or-rendered":["02-adaptive-diagnostic.jpg","03-how-a-fake-is-made.jpg","04-real-case-reveal.jpg","05-live-simulation.jpg","06-confidence-check.jpg","07-safe-phrase.jpg","08-learning-profile.jpg","09-mobile-view.jpg","00-full-module.jpg"]};
const galleryContext: Record<string, Record<string, string>> = {
  'real-or-rendered': {'02':'The adaptive diagnostic gives learners a starting point before they practise spotting synthetic media.', '05':'Learners make a judgement inside a simulated encounter before the debrief.', '07':'A safe phrase gives learners a practical way to verify an identity.'},
  'day-online': {'03':'Learners practise deciding whether an online interaction is a scam or safe.', '05':'This screen introduces two-step verification as an account-protection habit.', '09':'The shield score shows learners their progress through the activities.'},
  carer: {'02':'The opening check-in invites carers to reflect before moving into the activities.', '05':'The matching exercise helps learners recognise signs of burnout.', '07':'The colleague conversation gives learners a chance to practise a supportive response.'},
  'cloud-security': {"10":"Completion includes a checklist and personal commitment.","11":"The course adapts to a phone screen.","02":"Learning objectives introduce the shared responsibility model and safe cloud habits.","04":"Flip cards introduce six controls and practical habits.","06":"A real breach is explored through a swipeable timeline.","07":"Workplace scenarios offer coaching on each choice.","08":"The key message reinforces safe cloud practices.","09":"The knowledge check provides explained feedback.",'03':'The activity asks learners to sort cloud security responsibilities.', '05':'An audit exercise puts account security decisions into practice.'},
  'cozy-earth': {"10":"A practical ambassador tip supports customer conversations.","11":"A knowledge check provides explained feedback.","12":"The final commitment invites ambassadors to craft an opening line.","13":"The module is designed for mobile use.","02":"Objectives introduce the ambassador training experience.","04":"Product cards pair prices and item details with customer needs.","05":"The price challenge practises communicating value.","07":"Learners sequence the booth and rack setup.","08":"A sorting activity reinforces care instructions.","09":"Customer FAQs offer answers ambassadors can use.",'03':'The robe exploration lets learners inspect the product details before the role-play.', '06':'The role-play shifts from product knowledge to a customer conversation.'},
  'find-your-spark': {"10":"The prototype is mobile-first.","02":"The quest opens with teen-friendly language.","03":"The page introduces what learners will take away.","05":"Brian’s story connects the quest to a relatable experience.","07":"Safety guardrails support a private and respectful experience.","08":"The quest invites learners to begin their self-discovery journey.","09":"The teacher section introduces the learning experience to educators.",'04':'The quest levels show the progression through the experience.', '06':'The sneak peek lets learners preview what comes next.'},
  'construction-risk': {"10":"Accordion principles connect learning back to the case.","11":"A knowledge check provides explained feedback.","12":"The final commitment encourages practical action.","13":"The module is mobile-friendly.","02":"The objectives progress from identifying to applying risk principles.","03":"A prediction slider invites learners to guess before revealing the figure.","04":"Photo flashcards connect root causes with on-site examples.","07":"A swipeable timeline explores the case.","08":"The time slider illustrates declining margin for error.","09":"The takeaway connects the case to practical risk thinking.",'05':'Learners sort evidence in a drag-and-drop activity.', '06':'Clickable building hotspots let learners examine parts of the case.'},
};

function CourseGallery({slug}:{slug:string}) {
  const files = galleryFiles[slug] ?? [];
  const carousel = files.filter(file => !file.startsWith('00-'));
  const complete = files.filter(file => file.startsWith('00-'));
  const [selected, setSelected] = React.useState(0);
  const [active, setActive] = React.useState<number|null>(null);
  const [zoom,setZoom] = React.useState(100);
  const scrollPane = React.useRef<HTMLDivElement>(null);
  const longImage = active!==null && files[active]?.startsWith('00-');
  React.useEffect(()=>{setZoom(100);if(scrollPane.current){scrollPane.current.scrollTop=0;scrollPane.current.scrollLeft=0;}},[active]);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const opener = React.useRef<HTMLElement|null>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const heading = React.useId();
  const label = (file:string) => file.startsWith('00-') ? 'Full module' : file.replace(/^\d+-/,'').replace(/\.[^.]+$/,'').replace(/ \(\d+\)$/,'').replace(/-/g,' ');
  const url = (file:string) => '/portfolio/'+slug+'/'+file;
  const select = (index:number) => setSelected((index+carousel.length)%carousel.length);
  const move = (step:number) => setActive(index=>index===null?null:(index+step+files.length)%files.length);
  const open = (file:string, button:HTMLElement) => { opener.current=button; setActive(files.indexOf(file)); };
  const close = () => {
    dialog.current?.close();
    setActive(null);
    opener.current?.focus();
  };
  React.useEffect(()=>{
    if(active!==null && !dialog.current?.open) dialog.current?.showModal();
  },[active]);
  React.useEffect(()=>{
    const row=track.current, item=row?.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if(!row || !item) return;
    const outer=row.getBoundingClientRect(), inner=item.getBoundingClientRect();
    if(inner.left<outer.left) row.scrollLeft+=inner.left-outer.left-4;
    if(inner.right>outer.right) row.scrollLeft+=inner.right-outer.right+4;
  },[selected]);
  if(!carousel.length) return null;
  const featured=carousel[selected];
  const mobile=featured.includes('mobile-view');
  const context=galleryContext[slug]?.[featured.slice(0,2)];
  return <section className="caseStory courseShowcase" aria-labelledby={heading}>
    <aside>COURSE GALLERY</aside>
    <div className="courseShowcaseBody">
      <h2 id={heading}>Inside the learning experience.</h2>
      <p>Explore the original course screens. Select a thumbnail to browse, or open the featured image full screen to inspect the details.</p>
      <figure className="courseFeature">
        <div className="courseFeatureStage">
          <div className={mobile?'courseDevice courseDevicePhone':'courseDevice courseDeviceBrowser'}>
            {!mobile&&<div className="courseBrowserBar" aria-hidden="true"><i/><i/><i/><span>COURSE PREVIEW</span></div>}
            <button type="button" className="courseFeatureImage" aria-label={'Open '+label(featured)+' full screen'} onClick={event=>open(featured,event.currentTarget)}>
              <img key={featured} src={url(featured)} alt={label(featured)} decoding="async" loading="lazy"/>
            </button>
          </div>
        </div>
        <figcaption className="courseFeatureMeta">
          <div aria-live="polite" aria-atomic="true">
            <span className="courseFrameType">{mobile?'PHONE VIEW':'COURSE SCREEN'} · {selected+1} / {carousel.length}</span>
            <h3>{label(featured)}</h3>
            {context&&<p>{context}</p>}
          </div>
          <div className="courseControls" aria-label="Featured screenshot controls">
            <button type="button" onClick={()=>select(selected-1)} aria-label="Previous screenshot">←</button>
            <button type="button" onClick={()=>select(selected+1)} aria-label="Next screenshot">→</button>
          </div>
        </figcaption>
      </figure>
      <div className="courseThumbnails" ref={track} role="group" aria-label="Course screenshot thumbnails">
        {carousel.map((file,index)=><button key={file} type="button" aria-current={selected===index?'true':undefined} aria-label={`Screenshot ${index+1}: ${label(file)}`} onClick={()=>select(index)}>
          <img src={url(file)} alt="" loading="lazy" decoding="async"/>
          <span>{String(index+1).padStart(2,'0')}</span>
        </button>)}
      </div>
      {!!complete.length&&<div className="courseComplete">{complete.map(file=><button key={file} type="button" onClick={event=>open(file,event.currentTarget)}>View full module screenshot ↗</button>)}</div>}
      <dialog className="courseViewer" ref={dialog} aria-label="Course screenshot viewer"
        onCancel={event=>{event.preventDefault();close();}}
        onKeyDown={event=>{
          if(!longImage&&event.key==='ArrowLeft'){event.preventDefault();move(-1);}
          if(!longImage&&event.key==='ArrowRight'){event.preventDefault();move(1);}
        }}>
        {active!==null&&<div className={longImage?"courseViewerBody courseViewerLong":"courseViewerBody"} style={longImage?{height:"100%",minHeight:0,justifyContent:"flex-start",overflow:"hidden"}:undefined}>
          <header style={{flexShrink:0}}><span aria-live="polite">{longImage?"Full module · Scroll to explore":`${active+1} / ${files.length}`}</span><button type="button" onClick={close} autoFocus>Close ×</button></header>
          {longImage?<><div className="courseControls" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:8,flexShrink:0}} aria-label="Image zoom controls"><button type="button" disabled={zoom<=75} onClick={()=>setZoom(z=>Math.max(75,z-25))} aria-label="Zoom out">−</button><span aria-live="polite">{zoom}%</span><button type="button" disabled={zoom>=300} onClick={()=>setZoom(z=>Math.min(300,z+25))} aria-label="Zoom in">+</button><button type="button" onClick={()=>setZoom(100)}>Reset</button></div><div ref={scrollPane} tabIndex={0} role="region" aria-label="Scrollable full module image" style={{width:"100%",flex:"1 1 0",minHeight:0,overflow:"auto",overscrollBehavior:"contain",borderRadius:8,background:"#211a1e"}}><div style={{width:`${zoom}%`,maxWidth: `${1100*zoom/100}px`,margin:"0 auto"}}><img key={files[active]} src={url(files[active])} alt={label(files[active])} style={{display:"block",width:"100%",height:"auto",maxHeight:"none",maxWidth:"none"}}/></div></div></>:<img src={url(files[active])} alt={label(files[active])}/>}
          <p>{label(files[active])}</p>
          <div className="courseControls"><button type="button" onClick={()=>move(-1)}>← Previous</button><button type="button" onClick={()=>move(1)}>Next →</button></div>
          <a href={url(files[active])} target="_blank" rel="noopener noreferrer">Open original size ↗</a>
        </div>}
      </dialog>
    </div>
  </section>;
}
const authoredCases = {
  "real-or-rendered": {
    "title": "Real or rendered?",
    "subtitle": "An adaptive e-learning experience on deepfakes and AI voice-cloning scams",
    "meta": [],
    "card": "A 15-minute adaptive course where AI safety, cybersecurity and learning design meet. It diagnoses what you know, sets your route, puts you under pressure in a live scam simulation, and measures how well your confidence matches your accuracy.",
    "link": "https://claude.ai/artifact/BGLhtNN5mdEbT1SEwstqot",
    "sections": [
      {
        "heading": "Why I made it",
        "items": [
          {
            "text": "AI can now fake a face or a voice from a few public clips. Most awareness training still tells people to \"look for glitches\", which no longer works. I wanted to teach the habit that does work: pause, verify, call back. And I wanted to show what modern learning design can do beyond slides and quizzes.",
            "list": false
          }
        ]
      },
      {
        "heading": "Audience",
        "items": [
          {
            "text": "Anyone who uses a phone. Families, professionals and finance teams. No tech background needed.",
            "list": false
          }
        ]
      },
      {
        "heading": "Learning objectives",
        "items": [
          {
            "text": "Explain how deepfakes and voice clones are made.",
            "list": true
          },
          {
            "text": "Recognise pressure tactics in AI-powered scams.",
            "list": true
          },
          {
            "text": "Respond to a suspicious call: pause, verify, call back.",
            "list": true
          },
          {
            "text": "Judge their own confidence more accurately.",
            "list": true
          },
          {
            "text": "Set up a family safe phrase.",
            "list": true
          }
        ]
      },
      {
        "heading": "What makes it state of the art",
        "items": [
          {
            "text": "Adaptive route: a 60-second diagnostic with confidence ratings sets a personal path. Learners who already know the basics skip them.",
            "list": true
          },
          {
            "text": "Discovery-based case study: learners reveal, face by face, that every person on the real $25.6M Arup video call was AI-generated.",
            "list": true
          },
          {
            "text": "Live, timed simulation: voice notes arrive with a 30-second countdown, recreating the panic scammers rely on. Three choices lead to three different endings.",
            "list": true
          },
          {
            "text": "Confidence-based assessment: being sure and wrong costs more than being unsure. A calibration chart shows accuracy when sure versus unsure, building metacognition.",
            "list": true
          },
          {
            "text": "Performance support: a family safe phrase generator turns FBI guidance into an action learners take before they leave.",
            "list": true
          },
          {
            "text": "Spaced retrieval: learners can set a reminder, and a 60-second refresher is waiting when they return three days later.",
            "list": true
          },
          {
            "text": "Learning profile: route, simulation outcome and score are shown back to the learner at the end.",
            "list": true
          }
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          {
            "text": "My personal brand: dark mauve, coral rose, warm gold and lavender, with Lora and Poppins.",
            "list": true
          },
          {
            "text": "Minimal text, one idea per section, learning by doing.",
            "list": true
          },
          {
            "text": "Facts sourced from CNN and Hong Kong police (Arup case) and FBI guidance on safe phrases.",
            "list": true
          },
          {
            "text": "Responsive, keyboard accessible, and no personal data leaves the browser.",
            "list": true
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Adaptive learning, scenario-based and simulation learning, certainty-based marking, spaced retrieval practice, and Kirkpatrick Levels 1 to 3 (reaction, learning and a real-world behaviour: setting up a safe phrase).",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "HTML5, CSS3 and JavaScript — interactive e-learning development.",
            "list": false
          }
        ]
      }
    ]
  },
  "day-online": {
    "title": "Can you survive a day online?",
    "subtitle": "Cybersecurity for complete beginners: a game-based e-learning module for CyberSafe Foundation",
    "meta": [],
    "card": "A 20-minute game played on a pretend phone. Beginners get through one day online, from passwords to scam texts to oversharing, and earn a shield score as they go.",
    "link": "https://claude.ai/artifact/E2DbAhEp9BAawkw1wJDBNq",
    "sections": [
      {
        "heading": "The challenge",
        "items": [
          {
            "text": "Most cyber attacks start with an everyday human moment: a tap, a reply, a reused password. People new to tech often find security training scary, technical or boring. CyberSafe Foundation needed something simple, practical and fun for people with no prior experience.",
            "list": false
          }
        ]
      },
      {
        "heading": "Audience",
        "items": [
          {
            "text": "Complete beginners, including students, career changers and everyday phone users. No tech background needed.",
            "list": false
          }
        ]
      },
      {
        "heading": "Learning objectives",
        "items": [
          {
            "text": "Create strong passphrases.",
            "list": true
          },
          {
            "text": "Spot scam messages and phishing red flags.",
            "list": true
          },
          {
            "text": "Turn on 2-step verification and protect their codes.",
            "list": true
          },
          {
            "text": "Choose safe networks and keep devices updated.",
            "list": true
          },
          {
            "text": "Think before sharing personal details online.",
            "list": true
          }
        ]
      },
      {
        "heading": "My approach",
        "items": [
          {
            "text": "I set the whole course on a phone, the device beginners use most. One day, seven moments, each a short level with one heading, one line and a hands-on task. A shield meter rewards good choices, so learners stay motivated and see their progress.",
            "list": false
          }
        ]
      },
      {
        "heading": "Levels and interactions",
        "items": [
          {
            "text": "Passwords: a live meter shows roughly how long a password would take to crack.",
            "list": true
          },
          {
            "text": "Scam or safe?: sort four messages, with a reason for each.",
            "list": true
          },
          {
            "text": "Red flags: tap the four warning signs in a phishing email.",
            "list": true
          },
          {
            "text": "2-step verification: switch it on, then handle a code-sharing scam.",
            "list": true
          },
          {
            "text": "Café Wi-Fi: choose the safe way to send money.",
            "list": true
          },
          {
            "text": "Updates: update tonight, or later?",
            "list": true
          },
          {
            "text": "Oversharing: spot three risks in a social post.",
            "list": true
          },
          {
            "text": "Shield score: a badge and six habits to start this week.",
            "list": true
          }
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          {
            "text": "Branded in CyberSafe Foundation blue, with a lime accent for rewards.",
            "list": true
          },
          {
            "text": "Minimal text: learners learn by doing, not reading.",
            "list": true
          },
          {
            "text": "Realistic local scenarios, such as mobile money scams, with all names and messages made up.",
            "list": true
          },
          {
            "text": "Gamified with a shield score for motivation and instant feedback.",
            "list": true
          },
          {
            "text": "Sourced statistic from the Verizon 2025 Data Breach Investigations Report.",
            "list": true
          },
          {
            "text": "Responsive and keyboard accessible.",
            "list": true
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Gamification, scenario-based learning, practice with immediate feedback, and Kirkpatrick Levels 1 and 2.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "HTML5, CSS3 and JavaScript — interactive e-learning development.",
            "list": false
          }
        ]
      }
    ]
  },
  "carer": {
    "title": "Who cares for the carer?",
    "subtitle": "Wellbeing for healthcare workers: an interactive story course",
    "meta": [
      "Reimagined from a Mental Health and Wellbeing course designed for learners at the University of Global Health Equity (UGHE), Rwanda, with AfroCloud Technologies"
    ],
    "card": "A 20-minute story course. Learners follow Aline, a ward nurse, through one shift, and practise five skills to protect their mind and support others.",
    "link": "https://claude.ai/artifact/W7C8WcUfxzacCinXmYGNki",
    "sections": [
      {
        "heading": "The challenge",
        "items": [
          {
            "text": "Healthcare workers care for everyone but themselves. Wellbeing training is often long, clinical and easy to skip. The original course was built in Articulate Rise. Here I reimagined it in a completely different format to show range: short, visual, and built around one character.",
            "list": false
          }
        ]
      },
      {
        "heading": "Audience",
        "items": [
          {
            "text": "Nurses, clinicians, students and health workers. No mental health background needed.",
            "list": false
          }
        ]
      },
      {
        "heading": "Learning objectives",
        "items": [
          {
            "text": "Read the mental health continuum.",
            "list": true
          },
          {
            "text": "Spot the three signs of burnout.",
            "list": true
          },
          {
            "text": "Use Look, Listen, Link to support someone in distress.",
            "list": true
          },
          {
            "text": "Reach a struggling colleague.",
            "list": true
          },
          {
            "text": "Build a simple wellbeing plan.",
            "list": true
          }
        ]
      },
      {
        "heading": "My approach",
        "items": [
          {
            "text": "One nurse, one shift, one screen at a time. A clock moves from 06:30 to 21:00, so every activity sits inside a real moment. Text is kept to a line or two per screen. Learners learn by doing: sliding, matching, choosing and planning.",
            "list": false
          }
        ]
      },
      {
        "heading": "Interactions",
        "items": [
          {
            "text": "Mood check-in: a weather-style check with a kind reply.",
            "list": true
          },
          {
            "text": "Tap to reveal: WHO and ILO figures on mental health at work.",
            "list": true
          },
          {
            "text": "Continuum slider: a face changes as Aline moves from thriving to unwell.",
            "list": true
          },
          {
            "text": "Burnout matching: thoughts matched to WHO's three signs.",
            "list": true
          },
          {
            "text": "Psychological first aid chat: a branching conversation using Look, Listen, Link.",
            "list": true
          },
          {
            "text": "Colleague chat: practice opening a supportive conversation.",
            "list": true
          },
          {
            "text": "Wellbeing plan: three habits, a warning sign and a go-to person.",
            "list": true
          },
          {
            "text": "Quiz and close: explained feedback and where to find support.",
            "list": true
          }
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          {
            "text": "Warm storybook look in paper, terracotta and plum, to feel safe for a sensitive topic.",
            "list": true
          },
          {
            "text": "Minimal text: one idea per screen, short sentences, no jargon.",
            "list": true
          },
          {
            "text": "Psychological safety: nothing personal leaves the learner's browser, and support contacts appear at the end.",
            "list": true
          },
          {
            "text": "Facts and frameworks sourced from WHO and the ILO.",
            "list": true
          },
          {
            "text": "Responsive and keyboard accessible.",
            "list": true
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Narrative and scenario-based learning, WHO Psychological First Aid (Look, Listen, Link), the mental health continuum model, and Kirkpatrick Levels 1 and 2.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "Articulate Rise 360 (original course); HTML5, CSS3 and JavaScript (reimagined demonstration).",
            "list": false
          }
        ]
      }
    ]
  },
  "cloud-security": {
    "title": "Cloud Security Essentials",
    "subtitle": "Interactive e-learning module for CloudMyTribe",
    "meta": [
      "Role: Volunteer L&D Consultant, Learning Experience Designer"
    ],
    "card": "A 25-minute interactive course that teaches beginners who secures what in the cloud, and how most cloud breaches really happen. Learners sort tasks, audit a mock cloud console, study a real breach and make decisions in on-the-job scenarios.",
    "link": "https://claude.ai/artifact/Tr219xJtWYh2jcP5tmjq6W",
    "sections": [
      {
        "heading": "The challenge",
        "items": [
          {
            "text": "CloudMyTribe supports people starting out in cloud careers. Many beginners assume the cloud provider keeps everything safe. In reality, most cloud security failures come from how the customer sets things up. Learners needed a practical, low-jargon way to understand the shared responsibility model and build safe habits before working in a real cloud account.",
            "list": false
          }
        ]
      },
      {
        "heading": "Audience",
        "items": [
          {
            "text": "Beginners and aspiring cloud professionals, including career changers with little or no security background.",
            "list": false
          }
        ]
      },
      {
        "heading": "Learning objectives",
        "items": [
          {
            "text": "Explain who is responsible for what in the cloud.",
            "list": true
          },
          {
            "text": "Describe six controls that protect cloud workloads.",
            "list": true
          },
          {
            "text": "Spot the most common cloud misconfigurations.",
            "list": true
          },
          {
            "text": "Apply least privilege and safe habits to real situations.",
            "list": true
          }
        ]
      },
      {
        "heading": "My approach",
        "items": [
          {
            "text": "I designed the module around doing, not reading. Every concept is practised straight away, and every activity gives instant, explained feedback. The course opens by challenging an assumption, moves into hands-on practice, grounds the lesson in a real breach, and ends with a commitment learners can act on the same week.",
            "list": false
          }
        ]
      },
      {
        "heading": "Interactions",
        "items": [
          {
            "text": "Guess the stat: a slider that asks learners to predict what share of cloud failures are the customer's fault, before revealing the real figures.",
            "list": true
          },
          {
            "text": "Whose job is it?: drag and drop on the shared responsibility model, with a tap fallback for phones.",
            "list": true
          },
          {
            "text": "Six controls: flip cards for identity and access, MFA, encryption, network rules, logging and backups, each with one habit to build.",
            "list": true
          },
          {
            "text": "Audit the account: a mock cloud console where learners find six risky settings among two safe ones.",
            "list": true
          },
          {
            "text": "Real breach: the Capital One 2019 case as a swipeable timeline with three lessons.",
            "list": true
          },
          {
            "text": "What would you do?: three branching workplace scenarios with coaching on every choice.",
            "list": true
          },
          {
            "text": "Knowledge check and completion: explained quiz feedback, a security checklist and a personal commitment box.",
            "list": true
          }
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          {
            "text": "Branded in CloudMyTribe teal and orange, with large, readable type.",
            "list": true
          },
          {
            "text": "Plain language throughout, with technical terms explained the first time they appear.",
            "list": true
          },
          {
            "text": "Every statistic is cited on the page (Gartner, IBM Cost of a Data Breach Report 2025, US Office of the Comptroller of the Currency).",
            "list": true
          },
          {
            "text": "Fully responsive and keyboard accessible.",
            "list": true
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Scenario-based learning, practice with immediate feedback, and Kirkpatrick Levels 1 and 2 built in through the knowledge check and commitment.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "HTML5, CSS3 and JavaScript — interactive e-learning development.",
            "list": false
          }
        ]
      }
    ]
  },
  "cozy-earth": {
    "title": "Cozy Earth Ambassador Training: an interactive retail sales module",
    "subtitle": "Learning experience design · Retail and sales enablement",
    "meta": [
      "My role: Learning experience designer. I handled the learning design, scripting, interaction design, visual design and the introduction video.",
      "Audience: Brand ambassadors selling the Ribbed Terry Bath Collection in-store at Costco",
      "Format: About 20 minutes, self-paced, mobile-friendly, built as a scrolling interactive module (Rise-style)."
    ],
    "card": "A 20-minute interactive retail training module where brand ambassadors explore products, practise sales conversations and make decisions in realistic in-store scenarios.",
    "link": "https://claude.ai/artifact/59AWqikFZJc3BF6NynHrwR",
    "sections": [
      {
        "heading": "THE CHALLENGE",
        "items": [
          {
            "text": "Brand ambassadors often start a shift after a quick product sheet and a pep talk. They know the price, but not how to talk about value, handle questions or set up a display that looks premium. The goal was to get them confident and selling from day one.",
            "list": false
          }
        ]
      },
      {
        "heading": "MY APPROACH",
        "items": [
          {
            "text": "I designed the training around practice, not reading. Ambassadors explore the product, rehearse the exact words to use, and make decisions in realistic situations before they meet a real customer. The visual design mirrors the brand: calm, warm and premium, so the training itself models the \"life-changing luxury\" experience they are expected to deliver.",
            "list": false
          }
        ]
      },
      {
        "heading": "WHAT I BUILT",
        "items": [
          {
            "text": "Clickable hotspots on a real robe photo, each feature paired with a \"Say it\" line for customers",
            "list": true
          },
          {
            "text": "Product flip cards with prices, item numbers and who each piece suits",
            "list": true
          },
          {
            "text": "A price challenge: choose the answer that anchors value, not just the number",
            "list": true
          },
          {
            "text": "A branching role-play through the four-step sales model (Engage, Discover, Educate, Close) with coaching on every choice",
            "list": true
          },
          {
            "text": "A sequencing activity for the booth and clothing rack setup",
            "list": true
          },
          {
            "text": "Drag-and-drop care instructions (do or don't)",
            "list": true
          },
          {
            "text": "True or false customer FAQs, each with the answer to give",
            "list": true
          },
          {
            "text": "A knowledge check with explained feedback and a final commitment: the ambassador's own opening line",
            "list": true
          },
          {
            "text": "An introduction video welcoming ambassadors to the brand",
            "list": true
          }
        ]
      },
      {
        "heading": "OUTCOME",
        "items": [
          {
            "text": "Ambassadors leave able to present the collection, communicate features and benefits, handle common questions, set up a premium booth and guide customers to a purchase without pressure.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "Canva — visual design; HTML5, CSS3 and JavaScript — interactive module development.",
            "list": false
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Scenario-based learning, practice-first design, Bloom's Taxonomy",
            "list": false
          }
        ]
      }
    ]
  },
  "find-your-spark": {
    "title": "Find Your Spark: a self-discovery quest for teens",
    "subtitle": "Learning experience design · Nova Pioneer PSP prototype",
    "meta": [
      "My role: Learning experience designer. I handled concept, learning design, scriptwriting, visual design and the interactive prototype.",
      "Audience: Secondary learners aged 13 to 17 in Kenya and South Africa",
      "Format: 22-minute mobile-first quest with video, an AI coach and peer sharing"
    ],
    "card": "A 22-minute mobile-first self-discovery prototype for teens, combining storytelling, reflection, an AI-coach concept and peer sharing to explore strengths and future possibilities.",
    "link": "",
    "sections": [
      {
        "heading": "THE CHALLENGE",
        "items": [
          {
            "text": "Teens are asked \"What do you want to be?\" long before they know what they enjoy. Career quizzes feel like exams, so many switch off.",
            "list": false
          }
        ]
      },
      {
        "heading": "MY APPROACH",
        "items": [
          {
            "text": "I flipped the question. Instead of choosing a path, learners spot their \"sparks\", the moments when they feel most like themselves. The design is strengths-based and follows Kolb's experiential cycle: notice, reflect, act. It's framed as a 3-level game, written in teen language, and styled like a personal scrapbook so it feels like theirs, not school's.",
            "list": false
          }
        ]
      },
      {
        "heading": "WHAT I BUILT",
        "items": [
          {
            "text": "A 3-level learning journey: Spot My Spark, Mirror Moments, My Next Move",
            "list": true
          },
          {
            "text": "A 60-second video script set in Nairobi",
            "list": true
          },
          {
            "text": "A vibe-check quiz and a personalised \"Spark Snapshot\" card",
            "list": true
          },
          {
            "text": "Safety guardrails for an AI coach working with young people: no personal data, a clear route to a trusted adult, no labelling, private journals",
            "list": true
          },
          {
            "text": "An evaluation plan across three levels: reaction, learning and behaviour change",
            "list": true
          }
        ]
      },
      {
        "heading": "OUTCOME",
        "items": [
          {
            "text": "Learners leave with 2 to 3 named strengths, real proof for each, and one dated next step.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "Canva, Miro, Lovable and Vercel — visual design, prototyping and web delivery.",
            "list": false
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Kolb's Experiential Learning Cycle, strengths-based design, Kirkpatrick Model",
            "list": false
          }
        ]
      }
    ]
  },
  "construction-risk": {
    "title": "Why Do Construction Projects Fail? An interactive e-learning module",
    "subtitle": "Learning experience design · Case-based scenario learning",
    "meta": [
      "My role: Learning experience designer. I handled the learning design, research and fact-checking, interaction design and visual design.",
      "Audience: Construction professionals, contractors and business owners who manage projects but are new to formal risk thinking",
      "Format: About 25 minutes, self-paced, mobile-friendly, built as a scrolling interactive module (Rise-style)."
    ],
    "card": "A 25-minute case-based module that helps construction professionals recognise project risks through a real-world case, interactive exploration and practical decision-making.",
    "link": "https://claude.ai/artifact/3V5oWjvZh67ewFUhwqhdPV",
    "sections": [
      {
        "heading": "THE CHALLENGE",
        "items": [
          {
            "text": "Construction projects fail at a shocking rate, yet most training on risk is dry and abstract. Learners nod along to \"plan better\" and change nothing. I needed them to feel how small, ordinary decisions add up to disaster.",
            "list": false
          }
        ]
      },
      {
        "heading": "MY APPROACH",
        "items": [
          {
            "text": "I built the module around one real, well-documented event: the 2021 collapse of Champlain Towers South in Surfside, Florida. Learners predict, sort and explore before they are told. Every interaction asks them to do something, not just read. Objectives follow Bloom's taxonomy, moving from describing and identifying to analysing and applying.",
            "list": false
          }
        ]
      },
      {
        "heading": "WHAT I BUILT",
        "items": [
          {
            "text": "\"Guess the stat\" slider: learners predict how many megaprojects go over budget, then compare their guess with the real figure",
            "list": true
          },
          {
            "text": "Photo flashcards for the five root causes of failure, each flipping to a real on-site example",
            "list": true
          },
          {
            "text": "Drag-and-drop sorting: learners match five site reports to the cause behind them, with instant feedback",
            "list": true
          },
          {
            "text": "A clickable cross-section of the building with hotspots revealing what failed, where and when",
            "list": true
          },
          {
            "text": "A swipeable case timeline, from the 2018 warning to the 2021 collapse",
            "list": true
          },
          {
            "text": "A \"time slider\" showing how the building ran out of margin for error, based on NIST's June 2026 findings",
            "list": true
          },
          {
            "text": "Accordion principles linked back to the case, a knowledge check with explained feedback, and a personal commitment at the end",
            "list": true
          }
        ]
      },
      {
        "heading": "ACCURACY",
        "items": [
          {
            "text": "Every figure is sourced (McKinsey & Company; McKinsey Global Institute; NBC News, NPR and AP reporting). The case reflects the US National Institute of Standards and Technology (NIST) technical findings published in June 2026.",
            "list": false
          }
        ]
      },
      {
        "heading": "OUTCOME",
        "items": [
          {
            "text": "Learners leave able to name the five root causes, explain how they combined in a real collapse, and commit to one action using three principles: assess early, communicate openly, act on warnings.",
            "list": false
          }
        ]
      },
      {
        "heading": "Tools",
        "items": [
          {
            "text": "Canva — visual design; HTML5, CSS3 and JavaScript — interactive module development.",
            "list": false
          }
        ]
      },
      {
        "heading": "Frameworks",
        "items": [
          {
            "text": "Bloom's Taxonomy, case-based learning, scenario-based practice",
            "list": false
          }
        ]
      }
    ]
  }
};
type AuthoredSlug = keyof typeof authoredCases;
const hostedPdfs:Record<string,string> = {"carer":"/portfolio/carer/course.pdf","cloud-security":"/portfolio/cloud-security/course.pdf","construction-risk":"/portfolio/construction-risk/Why Construction Projects Fail - Interactive Module - Tessa Angelika Mmaitsi.pdf","cozy-earth":"/portfolio/cozy-earth/Cozy Earth Ambassador Training - Interactive Module - Tessa Angelika Mmaitsi.pdf","day-online":"/portfolio/day-online/course.pdf","find-your-spark":"/portfolio/find-your-spark/course.pdf","real-or-rendered":"/portfolio/real-or-rendered/course.pdf"};
function CoursePdf({slug}:{slug:string}){const path=hostedPdfs[slug];return path?<section className="caseStory"><aside>COURSE DOCUMENT</aside><div><h2>Explore the complete course PDF.</h2><p>Read the original course document at your own pace.</p><div style={{display:"flex",flexWrap:"wrap",gap:16}}><a className="actionButton actionSecondary" href={path} target="_blank" rel="noopener noreferrer">Preview PDF ↗</a><a className="actionButton actionSecondary" href={path} download={slug+"-course.pdf"}>Download PDF ↓</a></div></div></section>:null;}
function AuthoredCase({slug}:{slug:AuthoredSlug}) {
 const d=authoredCases[slug];
 return <main className="case"><Link className="caseBack" to="/#demos">← Portfolio</Link><section className="caseHero"><p className="index">LEARNING DEMONSTRATION</p><p className="caseType">{d.subtitle}</p><h1>{d.title}</h1>{d.card&&<p className="caseLead">{d.card}</p>}<div className="caseActions">{d.link&&<a className="actionButton actionPrimary" href={"/courses/"+slug+"/index.html"} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> Launch module <span aria-hidden="true">↗</span></a>}{hostedPdfs[slug]&&<a className="actionButton actionSecondary" href={hostedPdfs[slug]} target="_blank" rel="noopener noreferrer">Preview PDF ↗</a>}</div><CourseCover slug={slug} title={d.title}/></section>{d.meta.length>0&&<section className="caseFacts">{d.meta.map((m,i)=><div key={i}><p>{m}</p></div>)}</section>}{d.sections.map((section,i)=><React.Fragment key={section.heading}><section className="caseStory"><aside>{String(i+1).padStart(2,'0')} / {section.heading.toUpperCase()}</aside><div><h2>{section.heading}</h2>{section.items.every(x=>x.list)?<ul style={{paddingLeft:'1.3em',lineHeight:1.7}}>{section.items.map((x,j)=><li key={j} style={{marginBottom:'12px'}}>{x.text}</li>)}</ul>:section.items.map((x,j)=><p key={j}>{x.text}</p>)}{section.heading.toLowerCase()==='outcome'&&<small>Intended learning outcomes; measured results are not reported.</small>}</div></section>{/^(Interactions|Levels and interactions|What makes it state of the art|WHAT I BUILT)$/.test(section.heading)&&<CourseGallery key={slug} slug={slug}/>}</React.Fragment>)}<CoursePdf slug={slug}/><section className="caseOutcome"><Link className="actionButton actionSecondary" to="/#demos">Explore more work →</Link></section></main>
}
function DemoCase({d}:{d:Demo}){return <AuthoredCase key={d[0]} slug={d[0] as AuthoredSlug}/>}
function ConstructionCase(){return <AuthoredCase slug="construction-risk"/>}
function Practice({n,title,copy,tools}:{n:string,title:string,copy:string,tools:string}){return <article><span>{n}</span><h3>{title}</h3><p>{copy}</p><small>{tools}</small></article>}function Step({n,t,c}:{n:string,t:string,c:string}){return <div><span>{n}</span><h3>{t}</h3><p>{c}</p></div>}createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>);