```text
Act as a senior full-stack software engineer, AI engineer, UI/UX
designer, database architect and educational assessment specialist.

Develop a complete, production-ready, AI-powered online competitive
examination and mock test platform named "ExamKosh".

Tagline: Practice Today. Succeed Tomorrow.

This is intended to be a commercial, subscription-based EdTech
platform initially targeting Jammu & Kashmir competitive examination
aspirants, with future expansion to national-level examinations.

The platform must be designed for a single business owner who is
a working professional and cannot manually prepare examination
papers or manage the website throughout the day.

Prioritise automation, accuracy, affordability, scalability,
security and an excellent student experience.

Do not merely create a landing page or static demonstration.
Implement a fully functional website with frontend, backend,
database, authentication, AI integration, administration panel,
examination engine, payment integration and analytics.

Make independent implementation decisions where reasonable.
Complete the application in functional milestones and test each
milestone before proceeding.

==================================================
1. TECHNOLOGY STACK
==================================================

Use the following preferred technology stack:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Shadcn UI
- PostgreSQL
- Supabase for database, authentication and storage
- OpenAI API for AI-powered question generation
- A provider abstraction supporting alternative AI models
- Razorpay for Indian payments
- Recharts for analytical dashboards
- KaTeX for mathematical equations
- Server-side background jobs for question generation
- Vercel-compatible deployment architecture

Use current stable, compatible versions.

Prefer open-source and affordable infrastructure suitable for
a startup with a limited operating budget.

Avoid unnecessary paid dependencies.

Keep all API keys and sensitive credentials on the server.

==================================================
2. EXAMINATION CATEGORIES
==================================================

Create a dynamic examination management system.

Initially include the following categories:

A. JKSSB Examinations

- Accounts Assistant (Finance)
- Junior Assistant
- Panchayat Secretary / VLW
- Patwari
- Sub Inspector
- Constable
- Junior Engineer Civil
- Junior Engineer Mechanical
- Junior Engineer Electrical
- Stock Assistant
- Class IV examinations
- Other JKSSB recruitment examinations

B. JKPSC Examinations

- Combined Competitive Examination Preliminary
- Combined Competitive Examination Mains
- Assistant Professor
- Lecturer
- Other JKPSC recruitment examinations

C. J&K Bank Examinations

- Banking Associate
- Probationary Officer
- Apprenticeship examinations
- Other banking recruitment examinations

D. National-level examinations

- SSC CGL
- SSC CHSL
- SSC MTS
- SSC GD
- UPSC Civil Services
- IBPS PO
- IBPS Clerk
- SBI PO
- SBI Clerk
- RBI Assistant
- RRB NTPC
- Railway Group D
- UGC NET
- CUET
- Other national competitive examinations

Allow the administrator to create, edit, archive and organise
unlimited examination categories, posts and recruitment cycles
without changing source code.

Treat the above as a catalogue of intended coverage.
Do not assume that a recruitment is currently active.

Support separate examination stages, papers, subjects,
specialisations and notification years.

Do not apply MCQ-based examination patterns to descriptive
papers. Provide a separate descriptive assessment workflow
or clearly mark those papers as upcoming until implemented.

==================================================
3. AI-POWERED EXAMINATION PATTERN ENGINE
==================================================

This is the most important component of the platform.

The administrator must be able to upload:

- Official recruitment notifications
- Official syllabus PDFs
- Examination scheme documents
- Previous-year question papers that the business has
  permission to use
- Official answer keys
- Revised notifications
- Corrigenda
- Reference study material that the business has
  permission to use

Implement PDF text extraction and OCR for scanned documents.

The AI must analyse these documents and extract:

- Examination name
- Recruiting authority
- Advertisement number
- Recruitment year
- Examination stage
- Total questions
- Total marks
- Examination duration
- Marks per correct answer
- Negative marking
- Section-wise distribution
- Subject-wise weightage
- Topic-wise syllabus
- Sectional time limits
- Qualifying requirements
- Language requirements
- Question formats
- Calculator permissions
- Special examination instructions

Display extracted information in an editable structured form.

Show the source document, page number and supporting passage
for important extracted examination rules.

Highlight missing, uncertain or contradictory information.

Require administrator approval before activating a new
examination pattern.

Never invent examination rules, syllabus provisions, dates,
negative marking or subject weightage.

Where official documents do not specify a topic-wise
distribution, distinguish estimated practice-test distribution
from official examination requirements.

Maintain version history of examination patterns.

Allow revised notifications to supersede earlier versions
after administrator approval.

Existing completed attempts must retain their original
examination pattern and scoring rules.

==================================================
4. AI QUESTION GENERATION ENGINE
==================================================

Develop an intelligent question generation system.

The administrator should be able to select:

- Examination
- Recruitment year
- Examination stage
- Subject
- Topic
- Subtopic
- Number of questions
- Difficulty level
- Question type
- Language
- Reference material
- Current affairs date range

Provide the following difficulty options:

- Easy
- Moderate
- Difficult
- Advanced
- Mixed
- Previous-year trend based

The AI must generate original examination-quality questions
aligned with the approved examination pattern and syllabus.

Each generated question must contain:

- Unique question ID
- Question statement
- Options as required by the examination format
- Correct option or accepted answer
- Detailed explanation
- Step-by-step solution where applicable
- Explanation of incorrect options where useful
- Subject
- Topic
- Subtopic
- Difficulty level
- Estimated solving time
- Applicable examination categories
- Reference source
- Verification status
- Date of generation
- AI model and generation version
- Applicable current affairs date, where relevant

Support the following question formats:

- Single correct MCQs
- Multiple correct MCQs
- Numerical answer questions
- Statement-based questions
- Assertion and reason
- Match the following
- Reading comprehension
- Data interpretation
- Case-based questions
- Logical reasoning
- Mathematical equations
- Tables and charts
- Diagram-based questions
- Descriptive questions

Only use question types supported by the selected examination
pattern.

Generate realistic distractors and ensure that answers
cannot be guessed from obvious wording, option length or
predictable answer positions.

Support grouped questions sharing a passage, table, chart
or case study.

==================================================
5. QUESTION QUALITY CONTROL
==================================================

Accuracy is more important than the quantity of questions.

Implement a multi-stage verification pipeline.

Stage 1 - Question generation

Generate questions using approved syllabus and reference data.

Stage 2 - Independent answer verification

Have a separate verification process solve the question
without seeing the proposed answer first.

Stage 3 - Mathematical verification

Use deterministic calculation and symbolic mathematics
where feasible to verify arithmetic, algebra, statistics,
accountancy and numerical answers.

Stage 4 - Factual verification

Verify factual questions against approved, reliable sources.

Stage 5 - Ambiguity detection

Check for:

- Multiple valid answers where only one is allowed
- No valid answer
- Incorrect options
- Missing information
- Outdated information
- Ambiguous wording
- Grammatical errors
- Incorrect explanations
- Syllabus mismatch
- Conflicting source material

Stage 6 - Duplicate detection

Use exact matching and semantic similarity to prevent
repeated or substantially similar questions.

Stage 7 - Approval workflow

Classify questions as:

- Draft
- Automatically checked
- Needs review
- Approved
- Rejected
- Retired

Do not automatically treat AI agreement as proof of
correctness.

Require editorial approval for new questions before
their first use in published tests.

Provide batch review and batch approval tools.

Allow automated assembly and publication of mock tests
from previously approved questions.

Automatically quarantine disputed or uncertain questions.

Maintain a complete question revision history.

Students must be able to report incorrect questions
and challenge answers.

If an answer is corrected, support recalculation of affected
scores and rankings with an audit trail.

==================================================
6. J&K-SPECIFIC QUESTION BANK
==================================================

Create dedicated subject and topic categories for:

- History of Jammu and Kashmir
- Geography of Jammu and Kashmir
- Rivers, lakes and mountain ranges
- Districts and administrative divisions
- Culture and heritage
- Literature and languages
- Economy of Jammu and Kashmir
- Agriculture and horticulture
- Tourism
- Constitution and governance
- Jammu and Kashmir Reorganisation
- Local government and Panchayati Raj
- Government schemes
- Budget and economic survey
- Environment and biodiversity
- J&K current affairs

Also support:

- Accountancy
- Bookkeeping
- Financial accounting
- Economics
- Statistics
- Mathematics
- General science
- Computer applications
- General English
- General knowledge
- Quantitative aptitude
- Logical reasoning
- Banking awareness
- Indian polity
- Indian history
- Indian geography
- Engineering subjects

Organise subjects according to the actual approved
syllabus of each recruitment.

==================================================
7. AUTOMATED MOCK TEST GENERATION
==================================================

Create a prominent administrator feature named
"Generate Mock Test".

The administrator should be able to select:

- Exam
- Paper or stage
- Approved examination pattern
- Number of mock tests
- Difficulty level
- Topic distribution
- Publication date and time
- Free or premium access
- Maximum permitted question repetition

On clicking Generate, the system should automatically:

1. Retrieve the approved examination blueprint.
2. Calculate required questions for every section.
3. Select suitable approved questions from the question bank.
4. Identify shortages in any topic.
5. Generate new candidate questions where required.
6. Send new questions through the verification workflow.
7. Prevent excessive repetition across mock tests.
8. Validate total marks and question count.
9. Validate examination duration and negative marking.
10. Generate the answer key.
11. Prepare detailed explanations.
12. Create a complete mock test preview.
13. Allow administrator approval and scheduling.

If insufficient approved questions are available, show
the exact shortage instead of silently changing the pattern.

Allow automatic scheduled publication when all questions
are already approved and all validations pass.

Generate questions in advance and reuse the approved
question bank intelligently.

Do not call the AI API every time a student starts a
standard mock examination.

==================================================
8. TYPES OF TESTS
==================================================

Implement:

- Full-length mock tests
- Subject-wise tests
- Chapter-wise tests
- Topic-wise quizzes
- Sectional tests
- Daily quizzes
- Weekly examinations
- Monthly examinations
- Speed tests
- Previous-year practice tests
- Live scheduled mock examinations
- Unlimited practice mode
- Personalised weak-topic tests
- Custom student-created tests
- Revision tests
- Bookmarked question tests
- Incorrect-answer revision tests

Clearly distinguish original AI-generated practice questions
from genuine previous-year examination questions.

Never falsely label generated questions as actual
previous-year questions.

==================================================
9. ONLINE EXAMINATION INTERFACE
==================================================

Develop an original professional computer-based examination
interface familiar to competitive examination aspirants.

Include:

- Pre-examination instructions
- Candidate name and profile
- Examination title
- Countdown timer
- Section navigation
- Question number
- Marks and negative marking
- Question palette
- Save and Next
- Previous
- Clear Response
- Mark for Review
- Mark for Review and Next
- Submit Test
- Fullscreen mode
- Font-size adjustment
- Language selection where supported
- Question image zoom
- Mathematical equation rendering
- Automatic submission when time expires
- Submission confirmation
- Examination summary before submission

Question palette colours:

- Grey: Not visited
- Red: Not answered
- Green: Answered
- Purple: Marked for review
- Purple with indicator: Answered and marked for review

Include icons or labels so that colour is not the only
way of identifying question status.

Implement automatic answer saving.

Ensure responses survive page refresh, browser crashes
and temporary internet connectivity loss.

Use a server-authoritative examination timer.

Implement reliable offline answer buffering and
synchronisation on reconnection.

Never expose correct answers or explanations to the
student's browser before permitted submission or release.

Calculate scores securely on the server.

Implement configurable sectional timers and navigation
restrictions according to the approved examination pattern.

Optimise the interface for mobile phones and slow
internet connections.

==================================================
10. STUDENT DASHBOARD
==================================================

Develop a personalised dashboard containing:

- Welcome message
- Selected target examinations
- Upcoming mock examinations
- Continue incomplete tests
- Recommended tests
- Recently attempted examinations
- Total tests attempted
- Overall accuracy
- Average marks
- Best score
- Average time per question
- Current rank
- Study streak
- Strong subjects
- Weak subjects
- Daily practice targets
- Subscription details
- Saved questions
- Personalised revision plan

Allow students to select multiple target examinations.

==================================================
11. ADVANCED RESULT ANALYSIS
==================================================

After test submission, provide:

- Total marks
- Marks obtained
- Correct answers
- Incorrect answers
- Unattempted questions
- Negative marks
- Accuracy percentage
- Attempt percentage
- Overall rank
- Percentile
- Section-wise marks
- Subject-wise accuracy
- Topic-wise performance
- Time spent per question
- Average time per subject
- Comparison with actual top performers
- Comparison with average participants
- Historical improvement
- Difficulty-wise performance
- Questions requiring revision

Provide interactive charts and visual reports.

Calculate rankings using genuine eligible attempts only.

Display the number of participants used for rankings.

Do not fabricate rankings, participants, toppers,
selection chances, cut-offs or percentiles.

Show estimated performance indicators only when supported
by sufficient data and label them appropriately.

Provide detailed question-by-question solutions.

Allow downloading of a result report in PDF format.

==================================================
12. AI PERSONAL TUTOR
==================================================

Implement an AI tutor called "ExamKosh Mentor".

The student should be able to:

- Ask why an answer is incorrect
- Request simpler explanations
- Request step-by-step solutions
- Learn shortcut methods
- Generate similar practice questions
- Request explanations in English, Hindi or Urdu
- Ask topic-related doubts
- Request a personalised study timetable
- Identify weak areas
- Generate a seven-day revision plan
- Generate a thirty-day preparation plan

Ground explanations in verified question data and
approved reference materials.

The AI tutor must acknowledge uncertainty and avoid
inventing facts.

Disable AI assistance during active timed examinations
unless explicitly permitted in practice mode.

Implement configurable daily usage quotas to control
AI expenditure.

==================================================
13. ADAPTIVE LEARNING ENGINE
==================================================

Analyse student performance and automatically recommend
personalised practice tests.

For example:

If a student repeatedly performs poorly in percentages,
profit and loss, accountancy or J&K geography, recommend
additional questions in those topics.

Implement:

- Weak-topic identification
- Spaced repetition
- Difficulty progression
- Revision reminders
- Personalised question selection
- Previously incorrect question tracking
- Mastery scores
- Daily learning goals

Use approved questions whenever available to minimise
AI API costs.

==================================================
14. ADMINISTRATOR DASHBOARD
==================================================

Create a separate, secure administrator dashboard accessible
through role-based authentication.

The administrator must be able to manage the entire
platform without writing code.

Include:

- Total registered students
- Active students
- Paying subscribers
- Daily revenue
- Monthly revenue
- Subscription renewals
- Expiring subscriptions
- Examination categories
- Syllabus and notification uploads
- Examination pattern management
- AI question generator
- AI mock test generator
- Question bank
- Question verification queue
- Bulk question approval
- Student complaints
- Reported questions
- Test scheduling
- Live examinations
- Payment history
- Coupon codes
- Refund tracking
- Announcements
- Subscription pricing
- Website content
- AI API usage
- AI expenditure
- System error logs
- Audit logs
- Database backup status

Allow importing and exporting question banks through
Excel, CSV and structured JSON.

Validate every imported question.

Provide separate roles for:

- Super Administrator
- Content Editor
- Subject Expert
- Support Staff
- Student

Require appropriate permissions for every administrative
operation.

==================================================
15. SUBSCRIPTION AND PAYMENT SYSTEM
==================================================

Implement editable subscription plans.

Initial suggested plans:

FREE PLAN - Rs. 0

- Selected free mock tests
- Daily practice quiz
- Basic performance analysis
- Limited AI assistance

MONTHLY PLAN - Rs. 99

- Standard mock tests
- Detailed solutions
- Performance analytics
- Limited AI tutor usage

QUARTERLY PLAN - Rs. 249

- All included examination categories
- Full-length tests
- Sectional tests
- Personalised revision
- Higher AI usage limits

ANNUAL PLAN - Rs. 699

- All premium standard features
- Live mock examinations
- Advanced analytics
- Personalised practice
- Premium AI usage allowance

EXAM-SPECIFIC TEST SERIES

Allow the administrator to sell individual test packages
for configurable prices such as Rs. 49, Rs. 99 or Rs. 199.

Integrate Razorpay in test mode initially.

Support available Indian payment methods through the
payment gateway.

Implement:

- Server-side payment verification
- Webhook signature validation
- Idempotent payment processing
- Subscription activation
- Subscription expiry
- Payment receipts
- Coupon codes
- Referral discounts
- Payment failure handling
- Refund records

Never grant premium access solely because the frontend
reports a successful payment.

Do not activate real payments without explicit
administrator configuration.

==================================================
16. WEBSITE DESIGN
==================================================

Create a premium, modern and trustworthy EdTech design.

Design direction:

- Deep navy blue
- Royal blue
- Emerald green accents
- White and light grey backgrounds
- Clean typography
- Subtle shadows
- Rounded cards
- Professional icons
- Spacious layouts
- Responsive navigation
- Light and dark modes

Avoid excessive animations, generic gradients,
cluttered dashboards and unnecessary decorative elements.

Create an original brand identity and logo.

The homepage should contain:

1. Navigation bar
2. Hero section
3. Examination search bar
4. Popular examination categories
5. Upcoming live mock tests
6. Free mock test section
7. J&K examination section
8. National examination section
9. Daily quiz section
10. AI-powered learning features
11. Performance analytics preview
12. Subscription plans
13. Frequently asked questions
14. Footer

Suggested homepage headline:

"Practice Smarter. Score Higher."

Suggested subheading:

"Prepare for JKSSB, JKPSC, J&K Bank and national-level
competitive examinations with AI-powered mock tests,
detailed solutions and personalised performance analysis."

Primary buttons:

- Start Free Mock Test
- Explore Exams

Do not use fabricated testimonials, false student numbers,
fake success stories or misleading government affiliation.

Clearly identify the platform as an independent
educational preparation service.

==================================================
17. MOBILE APPLICATION EXPERIENCE
==================================================

Make the website mobile-first.

Develop it as a Progressive Web App where feasible.

Include:

- Installable home-screen experience
- Responsive test interface
- Touch-friendly controls
- Low-data mode
- Fast page loading
- Optional notification reminders
- Offline access to permitted study material
- Reliable answer recovery

Design the backend so that a dedicated Android or iOS
application can be added later.

==================================================
18. BUSINESS AUTOMATION
==================================================

The business owner works full-time and should be able
to manage the platform in approximately 30 to 60 minutes
per day after the initial setup and content preparation.

Implement automated workflows for:

- Daily quiz creation from approved questions
- Weekly mock test assembly
- Scheduled test publication
- Subscription expiry
- Renewal reminders
- Payment confirmation
- Student onboarding
- Performance reports
- Inactive student reminders
- Question shortage detection
- Question quality alerts
- Daily administrator summary
- AI cost monitoring
- Failed background job retries

Allow the administrator to configure an automation
calendar.

Example schedule:

Monday: General Knowledge Quiz
Tuesday: Quantitative Aptitude Quiz
Wednesday: Reasoning Quiz
Thursday: English Quiz
Friday: J&K General Knowledge Quiz
Saturday: Subject-wise Mock Test
Sunday: Full-Length Live Mock Test

All schedules must be editable.

Use Asia/Kolkata as the default timezone.

Require consent for optional promotional communications.

==================================================
19. AI COST OPTIMISATION
==================================================

This is a low-investment startup.

Design the AI architecture to minimise recurring costs.

Implement:

- Persistent question bank
- Batch question generation
- Cached explanations
- Reusable approved questions
- Semantic duplicate detection
- Smaller models for simple tasks where suitable
- Stronger models for difficult verification
- Daily and monthly AI expenditure limits
- Per-user AI usage quotas
- API request rate limiting
- Estimated generation cost before execution
- Administrator spending dashboard
- Configurable emergency AI shutdown

Never regenerate the entire question bank unnecessarily.

A standard mock test should remain fully functional
even when the AI provider is temporarily unavailable.

Do not silently incur paid API charges during development.

==================================================
20. DATABASE AND SECURITY
==================================================

Implement a properly normalised database covering:

- Users
- Profiles
- Roles
- Permissions
- Examination authorities
- Examinations
- Recruitment cycles
- Examination patterns
- Pattern versions
- Subjects
- Topics
- Syllabus documents
- Reference materials
- Questions
- Question versions
- Options
- Explanations
- Question verification
- Mock tests
- Test sections
- Test questions
- Student attempts
- Student responses
- Results
- Rankings
- Bookmarks
- Subscriptions
- Payments
- Coupons
- Notifications
- AI usage
- Background jobs
- Question reports
- Audit logs

Implement:

- Secure authentication
- Email verification
- Password recovery
- Optional Google login
- Administrator multi-factor authentication
- Row-level security
- Server-side authorisation
- Input validation
- Rate limiting
- Secure file upload
- Protection against common web vulnerabilities
- Secure secret management
- Database backup and recovery procedures
- Privacy controls
- Account deletion
- Data export

Treat uploaded documents as untrusted data.

Prevent instructions embedded in uploaded documents
from overriding system prompts or accessing credentials.

Never expose administrator credentials, service-role keys,
answer keys or private student data to unauthorised users.

==================================================
21. ADDITIONAL BUSINESS FEATURES
==================================================

Implement:

- Referral programme
- Discount coupons
- Free trial configuration
- Promotional banners
- Examination notifications
- Latest recruitment updates with source links
- Educational blog
- Current affairs section
- Important examination dates
- Student feedback
- Support ticket system
- Leaderboards
- Achievement badges
- Daily streaks
- Social sharing of result cards
- SEO-friendly examination pages

Include editable pages for:

- About Us
- Contact Us
- Privacy Policy
- Terms and Conditions
- Refund Policy
- Disclaimer
- Frequently Asked Questions

Mark legal text as draft pending appropriate review.

==================================================
22. INITIAL WORKING DEMONSTRATION
==================================================

Prioritise building a complete working experience for:

1. JKSSB Accounts Assistant (Finance)
2. JKSSB Junior Assistant
3. JKSSB Panchayat Secretary
4. J&K Bank Banking Associate
5. JKPSC Preliminary Examination

Provide an immediately usable local demonstration with:

- Sample student account
- Sample administrator account
- Sample examination categories
- Original sample questions
- Working mock examination
- Functional timer
- Automatic answer saving
- Correct scoring
- Negative marking demonstration
- Result dashboard
- Question explanations
- Subscription demonstration
- Administrator question management
- AI generation workflow demonstration

Use clearly labelled illustrative examination patterns
when verified official documents are unavailable.

Do not present sample patterns as current official patterns.

Use a mock AI provider for development when API keys
are unavailable.

Implement the real AI provider integration as well.

Keep demonstration data separate from production data.

==================================================
23. TESTING AND QUALITY ASSURANCE
==================================================

Write and run automated tests for:

- Registration and login
- Role-based access
- Examination pattern validation
- Question generation schema
- Duplicate question detection
- Correct scoring
- Negative marking
- Unattempted questions
- Sectional timing
- Examination expiry
- Automatic submission
- Refresh recovery
- Network interruption
- Concurrent submissions
- Attempt restrictions
- Ranking calculations
- Payment verification
- Subscription access
- Expired subscriptions
- Administrator permissions
- AI usage limits
- File upload validation

Include end-to-end browser testing.

Test desktop and mobile layouts.

Run linting, type checking, database migrations,
automated tests and production build.

Fix discovered issues before declaring completion.

==================================================
24. FINAL DELIVERABLES
==================================================

Provide:

1. Complete source code.
2. Fully functional frontend.
3. Fully functional backend.
4. Database schema and migrations.
5. Seed data.
6. AI generation and verification prompts.
7. Administrator dashboard.
8. Student dashboard.
9. Payment integration in test mode.
10. Environment variable example file.
11. Local installation instructions.
12. Deployment instructions.
13. Administrator user manual.
14. Instructions for uploading examination notifications.
15. Instructions for generating mock tests.
16. Instructions for configuring AI APIs.
17. Instructions for configuring payments.
18. Estimated monthly infrastructure costs.
19. Testing report.
20. List of outstanding production dependencies.

Create a clear README.md file.

Start by inspecting the existing workspace.

Create a task checklist and implement the project
in the following milestones:

Milestone 1:
Project setup, database, authentication and homepage.

Milestone 2:
Examination engine, question bank, timer and scoring.

Milestone 3:
Administrator dashboard and examination pattern management.

Milestone 4:
AI syllabus analysis, question generation and verification.

Milestone 5:
Student analytics, personalisation and AI tutor.

Milestone 6:
Subscriptions, payments and business automation.

Milestone 7:
Testing, optimisation, documentation and deployment readiness.

Maintain a progress file so that development can continue
across multiple sessions.

Do not stop after creating the initial UI.

Do not use non-functional buttons or fake features in
the production application.

If external credentials are unavailable, implement the
integration with environment variables and a clearly
labelled local development fallback, then continue
building the remaining features.

Do not publish publicly, purchase services, activate live
payments or incur external API charges without explicit
authorisation.

Begin implementation now.
```