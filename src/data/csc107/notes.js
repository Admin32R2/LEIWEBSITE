// CSC 107 Software Engineering 2 study notes, one entry per lecture.
// Every point is taken from the lecture PDFs in "CSC 107".
// A section can have: points (list), table ({ head, rows }), formula (list), diagrams (ids).

export const NOTES = [
  {
    topic: "Software Products",
    summary:
      "A software product is one generic system sold to many customers. The company that spots the opportunity decides the features, writes a product vision, and builds a prototype before the real thing.",
    sections: [
      {
        heading: "Products versus custom software",
        points: [
          "**Software products** are generic systems that provide useful functionality to a range of customers. Key idea: one product, many customers.",
          "**Custom software** is built for one customer or organization, like a Student Information System built for a single university.",
          "**Project-based** engineering starts from requirements owned by an external client. The client may change them at any time, and the contractor must follow. Custom software usually lives 10 years or more.",
          "**Product** engineering starts from a business opportunity. The company itself decides the features, the timescale, and when the product changes. Rapid delivery is essential to capture the market.",
          "A **software product line** shares a common core, with customer-specific features added per product. Selling one university system to 50 universities with different policies is a product line.",
          "A **platform** provides functionality and infrastructure that other applications are built on, like Facebook and Facebook apps.",
          "Comparable development with no external customer: student projects, research software, and internal tool development.",
        ],
        diagrams: ["se107-project-vs-product"],
      },
      {
        heading: "Software execution models",
        table: {
          head: ["Model", "Where the software runs"],
          rows: [
            ["Stand-alone", "Entirely on the customer's computers. The vendor only provides product updates"],
            ["Hybrid", "Part on the customer's computer, some features on the developer's servers"],
            ["Software service", "All features on the developer's servers, accessed through a browser or mobile app"],
          ],
        },
        diagrams: ["se107-execution-models"],
      },
      {
        heading: "Product vision",
        points: [
          "A product vision is a simple statement of the essence of the product. It answers three questions: **What** is the product? **Who** are the target customers and users? **Why** should customers buy it?",
          "Information sources for a vision: domain experience, product experience, customer experience, and prototyping and playing around.",
        ],
        table: {
          head: ["Moore's template", "What goes there"],
          rows: [
            ["FOR", "Target customer"],
            ["WHO", "Statement of the need or opportunity"],
            ["THE ... IS A", "Product name and product category"],
            ["THAT", "Key benefit, compelling reason to buy"],
            ["UNLIKE", "Primary competitive alternative"],
            ["OUR PRODUCT", "Statement of primary differentiation"],
          ],
        },
      },
      {
        heading: "Product management",
        points: [
          "Product managers (PMs) take overall responsibility for the product and are the interface between the organization, its customers, and the development team, from conception to withdrawal from the market.",
          "PM concerns: **business needs**, **technology constraints**, and **customer experience**.",
          "PMs manage the vision so there is no **vision drift**, lead the **product roadmap** (plan for development, release, and marketing), lead stories and scenarios, and prioritize the **product backlog**.",
          "**Acceptance testing** checks that a release meets the roadmap goals and is efficient and reliable. **Customer testing** takes a release to customers for feedback on features, usability, and business.",
          "In UI design, PMs act as **surrogate users**.",
        ],
        diagrams: ["se107-pm-interactions"],
      },
      {
        heading: "Product prototyping",
        points: [
          "A prototype is an early version used to test ideas and convince funders the product has market potential. Building one should be the first thing you do.",
          "Always plan to **throw the prototype away** and re-implement, taking account of security and reliability.",
          "**Feasibility demonstration**: \"Can we actually make this idea work?\" Tests the technology, shows key features, finds major technical problems, convinces management or funders.",
          "**Customer demonstration**: \"Will customers find it useful?\" Extends the feasibility prototype with customer features. Needs user studies first. Should show the 3 to 5 most important user scenarios.",
        ],
      },
    ],
  },
  {
    topic: "Agile Software Engineering",
    summary:
      "Agile methods deliver functionality quickly in increments, embrace change, and cut overhead. XP contributed engineering practices. Scrum provides the planning framework: backlog, timeboxed sprints, and self-organizing teams.",
    sections: [
      {
        heading: "Why agile",
        points: [
          "**Plan-driven** development suits large, long-lifetime systems like aircraft control, but carries heavy overhead and documentation.",
          "Agile methods came in the 1990s. They focus on the software rather than its documentation, develop in increments, and reduce bureaucracy.",
          "There is no best agile method. It depends on the people, the team, and the type of product.",
          "Agile manifesto: **individuals and interactions** over processes and tools, **working software** over comprehensive documentation, **customer collaboration** over contract negotiation, **responding to change** over following a plan. The right side still has value, the left is valued more.",
        ],
      },
      {
        heading: "Incremental development and agile principles",
        points: [
          "Prioritize features so the most important come first. Only detail the feature being built in the current increment.",
        ],
        table: {
          head: ["Principle", "Meaning"],
          rows: [
            ["Involve the customer", "Customers provide and prioritize requirements and evaluate each increment"],
            ["Embrace change", "Expect features to change as the team learns more"],
            ["Develop and deliver incrementally", "Test and evaluate each increment, feed back changes"],
            ["Maintain simplicity", "Eliminate complexity in the software and the process"],
            ["Focus on people, not things", "Trust the team, no prescriptive processes"],
          ],
        },
        diagrams: ["se107-incremental"],
      },
      {
        heading: "Extreme Programming (XP)",
        points: [
          "Named by **Kent Beck in 1998** because it pushed good practice, like iterative development, to extreme levels.",
          "Widely adopted XP practices: **incremental planning / user stories**, **small releases**, **test-driven development**, **continuous integration**, and **refactoring**.",
          "Other XP practices: pair programming, collective ownership, simple design, sustainable pace, on-site customer.",
          "**TDD**: write the tests first. **Continuous integration**: integrate as soon as a task is done, and all unit tests must pass. **Refactoring**: improve structure, readability, efficiency, and security.",
        ],
      },
      {
        heading: "Scrum terminology",
        points: [
          "Scrum is a framework for agile project organization and planning. Unlike XP, it does **not** mandate technical practices.",
        ],
        table: {
          head: ["Term", "Meaning"],
          rows: [
            ["Product owner", "Identifies features and attributes, reviews work, helps test. Usually the product manager"],
            ["ScrumMaster", "A coach for the team, not a conventional project manager"],
            ["Development team", "Small self-organizing team of 5 to 8 people"],
            ["Product backlog", "To-do list of bugs, features, and improvements not yet done"],
            ["Sprint", "Short fixed period, typically 2 to 4 weeks, producing an increment"],
            ["Scrum", "Daily team meeting reviewing progress and the day's work"],
            ["Potentially shippable increment", "Sprint output good enough to deploy"],
            ["Velocity", "Estimate of how much work a team can do in one sprint"],
          ],
        },
        diagrams: ["se107-scrum-cycle"],
      },
      {
        heading: "Product backlog",
        points: [
          "Items are **product backlog items (PBIs)**: features, user requests, development activities, engineering improvements. The backlog is always prioritized.",
          "Backlog activities: **refinement**, **estimation**, **creation**, **prioritization**.",
          "**Effort** is in person-hours or person-days, which is not calendar time. **Story points** are relative estimates compared against a baseline task.",
        ],
        diagrams: ["se107-pbi-states"],
      },
      {
        heading: "Sprints",
        points: [
          "Sprints are **timeboxed**: development stops at the end whether or not the work is done. Unfinished items go back to the product backlog.",
          "Timeboxing benefits: **demonstrable progress**, **problem discovery** (rework limited to one sprint), **work planning**.",
          "Sprint activities: **planning** (no more than a day), **execution**, **reviewing**. Planning inputs are PBI estimates and velocity. The output is the sprint backlog.",
          "Sprint goals can be **functional**, **support**, or **performance and reliability**.",
          "Daily scrums are short, sometimes stand-up meetings with no chairs, to avoid long discussions.",
          "Practices Sommerville says should always be used in a sprint: **test automation** and **continuous integration**.",
          "Code completeness checklist: reviewed, unit tested, integrated, integration tested, accepted.",
          "In the sprint review, the **product owner** decides if the goal was met. It includes a **process review** of how the team works.",
        ],
      },
      {
        heading: "Teams",
        points: [
          "Ideal team: **5 to 8 people**, diverse enough yet small enough to communicate informally.",
          "A self-organizing team coordinates by discussion and consensus, limits engineers' external interactions, and makes its own decisions on schedule and deliverables.",
          "Daily scrums assume full-time, co-located members who can all attend a morning meeting. That is not always true, for example part-timers or students with different class schedules.",
          "External interactions: **team-focused** ones go to the **ScrumMaster**, **product-focused** ones go to the **product owner**.",
          "Rotating project management among members does not work because outside contacts need continuity. In many companies the ScrumMaster takes it on.",
        ],
      },
    ],
  },
  {
    topic: "Features, Scenarios and Stories",
    summary:
      "Understand users through personas, describe their use of the product through scenarios, refine that into user stories, and derive an independent, coherent, relevant feature list from them.",
    sections: [
      {
        heading: "Features and user understanding",
        points: [
          "Three factors drive product design: unmet needs, dissatisfaction with existing products, and new technology.",
          "A **feature** is a fragment of functionality, like print or new document. The feature list is the starting point for design.",
          "User research techniques: interviews, surveys, ethnography, task analysis. Informal user analysis is cheap and very valuable.",
        ],
        diagrams: ["se107-personas-to-features"],
      },
      {
        heading: "Personas",
        points: [
          "Personas are **imagined users**: a character portrait of a type of user. A dentist system might have dentist, receptionist, and patient personas.",
          "Aspects: **personalization** (name, circumstances, treat it as an individual not a role), **job-related**, **education** (technical skills, important for UI design), **relevance** (why they want the product).",
          "Benefits: help the team **empathize** and step into the user's shoes, avoid unneeded features, avoid unwarranted assumptions.",
          "**Proto-personas** are built from limited user information. Less accurate, but better than nothing.",
          "iLearn personas: **Jack** (primary teacher, confident with tech, project-based teaching), **Emma** (history teacher, e-learning sceptic, wants less admin), **Elena** (IT technician, Python programmer, power user).",
        ],
      },
      {
        heading: "Scenarios",
        points: [
          "A scenario is a narrative of how a user, or group of users, might use the system. It is not a specification. Length: two or three paragraphs up to a page.",
          "Elements: scenario name, overall objective, personas involved, what's involved, a problem the existing system can't address, and possible ways to tackle it.",
          "Write from the **user's perspective**, based on personas or real users. Keep them general, and cover all user roles.",
          "Users are poor scenario writers: their scenarios are too detailed and tied to how they work now. Write one yourself and ask users what you got wrong.",
        ],
      },
      {
        heading: "User stories",
        points: [
          "User stories are finer-grain, structured narratives of **one thing** a user wants.",
          "Format: **As a <role>, I <want | need> to <do something>**, optionally **so that <reason>**.",
          "Stories should fit in a single sprint. A story too big for one sprint is an **epic** and must be broken down.",
          "Scenarios are still useful: they read more naturally, match how real users talk, and give more context.",
        ],
      },
      {
        heading: "Feature identification",
        points: [
          "Features should be **independent** (not affected by other features or their order), **coherent** (one thing, no side effects), and **relevant** (reflect how users normally work).",
          "Knowledge for feature design: **user**, **product**, **domain**, and **technology** knowledge.",
          "Trade-offs: **simplicity vs functionality**, **familiarity vs novelty**, **automation vs control**.",
          "Derive features by highlighting **active verbs** (like use, choose) in the vision or scenarios.",
          "Describe features with an input-action-output template, a structured narrative, or a set of user stories (plus constraints and comments).",
          "User research rarely drives innovation, because scenarios show how people work now. Also think creatively.",
        ],
        diagrams: ["se107-feature-description"],
      },
      {
        heading: "Feature creep",
        points: [
          "Feature creep: features added because users asked, without checking they are generally useful or could be done another way.",
          "Causes: PMs reluctant to say no, matching competitors, supporting both novice and expert users.",
          "Ask: does it add anything new? Will most users use it? Can an existing feature be extended instead? Is it general or very specific?",
        ],
      },
    ],
  },
  {
    topic: "Software Architecture",
    summary:
      "Architecture is the fundamental organization of a system. It drives non-functional properties, forces trade-offs, and covers component organization, distribution across servers, and technology choices.",
    sections: [
      {
        heading: "What architecture is",
        points: [
          "IEEE: architecture is the **fundamental organization** of a system embodied in its **components**, their **relationships** to each other and to the environment, and the **principles** guiding its design and evolution.",
          "Some treat architecture as a noun (the structure), others as a verb (the process of defining it).",
          "A **component** implements a coherent set of functionality and can be seen as a collection of services. You design its **interface** (inputs, outputs, services) and leave the **implementation** for later.",
          "Minimizing complexity is a key goal. Complex systems are harder and costlier to change and attract bugs and vulnerabilities.",
        ],
      },
      {
        heading: "Non-functional quality attributes",
        table: {
          head: ["Attribute", "Question it answers"],
          rows: [
            ["Responsiveness", "Does it return results in a reasonable time?"],
            ["Reliability", "Do features behave as developers and users expect?"],
            ["Availability", "Can it deliver services when requested?"],
            ["Security", "Does it protect itself and user data from attacks?"],
            ["Usability", "Can users access features quickly and without errors?"],
            ["Maintainability", "Can it be updated without undue cost?"],
            ["Resilience", "Can it keep serving users during partial failure or attack?"],
          ],
        },
      },
      {
        heading: "Trade-offs and influences",
        points: [
          "**Centralized security** (Rogue One): easier to protect and efficient to access, but one breach loses everything. Distributed: slower and costlier, but a breach only loses one location.",
          "**Shared database** couples components. **Multiple databases** decouple them but may be slower, costlier, and need a component (C3) to keep data consistent.",
          "**Maintainability vs performance**: fine-grain components are easy to change, but communication between them slows the system.",
          "**Security vs usability**: layered security frustrates users. Avoid too many layers, avoid unnecessary security, add helper components.",
          "**Availability vs time-to-market**: redundancy with sensor and switching components costs time and adds complexity.",
          "Influences on architecture: non-functional characteristics, product lifetime, software reuse, number of users, software compatibility.",
        ],
      },
      {
        heading: "Component organization",
        points: [
          "**Abstraction** focuses on essentials. **Decomposition** splits large components into finer-grain ones.",
          "Reduce complexity: **localize relationships** and **reduce shared dependencies**. Prefer local data.",
          "Component relationships: is-part-of, uses, is-located-with, shares-data-with.",
          "Design guidelines: **separation of concerns**, **stable interfaces**, **implement once**.",
          "In a layered model, layer X should only use the APIs of layer X-1.",
          "**Cross-cutting concerns** (security, performance, reliability) affect every layer. That is why retrofitting security is hard. A single security component is a critical vulnerability.",
        ],
        diagrams: ["se107-web-layers"],
      },
      {
        heading: "iLearn design",
        table: {
          head: ["Principle", "Meaning"],
          rows: [
            ["Replaceability", "Users can replace and add applications, so the list isn't hard-wired"],
            ["Extensibility", "Users or admins can create their own versions of the system"],
            ["Age-appropriate", "Alternative UIs for students of different ages"],
            ["Programmability", "Users can create apps by linking existing apps"],
            ["Minimum work", "Users who don't change the system do no extra work"],
          ],
        },
        points: [
          "These led to a **service-oriented** design. Service integration can be **full** (services talk through APIs), **partial** (share components and databases, but unaware of each other), or **independent** (share nothing, fully replaceable).",
        ],
      },
      {
        heading: "Distribution architecture",
        points: [
          "Defines the servers and the allocation of components to them.",
          "**Client-server**: UI on the user's device, functionality split between client and servers. Communication is usually HTTP (GET, POST plus a URL). Data is text, as **XML** (tags) or **JSON** (JavaScript objects).",
          "**Multi-tier**: web server, application server, database server. Best for business systems on local servers, like payroll.",
          "**Service-oriented**: services are **stateless**, so they can be replicated and migrated. Easier to scale and resilient. Best for cloud systems with Internet users.",
          "Structured data updated by many features: use a single shared database with locking and transactions. Components that change often: isolate them as services.",
        ],
        diagrams: ["se107-mvc", "se107-multitier-vs-soa"],
      },
      {
        heading: "Technology choices",
        points: [
          "Choices: database, platform, server, open source, development tools.",
          "**Relational** (MySQL) for transactions and predictable data. **NoSQL** (MongoDB) is more flexible and suits big data analysis.",
          "Mobile issues: intermittent connectivity, processor power, power management, on-screen keyboard.",
          "Consumer products almost always go to the cloud. Business products are harder, since some firms worry about cloud security.",
          "Open source cuts cost and time to market, but you are constrained by it and have no control over its evolution. Licenses may impose constraints.",
          "Development tools embed architectural assumptions, and teams favour familiar technologies.",
        ],
        table: {
          head: ["", "AWS", "GCP", "Azure"],
          rows: [
            ["Launched", "2006, pioneer", "2008", "2010"],
            ["Strength", "Largest catalog, widest reach", "AI, ML, data analytics", "Enterprise, Microsoft integration"],
            ["Compute", "EC2", "Compute Engine", "Virtual Machines"],
            ["Storage", "S3", "Cloud Storage", "Blob Storage"],
            ["Serverless", "Lambda", "Cloud Functions", "Azure Functions"],
          ],
        },
      },
    ],
  },
  {
    topic: "Quality Management",
    summary:
      "Quality management sets up standards and processes, checks that they are followed, and plans quality goals. It relies on reviews and inspections, a quality culture in agile teams, and measurement to spot problem components.",
    sections: [
      {
        heading: "Software quality management",
        points: [
          "Three concerns: at the **organizational level**, a framework of processes and standards. At the **project level**, applying quality processes and checking they were followed, and writing a **quality plan**.",
          "The quality team should be **independent** of the development team so it can take an objective view.",
          "Quality plan structure: product introduction, product plans, process descriptions, quality goals, risks and risk management. Keep it short, or no one reads it.",
          "Large systems need quality documentation for continuity. Small systems need less, and should focus on a **quality culture**.",
        ],
      },
      {
        heading: "What quality means",
        points: [
          "\"Meets its specification\" is problematic: customers want efficiency and reliability while developers want maintainability and reusability, some requirements are hard to state unambiguously, and specs are incomplete and inconsistent. So the focus is **fitness for purpose**.",
          "Subjective quality depends mostly on **non-functional** characteristics. Users work around missing functions, but can't work around unreliable or slow software.",
          "Quality attributes conflict, for example robustness versus performance, so the plan picks the most important ones.",
          "Process quality influences product quality, but the relationship is complex: individual skill and external factors like novelty or rushed schedules matter.",
        ],
        diagrams: ["se107-process-quality"],
      },
      {
        heading: "Software standards",
        points: [
          "Standards matter because they encapsulate **best practice**, define what quality means in a setting, and give **continuity** for new staff.",
          "Problems: seen as irrelevant or outdated, bureaucratic form filling, tedious without tool support.",
          "Fixes: involve practitioners, review standards regularly, give detailed standards tool support. Excessive clerical work is the biggest complaint.",
          "**ISO 9001** is a framework for building quality management systems, documented in a quality manual that an external body can certify. Weakness: it defines quality as **conformance to standards**, not quality as users experience it.",
        ],
        table: {
          head: ["Product standards", "Process standards"],
          rows: [
            ["Design review form", "Design review conduct"],
            ["Requirements document structure", "Submission of new code for system building"],
            ["Method header format", "Version release process"],
            ["Java programming style", "Project plan approval process"],
            ["Project plan format", "Change control process"],
            ["Change request form", "Test recording process"],
          ],
        },
      },
      {
        heading: "Reviews and inspections",
        points: [
          "Types: **inspections** for defect removal (product), **reviews** for progress assessment (product and process), **quality reviews** (product and standards).",
          "Signing off at a review means management approved moving to the next stage.",
          "Phases: **pre-review** (planning, preparation), **review meeting** (the author walks through the work), **post-review** (fix raised issues).",
          "Distributed teams review with shared, annotated documents.",
          "**Program inspections** are peer reviews of source code. They need no execution and work on any representation. Checklists are language dependent: the weaker the type checking, the larger the checklist.",
        ],
        table: {
          head: ["Fault class", "Example check"],
          rows: [
            ["Data faults", "Variables initialized before use? Constants named? Buffer overflow?"],
            ["Control faults", "Conditions correct? Loops terminate? All cases covered?"],
            ["Input/output faults", "All inputs used? Outputs assigned before output?"],
            ["Interface faults", "Right number, type, and order of parameters?"],
            ["Storage management faults", "Links reassigned? Memory allocated and freed?"],
            ["Exception management faults", "All error conditions handled?"],
          ],
        },
        diagrams: ["se107-review-process"],
      },
      {
        heading: "Quality management in agile",
        points: [
          "Agile QM is **informal**, built on a quality culture, and opposed to ISO 9001 bureaucracy.",
          "Shared good practice: **check before check-in**, **never break the build**, **fix problems when you see them**.",
          "Reviews: the Scrum **sprint review**, and XP **pair programming**, which gives deep program knowledge.",
          "Pair programming weaknesses: **mutual misunderstandings**, **pair reputation**, **working relationships**.",
          "Agile QM struggles with large external customers, distributed teams, and long-lifetime systems where the team changes.",
        ],
      },
      {
        heading: "Software measurement",
        points: [
          "Measurement derives a numeric value for a product or process attribute. Most organizations still don't do it systematically.",
          "Process metrics: time taken, resources required, number of occurrences of an event.",
          "**Control** metrics come from the process and support management. **Predictor** metrics come from the product.",
          "We can only measure **internal** attributes but usually care about **external** ones like maintainability.",
          "**Dynamic** metrics are taken during execution and relate closely to efficiency and reliability. **Static** metrics come from system representations and relate indirectly to complexity, understandability, and maintainability.",
          "Problems in industry: unknown ROI, no standards, poorly defined processes, focus on code metrics while more software is configured from ERP or COTS, and added overhead.",
          "Data needs context: fewer faults can bring **more** help desk calls because more people use the product.",
          "**Software analytics** is automated analysis of large volumes of product and process data. Still immature, and small companies rarely invest in it.",
        ],
        table: {
          head: ["Metric", "What it tells you"],
          rows: [
            ["Fan-in / fan-out", "High fan-in: tightly coupled, changes ripple. High fan-out: complex control logic"],
            ["Length of code", "Larger is more error-prone. One of the most reliable predictors"],
            ["Cyclomatic complexity", "Control complexity, linked to understandability"],
            ["Length of identifiers", "Longer names are likely more meaningful"],
            ["Depth of conditional nesting", "Deep if-nesting is hard to understand"],
            ["Fog index", "Word and sentence length in documents. Higher is harder to read"],
            ["WMC", "Methods per class weighted by complexity"],
            ["DIT", "Depth of the inheritance tree"],
            ["NOC", "Immediate subclasses: breadth of the hierarchy"],
            ["CBO", "Coupling between classes"],
            ["RFC", "Methods that could run in response to a message"],
            ["LCOM", "Lack of cohesion. Its value is widely debated"],
          ],
        },
        diagrams: ["se107-measurement-process"],
      },
    ],
  },
  {
    topic: "Software Evolution and Re-engineering",
    summary:
      "Deployed software must keep changing to stay useful. Lehman's laws describe how, maintenance comes in four types, reverse engineering recovers understanding, and re-engineering improves what exists.",
    sections: [
      {
        heading: "Software evolution",
        points: [
          "**Software evolution** is the continuing modification of a system after delivery, to keep it useful as requirements, technology, and conditions change.",
          "It covers functionality, quality, and maintainability. A successful system must keep satisfying users, not merely work on launch day.",
          "Reasons: business priorities change, users find new needs, platforms change, defects and vulnerabilities surface, data volumes grow, and quality declines if not adapted.",
        ],
        diagrams: ["se107-evolution-cycle"],
      },
      {
        heading: "Lehman's laws",
        points: [
          "Empirical principles, not universal mathematical laws. They apply mainly to **E-type systems**: software embedded in and shaped by a real-world environment.",
        ],
        table: {
          head: ["Law", "Idea", "Example"],
          rows: [
            ["1. Continuing change", "Must keep adapting or becomes less satisfactory", "Add online enrollment"],
            ["2. Increasing complexity", "Complexity grows unless work reduces it", "Refactor tightly coupled modules"],
            ["3. Self-regulation", "Evolution shows statistically regular patterns", "Plan capacity from change-request history"],
            ["4. Conservation of organizational stability", "Effective rate of activity stays roughly stable", "More developers don't multiply speed"],
            ["5. Conservation of familiarity", "Change increments stay limited so developers keep up", "Manageable releases"],
            ["6. Continuing growth", "Functionality must grow to keep users satisfied", "Add self-service features"],
            ["7. Declining quality", "Perceived quality drops if not adapted", "Outdated dependencies"],
            ["8. Feedback system", "Evolution is a multi-level feedback process", "Use feedback, tests, production metrics"],
          ],
        },
      },
      {
        heading: "Software maintenance",
        points: [
          "Maintenance is modifying software after delivery to correct faults, adapt it to a changed environment, or improve performance and other attributes.",
          "Classify a change by its **purpose**. One request can involve more than one type.",
        ],
        table: {
          head: ["Type", "Purpose", "Example"],
          rows: [
            ["Corrective", "Fix defects already present", "Wrong internship-hour calculation"],
            ["Adaptive", "Accommodate environmental change", "Run on an upgraded PHP version"],
            ["Perfective", "Enhance functionality or performance", "Add an automated report dashboard"],
            ["Preventive", "Reduce future maintenance risk", "Refactor duplicated code"],
          ],
        },
      },
      {
        heading: "Reverse engineering and re-engineering",
        points: [
          "**Reverse engineering** analyzes an existing system to recover its components, structure, design, and behaviour. Useful when the original developers left, documentation is missing, or changes must be made safely.",
          "Forward engineering goes from design to implementation. Reverse engineering goes from implementation to understanding, like generating an ERD from an existing database.",
          "**Re-engineering** modifies an existing system to improve its structure, quality, or implementation while **preserving valuable business functionality**. It does not mean replacing the whole system.",
          "Re-engineering activities: source code translation, reverse engineering, program structure improvement, program modularization, data re-engineering.",
          "Reverse engineering **understands** what exists and outputs models and documents. Re-engineering **improves** what exists and outputs an improved implementation. Reverse engineering can be one step inside re-engineering.",
        ],
        diagrams: ["se107-forward-reverse"],
      },
      {
        heading: "Assessing a project and choosing a strategy",
        points: [
          "Assess: functionality, performance, reliability, usability, security, maintainability, compatibility, documentation.",
          "Process: **understand, identify, gather, evaluate, justify, validate**.",
          "Before choosing, weigh cost, risk, complexity, business continuity, resources and time, and client priority. Never recommend a complete rewrite automatically.",
        ],
        table: {
          head: ["Issue (internship system)", "Strategy"],
          rows: [
            ["Incorrect hour computation", "Corrective maintenance"],
            ["Outdated PHP compatibility", "Adaptive maintenance"],
            ["Automated reports requested", "Perfective maintenance"],
            ["Duplicated code", "Preventive maintenance / refactoring"],
            ["Missing document notifications", "Perfective maintenance"],
            ["Redundant database records", "Data re-engineering"],
            ["Slow response", "Performance improvement: profile and optimize"],
          ],
        },
      },
    ],
  },
];
