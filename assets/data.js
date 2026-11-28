/* WealthBrain prototype: shared fictional data (desktop and phone). */
const PEOPLE = {
  esther:{name:'Esther-Grace Okonkwo', role:'Principal', ini:'EO', color:'#BDB4F3'},
  malvika:{name:'Malvika Singh', role:'Senior consultant', ini:'MS', color:'#ABC4ED'},
  mwengwe:{name:'Mwengwe Mpekansambo', role:'Privacy counsel', ini:'MM', color:'#B7DCC4'},
  qazybek:{name:'Qazybek Beken', role:'Consultant', ini:'QB', color:'#F5E9A0'}
};
const ME = 'esther';
const CLIENTS = {
  atlas:{name:'Atlas HR Cloud', ind:'HR technology', mk:['CA','CO','EU'], owner:'esther', contact:'Dana Whitfield, Head of Legal', color:'var(--yel)', ini:'AH', logo:'atlas',
    product:'Applicant tracking and resume screening for mid-size employers.',
    uses:['Ranks applicants with an automated resume-screening model','New: AI scoring of recorded video interviews','Applicant data from California, Colorado and the EU'],
    docs:['Privacy notice','Product documentation','Customer DPA'], read:'Nov 27', last:'Nov 12',
    regs:[['CCPA ADMT','Resume screening ranks applicants in California'],['Colorado AI Act','High-risk AI used in employment decisions'],['EU AI Act','AI used in recruitment is classed as high-risk']]},
  juniper:{name:'Juniper Market', ind:'E-commerce', mk:['CA','NY'], owner:'malvika', contact:'Sam Ortiz, Privacy Lead', color:'var(--lav)', ini:'JM', logo:'juniper',
    product:'Online marketplace for home and garden goods.',
    uses:['Personalized pricing and promotions','Targeted advertising with partners','Planned EU launch in Q2 2027'],
    docs:['Privacy notice','Cookie policy'], read:'Nov 27', last:'Oct 30',
    regs:[['CCPA/CPRA','Sells to California consumers'],['CCPA risk assessment','Profiling for personalized pricing'],['GDPR','Added Nov 27 for the planned EU launch']]},
  brightline:{name:'Brightline Software', ind:'B2B SaaS', mk:['CA','TX','EU'], owner:'mwengwe', contact:'Tom Becker, CTO', color:'var(--blue)', ini:'BS', logo:'brightline',
    product:'Sales platform with an AI lead-scoring feature.',
    uses:['Sells AI lead scoring to its customers','Processes contact data on behalf of customers'],
    docs:['Privacy notice','Security overview'], read:'Nov 20', last:'Nov 20',
    regs:[['CCPA ADMT','Customers may use scores to make decisions about consumers'],['GDPR','Processes personal data of people in the EU'],['EU AI Act','Sells AI features into the EU market']]},
  cedar:{name:'Cedar Health Partners', ind:'Digital health', mk:['CA','WA'], owner:'malvika', contact:'Lena Park, COO', color:'var(--green)', ini:'CH', logo:'cedar',
    product:'Virtual care scheduling and patient messaging.',
    uses:['Handles consumer health data','Sends appointment reminders by SMS'],
    docs:['Privacy notice','Consumer health data policy'], read:'Nov 3', last:'Nov 3',
    regs:[['CCPA/CPRA','Serves California residents'],['WA My Health My Data','Consumer health data of Washington residents']]},
  pioneer:{name:'Pioneer Lending Co.', ind:'Fintech', mk:['CA','TX'], owner:'mwengwe', contact:'Ravi Menon, General Counsel', color:'#E9D7C6', ini:'PL', logo:'pioneer',
    product:'Small-business loans with automated underwriting.',
    uses:['Automated credit decisions','Bank account data from open-banking providers'],
    docs:['Privacy notice','Model governance policy'], read:'Oct 22', last:'Oct 22',
    regs:[['CCPA ADMT','Automated decisions about loan applicants'],['GLBA','Financial institution handling consumer financial data']]},
  halo:{name:'Halo Learning', ind:'Edtech', mk:['CA','NY'], owner:'qazybek', contact:'Mia Chen, CEO', color:'#D9E7D2', ini:'HL', logo:'halo',
    product:'Reading app for primary schools.',
    uses:['Users under 13','Usage analytics for teachers'],
    docs:['Privacy notice','School data agreement'], read:'Nov 9', last:'Nov 9',
    regs:[['COPPA','Children under 13 use the app'],['CCPA/CPRA','Serves California families and schools']]}
};
const L = (s)=>s; // marker for literal HTML blocks
const SIGNALS = [
  {id:'admt', kind:'official', tag:'Official source', tone:'lav', title:'California ADMT compliance deadline approaches',
   meta:'Effective Jan 1, 2027 · California Privacy Protection Agency', conf:'High confidence', mid:false,
   src:'Regulator · CPPA', agency:'California Privacy Protection Agency', eff:'2027-01-01',
   trust:'Official regulator text', source:'https://cppa.ca.gov/',
   changed:'Businesses that use automated decisionmaking technology (ADMT) to make significant decisions about people, such as hiring, must give a pre-use notice, offer an opt-out or appeal, and answer access requests. Compliance starts January 1, 2027.',
   rows:[
    {c:'atlas', why:'Its resume-screening model ranks applicants for California employers, so customers’ hiring decisions may fall under ADMT.', st:'Needs scope review', tone:'yel',
     act:'Draft ADMT scope memo and customer notice pack', due:'Due Dec 11', type:'Memo', hrs:3.5, rule:'CCPA ADMT',
     subject:'California ADMT rules: what Atlas HR Cloud needs before January 1, 2027',
     body:L(`<p>Hi Dana,</p><p>California’s rules on automated decisionmaking technology (ADMT) apply from January 1, 2027.<sup>1</sup> Your resume-screening model ranks applicants for employers, so customers that hire in California will need ADMT notices, opt-outs and access responses, and they will ask you for the information to provide them.<sup>2</sup></p><p>We recommend three steps before the deadline:</p><ol><li>Map which customer workflows use the model to make or substantially support hiring decisions.</li><li>Prepare a customer notice pack: a plain-language description of the model, its inputs and how human review works.</li><li>Add product support for applicant opt-out and human-review requests.</li></ol><p>Happy to walk through the scoping on a 30-minute call next week.</p><p>Esther-Grace Okonkwo, Northlake Privacy Advisory</p>`),
     sources:['California Privacy Protection Agency, ADMT regulations (official source)','Atlas HR Cloud client profile and release notes (client-provided, Nov 2026)']},
    {c:'juniper', why:'Personalized pricing may not count as a “significant decision”, but the profiling may still need a risk assessment.', st:'Possible risk assessment', tone:'lav',
     act:'Send risk-assessment questionnaire to Juniper’s privacy lead', due:'Due Dec 15', type:'Email', hrs:2, rule:'CCPA risk assessment',
     subject:'Five quick questions about your pricing engine',
     body:L(`<p>Hi Sam,</p><p>California’s updated CCPA regulations add risk-assessment and ADMT duties, with key deadlines in 2027.<sup>1</sup> To check whether Juniper’s personalized pricing is in scope, could you answer five short questions by December 15?</p><ol><li>Which customer data feeds the pricing engine?</li><li>Do prices or offers change based on profiles or inferred traits, such as location, device or purchase history?</li><li>Are any prices or offers withheld from some customers?</li><li>Does a person review pricing rules before they go live?</li><li>Do you share pricing profiles with partners?</li></ol><p>Thanks, Malvika Singh, Northlake Privacy Advisory</p>`),
     sources:['California Privacy Protection Agency, CCPA regulations (official source)','Juniper Market privacy notice (client-provided, read Nov 27)']},
    {c:'brightline', why:'Sells lead scoring to customers; unclear whether any of them use it to make decisions about consumers.', st:'Further facts required', tone:'blue',
     act:'Email 3 fact-finding questions to Brightline', due:'Due Dec 18', type:'Email', hrs:1.5, rule:'CCPA ADMT',
     subject:'Three questions about your lead-scoring feature',
     body:L(`<p>Hi Tom,</p><p>California’s ADMT rules take effect on January 1, 2027.<sup>1</sup> Before we advise on whether they affect Brightline or your customers, we need three facts:</p><ol><li>Do any customers use lead scores to make decisions about individual consumers rather than businesses?</li><li>Can customers change how scores are calculated, or is the model fixed?</li><li>Do you store the scored individuals’ personal information yourselves, or only on your customers’ behalf?</li></ol><p>A short reply by December 18 is enough to finish the assessment.</p><p>Mwengwe Mpekansambo, Northlake Privacy Advisory</p>`),
     sources:['California Privacy Protection Agency, ADMT regulations (official source)','Brightline security overview (client-provided, read Nov 20)']}
   ]},
  {id:'juniper-eu', kind:'client', tag:'Client news', tone:'yel', title:'Juniper Market announces EU launch',
   meta:'Client press release · Nov 27', conf:'Medium confidence', mid:true,
   src:'Client news · Nov 27', agency:'Juniper Market press release',
   trust:'Single source: company announcement', source:null,
   changed:'Juniper Market plans to start selling in Germany and France in Q2 2027. EU customers bring GDPR obligations, and its pricing engine needs a check against GDPR’s rules on automated decisions.',
   rows:[
    {c:'juniper', why:'Selling to EU consumers from Q2 2027; customer data and pricing profiles will move between the EU and the US.', st:'New obligations', tone:'none',
     act:'Draft GDPR readiness plan for the EU launch', due:'Due Jan 8', type:'Plan', hrs:3, rule:'GDPR',
     subject:'EU launch: GDPR readiness plan (draft)',
     body:L(`<p>Hi Sam,</p><p>Congratulations on the EU launch. Before Juniper sells in Germany and France in Q2 2027, we suggest four workstreams:</p><ol><li>Appoint an EU representative, unless Juniper sets up an EU entity.<sup>1</sup></li><li>Update the privacy notice and cookie consent for EU visitors.</li><li>Map transfers of EU customer data to US systems and put a transfer mechanism in place.</li><li>Review the pricing engine against GDPR’s rules on automated decisions and profiling.<sup>1</sup></li></ol><p>We can turn this into a timeline once your launch date is fixed.</p><p>Malvika Singh, Northlake Privacy Advisory</p>`),
     sources:['General Data Protection Regulation, Articles 22 and 27 (official source)','Juniper Market press release, Nov 27 (client news)']}
   ]},
  {id:'atlas-ai', kind:'client', tag:'Product update', tone:'blue', title:'Atlas HR Cloud ships AI interview scoring',
   meta:'Client release notes · Nov 27', conf:'High confidence', mid:false,
   src:'Client release notes · Nov 27', agency:'Atlas HR Cloud release notes',
   trust:'Client’s own release notes', source:null,
   changed:'Atlas added AI scoring of recorded video interviews. It is a new automated step in hiring for customers in California, Colorado and the EU.',
   rows:[
    {c:'atlas', why:'A second automated hiring step, used in three regulated markets.', st:'Needs scope review', tone:'yel',
     act:'Add interview scoring to the ADMT scope memo', due:'Due Dec 15', type:'Addendum', hrs:1.5, rule:'Colorado AI Act, EU AI Act',
     subject:'Addendum: AI interview scoring',
     body:L(`<p>Hi Dana,</p><p>Atlas’s new AI scoring of recorded interviews is a second automated step in hiring.<sup>2</sup> We will add it to the ADMT scope memo and flag two more checks:</p><ol><li>Colorado’s AI Act, which sets duties for high-risk AI used in employment decisions.<sup>1</sup></li><li>The EU AI Act, which classes AI used in recruitment as high-risk.<sup>1</sup></li></ol><p>No action is needed from you yet; we will include both in next week’s call.</p><p>Esther-Grace Okonkwo, Northlake Privacy Advisory</p>`),
     sources:['Colorado AI Act and EU AI Act, Annex III (official sources)','Atlas HR Cloud release notes, Nov 27 (client-provided)']}
   ]}
];
const STATIC_ADV = [
  {id:'cedar-mhmd', c:'cedar', title:'Health data consent review', st:'In human review', tone:'lav', who:'malvika', type:'Memo',
   subject:'Washington My Health My Data Act: consent and policy review',
   body:`<p>Hi Lena,</p><p>Cedar’s appointment reminders and intake forms collect consumer health data from Washington residents. We reviewed the consent flow and the consumer health data policy, and recommend separate consent for collecting and for sharing health data, plus a clearer link to the policy on the booking page.</p><p>Malvika Singh, Northlake Privacy Advisory</p>`,
   sources:['Washington My Health My Data Act (official source)','Cedar Health consumer health data policy (client-provided)']},
  {id:'halo-coppa', c:'halo', title:'Children’s data audit', st:'Delivered Nov 9', tone:'gray', who:'qazybek', type:'Report',
   subject:'COPPA and California children’s data audit',
   body:`<p>Hi Mia,</p><p>Our audit found that parental consent is collected correctly for new accounts. Two follow-ups: shorten how long reading-session recordings are kept, and add a parent-facing summary of what teachers can see.</p><p>Qazybek Beken, Northlake Privacy Advisory</p>`,
   sources:['FTC COPPA Rule (official source)','Halo Learning school data agreement (client-provided)']}
];
/* Demo "today", and what the morning check screened out as not relevant to any client. */
const TODAY = new Date(2026, 10, 30);
const SCREENED = [['Regulator page updates, no rule change', 4], ['Client news, not material', 7]];
const SOURCES = [
  ['California Privacy Protection Agency','Regulations, enforcement actions and board meetings','Official source','6:00 AM'],
  ['Colorado Attorney General','AI Act rulemaking and guidance','Official source','6:00 AM'],
  ['European Commission','EU AI Act guidelines and codes of practice','Official source','6:00 AM'],
  ['European Data Protection Board','GDPR guidelines and opinions','Official source','6:00 AM'],
  ['Federal Trade Commission','COPPA and consumer protection actions','Official source','6:00 AM'],
  ['Washington Attorney General','My Health My Data Act guidance','Official source','6:00 AM'],
  ['Client release notes and press pages','24 clients, checked every morning','Client news','6:10 AM']
];

