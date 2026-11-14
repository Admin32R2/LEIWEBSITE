// CSC 107 Software Engineering 2 question bank.
// Grounded in the six lecture PDFs in "CSC 107" (Sommerville's Engineering Software Products
// chapters 1 to 4, Software Engineering chapter 24, and the Software Evolution lesson).
// Mixes definition, "which is NOT", classification, and case-scenario items, the way exams ask.
//
// Fields
//   t  topic
//   q  question text, supports **bold** and `code`
//   c  four choices, the FIRST one is correct (shuffled at runtime)
//   e  explanation paragraphs: why the answer is right and why the traps are wrong
//   d  optional diagram id from ./diagrams.js

export const TOPICS = [
  "Software Products",
  "Agile Software Engineering",
  "Features, Scenarios and Stories",
  "Software Architecture",
  "Quality Management",
  "Software Evolution and Re-engineering",
];

const [SP, AG, FS, SA, QM, EV] = TOPICS;

export const RAW = [
  // ───────────────────────── Software Products ─────────────────────────
  {
    t: SP,
    q: "Which statement best defines a **software product**?",
    c: [
      "A generic software system that provides useful functionality to a range of customers or users",
      "A system built to a set of requirements owned and paid for by one external client",
      "A set of related systems that share a common core but add customer-specific features",
      "Software that provides infrastructure on which other companies build their own applications",
    ],
    e: [
      "The key idea of a software product is **one product, many customers**. The developer builds it to satisfy the common needs of a market, like MS Excel or Evernote.",
      "The second choice is custom (project-based) software. The third is a software product line, and the fourth is a platform.",
    ],
  },
  {
    t: SP,
    q: "A university hires a development team to build a Student Information System based on its own enrollment procedures, grading system, and existing databases. What kind of software is this?",
    c: ["Custom software", "A software product", "A platform", "A software product line"],
    e: [
      "Custom software is developed specifically for one customer or organization. Its features come from that client's policies, structure, and existing systems.",
      "A software product, like Excel, is built for a range of customers, with features chosen by the developer from market needs and competition.",
    ],
  },
  {
    t: SP,
    q: "When Microsoft decides which features to add to Excel, which of these is **not** one of the bases the lecture lists for choosing features of a software product?",
    c: [
      "A single client's signed requirements document",
      "Market needs and what competitors offer",
      "The company's business objectives",
      "New technological opportunities",
    ],
    e: [
      "For a software product the developer decides the features based on market needs, user requirements, competition, business objectives, and technological opportunities.",
      "A requirements document owned by one external client is the starting point of project-based, custom development, not product development.",
    ],
  },
  {
    t: SP,
    q: "What is the starting point of **project-based** software engineering?",
    c: [
      "A set of software requirements owned by an external client",
      "A business opportunity identified by a company",
      "A product vision written by the product manager",
      "A prototype built to convince company funders",
    ],
    e: [
      "In project-based engineering the client owns the requirements and sets out what the system must do to support their business. A contractor designs and implements a system to meet them.",
      "A business opportunity is the starting point of product engineering, and the product vision and prototype belong to that side too.",
    ],
    d: "se107-project-vs-product",
  },
  {
    t: SP,
    q: "In **product** software engineering, who decides the development timescale, which features to include, and when the product should change?",
    c: [
      "The software development company itself",
      "The external client who pays for the software",
      "An independent quality management team",
      "The users, through a formal contract negotiation",
    ],
    e: [
      "In product engineering the same company identifies the opportunity, decides the features, and implements them. There is no external customer who generates the requirements and pays for the software.",
      "In project-based engineering, by contrast, the external client controls the requirements and may change them at any time.",
    ],
    d: "se107-project-vs-product",
  },
  {
    t: SP,
    q: "According to the lecture, why is **rapid delivery** essential for software products?",
    c: [
      "To capture the market for that type of product",
      "Because the client's contract sets a fixed delivery date",
      "Because products have a lifetime of only a few months",
      "So the prototype can be shipped instead of being rebuilt",
    ],
    e: [
      "The lecture states that rapid delivery of software products is essential to capture the market for that type of product. Whoever reaches the market first has the advantage.",
      "Fixed contract dates belong to custom projects, and the lecture says prototypes should be thrown away, not shipped.",
    ],
  },
  {
    t: SP,
    q: "Which statement about **custom software** is supported by the lecture?",
    c: [
      "It usually has a long lifetime, 10 years or more, and must be supported over that lifetime",
      "Its requirements are fixed once the contract is signed and rarely change afterward",
      "Its features are chosen by the developer based on market research and competition",
      "It is usually delivered as a free service supported by advertising revenue",
    ],
    e: [
      "Custom software usually has a long lifetime of 10 years or more and must be supported throughout. The client may also change requirements at any time, and they usually do.",
      "The second choice is the trap: the lecture stresses that customers change requirements in response to business changes, and the contractor must follow.",
    ],
  },
  {
    t: SP,
    q: "You are building a system for universities to manage students, enrollment, grades, and payments. You want to sell it to 50 universities, each with slightly different policies. Which concept does this describe?",
    c: [
      "A software product line: a common core with customer-specific adaptations",
      "Fifty separate custom systems, one built from scratch for each university",
      "A stand-alone execution model where each university keeps its own data",
      "A platform that universities use to write their own apps",
    ],
    e: [
      "This is the classroom activity from the lecture. You should not build 50 separate systems. Common parts, like student records and enrollment, form a shared core. Variable parts, like grading policies, are customer-specific features. That is a **software product line**.",
      "A platform is something others build applications on top of, like Facebook. Here the universities are configuring one product, not developing their own apps.",
    ],
  },
  {
    t: SP,
    q: "Facebook provides a large set of features but also supports 'Facebook apps' that businesses and interest groups create to add new features. In the lecture, this makes Facebook an example of a:",
    c: ["Platform", "Software product line", "Custom system", "Hybrid execution model"],
    e: [
      "A platform is a software (or software plus hardware) product that provides functionality and infrastructure upon which other applications or services can be built. Facebook is the lecture's example.",
      "A product line is a family of related products sharing a core, each with customer-specific features. That is a different idea from letting others build on top of you.",
    ],
  },
  {
    t: SP,
    q: "In the **stand-alone** execution model, what does the vendor's server provide?",
    c: [
      "Only product updates",
      "All product functionality and the user data",
      "Additional functionality and user data backups",
      "The user interface, delivered through a browser",
    ],
    e: [
      "In stand-alone execution the software runs entirely on the customer's computer: user interface, product functionality, and user data. The vendor's servers only supply product updates.",
      "Additional functionality and backups on the vendor's side describe the hybrid model. All functionality and data on the vendor's side describes software as a service.",
    ],
    d: "se107-execution-models",
  },
  {
    t: SP,
    q: "A note-taking app runs on the user's laptop, but it also syncs a backup of the user's notes and offers some extra features from the developer's servers. Which execution model is this?",
    c: ["Hybrid", "Stand-alone", "Software as a service", "Software product line"],
    e: [
      "In the hybrid model part of the functionality runs on the customer's computer, and some features, like extra functionality and user data backups, run on the developer's servers.",
      "Stand-alone would keep everything local except updates. Software as a service would run all features on the vendor's servers, leaving only the UI on the user's device.",
    ],
    d: "se107-execution-models",
  },
  {
    t: SP,
    q: "In the **software as a service** model, what remains on the user's own computer?",
    c: [
      "Only the user interface, in a browser or mobile app",
      "The user interface and part of the product functionality",
      "The user interface, all functionality, and the user data",
      "Nothing, because the user connects through a vendor terminal",
    ],
    e: [
      "With a software service, all product features and the user data are on the developer's servers. The customer accesses them through a browser or mobile app, so only the interface is local.",
      "UI plus partial functionality is hybrid. UI plus all functionality plus data is stand-alone.",
    ],
    d: "se107-execution-models",
  },
  {
    t: SP,
    q: "The lecture lists types of development that, like product development, have **no external customer** generating requirements. Which of these is **not** one of them?",
    c: [
      "A payroll system commissioned and specified by a hospital",
      "A student group project for a course",
      "Software that researchers write to answer research questions",
      "Internal tools developers build to support their own work",
    ],
    e: [
      "Student projects, research software, and internal tool development all share the key feature of product development: the developers decide what to include.",
      "A system commissioned and specified by a hospital has an external client who owns the requirements, so it is project-based custom software.",
    ],
  },
  {
    t: SP,
    q: "A product vision should answer three fundamental questions. Which of these is **not** one of them?",
    c: [
      "How will the product be implemented technically?",
      "What is the product to be developed?",
      "Who are the target customers and users?",
      "Why should customers buy this product?",
    ],
    e: [
      "A product vision is a simple statement of the essence of the product. It answers **what**, **who**, and **why**.",
      "Technical implementation is not part of the vision. It comes later, in architecture and design.",
    ],
  },
  {
    t: SP,
    q: "In **Moore's vision template**, which keyword introduces the **primary competitive alternative**?",
    c: ["UNLIKE", "THAT", "WHO", "OUR PRODUCT"],
    e: [
      "The template is: FOR (target customer), WHO (need or opportunity), THE (product name) IS A (category), THAT (key benefit), UNLIKE (primary competitive alternative), OUR PRODUCT (primary differentiation).",
      "In the iLearn vision, the UNLIKE part names Virtual Learning Environments such as Moodle.",
    ],
  },
  {
    t: SP,
    q: "In Moore's vision template, what belongs after **THAT**?",
    c: [
      "The key benefit, the compelling reason to buy",
      "The statement of the need or opportunity",
      "The target customer of the product",
      "The statement of primary differentiation",
    ],
    e: [
      "THAT states the key benefit or compelling reason to buy. In the iLearn vision: 'THAT allows the set of resources used by classes and students to be easily configured... by teachers themselves.'",
      "The need or opportunity follows WHO, the target customer follows FOR, and the differentiation follows OUR PRODUCT.",
    ],
  },
  {
    t: SP,
    q: "In the iLearn vision statement, which part fills the **FOR** slot?",
    c: [
      "Teachers and educators",
      "Virtual Learning Environments such as Moodle",
      "An open learning environment",
      "Learner analytics that reduce reporting costs",
    ],
    e: [
      "FOR names the target customer. The iLearn vision begins 'FOR teachers and educators WHO need a way to help students use web-based learning resources...'.",
      "Moodle-style VLEs fill UNLIKE, and 'open learning environment' is the product category after THE iLearn system IS A.",
    ],
  },
  {
    t: SP,
    q: "A developer who works in sales is frustrated by the weaknesses of the sales software she uses every day and sees a chance for a better system. Which information source for a product vision is this?",
    c: ["Domain experience", "Product experience", "Customer experience", "Prototyping and playing around"],
    e: [
      "Domain experience is when developers work in a particular area, understand the software support it needs, and see opportunities because of deficiencies in what they use.",
      "Product experience is about users of an existing type of software seeing simpler and better ways to provide comparable functionality.",
    ],
  },
  {
    t: SP,
    q: "A team using a word processor sees a simpler way to provide the same functionality using new speech interfaces, and proposes a new product. Which vision source is this?",
    c: ["Product experience", "Domain experience", "Customer experience", "Prototyping and playing around"],
    e: [
      "Product experience: users of existing software see simpler and better ways of providing comparable functionality, and new products can take advantage of recent technology such as speech interfaces.",
      "Domain experience comes from working in a business area, not from using a particular type of product.",
    ],
  },
  {
    t: SP,
    q: "Developers hold long discussions with prospective customers about their problems, constraints like interoperability, and the attributes they need. Which vision source is this?",
    c: ["Customer experience", "Domain experience", "Product experience", "Prototyping and playing around"],
    e: [
      "Customer experience comes from extensive discussions with prospective customers to understand their problems, constraints that limit their freedom to buy new software, and the critical attributes they need.",
    ],
  },
  {
    t: SP,
    q: "Which description of a **product manager** matches the lecture?",
    c: [
      "The interface between the organization, its customers, and the development team, involved from conception to withdrawal",
      "A Scrum expert who coaches the team on the method but has no role in product decisions",
      "The senior developer who designs the architecture and writes the most critical code",
      "An independent reviewer who checks that the team followed the organization's quality standards",
    ],
    e: [
      "Product managers take overall responsibility for the product and are involved in planning, development, and marketing at every stage of its lifetime. They must look outward to customers rather than focus on the software itself.",
      "The second choice describes the ScrumMaster. The last describes a quality management team.",
    ],
  },
  {
    t: SP,
    q: "Which three concerns does the lecture place around the product manager in Figure 1.4?",
    c: [
      "Business needs, technology constraints, and customer experience",
      "Budget, schedule, risks, and progress reporting",
      "Product vision, product roadmap, and product backlog",
      "Security, usability, availability, and reliability",
    ],
    e: [
      "PMs ensure the software meets the company's **business needs**, make developers aware of **technology constraints** important to customers, and stay in contact with customers to understand the **customer experience**.",
      "Vision, roadmap, and backlog are some of the PM's technical interactions, not the three concerns.",
    ],
  },
  {
    t: SP,
    q: "A feature request arrives that would turn a learning app into a general school accounting tool. The product manager rejects it because it doesn't fit what the product is meant to be. What is the PM preventing?",
    c: ["Vision drift", "Feature coherence", "Scope estimation", "Technical debt"],
    e: [
      "Managing the product vision means assessing proposed changes against the vision and ensuring there is no **vision drift**, where the product slowly turns into something else.",
    ],
  },
  {
    t: SP,
    q: "What is a **product roadmap**?",
    c: [
      "A plan for the development, release, and marketing of the software",
      "A prioritized to-do list of items the team still has to develop",
      "A diagram of the components of the system and how they connect",
      "A record of all the bugs reported by customers after each release",
    ],
    e: [
      "The roadmap plans development, release, and marketing. The product manager should lead it and be the ultimate authority on changes to it.",
      "The prioritized to-do list is the product backlog.",
    ],
  },
  {
    t: SP,
    q: "What is the difference between **acceptance testing** and **customer testing** in the PM's responsibilities?",
    c: [
      "Acceptance testing checks a release meets the roadmap goals and is efficient and reliable. Customer testing gives a release to customers for feedback",
      "Acceptance testing is done by customers at their site. Customer testing is done by developers using automated tools",
      "Acceptance testing checks individual units of code. Customer testing checks that integrated components work together",
      "Acceptance testing happens before a prototype exists. Customer testing happens only after the product is withdrawn",
    ],
    e: [
      "Acceptance testing verifies that a release meets the goals set out in the product roadmap and is efficient and reliable. Customer testing takes a release to customers and gets feedback on features, usability, and business.",
      "PMs help write acceptance tests that reflect real use, and select and work with the customers involved in customer testing.",
    ],
  },
  {
    t: SP,
    q: "In user interface design, what role should the product manager play?",
    c: [
      "A surrogate user who checks features are not unnecessarily complex or unnatural",
      "The lead programmer who implements the interface components",
      "A neutral observer who leaves all interface decisions to developers",
      "An auditor who checks the interface against ISO 9001",
    ],
    e: [
      "PMs should understand user limitations and act as **surrogate users** with the development team, evaluating UI features as they are developed so users aren't forced to work in an unnatural way.",
    ],
  },
  {
    t: SP,
    q: "What does the lecture say you should do with a product **prototype** once it has served its purpose?",
    c: [
      "Throw it away and re-implement the software, taking account of security and reliability",
      "Release it to customers as the first version, then fix problems as they are reported",
      "Keep extending it feature by feature until it becomes the final product",
      "Archive it unchanged as the formal requirements specification for the product",
    ],
    e: [
      "You should always plan to throw away the prototype and re-implement the software. Prototypes are built for speed, not for issues such as security and reliability.",
    ],
  },
  {
    t: SP,
    q: "According to the lecture, when should you build a prototype in software product development?",
    c: [
      "It should be the first thing you do",
      "Only after the full feature list is finalized",
      "Only after the architecture is approved",
      "Only once paying customers have signed up",
    ],
    e: [
      "Building a prototype should be the first thing you do. Users can only really relate to a product when they see a working version, and it helps convince funders the product has market potential.",
    ],
  },
  {
    t: SP,
    q: "A startup builds a rough working system to check whether its new recommendation algorithm actually works and to show investors it is possible. Which stage of two-stage prototyping is this?",
    c: ["Feasibility demonstration", "Customer demonstration", "Acceptance testing", "Customer testing"],
    e: [
      "The feasibility demonstration answers 'Can we actually make this idea work?' It tests the technology, shows key features, identifies major technical problems early, and shows management or funders the idea is possible.",
      "The customer demonstration comes after and answers 'Will customers find it useful?'",
    ],
  },
  {
    t: SP,
    q: "What must the team understand **before** building a customer demonstration prototype?",
    c: [
      "Who the potential users are, their problems, needed features, and typical scenarios of use",
      "The final database schema, the full system architecture, and the hosting servers",
      "The exact release dates, the pricing model, and the marketing budget for the product",
      "Which cloud provider and database will be used for the finished product",
    ],
    e: [
      "Before a customer demonstration you need user studies and a clear idea of your users and scenarios: who they are, what problems they have, what features they need, and their typical workflows.",
    ],
  },
  {
    t: SP,
    q: "In the class activity, how many user scenarios should the customer demonstration prototype show?",
    c: [
      "The 3 to 5 most important user scenarios",
      "Exactly one scenario, the most critical one",
      "Every scenario listed in the product backlog",
      "At least 10 scenarios, one for each feature",
    ],
    e: [
      "The activity asks for a customer demonstration prototype showing the 3 to 5 most important user scenarios, for example reporting, searching for, matching, and claiming a lost item.",
      "One critical technical feature is what the earlier feasibility prototype must show.",
    ],
  },

  // ───────────────────────── Agile Software Engineering ─────────────────────────
  {
    t: AG,
    q: "Agile software engineering focuses on which three things?",
    c: [
      "Delivering functionality quickly, responding to changing specifications, and minimizing overheads",
      "Detailed planning, complete requirements specification, and system modelling",
      "Formal inspections, ISO certification, and comprehensive documentation",
      "Fixed-price contracts, long release cycles, and stable requirements",
    ],
    e: [
      "Agile methods focus on delivering functionality quickly, responding to changing product specifications, and minimizing development overheads.",
      "The second choice describes plan-driven development.",
    ],
  },
  {
    t: AG,
    q: "Which agile method does Sommerville say is the **best** one?",
    c: [
      "None. It depends on who uses it, the team, and the type of product",
      "Scrum, because it is used by most software companies",
      "Extreme Programming, because it introduced the core practices",
      "Kanban, because it has the least process overhead",
    ],
    e: [
      "There is no 'best' agile method or technique. It depends on who is using it, the development team, and the type of product being developed.",
    ],
  },
  {
    t: AG,
    q: "Plan-driven development evolved to support which kind of system?",
    c: [
      "Large, long-lifetime systems such as aircraft control, built by dispersed teams over years",
      "Small mobile apps and games that must be released to market within a few weeks",
      "Student projects where the team picks its own features",
      "Prototypes that will be thrown away after a demonstration",
    ],
    e: [
      "Plan-driven development uses controlled, rigorous processes with detailed planning, requirements specification, and modelling. It suits large, long-lifetime systems where teams may be geographically dispersed.",
      "Its drawback is significant overhead and documentation, so it does not support rapid development and delivery.",
    ],
  },
  {
    t: AG,
    q: "Which statement matches the **agile manifesto**?",
    c: [
      "Working software over comprehensive documentation",
      "Processes and tools over individuals and interactions",
      "Following a plan over responding to change",
      "Contract negotiation over customer collaboration",
    ],
    e: [
      "The manifesto values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan.",
      "The three wrong choices reverse the order of a real pair.",
    ],
  },
  {
    t: AG,
    q: "Does the agile manifesto say documentation, processes, and plans have **no value**?",
    c: [
      "No. There is value in the items on the right, but the items on the left are valued more",
      "Yes. Agile teams should eliminate all documentation and planning",
      "No. The items on the right are valued more, but only for large teams",
      "Yes, except for contract negotiation, which is still required",
    ],
    e: [
      "The manifesto ends: 'While there is value in the items on the right, we value the items on the left more.' It is about priority, not rejection.",
    ],
  },
  {
    t: AG,
    q: "In incremental development, how much detail do you define about features before starting?",
    c: [
      "Only the details of the feature being implemented in the current increment",
      "Full details of every feature in the product before any coding begins",
      "No details at all. Developers decide while coding",
      "Details of the features for the next three releases",
    ],
    e: [
      "You prioritize features so the most important come first, and you only define the details of the feature being implemented in an increment. It is then implemented, delivered, and tried by users before the next feature.",
    ],
    d: "se107-incremental",
  },
  {
    t: AG,
    q: "What is the correct order of the incremental development activities?",
    c: [
      "Choose features, refine descriptions, implement and test, integrate and test, deliver increment",
      "Refine descriptions, choose features, integrate and test, implement and test, deliver increment",
      "Choose features, implement and test, deliver increment, refine descriptions, integrate and test",
      "Deliver increment, choose features, refine descriptions, implement and test, integrate and test",
    ],
    e: [
      "Table 2.2: choose features for the increment, refine the feature descriptions so the team share an understanding, implement and test with automated tests, integrate with the existing system and test, then deliver the increment for checking.",
    ],
    d: "se107-incremental",
  },
  {
    t: AG,
    q: "A team lead says: 'Trust the team and don't expect everyone to follow the same prescriptive process.' Which agile principle is this?",
    c: ["Focus on people, not things", "Maintain simplicity", "Embrace change", "Involve the customer"],
    e: [
      "Focus on people, not things: trust the development team and let members develop their own ways of working without being limited by prescriptive processes.",
    ],
  },
  {
    t: AG,
    q: "Which agile principle says to expect product features and their details to change as the team and product manager learn more?",
    c: ["Embrace change", "Develop and deliver incrementally", "Maintain simplicity", "Focus on people, not things"],
    e: [
      "Embrace change: expect features to change as you learn more, and adapt the software to cope with changes as they are made.",
    ],
  },
  {
    t: AG,
    q: "Under the agile principle 'involve the customer', what is the customer's role?",
    c: [
      "To provide and prioritize new requirements and evaluate each increment",
      "To sign a fixed contract and wait for the final delivery",
      "To write the automated unit tests for every feature",
      "To act as ScrumMaster and coach the development team",
    ],
    e: [
      "Customers are involved closely with the team. Their role is to provide and prioritize new system requirements and to evaluate each increment of the system.",
    ],
  },
  {
    t: AG,
    q: "Who coined the name **Extreme Programming**, and why that name?",
    c: [
      "Kent Beck in 1998, because it pushed recognized good practice to extreme levels",
      "Ian Sommerville in 2018, because it demands extreme amounts of testing",
      "Kent Beck in 1990, because it was meant for extremely large systems",
      "The Scrum Alliance, because teams work extreme hours during sprints",
    ],
    e: [
      "Kent Beck coined the name in 1998 because the approach pushed recognized good practice, such as iterative development, to 'extreme' levels.",
      "XP actually lists sustainable pace as one of its practices, so extreme hours are the opposite of the idea.",
    ],
  },
  {
    t: AG,
    q: "Which of these is **not** one of the XP practices the lecture says are now **widely adopted**?",
    c: ["On-site customer", "Test-driven development", "Continuous integration", "Refactoring"],
    e: [
      "The widely adopted XP practices (in red in Figure 2.2) are incremental planning / user stories, small releases, test-driven development, continuous integration, and refactoring.",
      "On-site customer, pair programming, collective ownership, simple design, and sustainable pace are XP practices too, but they have been less widely adopted.",
    ],
  },
  {
    t: AG,
    q: "In **test-driven development**, what do developers do?",
    c: [
      "Write the tests first, then write code that passes them",
      "Write the code first, then write tests that cover it",
      "Hand code to a separate testing team after each sprint",
      "Test only at the end, after all features are integrated",
    ],
    e: [
      "In TDD developers write the tests first. This clarifies what the code should actually do and means a tested version of the code is always available. An automated unit test framework runs the tests after every change.",
    ],
  },
  {
    t: AG,
    q: "In XP's **continuous integration**, what must happen before a new version of the system is accepted?",
    c: [
      "All unit tests from all developers run automatically and must succeed",
      "The product owner must manually approve every changed line",
      "A formal inspection meeting must sign off the new version",
      "The change must wait until the end of the sprint to be merged",
    ],
    e: [
      "As soon as work on a task is complete, it is integrated into the whole system and a new version is created. All unit tests from all developers are run automatically and must pass before the version is accepted.",
    ],
  },
  {
    t: AG,
    q: "According to the lecture, **refactoring** means:",
    c: [
      "Improving the structure, readability, efficiency, and security of a program",
      "Adding new features requested by the customer to an existing program",
      "Rewriting a program from scratch in a different programming language",
      "Splitting a large user story into smaller stories for one sprint",
    ],
    e: [
      "Refactoring improves the structure, readability, efficiency, and security of code. Developers refactor as soon as possible improvements are found, which keeps code simple and maintainable.",
      "Rewriting in another language is closer to source code translation, a re-engineering activity.",
    ],
  },
  {
    t: AG,
    q: "The XP practice of **small releases** means:",
    c: [
      "The minimal useful set of business functionality is developed first, then releases are frequent and incremental",
      "Each release contains only bug fixes and performance improvements, never new features",
      "Releases are kept small by limiting each one to the work two developers can do in a week",
      "The software is released only once, after a small final test phase",
    ],
    e: [
      "Small releases: the minimal useful set of functionality that provides business value is developed first. Releases are frequent and incrementally add functionality to the previous release.",
    ],
  },
  {
    t: AG,
    q: "What is the main difference between **Scrum** and **XP** according to the lecture?",
    c: [
      "Scrum focuses on agile planning and management and does not define engineering practices. XP defines practices like TDD and continuous integration",
      "Scrum defines engineering practices such as pair programming and TDD. XP only covers planning and project management",
      "Scrum is a plan-driven method with detailed long-term plans. XP is an agile method with short iterations",
      "Scrum is only for small co-located teams. XP is designed for large, geographically distributed teams",
    ],
    e: [
      "Scrum is a framework for agile project organization and planning. It does not mandate any specific technical practices, so the team may use whatever practices suit the product.",
      "XP introduced practices such as user stories, test-first development, and continuous integration, which are now mainstream.",
    ],
  },
  {
    t: AG,
    q: "In Scrum, who is responsible for identifying product features and attributes, reviewing work, and helping to test the product?",
    c: ["Product owner", "ScrumMaster", "Development team", "Project sponsor"],
    e: [
      "The product owner identifies features and attributes and keeps the team focused on the product rather than technically interesting but less relevant work. In product development, the product manager normally takes this role.",
    ],
  },
  {
    t: AG,
    q: "How do the developers of Scrum describe the **ScrumMaster**?",
    c: [
      "A coach who guides the team in using Scrum, not a conventional project manager",
      "The project manager who assigns tasks and sets deadlines for each developer",
      "The product owner's assistant who manages the customer relationship",
      "The most senior developer, who has final say on technical design",
    ],
    e: [
      "The ScrumMaster is a Scrum expert who guides the team in using the method effectively. They have authority within the team on how Scrum is used, but they are a coach rather than a conventional project manager.",
      "In practice, many companies do give the ScrumMaster some project management responsibilities.",
    ],
  },
  {
    t: AG,
    q: "In Scrum terminology, what is **velocity**?",
    c: [
      "An estimate of how much work a team can do in a single sprint",
      "The number of features delivered to customers per year",
      "The speed at which the software responds to user requests",
      "The number of daily scrums held during a sprint",
    ],
    e: [
      "Velocity is an estimate of how much work a team can do in one sprint. Together with the PBI effort estimates, it is a key input to sprint planning.",
    ],
  },
  {
    t: AG,
    q: "What is a **potentially shippable product increment**?",
    c: [
      "The output of a sprint, of high enough quality to be deployed for customer use",
      "A prototype built to show funders that the idea is feasible",
      "A list of the features planned for the next major release",
      "A partially finished feature carried over to the next sprint",
    ],
    e: [
      "Sprints should produce a shippable increment: the developed software should be complete and ready to deploy, with no further work needed before delivery.",
    ],
  },
  {
    t: AG,
    q: "What is the ideal size of a Scrum development team, and why?",
    c: [
      "5 to 8 people: diverse enough in skills, yet small enough to communicate informally",
      "2 to 3 people: so everyone can pair program at all times",
      "10 to 15 people: so any absence does not slow the sprint",
      "Any size, as long as there is one ScrumMaster per three developers",
    ],
    e: [
      "A team of 5 to 8 is large enough to bring diverse skills like networking, UX, and database design, yet small enough to communicate informally and agree on priorities.",
    ],
  },
  {
    t: AG,
    q: "Which of these is **not** one of the top five benefits of Scrum shown in Figure 2.4?",
    c: [
      "Detailed long-term plans give managers reliable delivery dates",
      "Unstable requirements do not hold up progress",
      "Customers see on-time delivery of increments and give feedback",
      "Trust between customers and developers is established",
    ],
    e: [
      "The five benefits: the product is broken into understandable chunks, unstable requirements don't hold up progress, customers see on-time delivery of increments, team communication improves because everyone can see everything, and trust and a positive culture develop.",
      "The lecture says plans always change, so anything apart from short-term plans is unreliable. Long-term plans are not a Scrum benefit.",
    ],
  },
  {
    t: AG,
    q: "'Implement encryption for all personal user data' appears in the iLearn product backlog. What type of PBI is it?",
    c: ["Engineering improvement", "Feature", "User request", "Development activity"],
    e: [
      "Table 2.6 labels both 'Refactor user interface code' and 'Implement encryption for all personal user data' as engineering improvements.",
    ],
  },
  {
    t: AG,
    q: "'Establish criteria for the assessment of open source software that might be used as a basis for parts of this system.' What type of PBI is this?",
    c: ["Development activity", "Engineering improvement", "Feature", "User request"],
    e: [
      "Table 2.6 labels it a development activity: essential work the team must do that is neither a user-visible feature nor an improvement to existing code.",
    ],
  },
  {
    t: AG,
    q: "A PBI has enough detail for the team to estimate its effort and implement it, and its dependencies on other items have been identified. Which state is it in?",
    c: ["Ready for implementation", "Ready for refinement", "Ready for consideration", "Ready for review"],
    e: [
      "Ready for consideration: tentative high-level ideas. Ready for refinement: agreed important with a reasonably clear definition, but needing work. Ready for implementation: detailed enough to estimate and build, with dependencies known.",
    ],
    d: "se107-pbi-states",
  },
  {
    t: AG,
    q: "Which product backlog activity reorders the PBIs to take new information and changed circumstances into account?",
    c: ["Prioritization", "Refinement", "Estimation", "Creation"],
    e: [
      "The four backlog activities are refinement (break items into more detailed PBIs), estimation (add the work required), creation (add new items), and prioritization (reorder items).",
    ],
  },
  {
    t: AG,
    q: "Why is **effort** in person-days not the same as calendar time?",
    c: [
      "Several people may work on an item, which can shorten the calendar time required",
      "Person-days include weekends, but calendar time does not",
      "Effort only counts testing time, while calendar time counts coding time",
      "Calendar time is estimated in story points, but effort is not",
    ],
    e: [
      "Effort is the number of hours or days it would take **one** person to implement a PBI. If several people work on it, the calendar time can be shorter.",
    ],
  },
  {
    t: AG,
    q: "How are **story points** estimated?",
    c: [
      "Relatively: the team agrees points for a baseline task and estimates others by comparison",
      "Absolutely: one story point always equals exactly one person-day of work by one developer",
      "By counting the lines of code the finished story is expected to need",
      "By the product owner alone, based on the business value of the story",
    ],
    e: [
      "Story points are an arbitrary estimate of effort, taking into account size, complexity, technology, and unknowns. They are estimated relative to a baseline task: more or less complex, larger or smaller.",
    ],
  },
  {
    t: AG,
    q: "A sprint is ending and two sprint backlog items are unfinished. What does Scrum say should happen?",
    c: [
      "The sprint is not extended. Unfinished items return to the product backlog for a future sprint",
      "The sprint is extended by up to a week so the remaining items can be finished and reviewed",
      "The unfinished items are deleted because they missed their deadline",
      "The team works overtime and the sprint review is postponed",
    ],
    e: [
      "Sprints are **timeboxed**: development stops at the end of the sprint whether or not the work is complete. Unfinished items return to the product backlog and are queued for a future sprint.",
    ],
  },
  {
    t: AG,
    q: "Which timeboxing benefit says: 'if errors and omissions are discovered, the rework required is limited to the duration of a sprint'?",
    c: ["Problem discovery", "Demonstrable progress", "Work planning", "Velocity tracking"],
    e: [
      "Figure 2.6 lists three benefits of timeboxed sprints. Demonstrable progress: a tangible output at the end of each sprint. Problem discovery: rework is limited to one sprint. Work planning: the team learns how much it can do in a fixed time.",
    ],
  },
  {
    t: AG,
    q: "What are the key inputs and the output of **sprint planning**?",
    c: [
      "Inputs: PBI effort estimates and team velocity. Output: a sprint backlog",
      "Inputs: the product vision and roadmap. Output: a product backlog",
      "Inputs: test results and bug reports. Output: a release note",
      "Inputs: the previous sprint review. Output: a new ScrumMaster",
    ],
    e: [
      "In sprint planning the team agrees a sprint goal and picks backlog items to implement, using effort estimates and velocity. The output is the sprint backlog, a more detailed breakdown of the chosen PBIs.",
    ],
    d: "se107-scrum-cycle",
  },
  {
    t: AG,
    q: "A sprint goal says: 'Ensure the login response time is less than 10 seconds for all users when there are up to 2000 simultaneous login connections.' What type of sprint goal is this?",
    c: ["Performance and reliability", "Functional", "Support", "Security and usability"],
    e: [
      "Figure 2.8 shows three kinds of sprint goal. Functional: implement user roles. Support: develop analytics about how users use the system. Performance and reliability: the login response-time goal.",
    ],
  },
  {
    t: AG,
    q: "Why are daily scrums sometimes held as **stand-up meetings** with no chairs?",
    c: [
      "To discourage team members from getting into long discussions",
      "Because the ScrumMaster must be able to see every screen",
      "So that customers can join without booking a meeting room",
      "Because the sprint review requires everyone to present in turn",
    ],
    e: [
      "Scrums should be short and focused. Holding them standing up dissuades people from long discussions. During the scrum, the sprint backlog is reviewed and the team decides who works on what that day.",
    ],
  },
  {
    t: AG,
    q: "Scrum does not mandate technical practices, but Sommerville says two should **always** be used in a sprint. Which two?",
    c: [
      "Test automation and continuous integration",
      "Pair programming and collective ownership",
      "Formal inspections and ISO 9001 audits",
      "Story points and planning poker",
    ],
    e: [
      "Test automation: build a suite of executable tests that can run at any time. Continuous integration: integrate changed components immediately and test the system for unexpected interactions.",
    ],
  },
  {
    t: AG,
    q: "In the **code completeness checklist**, which state means acceptance tests were run and the product owner or team confirmed the PBI is complete?",
    c: ["Accepted", "Integration tested", "Reviewed", "Integrated"],
    e: [
      "The checklist runs: reviewed (checked by another team member), unit tested, integrated (no integration errors), integration tested, and accepted (acceptance tests run and completion confirmed).",
    ],
  },
  {
    t: AG,
    q: "In a sprint review, who has the **ultimate authority** to decide whether the sprint goal has been achieved?",
    c: ["The product owner", "The ScrumMaster", "The development team, by vote", "The company's project manager"],
    e: [
      "The product owner has the ultimate authority to decide whether the goal was achieved and confirms that the selected PBIs are complete.",
      "The review also includes a process review, where the team reflects on how it used Scrum.",
    ],
  },
  {
    t: AG,
    q: "Which of these does a **self-organizing team** do, according to Figure 2.9?",
    c: [
      "Makes its own decisions on schedule and deliverables",
      "Waits for the project manager to assign each developer's tasks",
      "Has every engineer deal directly with customers and management",
      "Follows a prescriptive process defined by the organization",
    ],
    e: [
      "A self-organizing team coordinates work by discussing tasks and reaching consensus on who does what, limits engineers' involvement in external interactions, and makes its own decisions on schedule and deliverables.",
    ],
  },
  {
    t: AG,
    q: "Daily scrums rely on two assumptions that are not always true. What are they?",
    c: [
      "Members are full-time and share a workspace, and all can attend a morning meeting",
      "The customer attends every scrum, and the product owner writes all the code",
      "Sprints last exactly one week, and the team has no more than three members",
      "Every PBI has story points, and the team has no external interactions",
    ],
    e: [
      "Scrum assumes full-time members who share a workspace and can all attend a morning meeting. In reality some are part-time, work in different places, work flexible hours, or, in student teams, take different classes at different times.",
    ],
  },
  {
    t: AG,
    q: "In Scrum, who handles **team-focused** and **product-focused** external interactions?",
    c: [
      "Team-focused: the ScrumMaster. Product-focused: the product owner",
      "Team-focused: the product owner. Product-focused: the ScrumMaster",
      "Both are handled by whichever developer is free that day",
      "Both are handled by the company's project manager",
    ],
    e: [
      "Developers should focus on development. Only the ScrumMaster and product owner deal with outsiders: the ScrumMaster with team-focused interactions, and the product owner with product-focused ones.",
    ],
  },
  {
    t: AG,
    q: "Why is **rotating** project management responsibilities among team members not a viable approach?",
    c: [
      "Communication with people outside the team needs continuity",
      "Scrum forbids developers from doing any administrative work",
      "Each rotation would require a new sprint planning meeting",
      "Only the product owner is allowed to report progress",
    ],
    e: [
      "A self-organizing team still has to report progress to management, so it must appoint someone. Because outside contacts need continuity of communication, rotating the job doesn't work. In many companies the ScrumMaster takes it on.",
    ],
  },

  // ───────────────────────── Features, Scenarios and Stories ─────────────────────────
  {
    t: FS,
    q: "Which of these is **not** one of the three factors that drive the design of software products?",
    c: [
      "A client's legal requirement to replace an existing contract system",
      "Business and consumer needs not met by current products",
      "Dissatisfaction with existing business or consumer software",
      "Changes in technology that make new types of product possible",
    ],
    e: [
      "The three factors are unmet needs, dissatisfaction with existing products, and technology changes that make new products possible. A client's contract requirement is a project-based driver, not a product one.",
    ],
  },
  {
    t: FS,
    q: "In the lecture, what is a **feature**?",
    c: [
      "A fragment of functionality, such as a print or new document feature",
      "A description of the type of user who will use the product",
      "A narrative of a user carrying out a task with the system",
      "A structured statement of what one user role wants",
    ],
    e: [
      "A feature is a fragment of functionality. The feature list should be the starting point for product design and development.",
      "The other choices describe a persona, a scenario, and a user story.",
    ],
  },
  {
    t: FS,
    q: "Which user understanding approach does the lecture call **inexpensive and very valuable**, especially for small companies?",
    c: [
      "Informal user analysis and discussions about their work and software",
      "Long-term ethnographic studies of users in their workplaces",
      "Large-scale market surveys run by specialist agencies",
      "Formal task analysis of every activity users perform",
    ],
    e: [
      "Interviews, surveys, ethnography, and task analysis exist, but some are expensive and unrealistic for small companies. Simply asking users about their work and the strengths and weaknesses of their software is cheap and very valuable.",
    ],
  },
  {
    t: FS,
    q: "In 'From personas to features' (Figure 3.1), what is the flow?",
    c: [
      "Personas inspire scenarios, scenarios inspire user stories, and stories define features",
      "Features inspire user stories, stories inspire scenarios, and scenarios define personas",
      "Scenarios define personas, personas inspire features, and features define stories",
      "User stories inspire personas, personas define scenarios, and scenarios define features",
    ],
    e: [
      "Personas represent users. Scenarios describe a user interacting with the product. User stories describe something needed or wanted. Features are the fragments of functionality those stories and scenarios define.",
    ],
    d: "se107-personas-to-features",
  },
  {
    t: FS,
    q: "In the input-action-output feature description template, which element describes **how the feature is activated by the user**?",
    c: ["Activation", "Input", "Action", "Output"],
    e: [
      "Figure 3.2: Input is the data from the user and other sources. Activation is how the user triggers the feature. Action is how the input data is processed. Output is what goes to the user and the system.",
    ],
    d: "se107-feature-description",
  },
  {
    t: FS,
    q: "What is a **persona**?",
    c: [
      "An imagined user: a character portrait of a type of user who might use the product",
      "A real customer who signs an agreement to test early versions of the product",
      "A user role in the access control system, such as admin",
      "The product manager acting as a surrogate user",
    ],
    e: [
      "Personas are 'imagined users'. For a dentist appointment system, you might create a dentist persona, a receptionist persona, and a patient persona.",
    ],
  },
  {
    t: FS,
    q: "Why should a persona have a **name** and personal circumstances?",
    c: [
      "So the team thinks of the persona as an individual, not as a role",
      "So the persona can be used as a login account for testing",
      "Because the law requires users in documents to be named",
      "So that real customers recognize themselves in the description",
    ],
    e: [
      "This is the **personalization** aspect. You shouldn't think of a persona as a role but as an individual. Some studies suggest even a stock photograph helps teams use personas more effectively.",
    ],
  },
  {
    t: FS,
    q: "Which persona aspect covers technical skills and experience, and is described as especially important for **interface design**?",
    c: ["Education", "Relevance", "Job-related", "Personalization"],
    e: [
      "The education aspect describes educational background and level of technical skills and experience. It matters especially for interface design.",
      "Relevance says why they'd want to use the product. Job-related describes their job, and may be skipped for familiar jobs like teaching.",
    ],
  },
  {
    t: FS,
    q: "When can the **job-related** part of a persona be left out?",
    c: [
      "When readers are likely to be familiar with the job already, such as a teacher",
      "When the product is aimed at business users rather than consumers",
      "When the persona is a proto-persona built from limited data",
      "When the persona's education and technical skills are already described",
    ],
    e: [
      "If the product targets business, describe the job. For jobs most readers already understand, like teaching, it may not be necessary.",
    ],
  },
  {
    t: FS,
    q: "What is the **main** benefit of personas?",
    c: [
      "They help the team empathize with potential users and step into their shoes",
      "They replace the need to study or talk to real users at any stage",
      "They give the architect the list of system components",
      "They provide test data for automated acceptance tests",
    ],
    e: [
      "The main benefit is empathy. Instead of thinking about what you would do, you imagine how the persona would behave. They also help you avoid unneeded features and unwarranted assumptions.",
    ],
  },
  {
    t: FS,
    q: "Personas created by the team from whatever limited user information is available are called:",
    c: ["Proto-personas", "Epics", "Surrogate users", "Stakeholders"],
    e: [
      "Proto-personas are built from limited user information, often as a team exercise. They can never be as accurate as personas from detailed user studies, but they are better than nothing.",
    ],
  },
  {
    t: FS,
    q: "Which iLearn persona is an **e-learning sceptic** who wants the system to reduce her routine administration?",
    c: ["Emma, the history teacher", "Jack, the primary school teacher", "Elena, the IT technician", "David, the art department head"],
    e: [
      "Emma believes face-to-face teaching is most effective and hates the current VLE. She might use iLearn for administration and access to historic films and documents.",
      "Jack is confident with technology and keen on blended, project-based teaching. Elena is a power user and Python programmer.",
    ],
  },
  {
    t: FS,
    q: "Which statement about **scenarios** is correct?",
    c: [
      "A scenario is a narrative of how users might use the system, and it is not a specification",
      "A scenario must list every interaction the system supports in full detail",
      "A scenario is a single sentence in the form 'As a role, I want...'",
      "A scenario should be written by developers from the system's perspective",
    ],
    e: [
      "A scenario describes a situation where a user is using the product's features to do something they want to do. There is no need to include everything, and it can run from two or three paragraphs up to a page.",
      "Scenarios are written from the **user's** perspective.",
    ],
  },
  {
    t: FS,
    q: "In Jack's scenario, 'pre-teen children can't understand copyright and privacy issues, so photo sharing needs a site the teacher can moderate.' Which scenario element is this?",
    c: [
      "A problem that can't be readily addressed using the existing system",
      "The overall objective of the scenario",
      "References to the personas involved",
      "A description of what is involved in doing the activity",
    ],
    e: [
      "Scenario elements: overall objective, personas involved, what's involved in the activity, a problem the existing system can't address, and one way the problem might be addressed.",
      "The objective in Jack's scenario is to support a class project on the fishing industry. The way the problem is addressed is using KidsTakePics, an external moderated tool.",
    ],
  },
  {
    t: FS,
    q: "How does **Emma's** scenario differ from Jack's?",
    c: [
      "It describes a common, well-understood process rather than something new",
      "It is written from the system's perspective instead of the user's",
      "It describes an IT technician configuring the system for a department",
      "It includes the implementation details of the iLearn database",
    ],
    e: [
      "Emma's scenario is about a familiar administrative process, setting up a group for a class trip, and how iLearn automates parts of it like creating an email group and web page.",
      "Configuring the system for the art department is Elena's scenario.",
    ],
  },
  {
    t: FS,
    q: "Which guideline for **writing scenarios** is correct?",
    c: [
      "Write from the user's perspective, based on personas or real users, covering all user roles",
      "Let real users write them, because they know their own work and problems best",
      "Include full implementation details so developers can code from them",
      "Write one scenario for the whole system to keep it consistent",
    ],
    e: [
      "Scenarios should be written from the user's perspective and based on personas or real users. Imagine several scenarios per persona and make sure all user roles are covered. Ideally they are general and avoid implementation details.",
    ],
  },
  {
    t: FS,
    q: "Based on Sommerville's experience, why shouldn't you rely on users to write scenarios?",
    c: [
      "Their scenarios were too detailed, based on current work, and hard to generalize",
      "Users cannot read or understand scenarios written in natural language",
      "Users always describe features that are impossible to implement",
      "Users write in the stylized 'As a role' format, which lacks context",
    ],
    e: [
      "Users aren't good at writing scenarios. Theirs were based on how they work now, were far too detailed, and couldn't be generalized. The better approach is to write an imaginary scenario and ask users to explain what you got wrong.",
    ],
  },
  {
    t: FS,
    q: "Which is the standard format of a **user story** with a justification?",
    c: [
      "As a <role>, I <want | need> to <do something> so that <reason>",
      "Given <context>, when <event>, then <outcome>",
      "FOR <customer> WHO <need>, THE <product> IS A <category>",
      "Input, activation, action, output",
    ],
    e: [
      "The standard format is 'As a role, I want or need to do something'. A variant adds 'so that reason' to justify the action, for example: 'As a teacher, I need to report who is attending a class trip so that the school maintains the required health and safety records.'",
      "FOR...WHO is Moore's vision template, and input-action-output is a feature description template.",
    ],
  },
  {
    t: FS,
    q: "'As a system manager, I need a way to back up the system and restore either individual applications, files, directories or the whole system.' Why does the lecture call this an **epic**?",
    c: [
      "It covers a complex feature that would take several sprints and should be split into simpler stories",
      "It is written without a 'so that' reason, so the team cannot judge or prioritize it",
      "It describes a non-functional requirement rather than a feature",
      "It came from a real user rather than from a persona",
    ],
    e: [
      "User stories should focus on something that can be implemented within a single sprint. A story about a feature that might take several sprints is an **epic**, and it should be broken down into simpler stories, each on one aspect of the backup system.",
    ],
  },
  {
    t: FS,
    q: "Many Scrum users represent the **product backlog** as a set of what?",
    c: ["User stories", "Personas", "Scenarios", "Architectural components"],
    e: [
      "An important use of user stories is planning. Many Scrum users write the product backlog as a set of user stories, each implementable within one sprint.",
    ],
  },
  {
    t: FS,
    q: "Since everything in a scenario can be expressed as user stories, why are scenarios still useful? Which is **not** a reason given in the lecture?",
    c: [
      "Scenarios are precise enough to serve as the system specification",
      "Scenarios read more naturally because they describe what users actually do",
      "Real users don't talk in the stylized way used in user stories",
      "Scenarios often provide more context about what the user is trying to do",
    ],
    e: [
      "The lecture gives three reasons: scenarios read more naturally, people relate better to natural narrative than stylized stories, and scenarios provide more context.",
      "The lecture says the opposite of the first choice: a scenario isn't a system specification.",
    ],
  },
  {
    t: FS,
    q: "A feature should do one thing only and never have side effects. Which feature property is this?",
    c: ["Coherence", "Independence", "Relevance", "Simplicity"],
    e: [
      "Coherence: a feature is linked to a single item of functionality, does not do more than one thing, and has no side effects.",
      "Independence: features don't depend on how others are implemented or the order they're activated. Relevance: features reflect how users normally work.",
    ],
  },
  {
    t: FS,
    q: "A feature behaves differently depending on whether another feature was activated first. Which property does it violate?",
    c: ["Independence", "Coherence", "Relevance", "Familiarity"],
    e: [
      "Independence means features should not depend on how other features are implemented and should not be affected by the order in which other features are activated.",
    ],
  },
  {
    t: FS,
    q: "A feature provides obscure functionality that hardly any user ever needs. Which property does it fail?",
    c: ["Relevance", "Coherence", "Independence", "Novelty"],
    e: [
      "Relevance: features should reflect the way users normally carry out a task, and should not provide obscure functionality that is hardly ever required.",
    ],
  },
  {
    t: FS,
    q: "A team designing a finance app studies how accounting actually works to invent new ways of helping users. Which type of knowledge for feature design is this?",
    c: ["Domain knowledge", "Product knowledge", "User knowledge", "Technology knowledge"],
    e: [
      "Domain knowledge is knowledge of the work area, like finance or event booking. Understanding the domain helps you think of new, innovative ways to help users.",
      "Product knowledge is about existing products. Sometimes you must replicate their fundamental features.",
    ],
  },
  {
    t: FS,
    q: "A team adds features that competing products already have, because they provide fundamental functionality users always expect. Which knowledge source is driving this?",
    c: ["Product knowledge", "Domain knowledge", "User knowledge", "Technology knowledge"],
    e: [
      "Product knowledge comes from experience of existing products or researching them. Sometimes your features have to replicate existing ones because they provide fundamental functionality that is always required.",
    ],
  },
  {
    t: FS,
    q: "Some users want the software to do things for them, while others want to stay in charge. Which feature trade-off is this?",
    c: ["Automation and control", "Simplicity and functionality", "Familiarity and novelty", "Security and usability"],
    e: [
      "The three feature trade-offs are simplicity vs functionality, familiarity vs novelty, and automation vs control. For automation, think about what to automate, how, and how users can configure it.",
      "Security vs usability is an architectural trade-off from the next lecture.",
    ],
  },
  {
    t: FS,
    q: "To get people to switch, a new product supports familiar everyday tasks but also adds features that show it can do more than competitors. Which trade-off is being balanced?",
    c: ["Familiarity and novelty", "Simplicity and functionality", "Automation and control", "Maintainability and performance"],
    e: [
      "Users prefer new software to support familiar tasks. To encourage adoption, you balance familiar features with new ones that convince users your product does more than its competitors.",
    ],
  },
  {
    t: FS,
    q: "What is **feature creep**?",
    c: [
      "Adding features in response to user requests without considering whether they are generally useful",
      "Gradually removing old features that most users no longer need or use",
      "A feature that slowly gets slower as the amount of stored data grows",
      "Moving features from one sprint to the next because they were not finished in time",
    ],
    e: [
      "Feature creep happens when new features are added because users ask, without considering whether they are generally useful or could be implemented another way. Too many features make products hard to use and understand.",
    ],
  },
  {
    t: FS,
    q: "Which is **not** one of the three reasons feature creep occurs?",
    c: [
      "Developers refuse to refactor existing feature code",
      "Product managers are reluctant to say 'no' to users",
      "Developers try to match features in competing products",
      "The product supports both inexperienced and experienced users",
    ],
    e: [
      "The three reasons are reluctant PMs, matching competitors, and including features for both novice and expert users.",
    ],
  },
  {
    t: FS,
    q: "Which question from Figure 3.10 helps **avoid** feature creep?",
    c: [
      "Can this feature be implemented by extending an existing feature?",
      "Does a competing product have more features than ours?",
      "Has the requesting user been a customer for a long time?",
      "Can this feature be finished before the next sprint review?",
    ],
    e: [
      "The four questions are: does it add anything new or just another way of doing something? Is it important to and used by most users? Can it be done by extending an existing feature? Is it general or very specific?",
    ],
  },
  {
    t: FS,
    q: "When deriving features from a scenario by highlighting phrases, what should you look for?",
    c: [
      "Active verbs describing user actions, such as use and choose",
      "Nouns that will become the system's database tables",
      "Adjectives that describe quality attributes",
      "The names of the personas involved",
    ],
    e: [
      "You can highlight phrases in the narrative and think about features needed to support user actions, identified by active verbs such as use and choose.",
    ],
  },
  {
    t: FS,
    q: "Which of these is a feature the lecture derives from **Jack's scenario**?",
    c: [
      "A feature to integrate applications with the iLearn authentication service",
      "A feature to create sub-environments for different age groups",
      "A feature that lets the system exist in multiple instantiations",
      "A feature to restore individual files from a backup",
    ],
    e: [
      "From Jack's scenario: a wiki for group writing, access to the SCRAN history archive, features to set up and access an email group, and integration of applications with iLearn authentication.",
      "Sub-environments come from Elena's scenario. Multiple instantiations come from the product vision.",
    ],
  },
  {
    t: FS,
    q: "In Table 3.11, a feature described with user stories has which other two parts?",
    c: ["Constraints and comments", "Inputs and outputs", "Personas and scenarios", "Risks and estimates"],
    e: [
      "The feature description has a description (the user stories), constraints (for example, license limits on some tools), and comments (based on Elena's and Jack's scenarios).",
    ],
  },
  {
    t: FS,
    q: "Why does the lecture say user research, on its own, rarely helps you **innovate**?",
    c: [
      "Scenarios show how users work now, not how they might work with the right software",
      "Users usually refuse to take part in research about products that don't exist yet",
      "Personas are always too inaccurate to support new ideas",
      "User stories cannot describe features that do not exist yet",
    ],
    e: [
      "Scenarios tell you how users work at the moment. They don't show how users might change their way of working with better software. So you should also think creatively about alternative or additional features.",
    ],
  },

  // ───────────────────────── Software Architecture ─────────────────────────
  {
    t: SA,
    q: "Which is the **IEEE definition** of software architecture used in the lecture?",
    c: [
      "The fundamental organization of a system embodied in its components, their relationships to each other and the environment, and the principles guiding its design and evolution",
      "The detailed implementation of every class and method in a system, together with the coding standards and naming rules used to write them",
      "The set of hardware servers on which a system runs and the network that connects those servers to its users and to each other",
      "The prioritized list of features a system must provide, together with the release plan for each of those features",
    ],
    e: [
      "Architecture is about the big picture: components, their relationships, and the principles that guide design and evolution.",
      "The third choice is only part of architecture, the distribution architecture. The last is a backlog and roadmap.",
    ],
  },
  {
    t: SA,
    q: "Some people treat 'architecture' as a noun and others as a verb. What is the difference?",
    c: [
      "Noun: the structure of a system. Verb: the process of defining those structures",
      "Noun: the hardware of a system. Verb: the software running on it",
      "Noun: the documentation of a system. Verb: the code of the system",
      "Noun: the client side of a system. Verb: the server side of it",
    ],
    e: [
      "There are many interpretations of 'software architecture'. Some focus on architecture as a noun, the structure of a system, and others as a verb, the process of defining these structures.",
    ],
  },
  {
    t: SA,
    q: "When designing a software architecture, what do you decide about a component, and what do you leave for later?",
    c: [
      "You design the component's interface and leave its implementation for a later stage",
      "You write the component's implementation and leave its interface for a later stage",
      "You decide both the interface and the full implementation before anything else",
      "You decide only which server will host it and leave everything else for later",
    ],
    e: [
      "You don't have to decide how a component is implemented. You design the **interface**, its inputs, outputs, and services, which acts like a contract, and leave the **implementation**, the actual code, for later.",
    ],
  },
  {
    t: SA,
    q: "A component's **interface** describes which of the following?",
    c: [
      "The inputs it accepts, the outputs it provides, and the services it offers, but not how they are built",
      "The internal algorithms, data structures, and code it uses to deliver each of its services",
      "The programming language, libraries, and compiler used to build it",
      "The developers responsible for building it and the deadline for each one",
    ],
    e: [
      "The interface is the public-facing contract of a module: what goes in, what comes out, and what services it offers. It deliberately says nothing about how those services are built inside.",
    ],
  },
  {
    t: SA,
    q: "Why is architecture important, according to the lecture?",
    c: [
      "It fundamentally influences non-functional properties like performance, security, and reliability",
      "It determines which user stories the team should implement in each sprint",
      "It is the only part of a software product that customers ever see and judge",
      "It replaces the need for testing once it has been approved by the architect",
    ],
    e: [
      "The architecture of a system fundamentally influences its non-functional quality attributes: responsiveness, reliability, availability, security, usability, maintainability, and resilience.",
    ],
  },
  {
    t: SA,
    q: "Which non-functional attribute asks: **'Can the system continue to deliver user services in the event of partial failure or external attack?'**",
    c: ["Resilience", "Availability", "Reliability", "Security"],
    e: [
      "Resilience is about continuing service despite partial failure or attack.",
      "Availability asks whether it can deliver services when requested. Reliability asks whether features behave as expected. Security asks whether it protects itself and user data from attack.",
    ],
  },
  {
    t: SA,
    q: "Which non-functional attribute asks: **'Do the system features behave as expected by both developers and users?'**",
    c: ["Reliability", "Usability", "Responsiveness", "Maintainability"],
    e: [
      "Reliability: features behave as expected. Usability: users can access features quickly and without errors. Responsiveness: results in reasonable time. Maintainability: updates without undue cost.",
    ],
  },
  {
    t: SA,
    q: "Why should **minimizing complexity** be an important goal for architects?",
    c: [
      "Complex systems are harder and costlier to change, and programmers make more mistakes modifying them",
      "Simple systems always run faster than complex systems on the same hardware",
      "Complex systems cannot be deployed to the cloud or scaled to many users",
      "Customers will not pay for software that is built from many separate components",
    ],
    e: [
      "The more complex a system, the more difficult and expensive it is to understand and change. Programmers are more likely to introduce bugs and security vulnerabilities when modifying a complex system.",
    ],
  },
  {
    t: SA,
    q: "In the Rogue One example, the Empire keeps all its plans in one highly secured place. What is the main **risk** of this centralized security architecture?",
    c: [
      "If security is breached, you lose everything",
      "Information takes longer to access than if it were distributed",
      "It costs more to protect than a distributed architecture",
      "It is harder to design and build the protection",
    ],
    e: [
      "Centralized security is easier to design and build, and the information can be accessed efficiently. But if it is breached, you lose everything, as the Empire did with the Death Star plans.",
      "The other three choices are drawbacks of a **distributed** architecture, whose advantage is that a breach in one place only loses what is stored there.",
    ],
  },
  {
    t: SA,
    q: "Two components C1 and C2 share one database. C1 is slow because it must reorganize the data before using it. Why is fixing this difficult?",
    c: [
      "Changing the database to speed up C1 means C2 must change too, which may affect its response time",
      "C1 cannot be changed at all once the database has been created",
      "A shared database cannot be reorganized at all while the system is being used by customers",
      "C2 owns the database, so only C2's developers may change it",
    ],
    e: [
      "This is the maintainability vs performance example (Figure 4.2). With a shared database, the only way to make C1 faster may be to change the database, forcing C2 to change as well.",
      "Giving each component its own database (Figure 4.3) avoids this, but may run slower, cost more, and need a component C3 to keep shared data consistent.",
    ],
  },
  {
    t: SA,
    q: "In a **multiple database** architecture where C1 and C2 each keep their own copy of the data, what extra mechanism is needed?",
    c: [
      "A component (C3) that keeps the data shared by C1 and C2 consistent when it changes",
      "A single security component through which all database access must pass",
      "A service gateway that routes every user request to one of the databases",
      "A stand-alone client that stores a full backup of both databases",
    ],
    e: [
      "Separate databases let each component change its own data organization without affecting the other, but some mechanism, C3 in the figure, must keep the shared data consistent.",
    ],
  },
  {
    t: SA,
    q: "You expect your product to have a **long lifetime** with regular revisions. According to Table 4.4, what do you need?",
    c: [
      "An evolvable architecture that can adapt to new features and technology",
      "A centralized architecture that never changes after release",
      "An architecture built around large reused open-source components",
      "A stand-alone architecture with no server-side components",
    ],
    e: [
      "Product lifetime is one of the issues influencing architecture. A long lifetime means regular revisions, so the architecture must be evolvable.",
    ],
  },
  {
    t: SA,
    q: "Which architectural influence warns that consumer software over the Internet can see its user numbers change very quickly, causing serious performance problems?",
    c: ["Number of users", "Product lifetime", "Software compatibility", "Software reuse"],
    e: [
      "Number of users: if the number of users can change quickly, design the architecture so the system can be quickly scaled up and down.",
      "The five influences in Figure 4.4 are non-functional characteristics, product lifetime, software reuse, number of users, and software compatibility.",
    ],
  },
  {
    t: SA,
    q: "How does **software reuse** influence architectural choices, according to Table 4.4?",
    c: [
      "It saves time and effort, but constrains your choices because you must fit your design around the reused software",
      "It removes all architectural constraints, because reused software adapts to fit any design you choose",
      "It only affects the user interface layer, never the application or database layers",
      "It forces you to use a relational database for all of the data in your system",
    ],
    e: [
      "Reusing large components from other products or open source saves time and effort. But it constrains the architecture, because the design must fit around the reused software.",
    ],
  },
  {
    t: SA,
    q: "In the **maintainability vs performance** trade-off, why do fine-grain components slow a system down?",
    c: [
      "Components take time to communicate, so features involving many components run slower",
      "Fine-grain components cannot be compiled with optimization turned on",
      "Each fine-grain component needs its own physical server",
      "Fine-grain components cannot share any data at all",
    ],
    e: [
      "Maintainability improves when the system is built from small, self-contained parts that each do one thing. But communication between components costs time, so a feature spread across many components is slower.",
    ],
  },
  {
    t: SA,
    q: "Layered security frustrates users who must keep re-authenticating. Which architectural response does the lecture recommend?",
    c: [
      "Avoid too many layers and unnecessary security, and add helper components that reduce the load on users",
      "Remove all security layers except a single central security component",
      "Keep every layer and train users to accept repeated authentication as the price of security",
      "Move all security checks to the client so users never see them",
    ],
    e: [
      "Users find many security layers irritating and look for workarounds. The architecture shouldn't have too many layers, shouldn't enforce unnecessary security, and should provide helper components.",
      "A single central security component is a critical vulnerability, as the lecture explains under cross-cutting concerns.",
    ],
  },
  {
    t: SA,
    q: "Architecturally, how is high **availability** achieved, and what is the cost?",
    c: [
      "Redundant components with sensors and switches. It takes time, raises cost, and adds complexity",
      "A single, very powerful server. It costs more in hardware but adds no extra complexity",
      "Fewer components. It lowers cost but slows the system down",
      "More security layers. It reduces usability but nothing else",
    ],
    e: [
      "Availability comes from redundancy: sensor components detect failures and switching components move operation to a redundant component. This takes time to build, raises development cost, and adds complexity, which increases the chance of bugs. That is the availability vs time-to-market trade-off.",
    ],
  },
  {
    t: SA,
    q: "What is the difference between **abstraction** and **decomposition** in architectural design?",
    c: [
      "Abstraction focuses on essential elements without details. Decomposition breaks large components into finer-grain ones",
      "Abstraction breaks components into smaller parts. Decomposition hides details behind an interface",
      "Abstraction is about the database layer. Decomposition is about the user interface layer",
      "Abstraction applies only to services. Decomposition applies only to monolithic systems",
    ],
    e: [
      "At the architectural level you focus on large-scale components, ignoring detail. That is abstraction. Decomposition then analyzes those components and represents them as sets of finer-grain components.",
    ],
  },
  {
    t: SA,
    q: "Which two guidelines does the lecture give for avoiding unnecessary complexity when decomposing a system?",
    c: [
      "Localize relationships, and reduce shared dependencies",
      "Maximize shared data, and centralize all security",
      "Use as many layers as possible, and duplicate common functions",
      "Put all components in one module, and avoid interfaces",
    ],
    e: [
      "Relationships are easier to understand if related components are in the same module. Shared dependencies increase complexity because a change to the shared item affects every component that depends on it. Use local data wherever possible.",
    ],
  },
  {
    t: SA,
    q: "Which of these is **not** one of the component relationship types shown in Figure 4.7?",
    c: ["C1 inherits-from C2", "C1 is-part-of C2", "C1 uses C2", "C1 shares-data-with C2"],
    e: [
      "Figure 4.7 shows four relationships: is-part-of, uses (calls), is-located-with, and shares-data-with.",
    ],
  },
  {
    t: SA,
    q: "Which architectural design guideline says to **avoid duplicating functionality** at different places in your architecture?",
    c: ["Implement once", "Separation of concerns", "Stable interfaces", "Localize relationships"],
    e: [
      "Figure 4.8 has three guidelines. Separation of concerns: each component focuses on a single concern. Stable interfaces: interfaces are coherent and change slowly. Implement once: avoid duplicated functionality.",
    ],
  },
  {
    t: SA,
    q: "Which guideline says to design component interfaces that are **coherent and change slowly**?",
    c: ["Stable interfaces", "Implement once", "Separation of concerns", "Reduce shared dependencies"],
    e: [
      "Stable interfaces: other components depend on an interface, so it should be coherent and change slowly. The implementation behind it can change more freely.",
    ],
  },
  {
    t: SA,
    q: "In a layered architecture, which components should a component in layer X interact with, ideally?",
    c: [
      "Only the APIs of components in layer X-1",
      "Any component in any layer, as needed",
      "Only other components in the same layer X",
      "Only the database layer at the bottom",
    ],
    e: [
      "Interactions should be between adjacent layers and not across layers. Lower layers provide general functionality so it isn't replicated in higher layers.",
    ],
    d: "se107-web-layers",
  },
  {
    t: SA,
    q: "What are **cross-cutting concerns**?",
    c: [
      "Systemic concerns, like security, performance, and reliability, that affect every layer",
      "Functional concerns handled by a single dedicated layer of the architecture",
      "Disagreements between the product owner and the development team",
      "Dependencies between two components in neighbouring layers",
    ],
    e: [
      "Cross-cutting concerns affect the whole system, every layer as well as how people use it. They are completely different from the functional concerns that layers represent.",
    ],
  },
  {
    t: SA,
    q: "According to the lecture, why is it often **difficult to improve the security** of a system after it has been designed?",
    c: [
      "Security is a cross-cutting concern, so every layer has to take it into account",
      "Security can only be added at the database layer, which is hard to change",
      "Security features are illegal to add to software after its first release",
      "Security is a functional requirement that belongs to its own separate layer",
    ],
    e: [
      "The existence of cross-cutting concerns is the reason why modifying a system after design to improve its security is difficult. Security touches every layer, and there are interactions between layers because of it.",
    ],
  },
  {
    t: SA,
    q: "Why is having a **single security component** that all checks go through a problem?",
    c: [
      "It is a critical vulnerability. If it fails or is compromised, there is no reliable security",
      "It makes the system so secure that legitimate users find it too hard to log in",
      "It must be rewritten from scratch every time a new layer is added to the system",
      "It slows down the user interface layer, but no other part of the system",
    ],
    e: [
      "If all security checking goes through one component and it stops working or is compromised, you have no reliable security. Distributing security across layers makes the system more resilient, as in the Rogue One example.",
    ],
  },
  {
    t: SA,
    q: "In the generic layered architecture for a web-based application, where should JavaScript components for **local input validation** go?",
    c: [
      "Browser-based or mobile user interface",
      "Authentication and UI management",
      "Application-specific functionality",
      "Basic shared services",
    ],
    e: [
      "The top layer is the browser or mobile interface, where HTML forms collect input and JavaScript handles local actions like input validation.",
    ],
    d: "se107-web-layers",
  },
  {
    t: SA,
    q: "Which layer of the generic web architecture provides **transaction management and recovery**?",
    c: [
      "Transaction and database management",
      "Basic shared services",
      "Application-specific functionality",
      "Authentication and UI management",
    ],
    e: [
      "The bottom layer, transaction and database management, provides services like transaction management and recovery. If an application doesn't use a database, this layer may not be needed.",
    ],
    d: "se107-web-layers",
  },
  {
    t: SA,
    q: "What is the correct top-to-bottom order of the generic web application layers?",
    c: [
      "User interface, authentication and UI management, application functionality, shared services, database",
      "Database, shared services, application functionality, authentication, user interface",
      "Authentication, user interface, shared services, application functionality, database",
      "User interface, application functionality, authentication, database, shared services",
    ],
    e: [
      "Figure 4.10, from the top: browser-based or mobile UI, authentication and user interaction management, application-specific functionality, basic shared services, and transaction and database management.",
    ],
    d: "se107-web-layers",
  },
  {
    t: SA,
    q: "Which iLearn design principle says users who don't want to change the system should not have to do extra work so others can?",
    c: ["Minimum work", "Extensibility", "Replaceability", "Programmability"],
    e: [
      "The five iLearn principles: replaceability (swap and add apps), extensibility (create own versions), age-appropriate (alternative UIs), programmability (link apps to make new ones), and minimum work.",
    ],
  },
  {
    t: SA,
    q: "Which iLearn principle means the list of applications must not be hard-wired, so users can replace apps or add new ones?",
    c: ["Replaceability", "Extensibility", "Age-appropriate", "Minimum work"],
    e: [
      "Replaceability means users can replace applications with alternatives and add new ones. Because iLearn needed adaptability, this principle led toward a service-oriented design.",
    ],
  },
  {
    t: SA,
    q: "In iLearn's service integration, services that share service components and databases but are **not aware of** and cannot communicate directly with other services are:",
    c: ["Partially integrated", "Fully integrated", "Independent", "Cross-cutting"],
    e: [
      "Full integration: services know about and talk to each other through APIs. Partial integration: they share components and databases but can't talk to each other. Independent: they share nothing and can be replaced by any comparable service.",
    ],
  },
  {
    t: SA,
    q: "What does the **distribution architecture** of a software system define?",
    c: [
      "The servers in the system and the allocation of components to those servers",
      "The layers of the system and the functionality within each layer",
      "The order in which features will be released to customers",
      "The coding standards each team must follow",
    ],
    e: [
      "The distribution architecture defines the servers and how components are allocated to them. Client-server is one type, suited to clients accessing a shared database and business logic.",
    ],
  },
  {
    t: SA,
    q: "In the **model-view-controller** pattern (Figure 4.13), what does the browser send to the controller?",
    c: ["User inputs", "Change notifications", "View refresh requests", "Pages to display"],
    e: [
      "The browser sends user inputs to the controller. The controller sends view update requests to the model on the server. The model sends change notifications to the view, which can send view refresh requests, and the view sends pages to display back to the browser.",
    ],
    d: "se107-mvc",
  },
  {
    t: SA,
    q: "In the MVC figure, where does the **model** run?",
    c: ["On the server", "In the browser", "Inside the controller", "Inside the view"],
    e: [
      "In Figure 4.13, the browser, controller, and view are on the client, and the model is on the server.",
    ],
    d: "se107-mvc",
  },
  {
    t: SA,
    q: "Client-server communication usually uses HTTP, a text-only protocol. Which pair of formats is widely used to represent structured data?",
    c: ["XML and JSON", "SQL and NoSQL", "HTML and CSS", "GET and POST"],
    e: [
      "XML is a markup language with tags identifying each data item. JSON is a simpler representation based on JavaScript objects.",
      "GET and POST are HTTP instructions, not data formats.",
    ],
  },
  {
    t: SA,
    q: "Which description of **JSON** matches the lecture?",
    c: [
      "A simpler representation based on how objects are represented in JavaScript",
      "A markup language that uses tags to identify each data item",
      "A binary protocol that replaces HTTP for structured data",
      "A relational database query language",
    ],
    e: [
      "JSON is a simpler representation based on the representation of objects in the JavaScript language. XML is the tag-based markup language.",
    ],
  },
  {
    t: SA,
    q: "Which three servers appear in the **multi-tier client-server** architecture of Figure 4.14?",
    c: [
      "Web server, application server, database server",
      "Web server, service gateway, service servers",
      "Mail server, file server, print server",
      "Client server, backup server, sensor server",
    ],
    e: [
      "Clients connect to a web server, which talks to an application server, which talks to a database server.",
      "A service gateway with many services is the service-oriented architecture in Figure 4.15.",
    ],
    d: "se107-multitier-vs-soa",
  },
  {
    t: SA,
    q: "Why can services in a **service-oriented architecture** be replicated and migrated from one computer to another?",
    c: [
      "They are stateless components",
      "They all share a single database",
      "They run only on the client's device",
      "They are written in the same language",
    ],
    e: [
      "Services in an SOA are stateless, so they can be replicated and can migrate between computers. That makes SOA easier to scale as demand increases, and resilient to failure.",
    ],
    d: "se107-multitier-vs-soa",
  },
  {
    t: SA,
    q: "Your system mostly uses **structured data** that is updated by many different system features. What does the lecture suggest?",
    c: [
      "A single shared database that provides locking and transaction management",
      "A separate database inside each service, synchronized nightly",
      "A NoSQL database, because it handles updates without transactions",
      "Storing the data on each client's device to avoid a server",
    ],
    e: [
      "With structured data updated by several features, a single shared database with locking and transaction management is usually best. Distributing the data across services means you need a way to keep it consistent, which adds overhead.",
    ],
  },
  {
    t: SA,
    q: "A company is building an online shopping site that users will access from anywhere, with traffic that rises and falls sharply. Which architecture does the lecture recommend?",
    c: [
      "Service-oriented architecture or microservices on the cloud",
      "Multi-tier architecture on the company's local servers",
      "A stand-alone application installed on each user's computer",
      "A single shared-database monolith on one in-house server",
    ],
    e: [
      "For systems running on the cloud with Internet users, SOA is usually best because scaling is simpler: you just add more servers or services, and each service, like login or payments, runs independently.",
    ],
  },
  {
    t: SA,
    q: "A company wants a **payroll system** that runs on its own internal servers with a predictable number of users. Which architecture fits best?",
    c: [
      "Multi-tier architecture: presentation, application logic, database",
      "Service-oriented architecture hosted on a public cloud",
      "Software as a service delivered by an outside vendor",
      "A peer-to-peer architecture with no central server",
    ],
    e: [
      "For a business system on local servers that doesn't need massive Internet scaling, a multi-tier architecture is more appropriate. The lecture uses a payroll system as the example.",
    ],
  },
  {
    t: SA,
    q: "In the cloud SOA vs local multi-tier comparison, how do their **cost models** differ?",
    c: [
      "Cloud SOA: pay-as-you-go. Local multi-tier: higher upfront investment in hardware and maintenance",
      "Cloud SOA: higher upfront investment in servers. Local multi-tier: pay-as-you-go billing",
      "Both are free when open-source software is used",
      "Both require the same upfront investment in servers",
    ],
    e: [
      "Cloud SOA uses subscription or usage-based billing, and the provider manages the infrastructure. Local multi-tier needs upfront investment in hardware, and IT staff must manage hardware, OS, and software.",
    ],
  },
  {
    t: SA,
    q: "In the cloud platforms comparison, which AWS service is the **serverless** offering?",
    c: ["Lambda", "EC2", "S3", "RDS"],
    e: [
      "AWS Lambda is serverless. EC2 is compute, S3 is storage, and RDS is the relational database service. Google's equivalent is Cloud Functions and Microsoft's is Azure Functions.",
    ],
  },
  {
    t: SA,
    q: "According to the cloud comparison table, which platform is best for organizations in the **Microsoft ecosystem** (Office, Windows, .NET)?",
    c: ["Azure", "AWS", "GCP", "Firebase"],
    e: [
      "Azure (launched 2010) is strong with enterprise and hybrid solutions and integrates well with Microsoft products. AWS (2006) is the pioneer with the largest catalog. GCP (2008) is strongest in AI, ML, and data analytics.",
    ],
  },
  {
    t: SA,
    q: "When is a **relational** database such as MySQL particularly suitable?",
    c: [
      "When you need transaction management and the data structures are predictable and fairly simple",
      "When data must be organized hierarchically for concurrent big data analysis",
      "When the data has no fixed structure and changes shape constantly",
      "When the system runs only on mobile devices without a network",
    ],
    e: [
      "Relational databases organize data into structured tables and suit transaction management with predictable data. NoSQL databases like MongoDB are more flexible and allow hierarchical data, which helps with concurrent processing of big data.",
    ],
  },
  {
    t: SA,
    q: "Which of these is **not** one of the mobile delivery issues listed in the lecture?",
    c: [
      "Mobile apps cannot use JSON to talk to servers",
      "Intermittent network connectivity",
      "Limited processor power on mobile devices",
      "Slow and error-prone on-screen keyboards",
    ],
    e: [
      "The four mobile issues are intermittent connectivity, processor power, power management (battery), and the on-screen keyboard. Because of them you usually need separate browser-based and mobile front-ends.",
    ],
  },
  {
    t: SA,
    q: "Why might a business prefer to run its system on **in-house servers** rather than the cloud?",
    c: [
      "It is concerned about cloud security and has a predictable pattern of usage",
      "In-house servers scale up faster than cloud servers during traffic spikes",
      "Cloud providers do not support relational databases",
      "In-house servers have no maintenance costs",
    ],
    e: [
      "For consumer products, Sommerville says the cloud almost always makes sense. For business products it's harder: some businesses worry about cloud security and have predictable usage, so they don't need to cope with large changes in demand.",
    ],
  },
  {
    t: SA,
    q: "What is the main **disadvantage** of using open-source software in your product?",
    c: [
      "You are constrained by that software and have no control over its evolution",
      "It always costs more than writing the software yourself",
      "It increases your time to market compared with building from scratch",
      "Open-source code cannot be changed or modified",
    ],
    e: [
      "Open source lets you reuse instead of build, which reduces cost and time to market. But you're constrained by the software and have no control over how it evolves. Licenses may also impose constraints.",
    ],
  },
  {
    t: SA,
    q: "How do **development tools** influence a system's architecture?",
    c: [
      "They embed architectural assumptions you must conform to, and teams favour technologies they know",
      "They have no influence, because architecture is decided before tools are chosen",
      "They only affect the user interface and never the server side",
      "They decide the number of users the system can support",
    ],
    e: [
      "Frameworks and toolkits have built-in assumptions about architecture that you must follow. Indirectly, developers favour familiar technologies, like a team experienced with relational databases arguing against NoSQL.",
    ],
  },
  {
    t: SA,
    q: "According to the key points, why are **informal architectural diagrams** effective?",
    c: [
      "They are fast and easy to draw and share, and give the team a basis for discussion",
      "They are precise enough for tools to generate the code automatically from them",
      "They are required for ISO 9001 certification",
      "They replace the need for component interfaces",
    ],
    e: [
      "The principal role of architectural descriptions is to give the development team a basis to discuss the system organization. Informal diagrams work well because they are fast and easy to draw and share.",
    ],
  },

  // ───────────────────────── Quality Management ─────────────────────────
  {
    t: QM,
    q: "Which of these is **not** one of the three principal concerns of software quality management?",
    c: [
      "Writing the source code for each feature in the product",
      "Establishing a framework of organizational processes and standards",
      "Applying specific quality processes and checking they were followed",
      "Establishing a quality plan for each project",
    ],
    e: [
      "At the organizational level, QM sets up a framework of processes and standards. At the project level, it applies quality processes and checks them, and creates a quality plan with goals, processes, and standards.",
      "Writing the code is development, not quality management.",
    ],
  },
  {
    t: QM,
    q: "Why should the quality team be **independent** from the development team?",
    c: [
      "So it can take an objective view and report on quality without being influenced by development issues",
      "So it can write the code faster without having to wait for the developers to finish",
      "Because ISO 9001 forbids developers from testing their own code",
      "So developers never have to think about quality themselves",
    ],
    e: [
      "Quality management provides an independent check on the development process. An independent team can report on software quality objectively.",
    ],
  },
  {
    t: QM,
    q: "Which of these is **not** part of the quality plan structure in the lecture?",
    c: ["Sprint backlog", "Product introduction", "Quality goals", "Risks and risk management"],
    e: [
      "A quality plan contains: product introduction, product plans, process descriptions, quality goals, and risks and risk management.",
      "Quality plans should be short and succinct. If they're too long, no one will read them.",
    ],
  },
  {
    t: QM,
    q: "How should quality management differ for **small systems** compared with large, complex ones?",
    c: [
      "Less documentation, with the focus on establishing a quality culture",
      "More documentation, because small teams forget things easily",
      "No quality management at all, because small systems have no defects",
      "Exactly the same processes, because standards must be identical",
    ],
    e: [
      "For large systems, quality documentation records progress and supports continuity as the team changes. For smaller systems, QM needs less documentation and should focus on a quality culture.",
    ],
  },
  {
    t: QM,
    q: "Why is 'the product meets its specification' a **problematic** definition of software quality?",
    c: [
      "Customer and developer quality needs conflict, some qualities are hard to specify, and specifications are incomplete",
      "Specifications are always complete, so every product would automatically be of high quality",
      "Only the customer can read the specification, so developers cannot check it",
      "Specifications describe only the hardware, not the software",
    ],
    e: [
      "There is tension between customer requirements (efficiency, reliability) and developer requirements (maintainability, reusability), some requirements are hard to state unambiguously, and specs are usually incomplete and often inconsistent. So the focus may be **fitness for purpose**.",
    ],
  },
  {
    t: QM,
    q: "In the tension between customer and developer quality requirements, which are the **developer** quality requirements?",
    c: [
      "Maintainability and reusability",
      "Efficiency and reliability",
      "Usability and learnability",
      "Safety and security",
    ],
    e: [
      "The lecture contrasts customer quality requirements such as efficiency and reliability with developer quality requirements such as maintainability and reusability.",
    ],
  },
  {
    t: QM,
    q: "Why is the subjective quality of a system largely based on its **non-functional** characteristics?",
    c: [
      "Users can work around missing functionality, but can't achieve their goals if software is unreliable or too slow",
      "Users never notice which functions a system has, only its colours, fonts, and screen layout",
      "Non-functional characteristics are the only ones that can be tested",
      "Functional requirements are always implemented correctly",
    ],
    e: [
      "If functionality isn't what users expect, they often find other ways to do what they want. But if the software is unreliable or too slow, it is practically impossible for them to achieve their goals.",
    ],
  },
  {
    t: QM,
    q: "Why must a quality plan define the **most important** quality attributes for a product?",
    c: [
      "No system can be optimized for every attribute. For example, improving robustness may lose performance",
      "Quality plans have a strict one-page limit, so there is only room to list one or two attributes",
      "Only one quality attribute can be measured with the tools available today",
      "Customers are only allowed to choose one attribute when they sign the contract",
    ],
    e: [
      "Quality attributes conflict. Improving robustness, for instance, may reduce performance. So the plan picks the most important ones and defines an agreed way of assessing whether they are present.",
    ],
  },
  {
    t: QM,
    q: "Why is the relationship between **process quality** and **product quality** described as complex and poorly understood in software?",
    c: [
      "Individual skills and experience matter a lot, and factors like novelty or rushed schedules can harm quality",
      "Software has no process, only a product, so the two cannot be related",
      "Product quality is always exactly equal to process quality, so the relationship is simple",
      "Process quality can only be measured after the product is withdrawn",
    ],
    e: [
      "Product quality is influenced by process quality, but in software the application of individual skills and experience is especially important, and external factors such as a novel application or an accelerated schedule may impair quality.",
    ],
  },
  {
    t: QM,
    q: "In the **process-based quality** cycle, what happens when assessed product quality is **not** OK?",
    c: [
      "The process is improved and the product is developed again",
      "The process is standardized as it is, and documented",
      "The product is released and fixed later",
      "The quality team is replaced",
    ],
    e: [
      "The cycle: define process, develop product, assess product quality. If quality is OK, standardize the process. If not, improve the process and develop the product again.",
    ],
    d: "se107-process-quality",
  },
  {
    t: QM,
    q: "What should quality managers aim to develop, according to the lecture?",
    c: [
      "A quality culture where everyone is committed to high product quality",
      "A blame culture where defects are traced to individual developers",
      "A separate testing department that alone is responsible for quality",
      "A documentation culture where every decision is recorded in forms",
    ],
    e: [
      "Quality managers should build a 'quality culture' where everyone responsible for development is committed to high quality, teams take responsibility for their work, and professional behaviour is encouraged.",
    ],
  },
  {
    t: QM,
    q: "Which of these is **not** a reason standards are important?",
    c: [
      "They guarantee the software will have no defects",
      "They encapsulate best practice and help avoid past mistakes",
      "They define what quality means in a particular organization",
      "They give continuity, since new staff can learn the organization through them",
    ],
    e: [
      "Standards are important because they encapsulate best practice, provide a framework for defining quality in a setting, and give continuity for new staff. Nothing guarantees defect-free software.",
    ],
  },
  {
    t: QM,
    q: "A standard comment header format for object class definitions is an example of a:",
    c: ["Product standard", "Process standard", "Certification standard", "Measurement standard"],
    e: [
      "Product standards apply to the software being developed: document standards, documentation standards like a comment header format, and coding standards.",
      "Process standards define the processes followed during development, like specification, design, and validation processes.",
    ],
  },
  {
    t: QM,
    q: "Which of these is a **process** standard, according to the lecture's table?",
    c: ["Change control process", "Method header format", "Java programming style", "Change request form"],
    e: [
      "Process standards include design review conduct, submission of new code for system building, version release process, project plan approval process, change control process, and test recording process.",
      "Method header format, Java programming style, and change request form are all product standards.",
    ],
  },
  {
    t: QM,
    q: "'Design review form' and 'design review conduct' sound alike. How are they classified?",
    c: [
      "Design review form is a product standard. Design review conduct is a process standard",
      "Both are product standards",
      "Both are process standards",
      "Design review form is a process standard. Design review conduct is a product standard",
    ],
    e: [
      "A form is a document, so it is a product standard. How the review is conducted is a process standard. The table pairs them side by side to make this point.",
    ],
  },
  {
    t: QM,
    q: "What is described as the **most significant complaint** against standards?",
    c: ["Excessive clerical work", "Too few standards exist", "Standards change too slowly", "Standards are too technical"],
    e: [
      "Detailed standards should have specialized tool support, because excessive clerical work is the most significant complaint against them. The lecture adds that web-based forms are not good enough.",
    ],
  },
  {
    t: QM,
    q: "Which of these is **good practice** when developing standards?",
    c: [
      "Involve practitioners, so engineers understand the rationale behind each standard",
      "Write standards once and never revise them, so they stay consistent",
      "Keep standards secret from engineers until an audit takes place",
      "Rely on paper forms, so standards don't depend on software tools",
    ],
    e: [
      "Involve practitioners, review standards and their usage regularly (outdated standards lose credibility), and give detailed standards specialized tool support.",
    ],
  },
  {
    t: QM,
    q: "What is **ISO 9001**?",
    c: [
      "An international framework for developing quality management systems, applicable to organizations that design, develop and maintain products",
      "A coding standard that defines exactly how Java and C++ programs must be formatted, named, and commented by every team",
      "A metric that measures the complexity of a program by counting its independent control paths",
      "An agile method that replaces Scrum in organizations that develop very large systems",
    ],
    e: [
      "ISO 9001 sets out general quality principles and processes and lays out the organizational standards and procedures to define. These are documented in an organizational quality manual, which an external body may certify.",
    ],
  },
  {
    t: QM,
    q: "In the ISO 9001 core processes figure, which of these is a **supporting** process rather than a product delivery process?",
    c: ["Configuration management", "Design and development", "Test", "Service and support"],
    e: [
      "Product delivery processes: business acquisition, design and development, test, production and delivery, service and support. Supporting processes: business management, supplier management, configuration management, inventory management.",
    ],
  },
  {
    t: QM,
    q: "Why does the lecture call ISO 9001 certification **inadequate** as a measure of software quality?",
    c: [
      "It defines quality as conformance to standards, ignoring quality as users experience it",
      "It is too expensive and slow for any software company to achieve",
      "It applies only to hardware manufacturers, not to software companies",
      "It requires every certified company to use agile methods like Scrum",
    ],
    e: [
      "A company could set a test coverage standard that every method is called at least once. That can be met with incomplete testing that never varies the parameters. As long as procedures are followed and records kept, the company could still be certified.",
    ],
  },
  {
    t: QM,
    q: "Match the review type to its objective. Which pairing is correct?",
    c: [
      "Inspections: defect removal in the product",
      "Inspections: progress assessment of the process",
      "Progress reviews: checking against standards",
      "Quality reviews: defect removal only",
    ],
    e: [
      "Inspections are for defect removal (product). Reviews for progress assessment cover product and process. Quality reviews cover product and standards.",
    ],
  },
  {
    t: QM,
    q: "What does it mean when software or a document is **'signed off'** at a review?",
    c: [
      "Management has approved progress to the next development stage",
      "The author has resigned from the project",
      "The software has been released to every customer",
      "All defects have been permanently removed",
    ],
    e: [
      "Signing off at a review signifies that progress to the next development stage has been approved by management.",
    ],
  },
  {
    t: QM,
    q: "During which phase of a review does the author **walk through** the document or program with the review team?",
    c: ["The review meeting", "Pre-review activities", "Post-review activities", "Follow-up checks"],
    e: [
      "Pre-review activities cover planning and preparation. In the review meeting, the author walks through the work. Post-review activities address the issues raised.",
    ],
    d: "se107-review-process",
  },
  {
    t: QM,
    q: "In the software review process, what comes **after** error correction and improvement?",
    c: ["Follow-up checks", "Individual preparation", "Group preparation", "Planning"],
    e: [
      "The flow is planning and group preparation, then individual preparation, the review meeting, error correction and improvement, and finally follow-up checks.",
    ],
    d: "se107-review-process",
  },
  {
    t: QM,
    q: "A team spread across three countries can't meet face to face. How does the lecture suggest they review documents?",
    c: [
      "Use shared documents that each reviewer can annotate with comments",
      "Skip reviews entirely and rely only on automated testing instead",
      "Fly everyone to one office for each review meeting",
      "Let the author review their own work alone",
    ],
    e: [
      "Distributed reviews: remote reviewing can be supported using shared documents where each review team member annotates the document with comments.",
    ],
  },
  {
    t: QM,
    q: "Which statement about **program inspections** is correct?",
    c: [
      "They don't require executing the system, so they can be used before implementation",
      "They require the system to be running in production",
      "They can only be applied to source code, never to designs or test data",
      "They are less effective than testing at finding program errors",
    ],
    e: [
      "Inspections are peer reviews to find anomalies and defects. They don't require execution, can be applied to any representation (requirements, design, configuration data, test data), and are an effective way to discover program errors.",
    ],
  },
  {
    t: QM,
    q: "How does a language's type checking affect the size of an inspection checklist?",
    c: [
      "The weaker the type checking, the larger the checklist",
      "The stronger the type checking, the larger the checklist",
      "Type checking has no effect, since checklists are language independent",
      "Languages with type checking need no checklist at all",
    ],
    e: [
      "Error checklists are programming-language dependent and reflect the errors likely in that language. In general, the weaker the type checking, the more the inspection has to catch, so the larger the checklist.",
    ],
  },
  {
    t: QM,
    q: "'Are all program variables initialized before their values are used?' belongs to which fault class in the inspection checklist?",
    c: ["Data faults", "Control faults", "Interface faults", "Storage management faults"],
    e: [
      "Data faults cover initialization, named constants, array bounds, string delimiters, and buffer overflow.",
    ],
  },
  {
    t: QM,
    q: "'Is each loop certain to terminate?' belongs to which fault class?",
    c: ["Control faults", "Data faults", "Exception management faults", "Input/output faults"],
    e: [
      "Control faults cover correct conditions, loop termination, bracketing of compound statements, covering all cases in case statements, and including required breaks.",
    ],
  },
  {
    t: QM,
    q: "'Do formal and actual parameter types match?' belongs to which fault class?",
    c: ["Interface faults", "Data faults", "Control faults", "Storage management faults"],
    e: [
      "Interface faults cover the number, types, and order of parameters, and whether components sharing memory have the same model of its structure.",
    ],
  },
  {
    t: QM,
    q: "'If dynamic storage is used, has space been allocated correctly, and is it explicitly deallocated after it is no longer required?' belongs to which fault class?",
    c: ["Storage management faults", "Data faults", "Interface faults", "Exception management faults"],
    e: [
      "Storage management faults cover reassigning links in modified linked structures and allocating and deallocating dynamic storage.",
    ],
  },
  {
    t: QM,
    q: "How is quality management in **agile** development different from the traditional approach?",
    c: [
      "It is informal rather than document-based, relying on a quality culture",
      "It is more document-heavy, to make up for shorter sprints",
      "It is handled entirely by an external ISO 9001 auditor",
      "It is skipped, since agile teams don't consider quality",
    ],
    e: [
      "Agile QM is informal. It relies on a quality culture where everyone feels responsible for quality. The agile community is opposed to the bureaucratic overheads of standards-based approaches such as ISO 9001.",
    ],
  },
  {
    t: QM,
    q: "A developer finds an unclear section in a teammate's code and fixes it directly instead of sending it back to the original author. Which agile good practice is this?",
    c: ["Fix problems when you see them", "Check before check-in", "Never break the build", "Collective ownership of code"],
    e: [
      "Check before check-in: arrange your own code review before checking in. Never break the build: don't check in code that makes the system fail. Fix problems when you see them: fix problems in others' code directly.",
    ],
  },
  {
    t: QM,
    q: "'Team members should not check in code that causes the system to fail.' Which agile good practice is this?",
    c: ["Never break the build", "Check before check-in", "Fix problems when you see them", "Continuous refactoring"],
    e: [
      "Never break the build: developers test their changes against the whole system and must be confident they work before checking in.",
    ],
  },
  {
    t: QM,
    q: "How do Scrum and XP each provide **reviews**?",
    c: [
      "Scrum: a sprint review after each iteration. XP: pair programming, so code is constantly reviewed",
      "Scrum: pair programming, so code is always reviewed. XP: a sprint review after each iteration",
      "Both use formal program inspections run by an independent quality team",
      "Neither has any form of review, since agile teams rely on testing alone",
    ],
    e: [
      "Agile reviews are usually informal. Scrum holds a sprint review where quality issues may be discussed. In XP, pair programming means another team member constantly examines and reviews the code.",
    ],
  },
  {
    t: QM,
    q: "Both members of a programming pair misunderstand the same requirement, and discussing it only reinforces the error. Which pair programming weakness is this?",
    c: ["Mutual misunderstandings", "Pair reputation", "Working relationships", "Collective ownership"],
    e: [
      "Mutual misunderstandings: both may make the same mistake and reinforce it. Pair reputation: pairs avoid looking for errors so they don't slow the project. Working relationships: closeness makes partners reluctant to criticize each other.",
    ],
  },
  {
    t: QM,
    q: "A pair is reluctant to hunt for errors because they don't want to slow down the project's progress. Which weakness is this?",
    c: ["Pair reputation", "Mutual misunderstandings", "Working relationships", "Sustainable pace"],
    e: [
      "Pair reputation: pairs may be reluctant to look for errors because they don't want to slow down progress.",
    ],
  },
  {
    t: QM,
    q: "When can agile quality management with minimal documentation be **impractical**?",
    c: [
      "When a large external customer expects reports compatible with its own QM processes",
      "When the team is small, co-located, and building a brand-new software product",
      "When the product is developed in two-week sprints",
      "When the team uses continuous integration",
    ],
    e: [
      "Agile QM may be impractical when a large customer has its own QM processes, when several geographically distributed teams are involved, and for long-lifetime systems where new team members need documentation to understand the development.",
    ],
  },
  {
    t: QM,
    q: "What is a **software metric**?",
    c: [
      "Any measurement relating to a software system, process, or related documentation",
      "A rule that defines how code must be formatted and documented by a team",
      "A test case that automatically checks one unit of code after every change",
      "A review meeting where the author walks through the code",
    ],
    e: [
      "A software metric is any type of measurement relating to a software system, process, or documentation, like lines of code, the Fog index, or person-days to develop a component.",
    ],
  },
  {
    t: QM,
    q: "'The number of defects discovered during code inspection' is which type of **process** metric?",
    c: [
      "The number of occurrences of a particular event",
      "The time taken for a process to be completed",
      "The resources required for a process",
      "A static product metric",
    ],
    e: [
      "Process metrics are of three types: time taken, resources required (effort, travel costs, computer resources), and the number of occurrences of an event, like defects found, requirements changes, or bug reports.",
    ],
  },
  {
    t: QM,
    q: "In the predictor and control measurement figure, where do **control** metric measurements come from?",
    c: [
      "The software process, and they support management decisions",
      "The software product, and they predict its quality attributes",
      "Customer surveys after the product is released",
      "The hardware the software runs on",
    ],
    e: [
      "Control metrics come from the software process. Predictor metrics come from the software product. Both feed management decisions.",
    ],
  },
  {
    t: QM,
    q: "Which **metrics assumption** explains why measurement is hard to use for quality?",
    c: [
      "We can only measure internal attributes, but we're usually interested in external ones",
      "External attributes like maintainability can be measured directly with a stopwatch",
      "Every internal attribute has a proven, formalized link to every external attribute",
      "Software properties can never be measured accurately",
    ],
    e: [
      "Metrics assume a property can be measured accurately, that a relationship exists between what we can measure and what we want to know, and that this relationship is formalized and validated. In practice it may be difficult to relate measurable internal attributes to external quality attributes.",
    ],
  },
  {
    t: QM,
    q: "In the figure relating internal and external attributes, which internal attributes are linked to **usability**?",
    c: [
      "Number of error messages and length of user manual",
      "Depth of inheritance tree and cyclomatic complexity",
      "Program size in lines of code only",
      "Cyclomatic complexity and depth of inheritance tree",
    ],
    e: [
      "Usability connects to the number of error messages and the length of the user manual. Maintainability connects to inheritance depth, cyclomatic complexity, program size, and more.",
    ],
  },
  {
    t: QM,
    q: "Which of these is **not** a problem with software measurement in industry?",
    c: [
      "Metrics are so cheap that no company can avoid collecting them",
      "It is impossible to quantify the return on investment of a metrics program",
      "There are no standards for software metrics or measurement processes",
      "More software is now built by configuring ERP or COTS systems, not by coding",
    ],
    e: [
      "Problems: unknown ROI, no standards, poorly defined processes, a focus on code-based metrics while more software comes from configuring ERP and COTS systems, and the extra overhead measurement adds to processes.",
    ],
  },
  {
    t: QM,
    q: "Why has **empirical software engineering** research had little impact on practice?",
    c: [
      "It is difficult to relate generic research to a project that is different from the research study",
      "Researchers usually refuse to publish their findings or share their data",
      "It only studies hardware reliability, not software methods and techniques",
      "Companies are legally banned from using academic research results in projects",
    ],
    e: [
      "Empirical SE uses experiments and data from real projects to form and validate hypotheses. But it's hard to apply generic research results to a project unlike the one studied.",
    ],
  },
  {
    t: QM,
    q: "What is the difference between **dynamic** and **static** product metrics?",
    c: [
      "Dynamic: measured while the program runs, for efficiency and reliability. Static: from system representations, for complexity and maintainability",
      "Dynamic: from system representations, helping assess complexity. Static: measured while running, helping assess reliability",
      "Dynamic: measure the software process. Static: measure the software product, such as its code and documentation",
      "Dynamic: collected by users while they work. Static: collected by managers from progress reports and plans",
    ],
    e: [
      "Dynamic metrics are closely related to quality attributes, like response time (performance) or number of failures (reliability). Static metrics have an indirect relationship to attributes like complexity, understandability, and maintainability.",
    ],
  },
  {
    t: QM,
    q: "Function X has a very high **fan-in**. What does this suggest?",
    c: [
      "X is tightly coupled to the design, so changes to X have extensive knock-on effects",
      "X calls many other functions, so its control logic is probably complex",
      "X is very short, so it is unlikely to contain errors and needs little testing",
      "X uses long, meaningful identifiers, so it is easy to understand and change",
    ],
    e: [
      "Fan-in is the number of functions that call X. High fan-in means X is tightly coupled, so changing it ripples widely.",
      "Fan-out is the number of functions X calls. High fan-out suggests X's control logic is complex. That's the trap in the second choice.",
    ],
  },
  {
    t: QM,
    q: "Which static metric has been shown to be one of the **most reliable** for predicting error-proneness in components?",
    c: ["Length of code", "Fog index", "Length of identifiers", "Lack of cohesion in methods"],
    e: [
      "Length of code measures program size. Generally, the larger a component, the more complex and error-prone it is likely to be.",
    ],
  },
  {
    t: QM,
    q: "What does the **Fog index** measure?",
    c: [
      "The average length of words and sentences in documents. A higher value means harder to understand",
      "The depth of nesting of if-statements in a program's source code",
      "The number of methods that could run in response to a message sent to an object",
      "The control complexity of a program, based on its decision points",
    ],
    e: [
      "The Fog index measures document readability. The higher a document's Fog index, the more difficult it is to understand.",
    ],
  },
  {
    t: QM,
    q: "In the CK object-oriented metrics suite, which metric measures the **breadth** of a class hierarchy?",
    c: ["Number of children (NOC)", "Depth of inheritance tree (DIT)", "Weighted methods per class (WMC)", "Response for a class (RFC)"],
    e: [
      "NOC counts the immediate subclasses of a class, which is the breadth of the hierarchy. DIT measures its depth.",
      "A high NOC may indicate greater reuse, but also that more effort should go into validating base classes, since many subclasses depend on them.",
    ],
  },
  {
    t: QM,
    q: "A class has a very high **coupling between object classes (CBO)**. What is the risk?",
    c: [
      "Classes are highly dependent, so changing one class is likely to affect others",
      "The class has too few methods to be reused as a superclass",
      "The inheritance tree is too shallow for subclasses to reuse it",
      "The class's documentation will have a high Fog index and be hard to read",
    ],
    e: [
      "Classes are coupled when methods in one use methods or instance variables from another. A high CBO means classes are highly dependent, so a change in one is more likely to affect others.",
    ],
  },
  {
    t: QM,
    q: "Which CK metric's value has been **widely debated**, with unclear added value over the others?",
    c: ["Lack of cohesion in methods (LCOM)", "Weighted methods per class (WMC)", "Depth of inheritance tree (DIT)", "Coupling between object classes (CBO)"],
    e: [
      "LCOM compares method pairs without and with shared attributes. The lecture notes its value has been widely debated, it exists in several variations, and it isn't clear it adds useful information over the other metrics.",
    ],
  },
  {
    t: QM,
    q: "What is the correct order of the **product measurement process**?",
    c: [
      "Choose measurements, select components, measure characteristics, identify anomalous measurements, analyze anomalous components",
      "Measure characteristics, choose measurements, analyze components, select components, identify anomalies",
      "Select components, analyze anomalous components, choose measurements, measure characteristics, identify anomalies",
      "Identify anomalous measurements, choose measurements, select components, measure characteristics, analyze components",
    ],
    e: [
      "You decide what to measure, pick the components, measure them, look for values that deviate from the norm, and then analyze those anomalous components in detail.",
    ],
    d: "se107-measurement-process",
  },
  {
    t: QM,
    q: "After a team reduces the number of faults in a program, **help desk calls increase**. Which explanation does the lecture give?",
    c: [
      "The more reliable program attracts a wider market and is used differently, so total calls rise",
      "The fault reduction must have introduced new faults that users are now reporting",
      "The help desk was understaffed before the change",
      "Users call to complain that features were removed",
    ],
    e: [
      "This is a 'measurement surprise'. A more reliable program gets a wider, more diverse market, so the percentage calling may fall while the total rises. Also, users who no longer work around faults use the system differently.",
      "The lesson: you must consider context before drawing conclusions from data.",
    ],
  },
  {
    t: QM,
    q: "Which of these is an **enabler** of software analytics?",
    c: [
      "Automated collection of user data, like failure reports sent to the developer",
      "Paper-based quality manuals kept in each office and updated by hand",
      "Face-to-face review meetings where the author walks through the code",
      "Managers manually counting the lines of code in each component",
    ],
    e: [
      "Software analytics is enabled by automated collection of user data when products are used, and by open source software and repositories, such as GitHub, whose code and data can be analyzed automatically.",
    ],
  },
  {
    t: QM,
    q: "Which is a recommended property of **software analytics tools**?",
    c: [
      "They should be interactive, letting managers and developers explore the analyses",
      "They should produce large volumes of detailed output for later study",
      "They should measure as few parameters as possible to stay fast",
      "They should require advanced statistical training so results aren't misread",
    ],
    e: [
      "Analytics tools should be easy to use, run quickly with concise output, make many measurements with many parameters (you can't predict which insights will emerge), and be interactive.",
    ],
  },
  {
    t: QM,
    q: "Why are **small companies** unlikely to use software analytics?",
    c: [
      "They are unlikely to invest in the data collection systems automated analysis needs",
      "Analytics only works on software written in one language",
      "Small companies have no software defects to analyze",
      "Analytics is only legal for companies with ISO 9001 certification",
    ],
    e: [
      "Software analytics is still immature, our knowledge depends on data from large companies, and small companies are unlikely to invest in the required data collection systems.",
    ],
  },

  // ───────────────────────── Software Evolution and Re-engineering ─────────────────────────
  {
    t: EV,
    q: "What is **software evolution**?",
    c: [
      "The continuing modification of a system after initial delivery to keep it useful as requirements, technology, and conditions change",
      "The initial development of a software system from requirements through to its first deployment",
      "The process of replacing an old system with a completely new one written from scratch by a new team",
      "The gradual decline of a system's quality and structure after its original developers have left the project",
    ],
    e: [
      "Software evolution keeps deployed software useful. The key idea: a successful system must continue to satisfy users over time, not merely work on launch day.",
    ],
  },
  {
    t: EV,
    q: "Does software development end once a system is deployed?",
    c: [
      "No. Deployed systems must keep changing as needs, platforms, and conditions change",
      "Yes. After deployment, only the users are responsible for the system",
      "Yes, unless the client signs a new contract for a new system",
      "No, but only defects may be fixed, never new features added",
    ],
    e: [
      "After deployment, clients ask for new capability, corrections, compatibility, quality improvements, and better maintainability. Without evolution the system becomes outdated, incompatible, insecure, inefficient, or less useful.",
    ],
  },
  {
    t: EV,
    q: "Which of these is **not** a reason software must evolve, according to the lecture?",
    c: [
      "Lehman's laws mathematically prove every system will fail within ten years",
      "Users discover new needs through actual use of the system",
      "Operating environments, platforms, and dependencies change",
      "Defects and security vulnerabilities are discovered after deployment",
    ],
    e: [
      "Reasons include changing business priorities, new user needs, changing environments, discovered defects and vulnerabilities, growing data and usage, and declining quality.",
      "Lehman's laws are empirical principles, not mathematical proofs.",
    ],
  },
  {
    t: EV,
    q: "What is the correct order of the **continuous evolution cycle**?",
    c: [
      "Monitor, assess, plan, modify, validate",
      "Plan, monitor, modify, assess, validate",
      "Assess, modify, monitor, validate, plan",
      "Modify, validate, monitor, plan, assess",
    ],
    e: [
      "Monitor system use, defects, and feedback. Assess the current state and new requirements. Plan by selecting and prioritizing changes. Modify through maintenance or re-engineering. Validate by testing and confirming client needs. Feedback informs every cycle.",
    ],
    d: "se107-evolution-cycle",
  },
  {
    t: EV,
    q: "How does the lecture qualify **Lehman's laws**?",
    c: [
      "They are empirical principles, not universal mathematical laws, and depend on the system and its context",
      "They are proven mathematical laws that apply equally to every program ever written",
      "They apply only to embedded hardware and firmware, not to application software",
      "They were replaced by agile methods in the 1990s and no longer apply to modern systems",
    ],
    e: [
      "Lehman's laws describe recurring patterns observed in long-lived systems. Their applicability depends on the type of system and its context.",
    ],
  },
  {
    t: EV,
    q: "Lehman's laws are especially associated with **E-type systems**. What are they?",
    c: [
      "Software embedded in and shaped by a real-world environment",
      "Experimental systems that are built only for academic research",
      "Embedded systems that run on microcontrollers",
      "Systems whose specifications never change",
    ],
    e: [
      "E-type systems are embedded in and shaped by a real-world environment, so as that environment changes, the software must change too.",
    ],
  },
  {
    t: EV,
    q: "'A system must keep adapting or it becomes less satisfactory to users.' Which of Lehman's laws is this?",
    c: ["Continuing change", "Continuing growth", "Declining quality", "Feedback system"],
    e: [
      "Law 1, continuing change. The lecture's example is adding online enrollment to a registration system.",
      "Continuing growth (law 6) is specifically about functionality growing to maintain satisfaction.",
    ],
  },
  {
    t: EV,
    q: "Which Lehman law says complexity tends to grow **unless deliberate work is done to reduce it**?",
    c: ["Increasing complexity", "Self-regulation", "Conservation of familiarity", "Declining quality"],
    e: [
      "Law 2, increasing complexity. Its practical implication: refactor and simplify as the system grows, for example refactoring tightly coupled modules as features accumulate.",
    ],
  },
  {
    t: EV,
    q: "How does Lehman's law of **increasing complexity** affect maintainability?",
    c: [
      "As complexity grows, the system becomes harder to understand and change unless the team refactors",
      "Complexity always makes software more maintainable because it has more features",
      "It has no effect, since complexity only affects performance",
      "Complexity falls automatically as developers gain experience",
    ],
    e: [
      "This is one of the lecture's 'check your understanding' questions. Unchecked complexity makes changes harder and riskier, so deliberate work like refactoring is needed to keep the system maintainable.",
    ],
  },
  {
    t: EV,
    q: "A manager uses historical change-request data to plan how much maintenance capacity the team needs next year. Which Lehman law supports this?",
    c: ["Self-regulation", "Continuing growth", "Conservation of familiarity", "Increasing complexity"],
    e: [
      "Law 3, self-regulation: evolution activity shows observable, statistically regular patterns. So historical data can be used to plan realistic workloads.",
    ],
  },
  {
    t: EV,
    q: "A manager doubles the size of a long-running project's team, but delivery speed barely changes. Which Lehman law explains this?",
    c: [
      "Conservation of organizational stability",
      "Conservation of familiarity",
      "Self-regulation",
      "Continuing change",
    ],
    e: [
      "Law 4: the effective rate of activity in a long-running project tends to remain relatively stable. Adding developers does not automatically multiply delivery speed.",
    ],
  },
  {
    t: EV,
    q: "A team keeps each release small so developers can still understand the whole system after every change. Which Lehman law is this?",
    c: ["Conservation of familiarity", "Conservation of organizational stability", "Continuing growth", "Feedback system"],
    e: [
      "Law 5, conservation of familiarity: change increments tend to be limited so developers can understand the system. Practical implication: make changes incrementally and document them.",
    ],
  },
  {
    t: EV,
    q: "Which Lehman law states that **functionality must grow** to maintain user satisfaction?",
    c: ["Continuing growth", "Continuing change", "Increasing complexity", "Self-regulation"],
    e: [
      "Law 6, continuing growth. Example: adding self-service features as user needs expand. Implication: prioritize valuable new capabilities.",
    ],
  },
  {
    t: EV,
    q: "A system's outdated dependencies are causing compatibility and security problems, and users now see it as lower quality. Which Lehman law is this?",
    c: ["Declining quality", "Increasing complexity", "Continuing change", "Conservation of familiarity"],
    e: [
      "Law 7, declining quality: perceived quality declines if the system is not adapted to its environment. Implication: monitor and improve quality continuously.",
    ],
  },
  {
    t: EV,
    q: "A team uses user feedback, test results, and production metrics to decide what to change next. Which Lehman law does this reflect?",
    c: ["Feedback system", "Self-regulation", "Continuing growth", "Conservation of organizational stability"],
    e: [
      "Law 8, feedback system: evolution is a multi-level feedback process. Implication: listen to stakeholders and measure outcomes.",
    ],
  },
  {
    t: EV,
    q: "Which definition of **software maintenance** matches the lecture?",
    c: [
      "Modifying software after delivery to correct faults, adapt it to a changed environment, or improve its attributes",
      "Writing a brand-new system from scratch to replace one that no longer meets the requirements",
      "Recovering design information from an existing system without changing it",
      "Testing a system before its first delivery to the customer",
    ],
    e: [
      "Maintenance modifies software after delivery to correct faults, adapt to environmental change, or improve performance and other attributes. The four categories are corrective, adaptive, perfective, and preventive.",
      "The third choice describes reverse engineering.",
    ],
  },
  {
    t: EV,
    q: "A client reports that the inventory system **incorrectly calculates the available stock**. Which maintenance type is needed?",
    c: ["Corrective", "Adaptive", "Perfective", "Preventive"],
    e: [
      "Corrective maintenance fixes defects already present. A wrong calculation is a defect.",
    ],
  },
  {
    t: EV,
    q: "The inventory system **does not support the latest browser version**. Which maintenance type is needed?",
    c: ["Adaptive", "Corrective", "Perfective", "Preventive"],
    e: [
      "Adaptive maintenance accommodates environmental change, like a new browser, OS, or PHP version. The software wasn't wrong before, the environment changed.",
    ],
  },
  {
    t: EV,
    q: "The client wants a new **barcode scanning feature** added to the inventory system. Which maintenance type is this?",
    c: ["Perfective", "Adaptive", "Corrective", "Preventive"],
    e: [
      "Perfective maintenance enhances functionality or performance. Adding a requested capability, like barcode scanning or an automated report dashboard, is perfective.",
    ],
  },
  {
    t: EV,
    q: "The source code contains **duplicated functions and poorly organized modules**, making future changes risky. Which maintenance type addresses this?",
    c: ["Preventive", "Corrective", "Adaptive", "Perfective"],
    e: [
      "Preventive maintenance reduces future maintenance risk, for example by refactoring duplicated code to improve structure. Nothing is broken yet, the aim is to prevent future problems.",
    ],
  },
  {
    t: EV,
    q: "What is the key difference between **corrective** and **preventive** maintenance?",
    c: [
      "Corrective fixes defects already present. Preventive reduces the risk of future problems",
      "Corrective adds new features. Preventive fixes existing defects",
      "Corrective adapts to new platforms. Preventive improves performance",
      "Corrective is done before delivery. Preventive is done after delivery",
    ],
    e: [
      "This is a 'check your understanding' question from the lecture. Corrective reacts to existing faults. Preventive acts before problems occur, for example by refactoring risky code.",
    ],
  },
  {
    t: EV,
    q: "One change request involves more than one maintenance category. How does the lecture say to classify it?",
    c: [
      "By the purpose of the work",
      "Always as corrective",
      "By whichever category takes the least time",
      "It cannot be classified at all",
    ],
    e: [
      "A single change request may involve more than one category. You classify it based on the purpose of the work.",
    ],
  },
  {
    t: EV,
    q: "In the internship management case study, the coordinator asks for **alerts for incomplete student requirements**. Which strategy does the lecture recommend?",
    c: ["Perfective maintenance", "Corrective maintenance", "Adaptive maintenance", "Data re-engineering"],
    e: [
      "Missing document notifications are handled by perfective maintenance, adding a notification capability. Nothing is broken, it's a new capability.",
    ],
  },
  {
    t: EV,
    q: "In the internship case study, the database contains **redundant student information**. Which strategy does the lecture recommend?",
    c: ["Data re-engineering", "Corrective maintenance", "Adaptive maintenance", "Source code translation"],
    e: [
      "Redundant records call for data re-engineering, which improves database structures, data quality, and organization and consistency.",
    ],
  },
  {
    t: EV,
    q: "In the internship case study, the system is **slow when loading large records**. What does the lecture recommend?",
    c: [
      "Performance improvement: profile and optimize the bottlenecks",
      "Adaptive maintenance: move to a newer PHP version",
      "A complete rewrite in a faster programming language",
      "Reverse engineering: generate an ERD of the database",
    ],
    e: [
      "Slow response is handled by performance improvement: profile to find bottlenecks, then optimize them. The lecture warns against recommending a complete rewrite automatically.",
    ],
  },
  {
    t: EV,
    q: "What is **reverse engineering**?",
    c: [
      "Analyzing an existing system to recover information about its components, structure, design, and behaviour",
      "Improving the structure and quality of an existing system while keeping its business functionality",
      "Moving from requirements and design toward a working implementation",
      "Undoing the most recent changes to restore an earlier version of a system",
    ],
    e: [
      "Reverse engineering recovers knowledge: it inspects source code, dependencies, database tables and keys, recovers architecture, rebuilds diagrams and documentation, and traces business rules.",
      "The second choice is re-engineering. The third is forward engineering.",
    ],
  },
  {
    t: EV,
    q: "A company hires your team to maintain a web system. The original developers are gone, documentation is incomplete, and the database is poorly documented. What should you do **before** modifying it?",
    c: [
      "Reverse engineer it to understand the existing implementation",
      "Rewrite it from scratch so the team understands every line",
      "Start adding features immediately and fix problems as they appear",
      "Move it to the cloud so the provider becomes responsible for it",
    ],
    e: [
      "This is the lecture's example of when reverse engineering is useful: the original developers have left, documentation is missing, the system is poorly understood, or changes must be made safely.",
    ],
  },
  {
    t: EV,
    q: "Generating an **ERD** from an existing application's database is an example of:",
    c: ["Reverse engineering", "Forward engineering", "Perfective maintenance", "Source code translation"],
    e: [
      "Reverse engineering moves from the implementation toward higher-level understanding, like recovering an ERD or architecture model from an existing system. Forward engineering goes the other way, from design to implementation.",
    ],
    d: "se107-forward-reverse",
  },
  {
    t: EV,
    q: "What is **software re-engineering**?",
    c: [
      "Examining and modifying an existing system to improve its structure, quality, or implementation while preserving valuable business functionality",
      "Throwing away an existing system and building a new one with different functionality from scratch",
      "Recovering models and documentation from an existing system without changing any of its code",
      "Adding new features that users have requested to a system that is currently in production, without changing its structure",
    ],
    e: [
      "Re-engineering improves an existing system that still provides business value but has become hard or costly to maintain. Outcomes include better modularity, clearer documentation, improved data quality, and less technical debt.",
      "The lecture stresses that re-engineering does not automatically mean replacing the entire system.",
    ],
  },
  {
    t: EV,
    q: "Moving an application to a different programming language or platform is which re-engineering activity?",
    c: ["Source code translation", "Program modularization", "Program structure improvement", "Data re-engineering"],
    e: [
      "The five re-engineering activities: source code translation (different language or platform), reverse engineering (recover design), program structure improvement (clarity), program modularization (split into modules), and data re-engineering (database and data quality).",
    ],
  },
  {
    t: EV,
    q: "Separating a large, tightly coupled program into manageable modules is which re-engineering activity?",
    c: ["Program modularization", "Program structure improvement", "Source code translation", "Reverse engineering"],
    e: [
      "Program modularization separates a large or tightly coupled program into manageable modules. Program structure improvement restructures code for clarity and organization.",
    ],
  },
  {
    t: EV,
    q: "Which statement correctly contrasts **reverse engineering** with **re-engineering**?",
    c: [
      "Reverse engineering understands what exists and outputs models. Re-engineering improves what exists and outputs a better implementation",
      "Reverse engineering improves what exists and outputs new code. Re-engineering only recovers documentation and models",
      "They are two names for the same activity, and both produce an improved implementation",
      "Re-engineering is always done first, and reverse engineering is optional afterward",
    ],
    e: [
      "Reverse engineering's primary aim is to recover knowledge, and implementation changes are not necessarily required. Re-engineering's aim is to improve the system. Reverse engineering can be one activity within a broader re-engineering effort.",
    ],
  },
  {
    t: EV,
    q: "In the 'How the concepts relate' table, **modularizing a legacy application** is the example for which concept?",
    c: ["Re-engineering", "Maintenance", "Evolution", "Reverse engineering"],
    e: [
      "Maintenance: fix a login defect. Evolution: add features as needs change. Reverse engineering: recover an ERD from a database. Re-engineering: modularize a legacy application. These approaches are complementary.",
    ],
  },
  {
    t: EV,
    q: "Which is the correct order of the **practical project assessment process**?",
    c: [
      "Understand, identify, gather, evaluate, justify, validate",
      "Identify, understand, evaluate, gather, validate, justify",
      "Gather, justify, understand, identify, validate, evaluate",
      "Evaluate, understand, gather, identify, justify, validate",
    ],
    e: [
      "Understand features, architecture, code, data, and docs. Identify defects, risks, and technical debt. Gather client needs and user feedback. Evaluate maintenance and re-engineering options. Justify by value, cost, and risk. Validate by testing changes.",
    ],
  },
  {
    t: EV,
    q: "When assessing a project, the question 'Can developers understand and safely modify it?' is about which criterion?",
    c: ["Maintainability", "Reliability", "Compatibility", "Usability"],
    e: [
      "The assessment criteria are functionality, performance, reliability, usability, security, maintainability, compatibility, and documentation. Maintainability asks whether developers can understand and safely modify the system.",
    ],
  },
  {
    t: EV,
    q: "A student group proposes rewriting their client's entire system from scratch because the code is messy. What does the lecture advise?",
    c: [
      "Don't recommend a complete rewrite automatically. Base the decision on evidence, cost, risk, and client priorities",
      "Always rewrite messy systems, because a rewrite is cheaper and less risky than maintaining old code",
      "Never change the system, because any change risks data loss",
      "Rewrite only the database and leave the code untouched",
    ],
    e: [
      "Before choosing a strategy, consider cost, risk, complexity, business continuity, resources and time, and client priority. The lecture explicitly says not to recommend a complete rewrite automatically.",
    ],
  },
  {
    t: EV,
    q: "Why might **re-engineering** be preferable to a complete rewrite?",
    c: [
      "It improves the system while preserving the valuable business functionality it already provides",
      "It is always faster, because none of the existing code needs to be changed",
      "It removes the need to test the system again after the changes are made",
      "It lets the team ignore the client's requirements and focus on the code",
    ],
    e: [
      "Re-engineering suits a system that still provides important business value but has become hard or costly to maintain. It keeps that value while improving structure, quality, and maintainability, with less risk than starting over.",
    ],
  },
  {
    t: EV,
    q: "Which of these is **not** a consideration the lecture lists before choosing an evolution strategy?",
    c: [
      "Which strategy uses the newest programming language",
      "Could the change interrupt service or cause data loss?",
      "Can the organization keep operating during the change?",
      "Which client needs are most urgent and valuable?",
    ],
    e: [
      "The considerations are cost, risk (service interruption, data loss), complexity, business continuity, resources and time, and client priority. Using the newest language is not one of them.",
    ],
  },
  {
    t: EV,
    q: "If a system already works, why should a team still improve it?",
    c: [
      "Its environment and users' needs keep changing, so without adaptation its quality and usefulness decline",
      "Software that works is not allowed to stay in production unchanged for more than a year",
      "Improvements are required to renew ISO 9001 certification each year",
      "Developers must change code regularly or they lose access to it",
    ],
    e: [
      "This is the lecture's reflection question. Lehman's laws of continuing change and declining quality explain it: a working system becomes less satisfactory if it isn't adapted to its changing environment.",
    ],
  },
];
