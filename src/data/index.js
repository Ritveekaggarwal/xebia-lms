import * as Icons from '../components/Icons'

export const CATS = [
  { t: 'Technology', icon: Icons.Code2, count: 320, hue: '#6C1D5F' },
  { t: 'Cloud Computing', icon: Icons.Cloud, count: 184, hue: '#84117C' },
  { t: 'Data Engineering', icon: Icons.Database, count: 142, hue: '#4A1E47' },
  { t: 'AI & Machine Learning', icon: Icons.Brain, count: 168, hue: '#6C1D5F' },
  { t: 'Cyber Security', icon: Icons.Shield, count: 96, hue: '#84117C' },
  { t: 'Business Skills', icon: Icons.Briefcase, count: 210, hue: '#4A1E47' },
  { t: 'Project Management', icon: Icons.Layers, count: 88, hue: '#6C1D5F' },
  { t: 'Software Testing', icon: Icons.TestTube, count: 74, hue: '#84117C' },
]

export const WHY = [
  { t: 'Personalized Learning', d: 'Adaptive paths shaped by skill gaps, goals and pace.', icon: Icons.Target, big: true },
  { t: 'Progress Tracking', d: 'Real-time learner journeys across courses and cohorts.', icon: Icons.TrendingUp },
  { t: 'Instructor-Led Learning', d: 'Live classes, breakouts and hands-on labs.', icon: Icons.Video },
  { t: 'Assessments', d: 'Auto-graded quizzes, proctored exams and rubrics.', icon: Icons.ClipboardCheck },
  { t: 'Certification Programs', d: 'Verifiable, branded credentials at scale.', icon: Icons.Award },
  { t: 'Learning Analytics', d: 'Outcome dashboards for L&D, deans and managers.', icon: Icons.BarChart3, wide: true },
  { t: 'Interactive Content', d: 'Videos, code labs, simulations and SCORM/xAPI.', icon: Icons.Zap },
  { t: 'Secure Platform', d: 'SOC 2, GDPR, SSO, SCIM and audit-ready logs.', icon: Icons.Lock },
]

export const FEATURES = [
  { t: 'Course Management', d: 'Author, version and publish courses with a powerful editor.', icon: Icons.BookOpen },
  { t: 'Assessment Engine', d: 'Adaptive quizzes, proctoring and outcome mapping.', icon: Icons.ClipboardCheck },
  { t: 'Live Classes', d: 'Integrated video, whiteboarding and breakout rooms.', icon: Icons.Video },
  { t: 'Assignments', d: 'Submissions, peer review and rubric-based grading.', icon: Icons.FileText },
  { t: 'Certificates', d: 'Auto-issued, verifiable, branded credentials.', icon: Icons.Award },
  { t: 'Learning Analytics', d: 'Cohort, course and learner-level dashboards.', icon: Icons.BarChart3 },
  { t: 'Discussion Forums', d: 'Threaded Q&A, mentor channels and reactions.', icon: Icons.MessageSquare },
  { t: 'Trainer Management', d: 'Batches, schedules, ratings and payouts.', icon: Icons.UserCheck },
  { t: 'Student Tracking', d: 'Engagement signals, alerts and interventions.', icon: Icons.Users },
]

export const JOURNEY = [
  { t: 'Discover Courses', d: 'Browse curated paths.', icon: Icons.Compass },
  { t: 'Enroll', d: 'Join cohorts in one click.', icon: Icons.UserCheck },
  { t: 'Learn', d: 'Live + on-demand content.', icon: Icons.BookOpen },
  { t: 'Practice', d: 'Labs and projects.', icon: Icons.Code2 },
  { t: 'Get Assessed', d: 'Quizzes & proctored exams.', icon: Icons.ClipboardCheck },
  { t: 'Earn Certification', d: 'Verifiable credentials.', icon: Icons.Award },
  { t: 'Advance Career', d: 'Measurable growth.', icon: Icons.Rocket },
]

export const TESTIMONIALS = [
  { name: 'Aarav Mehta', role: 'University Student · IIT Delhi', quote: 'Xebia LMS changed how I learn. The labs, live mentor sessions and the way progress is visualized actually keep me on track.' },
  { name: 'Priya Sharma', role: 'Corporate Learner · Fintech', quote: 'I cleared two cloud certifications in 90 days. The adaptive paths feel personal — not generic course catalogs.' },
  { name: 'Daniel Okafor', role: 'Trainer · Cyber Security', quote: 'Managing batches, assignments and ratings used to take hours. Now it\'s a single dashboard with everything I need.' },
  { name: 'Mei Tanaka', role: 'Training Manager · GlobalCorp', quote: 'Outcome-level analytics help us defend L&D budgets. We can finally tie courses to measurable business growth.' },
  { name: 'Sara Lindqvist', role: 'Head of Learning · NordicBank', quote: 'We rolled out to 18,000 employees across nine countries. Onboarding, certification and reporting just worked.' },
]

export const ECOSYSTEM_NODES = [
  { label: 'Students', icon: Icons.GraduationCap, angle: -90 },
  { label: 'Trainers', icon: Icons.UserCheck, angle: -45 },
  { label: 'Universities', icon: Icons.Building2, angle: 0 },
  { label: 'Organizations', icon: Icons.Briefcase, angle: 45 },
  { label: 'Courses', icon: Icons.BookOpen, angle: 90 },
  { label: 'Certifications', icon: Icons.Award, angle: 135 },
  { label: 'Assessments', icon: Icons.ClipboardCheck, angle: 180 },
  { label: 'Analytics', icon: Icons.BarChart3, angle: 225 },
]

export const STATS = [
  { v: 20000, suf: '+', label: 'Learners' },
  { v: 1000, suf: '+', label: 'Courses' },
  { v: 150, suf: '+', label: 'Trainers' },
  { v: 95, suf: '%', label: 'Completion rate' },
  { v: 500, suf: '+', label: 'Certifications issued' },
]

export const FAQS = [
  { cat: 'students', q: 'How do I enroll in a course?', a: 'Browse the catalog, open any course and click Enroll. You\'ll be added to the active cohort and your dashboard updates instantly with schedule, materials and assignments.' },
  { cat: 'students', q: 'Can I track my learning progress?', a: 'Yes. Every learner gets a personal dashboard with module-level progress, skill mastery, time invested, upcoming live sessions and recommended next steps.' },
  { cat: 'certificates', q: 'Do courses include certificates?', a: 'Most learning paths issue verifiable, branded certificates upon meeting assessment and attendance criteria. Certificates are stored in your profile and shareable to LinkedIn.' },
  { cat: 'assessments', q: 'How are assessments conducted?', a: 'Through auto-graded quizzes, coding labs, peer-reviewed projects and optional remote-proctored exams — all configurable per course and cohort.' },
  { cat: 'trainers', q: 'Can trainers manage batches?', a: 'Trainers have a dedicated workspace for cohorts, attendance, assignments, grading rubrics, live class scheduling and learner feedback in one view.' },
  { cat: 'organizations', q: 'Can organizations onboard teams?', a: 'Yes — bulk-invite users, sync via SSO/SCIM, assign learning paths to roles and report on outcomes by department, cohort or individual.' },
  { cat: 'organizations', q: 'Does Xebia LMS support SSO and SCIM?', a: 'We support SAML 2.0, OIDC and SCIM 2.0 with Okta, Azure AD, Google Workspace, JumpCloud and any compliant identity provider.' },
  { cat: 'courses', q: 'What content formats are supported?', a: 'Video, interactive labs, code sandboxes, SCORM 1.2/2004, xAPI, PDFs, slides, quizzes and live virtual classrooms — all in one player.' },
  { cat: 'analytics', q: 'What learning analytics do I get?', a: 'Real-time dashboards across learners, cohorts and courses — engagement, completion, mastery, ROI, skills heatmaps and exportable reports.' },
  { cat: 'students', q: 'Can I learn on mobile?', a: 'Yes. The web app is fully responsive and we ship native-quality mobile experiences with offline lesson playback.' },
  { cat: 'certificates', q: 'Are certificates verifiable?', a: 'Each certificate carries a unique verification URL and optional blockchain-anchored signature for tamper-proof verification by employers.' },
  { cat: 'trainers', q: 'How does trainer payout work?', a: 'Configure per-batch, per-learner or hourly compensation. Xebia LMS tracks delivery, ratings and payouts with auditable statements.' },
]

export const FAQ_CATS = [
  { id: 'all', label: 'All', icon: Icons.BookOpen },
  { id: 'students', label: 'Students', icon: Icons.GraduationCap },
  { id: 'trainers', label: 'Trainers', icon: Icons.Users },
  { id: 'organizations', label: 'Organizations', icon: Icons.Building2 },
  { id: 'courses', label: 'Courses', icon: Icons.BookOpen },
  { id: 'certificates', label: 'Certificates', icon: Icons.Award },
  { id: 'assessments', label: 'Assessments', icon: Icons.ClipboardCheck },
  { id: 'analytics', label: 'Analytics', icon: Icons.BarChart3 },
]

export const CONTACT_INFO = [
  { t: 'Email Support', d: 'support@xebialms.com', icon: Icons.Mail, hue: '#6C1D5F' },
  { t: 'Training Team', d: 'training@xebialms.com', icon: Icons.GraduationCap, hue: '#84117C' },
  { t: 'Sales Team', d: 'sales@xebialms.com', icon: Icons.Briefcase, hue: '#4A1E47' },
  { t: 'Partnership Team', d: 'partners@xebialms.com', icon: Icons.Handshake, hue: '#6C1D5F' },
]

export const CHANNELS = [
  { t: 'Technical Support', d: 'Platform, integrations, SSO and APIs.', time: '< 4h response', icon: Icons.Headphones },
  { t: 'Trainer Support', d: 'Cohort setup, payouts and content tooling.', time: '< 6h response', icon: Icons.Users },
  { t: 'Student Support', d: 'Enrollment, assessments and certificates.', time: '< 2h response', icon: Icons.GraduationCap },
  { t: 'Enterprise Solutions', d: 'Custom learning programs and SLAs.', time: 'Same business day', icon: Icons.Building2 },
]

export const OFFICES = [
  { city: 'Bengaluru', country: 'India', addr: 'Indiranagar, 12th Main Rd', phone: '+91 80 4000 1200' },
  { city: 'Amsterdam', country: 'Netherlands', addr: 'Wibautstraat 200', phone: '+31 20 808 4400' },
  { city: 'New York', country: 'USA', addr: '350 5th Ave, Floor 21', phone: '+1 212 555 0188' },
]
