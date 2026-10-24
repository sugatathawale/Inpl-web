/* Single source of truth for INPL site content. */

export interface Capability {
  id: string;
  num: string;
  title: string;
  tagline: string;
  body: string;
  produces: string;
  entry: string;
}

export const capabilities: Capability[] = [
  {
    id: 'policy-design',
    num: '01',
    title: 'Policy Design & Governance',
    tagline: 'Turn public problems into workable policy and governance frameworks that can move through institutions.',
    body: 'From problem framing to scheme architecture, concept notes, DPRs, governance frameworks and decision-ready policy documents that an institution can actually sanction.',
    produces: 'Scheme architecture · Concept notes · DPRs · Cabinet notes · GR analysis · Budget translation',
    entry: '“We have an idea. How do we turn it into a workable policy?”',
  },
  {
    id: 'delivery',
    num: '02',
    title: 'Delivery & Last-Mile Execution',
    tagline: 'Design the systems that take a policy from approval to actual citizen access and receipt.',
    body: 'From institutional roles and workflows to accountability, coordination and operating systems that make public action easier to execute on the ground.',
    produces: 'Beneficiary saturation · Camp models · Seva Kendra · Cadre capacity · Documentation · Grievance loops',
    entry: '“The scheme exists. Why isn’t it reaching everyone?”',
  },
  {
    id: 'research',
    num: '03',
    title: 'Research, Data & Impact',
    tagline: 'Combine field evidence and quantitative analysis to understand what is changing and why.',
    body: 'From PRA and FGDs to citizen surveys, spatial and quantitative analysis, monitoring frameworks and the evidence needed for course correction.',
    produces: 'PRA · FGDs · Citizen surveys · Constituency mapping · Impact assessment · M&E',
    entry: '“We have data. What are people actually experiencing?”',
  },
  {
    id: 'political',
    num: '04',
    title: 'Communication & Political Strategy',
    tagline: 'Connect public delivery with strategic communication, leadership positioning and citizen understanding.',
    body: 'From stakeholder and issue mapping to public communication, leadership positioning, awareness, digital systems and narrative measurement.',
    produces: 'Leader positioning · Public connect · Awareness campaigns · Digital war rooms · Narrative measurement',
    entry: '“People don’t understand what the initiative is doing.”',
  },
  {
    id: 'pr',
    num: '05',
    title: 'Public Relations & Strategic Communications',
    tagline: 'Build public understanding, institutional credibility and leadership communication around important public work.',
    body: 'Communication designed around actual public needs, institutional intent and the citizen journey — not communication for its own sake.',
    produces: 'PR strategy · Media relations · Leadership communication · Public narrative · Stakeholder communication',
    entry: '“The work is real, but the public understanding is not.”',
  },
  {
    id: 'capacity',
    num: '06',
    title: 'Capacity Building & Institutional Strengthening',
    tagline: 'Strengthen the people, processes and institutions that must carry a programme forward after the intervention.',
    body: 'We strengthen the existing organisation with training, role clarity, reporting systems and process design rather than building a parallel structure that disappears.',
    produces: 'Training programmes · Frontline capacity · Leadership development · Process design · Toolkits & SOPs',
    entry: '“The programme is good, but the machinery is fragmented.”',
  },
];

export interface Step {
  tag: string;
  title: string;
  body: string;
  output: string;
}

export const steps: Step[] = [
  { tag: '01 · Diagnose', title: 'Understand & Own', body: 'Field surveys, stakeholder mapping and focus groups establish the problem as people experience it — building local ownership from the first week.', output: 'Diagnostic Report' },
  { tag: '02 · Co-create', title: 'Build the response', body: 'Design-thinking workshops bring communities, practitioners and institutions into the same solution process, rather than a review meeting.', output: 'Solution Blueprint' },
  { tag: '03 · Plan', title: 'Make it executable', body: 'DPRs, financial modelling, feasibility and risk planning turn the proposition into an executable plan.', output: 'Bankable Project Plan' },
  { tag: '04 · Execute', title: 'Take it to the field', body: 'Implementation management and continuous capacity building translate the plan into actual delivery.', output: 'Rollout & Cadre' },
  { tag: '05 · Monitor', title: 'Learn & iterate', body: 'Real-time delivery data, field verification and social audits reveal where the system needs to adapt.', output: 'Adaptive Policy' },
  { tag: '06 · Amplify', title: 'Institutionalise', body: 'Communication, leadership visibility and institutionalisation help useful work scale without losing credibility.', output: 'Scale & Visibility' },
];

export interface Model {
  num: string;
  title: string;
  desc: string;
  items: string[];
  output: string;
}

export const models: Model[] = [
  { num: '01', title: 'Diagnose', desc: 'For problems that are visible but not yet properly understood.', items: ['Field research', 'Stakeholder mapping', 'Delivery-gap analysis', 'Diagnostic synthesis'], output: 'Diagnostic & priority map' },
  { num: '02', title: 'Design', desc: 'For ideas that need to become feasible institutional propositions.', items: ['Policy architecture', 'Concept notes', 'DPRs & financial logic', 'Implementation design'], output: 'Decision-ready blueprint' },
  { num: '03', title: 'Deliver', desc: 'For programmes where execution and citizen access are the constraint.', items: ['Rollout architecture', 'Capacity building', 'Camp / access models', 'Delivery tracking'], output: 'Delivery system & dashboard logic' },
  { num: '04', title: 'Transform', desc: 'For institutions that need an integrated intervention across the chain.', items: ['Diagnosis + design', 'Implementation support', 'Monitoring & learning', 'Strategic communication'], output: 'Integrated policy-to-impact architecture' },
];

export interface Problem {
  tag: string;
  quote: string;
  body: string;
  flow: string;
}

export const problems: Problem[] = [
  { tag: 'Policy', quote: 'We have an idea. How do we turn it into a workable policy?', body: 'Move from problem definition to policy architecture, institutional roles, feasibility and decision-ready documentation.', flow: 'Diagnostic → Concept → DPR' },
  { tag: 'Delivery', quote: 'The scheme exists. Why isn’t it reaching everyone?', body: 'Find the friction between eligibility, access, documentation, frontline systems and actual receipt.', flow: 'Map → Enable → Deliver → Verify' },
  { tag: 'Intelligence', quote: 'We have data. What are people actually experiencing?', body: 'Combine field research, stakeholder intelligence, quantitative evidence and structured feedback to inform decisions.', flow: 'Field evidence → Analysis → Brief' },
  { tag: 'Institution', quote: 'The programme is good, but the machinery is fragmented.', body: 'Clarify roles, workflows, coordination mechanisms, capacity requirements and accountability loops.', flow: 'Operating model → Roles → Cadre' },
  { tag: 'Communication', quote: 'People don’t understand what the initiative is doing.', body: 'Build communication around actual public needs, institutional intent and the citizen journey.', flow: 'Audience → Narrative → Channels' },
  { tag: 'Measurement', quote: 'We can report activity. Can we prove what changed?', body: 'Build measurement around access, receipt, verification, feedback, attribution and outcomes that can be credibly evidenced.', flow: 'Baseline → Track → Verify → Learn' },
];

export interface Work {
  kicker: string;
  title: string;
  body: string;
  status: string;
  cover: { type: 'img'; src: string } | { type: 'art'; variant: string };
}

export const selectedWork: Work[] = [
  { kicker: 'Political Consulting · Operating System', title: 'CivicOS', body: 'A proposed full-stack political operating system for constituency engagement, field intelligence, governance facilitation and strategic leadership support.', status: 'Strategic framework', cover: { type: 'img', src: '/img/img10.jpg' } },
  { kicker: 'AI · Pune · Blueprint', title: 'Project AI-Mpower', body: 'A strategic communications blueprint positioning Pune as a hub of AI literacy, with audience-specific engagement for students, MSMEs and professionals.', status: 'Proposal', cover: { type: 'art', variant: 'pattern-a' } },
  { kicker: 'Public Health · Governance', title: 'VISHWAS', body: 'A proposed integrated public-health accountability and citizen-connect system linking ground intelligence, service delivery, feedback and communication.', status: 'Proposal', cover: { type: 'art', variant: 'pattern-b' } },
  { kicker: 'Agriculture · Odisha', title: 'Project Utkarsh', body: 'A 12-month implementation blueprint for animal husbandry, built around doorstep delivery, mobile solution camps, training and real-time monitoring.', status: 'Implementation plan', cover: { type: 'art', variant: 'pattern-c' } },
  { kicker: 'Entrepreneurship · Maharashtra', title: 'Mukhyamantri Udyam Prabhodhini', body: 'An end-to-end entrepreneurship ecosystem proposal built around outreach, skills, technical assistance, market access and continuous evolution.', status: 'Policy proposal', cover: { type: 'art', variant: 'pattern-d' } },
  { kicker: 'Political Intelligence · Institutional Design', title: 'State Political Insight Bureau', body: 'A proposed non-electoral intelligence architecture combining field research, digital listening, rapid sentiment capture and decision-ready briefings.', status: 'Concept note', cover: { type: 'art', variant: 'pattern-e' } },
];

export type GalleryCategory = 'field' | 'concept' | 'data' | 'comms' | 'workshop' | 'institution';

export interface GalleryItem {
  size: '' | 'wide' | 'full';
  category: GalleryCategory;
  cover: { type: 'img'; src: string } | { type: 'art'; variant: string };
  kicker: string;
  title: string;
  blurb: string;
  detail: string;
  meta: [string, string][];
}

/** Photos from the shared INPL Drive folder — field, workshops, sessions. */
export interface PhotoItem {
  src: string;
  alt: string;
  label: string;
  caption: string;
  tall?: boolean;
}

export const photoGallery: PhotoItem[] = [
  { src: '/img/gallery/field-01.jpg', alt: 'Presenter leading a training session with named participants', label: 'Capacity', caption: 'Co-creation rooms where community voice meets institutional language.' },
  { src: '/img/gallery/field-05.jpg', alt: 'Interactive workshop in a lecture theatre', label: 'Co-create', caption: 'Design-thinking in practice — not a consultation ritual.' },
  { src: '/img/gallery/field-06.jpg', alt: 'Policy training audience listening to a facilitator', label: 'Workshop', caption: 'Rooms where policy, politics and public experience meet.' },
  { src: '/img/gallery/field-08.jpg', alt: 'Close view of a working training session', label: 'Workshop', caption: 'From slide to street — connecting strategy with ground reality.' },
  { src: '/img/gallery/field-09.jpg', alt: 'Graduation ceremony at Kautilya School of Public Policy', label: 'Perspectives', caption: 'Preparing leaders for an equitable world — public policy in practice.' },
  { src: '/img/gallery/field-10.jpg', alt: 'Speaker at municipal corporator orientation programme', label: 'Connect', caption: 'Orientation for local leaders — making roles and systems understandable.' },
  { src: '/img/gallery/field-11.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Working sessions that turn civic roles into shared practice.' },
  { src: '/img/gallery/field-13.jpg', alt: 'INPL workshop and public session', label: 'Connect', caption: 'Public connect that starts with listening, not messaging.' },
  { src: '/img/gallery/field-14.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Evidence, numbers and narrative in the same room.' },
  { src: '/img/gallery/field-15.jpg', alt: 'INPL workshop and public session', label: 'Field', caption: 'Last-mile presence — where access, trust and documentation meet.' },
  { src: '/img/gallery/field-16.jpg', alt: 'INPL workshop and public session', label: 'Co-create', caption: 'Facilitation that keeps lived experience at the centre of design.' },
  { src: '/img/gallery/field-17.jpg', alt: 'Group photo at Centre for Electoral Management Studies', label: 'Institution', caption: 'Electoral management studies — institutions that shape how democracy runs.' },
  { src: '/img/gallery/field-18.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Orientation and dialogue with local governance leaders.', tall: true },
  { src: '/img/gallery/field-19.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Working sessions that turn civic roles into shared practice.' },
  { src: '/img/gallery/field-20.jpg', alt: 'INPL workshop and public session', label: 'Capacity', caption: 'Building capacity for those who sit closest to the citizen.' },
  { src: '/img/gallery/field-22.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Evidence, numbers and narrative in the same room.' },
  { src: '/img/gallery/field-23.jpg', alt: 'INPL workshop and public session', label: 'Field', caption: 'Last-mile presence — where access, trust and documentation meet.' },
  { src: '/img/gallery/field-26.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Orientation and dialogue with local governance leaders.', tall: true },
  { src: '/img/gallery/field-27.jpg', alt: 'INPL workshop and public session', label: 'Workshop', caption: 'Working sessions that turn civic roles into shared practice.' },
  { src: '/img/gallery/field-28.jpg', alt: 'INPL workshop and public session', label: 'Capacity', caption: 'Building capacity for those who sit closest to the citizen.' },
  { src: '/img/gallery/field-29.jpg', alt: 'INPL team members at a public engagement venue', label: 'Field', caption: 'On the ground — between institutions and the communities they serve.', tall: true },
  { src: '/img/gallery/field-31.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'The environments behind the work — people, places and public systems.' },
  { src: '/img/gallery/field-32.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'Listening where policy is lived — not only where it is written.' },
  { src: '/img/gallery/field-33.jpg', alt: 'Instructor addressing a full classroom', label: 'Capacity', caption: 'Ground sessions that turn complex public systems into shared understanding.', tall: true },
  { src: '/img/gallery/field-34.jpg', alt: 'Classroom teaching and dialogue session', label: 'Capacity', caption: 'Training that strengthens the people who carry programmes forward.', tall: true },
  { src: '/img/gallery/field-35.jpg', alt: 'Community classroom engagement', label: 'Capacity', caption: 'Civic awareness and capacity building with young citizens.', tall: true },
  { src: '/img/gallery/field-38.jpg', alt: 'Classroom and community learning session', label: 'Capacity', caption: 'Artefacts you can hold — plans, maps and frameworks teams can use.' },
  { src: '/img/gallery/field-39.jpg', alt: 'Classroom and community learning session', label: 'Capacity', caption: 'Structured dialogue before a single recommendation is written.' },
  { src: '/img/gallery/field-40.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'The environments behind the work — people, places and public systems.', tall: true },
  { src: '/img/gallery/field-41.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'Documentation that makes receipt, not only sanction, visible.', tall: true },
  { src: '/img/gallery/field-42.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'Closing the distance between intent and lived experience.' },
  { src: '/img/gallery/field-43.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'Last-mile presence — where access, trust and documentation meet.', tall: true },
  { src: '/img/gallery/field-44.jpg', alt: 'Field visit and community context', label: 'Field', caption: 'On the ground — between institutions and the communities they serve.', tall: true },
];

export const galleryItems: GalleryItem[] = [
  {
    size: 'wide', category: 'field', cover: { type: 'img', src: '/img/gallery/field-29.jpg' },
    kicker: 'Field · Community consultation', title: 'Listen before you design',
    blurb: 'Communities are not a validation step. They are the starting point for understanding the problem.',
    detail: 'Before a single line of policy architecture is drafted, INPL sits with the people who will live under it. Structured field surveys, stakeholder mapping and focus-group discussions establish the problem as people actually experience it — not as it appears in an administrative file. This is what builds local ownership from the first week of an engagement.',
    meta: [['Stage', '01 · Understand & Own'], ['Deliverable', 'Diagnostic Report']],
  },
  {
    size: '', category: 'workshop', cover: { type: 'img', src: '/img/gallery/field-01.jpg' },
    kicker: 'Co-creation · Design workshop', title: 'Translate evidence into design',
    blurb: 'Field observations, administrative constraints and data become a decision-ready proposition.',
    detail: 'Design-thinking workshops bring communities, practitioners and institutions into the same room and the same solution process — rather than presenting a finished plan for review. The output is a solution blueprint that carries both administrative feasibility and ground credibility.',
    meta: [['Stage', '02 · Co-create'], ['Deliverable', 'Solution Blueprint']],
  },
  {
    size: '', category: 'data', cover: { type: 'img', src: '/img/gallery/field-06.jpg' },
    kicker: 'Data · Monitoring systems', title: 'Measure what reaches people',
    blurb: 'Delivery needs evidence, feedback and learning — not only an activity report.',
    detail: 'We build monitoring around access, receipt, verification, feedback and attribution. Real-time delivery data, field verification and social audits reveal where a system needs to adapt — so a policy can correct itself while it is still running.',
    meta: [['Stage', '05 · Monitor & Iterate'], ['Deliverable', 'Adaptive Policy']],
  },
  {
    size: '', category: 'data', cover: { type: 'img', src: '/img/gallery/field-10.jpg' },
    kicker: 'Evidence · Analysis & reporting', title: 'The evidence base for a decision',
    blurb: 'Quantitative analysis, survey findings and spatial mapping organised around the decision that has to be made.',
    detail: 'Research has little value if it does not change a decision. We organise field evidence, citizen surveys and quantitative analysis into concise issue briefs and leadership notes — answering what is changing, where, who is experiencing it and what leadership should do about it.',
    meta: [['Capability', 'Research, Data & Impact'], ['Method', 'PRA · FGDs · Surveys']],
  },
  {
    size: '', category: 'field', cover: { type: 'img', src: '/img/gallery/field-32.jpg' },
    kicker: 'Last mile · Doorstep delivery', title: 'Design for delivery',
    blurb: 'The operational layer matters: access, frontline capacity, documentation and implementation.',
    detail: 'A scheme can be sanctioned and still remain inaccessible. We map the friction between eligibility, documentation, frontline systems and actual receipt — then design camp models, Seva Kendra pathways and cadre capacity so the benefit reaches the intended person.',
    meta: [['Capability', 'Delivery & Last-Mile Execution'], ['Focus', 'Identify → Enable → Deliver']],
  },
  {
    size: '', category: 'comms', cover: { type: 'img', src: '/img/gallery/field-33.jpg' },
    kicker: 'Communication · Public connect', title: 'Make public work understandable',
    blurb: 'Communication built around public needs and the citizen journey — not communication for its own sake.',
    detail: 'Attribution is an overlooked part of public service delivery. When a citizen does not know what they received, from which scheme and why, delivery has happened but public value has not been registered. We build narrative strategy, public connect and communication systems around what was actually delivered.',
    meta: [['Capability', 'Communication & Political Strategy'], ['Focus', 'Audience → Narrative → Channels']],
  },
  {
    size: '', category: 'institution', cover: { type: 'img', src: '/img/gallery/field-17.jpg' },
    kicker: 'Institutions · Governance', title: 'Where decisions get sanctioned',
    blurb: 'Budget, authority, administrative reach and the policy frameworks that determine what can actually be approved.',
    detail: 'Institutions are the problem brokers in our operating model — they hold budget, authority and administrative reach. INPL’s translation work turns lived experience into administrative language that an institution can act on, and administrative intent into something people can actually use.',
    meta: [['Model', 'Problem Ownership'], ['Role', 'Problem brokers']],
  },
  {
    size: 'wide', category: 'concept', cover: { type: 'art', variant: 'f' },
    kicker: 'Concept · Political operating system', title: 'CivicOS',
    blurb: 'A proposed full-stack political operating system for constituency engagement, field intelligence, governance facilitation and strategic leadership support.',
    detail: 'CivicOS is a strategic framework — presented as a proposal, not an implemented programme. It brings systematic constituency engagement, ground intelligence, governance facilitation and communication into one connected operating system, so political capability becomes continuous rather than episodic.',
    meta: [['Status', 'Strategic framework'], ['Domain', 'Political consulting']],
  },
  {
    size: '', category: 'concept', cover: { type: 'art', variant: 'a' },
    kicker: 'Concept · AI · Pune', title: 'Project AI-Mpower',
    blurb: 'A strategic communications blueprint positioning Pune as a hub of AI literacy and adoption.',
    detail: 'An audience-specific engagement blueprint for students, MSMEs, professionals and the wider community — built around content strategy and AI literacy rather than a single campaign moment.',
    meta: [['Status', 'Proposal'], ['Domain', 'AI literacy · Content strategy']],
  },
  {
    size: '', category: 'concept', cover: { type: 'art', variant: 'b' },
    kicker: 'Concept · Public health', title: 'VISHWAS',
    blurb: 'A proposed integrated public-health accountability and citizen-connect system.',
    detail: 'VISHWAS links ground intelligence, service delivery, feedback, data and communication into a single health-governance loop — so accountability is evidenced rather than asserted.',
    meta: [['Status', 'Proposal'], ['Domain', 'Health governance']],
  },
  {
    size: '', category: 'concept', cover: { type: 'art', variant: 'c' },
    kicker: 'Concept · Agriculture · Odisha', title: 'Project Utkarsh',
    blurb: 'A 12-month implementation blueprint for animal husbandry built around doorstep delivery.',
    detail: 'Utkarsh sets out mobile solution camps, training and real-time monitoring across a twelve-month rollout — an implementation plan built around last-mile delivery and data.',
    meta: [['Status', 'Implementation plan'], ['Domain', 'Last-mile delivery']],
  },
  {
    size: '', category: 'concept', cover: { type: 'art', variant: 'd' },
    kicker: 'Concept · Entrepreneurship', title: 'Mukhyamantri Udyam Prabhodhini',
    blurb: 'An end-to-end entrepreneurship ecosystem proposal built on a six-pillar model.',
    detail: 'The proposal spans outreach, skills, technical assistance, narrative change, market access and continuous evolution — designed as an ecosystem rather than a training scheme.',
    meta: [['Status', 'Policy proposal'], ['Domain', 'Entrepreneurship · Maharashtra']],
  },
  {
    size: '', category: 'concept', cover: { type: 'art', variant: 'e' },
    kicker: 'Concept · Political intelligence', title: 'State Political Insight Bureau',
    blurb: 'A proposed non-electoral intelligence architecture for decision-ready briefings.',
    detail: 'The Bureau combines field research, digital listening, rapid sentiment capture and structured briefings — designed as a standing institutional capability rather than an election-time war room.',
    meta: [['Status', 'Concept note'], ['Domain', 'Institutional design']],
  },
  {
    size: 'wide', category: 'concept', cover: { type: 'art', variant: 'g' },
    kicker: 'Framework · Inclusive growth', title: 'The People’s Narrative / Amplify Equity',
    blurb: 'An adaptable framework for amplifying marginalised voices through community-owned media and participation.',
    detail: 'The framework builds participation, evidence and institutional engagement around community-owned media — so that amplification is structural rather than performative, and voices reach the institutions that make decisions.',
    meta: [['Status', 'Strategic framework'], ['Domain', 'Inclusive growth · Community voice']],
  },
];

export const galleryFilters: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'field', label: 'Field & last mile' },
  { id: 'concept', label: 'Strategic concepts' },
  { id: 'data', label: 'Evidence & data' },
  { id: 'comms', label: 'Communication' },
  { id: 'workshop', label: 'Co-creation' },
  { id: 'institution', label: 'Institutions' },
];

export interface Founder {
  initials: string;
  name: string;
  role: string;
  lens: string;
  bio: string;
  tags: string[];
  question: string;
  accent?: boolean;
}

/* Bios are verbatim from the source. The source describes prior assignments
   collectively ("leadership experience includes…") and never attributes a
   given assignment to a named founder, so neither do we — that experience
   lives in `experience` below, unattributed, exactly as written. */
export const founders: Founder[] = [
  {
    initials: 'PR',
    name: 'Prashant Rathod',
    role: 'Founder · Policy · Governance · PR · Communications · Political Consulting',
    lens: 'The policy lens',
    bio: 'Prashant brings together public policy, governance, public-service delivery, public relations, communications and political consulting. His portfolio spans institutional problem-solving, stakeholder engagement, public narratives and field-facing programmes — bringing policy thinking together with the communication and political context in which public work is understood and acted upon.',
    tags: ['Maharashtra', 'Meghalaya', 'Welfare & delivery', 'Economic development', 'Governance'],
    question: 'How do we turn a public problem into policy that an institution can execute?',
  },
  {
    initials: 'VD',
    name: 'Vishal Dole',
    role: 'Founder · Electoral Management · Political Strategy · Research · Communication',
    lens: 'The ground lens',
    bio: 'Vishal brings together electoral systems, field research, political strategy and public communication — combining quantitative evidence with an understanding of how issues are experienced and communicated on the ground.',
    tags: ['Maharashtra', 'Electoral systems', 'Constituency research', 'Data & surveys', 'Communication'],
    question: 'How will that policy be experienced, understood and responded to on the ground?',
    accent: true,
  },
];

export const foundersSynthesis = {
  heading: 'Two lenses. One public problem.',
  intro: 'The firm’s perspective is built from these different journeys — not from treating every previous assignment as an INPL project.',
  closing: 'What happens when we solve both questions together?',
};

/* ------------------------------------------------------------------
   Political Strategy & Advisory — a distinct practice in the source
   material, spanning the full political cycle rather than a campaign.
   ------------------------------------------------------------------ */

export interface PoliticalChapter {
  num: string;
  title: string;
  intro: string;
  services: { name: string; body: string }[];
}

export const politicalChapters: PoliticalChapter[] = [
  {
    num: '01',
    title: 'Understand the Constituency',
    intro: 'Research is the starting point for sound political judgement. We build a granular picture of the constituency before recommending where leadership attention, organisation or communication should move.',
    services: [
      { name: 'Constituency Research & Surveys', body: 'Household and field surveys, booth-level research, qualitative conversations, focus-group discussions, issue surveys, constituency profiling, spatial mapping and statistical analysis — answering what is changing, where, who is experiencing it and what leadership should do about it.' },
      { name: 'Constituency & Issue Mapping', body: 'Every constituency has its own political geography. We map local issues, communities, institutions, development priorities, influential stakeholders and areas of public concern — moving strategy from broad assumptions to place-specific decisions.' },
      { name: 'Political Intelligence', body: 'A continuous process, not a one-time report. We track emerging issues, public sentiment, local developments, stakeholder concerns and narratives — so leadership is informed before a problem becomes a crisis.' },
    ],
  },
  {
    num: '02',
    title: 'Read the Political Mindset',
    intro: 'Good research does not stop at asking what people want. It tries to understand the layers behind an opinion and distinguish durable realities from issues that can change.',
    services: [
      { name: 'Long-term realities', body: 'What requires sustained engagement, a deeper understanding of the constituency and realistic expectations about what can change.' },
      { name: 'Changeable opinions', body: 'What can respond to better communication, improved public experience, issue resolution or a clearer leadership position.' },
      { name: 'Why the distinction matters', body: 'It determines what needs long-term engagement, where a grievance signals a larger issue, and where strategy should not waste effort. The purpose is not to manipulate opinion — it is to understand it accurately enough to make better decisions.' },
    ],
  },
  {
    num: '03',
    title: 'Build the Ground Connection',
    intro: 'Political strategy becomes meaningful when it reaches households, communities and local institutions. We build systems that keep leadership connected between major political moments.',
    services: [
      { name: 'Last-Mile Connectivity', body: 'Structured systems for household outreach, local interactions, issue-based engagement, community meetings and continuous field feedback: Identify → Connect → Understand → Respond → Follow up → Learn.' },
      { name: 'Ground Intelligence Network', body: 'A leader cannot personally be everywhere. Trained field teams, structured reporting and issue tracking move information from the ground to leadership — turning scattered conversations into organised information.' },
      { name: 'Karyakarta & Field-Team Capacity', body: 'The existing political organisation is an asset. We strengthen it with training, role clarity, reporting systems and field processes rather than building a parallel structure that disappears after an election.' },
    ],
  },
  {
    num: '04',
    title: 'Turn Intelligence into Strategy',
    intro: 'Research has little value if it does not change a decision. We translate constituency intelligence into a coherent strategic direction.',
    services: [
      { name: 'Political Strategy & Advisory', body: 'Research, constituency realities, leadership positioning, organisational capacity and communication brought together into one coherent strategy — deliberately long-term.' },
      { name: 'Campaign Strategy & Management', body: 'Campaign architecture across strategy, research, field planning, resource planning, scheduling, candidate positioning, team coordination and monitoring — one connected campaign system rather than isolated functions.' },
      { name: 'War Room & Real-Time Command', body: 'A war room should not simply collect information. It should help leadership see, interpret and act — bringing field inputs, research, media monitoring and issue tracking into one decision-making structure.' },
    ],
  },
  {
    num: '05',
    title: 'Build the Leader’s Public Position',
    intro: 'Public positioning works best when it is connected to real work, a clear leadership proposition and an understanding of how people actually receive information.',
    services: [
      { name: 'Leadership & Public Positioning', body: 'A leader’s public identity should be built deliberately, not left to the last headline. We work on the connection between what the leader stands for, works on, what people experience and what the public understands.' },
      { name: 'Political Communication', body: 'The right message, for the right audience, at the right moment, grounded in something real — across public messaging, digital, regional communication and rapid response, with a strong Marathi and regional-language orientation where the constituency demands it.' },
      { name: 'Youth & First-Time Voter Engagement', body: 'Young citizens are not a demographic checkbox. We design engagement around the issues and platforms through which younger citizens actually encounter public life — emphasising conversation, listening and authenticity.' },
    ],
  },
  {
    num: '06',
    title: 'Stay After the Election',
    intro: 'The strongest political capability is one that continues to learn and advise after the campaign has ended.',
    services: [
      { name: 'Governance-to-Political Connect', body: 'Winning changes the responsibility. Our approach extends into the period between elections — connecting governance priorities, public communication, constituency feedback and political intelligence.' },
      { name: 'Issue & Grievance Intelligence', body: 'Not every complaint is a political issue; not every political issue begins as a complaint. We help leadership identify patterns across field feedback and distinguish individual cases from constituency-level concerns.' },
      { name: 'Standing Advisory', body: 'Political consulting should not disappear after counting day. Long-term advisory across intelligence, constituency strategy, organisation, positioning and communication — a standing capability around the leader.' },
    ],
  },
];

export const politicalModel: { step: string; body: string }[] = [
  { step: 'Listen', body: 'Capture what people are saying.' },
  { step: 'Understand', body: 'Combine research, field intelligence and political context.' },
  { step: 'Strategise', body: 'Convert intelligence into leadership decisions.' },
  { step: 'Organise', body: 'Strengthen the people and systems that operate on the ground.' },
  { step: 'Communicate', body: 'Make leadership, issues and action understandable.' },
  { step: 'Adapt', body: 'Learn continuously from what happens in the constituency.' },
];

/* Ground intelligence loop — survey to street. */
export const groundLoop: { num: string; title: string; body: string }[] = [
  { num: '01', title: 'Survey', body: 'Quantitative and qualitative surveys to establish the public baseline and identify priority issues.' },
  { num: '02', title: 'Map', body: 'Constituency, demographic, geographic, stakeholder and issue mapping to reveal where attention is needed.' },
  { num: '03', title: 'Listen', body: 'Field conversations, local networks, digital signals and rapid feedback to understand changing sentiment.' },
  { num: '04', title: 'Connect', body: 'Structured last-mile channels through field teams, public interactions, grievance pathways and community engagement.' },
  { num: '05', title: 'Advise', body: 'Convert evidence into concise issue briefs, leadership notes, communication priorities and strategic options.' },
  { num: '06', title: 'Learn', body: 'Track what changed, test responses, capture feedback and refine the political and public-service strategy.' },
];

/* Prior professional experience — deliberately distinguished from INPL work. */
export const experience: { tag: string; title: string; body: string }[] = [
  { tag: 'Government & CMO', title: 'Building the machinery inside the state', body: 'Leadership experience includes work associated with the Chief Minister’s Government Scheme Coordination & Assistance Cell, including institutional structure, strategic direction, technology ecosystem and citizen-welfare initiatives.' },
  { tag: 'Investment & Public Sector', title: 'Investment promotion and industrial policy', body: 'Before INPL, leadership worked in a Big Four advisory environment on assignments involving the Meghalaya Economic Growth Accelerator and MIDC Maharashtra, including economic development, investment promotion and public relations.' },
  { tag: 'Welfare & Delivery', title: 'Understanding the last mile', body: 'Leadership experience includes beneficiary mapping, camp-based enrolment, documentation support and public-service delivery programmes across Maharashtra, building practical understanding of where citizens encounter delivery barriers.' },
  { tag: 'Political Strategy', title: 'Understanding the constituency', body: 'Through prior political consulting and the Pranetaa practice, leadership has worked across constituency research, campaign management, grassroots mobilisation, public image, digital communication and quantitative/spatial analysis.' },
];

/* INPL Perspectives — published thinking. */
export const perspectives: { kind: string; title: string; body: string; featured?: boolean }[] = [
  { kind: 'Featured perspective', title: 'The Scheme Was Sanctioned. So Why Hasn’t It Worked?', body: 'What happens between administrative approval and citizen receipt — and why implementation gaps are often created long before the first beneficiary walks into a service centre.', featured: true },
  { kind: 'Field Notes', title: 'The Last Mile Is Not a Logistics Problem', body: 'Why behaviour, documentation and trust can matter as much as infrastructure.' },
  { kind: 'Public Trust', title: 'When the Citizen Doesn’t Know Who Delivered the Benefit', body: 'Why attribution is an overlooked part of public service delivery.' },
];

/* What a client receives — decision and delivery layers. */
export const clientReceives: { layer: string; heading: string; intro: string; items: { num: string; name: string; body: string }[] }[] = [
  {
    layer: 'Decision layer',
    heading: 'Make the problem legible.',
    intro: 'We help leadership and institutions see the problem clearly enough to decide what should happen next.',
    items: [
      { num: '01', name: 'Evidence', body: 'Ground and stakeholder evidence organised around the decision.' },
      { num: '02', name: 'Options', body: 'Alternative interventions, trade-offs, feasibility and risks.' },
      { num: '03', name: 'Architecture', body: 'Roles, workflows, resources and measurement logic.' },
    ],
  },
  {
    layer: 'Delivery layer',
    heading: 'Make the solution executable.',
    intro: 'We translate strategy into the practical systems that determine whether people can actually access and receive it.',
    items: [
      { num: '01', name: 'Access', body: 'Eligibility, documentation, enrolment and service pathways.' },
      { num: '02', name: 'Execution', body: 'Frontline roles, capacity, coordination and escalation.' },
      { num: '03', name: 'Learning', body: 'Feedback, verification and iteration built into delivery.' },
    ],
  },
];
