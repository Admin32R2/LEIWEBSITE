// CSC 107 diagrams, written as Mermaid code.
// Each one redraws a figure from the lecture it cites. Study notes and questions refer to these by id.

const L1 = "Software Products lecture";
const L2 = "Agile Software Engineering lecture";
const L3 = "Features, Scenarios and Stories lecture";
const L4 = "Software Architecture lecture";
const L5 = "Quality Management lecture";
const L6 = "Software Evolution and Re-engineering lecture";

export const DIAGRAMS = {
  // Software Products
  "se107-project-vs-product": {
    title: "Project-based versus product software engineering",
    source: L1,
    code: `flowchart LR
  subgraph P ["Project-based"]
    c1["External client"] -->|"owns and changes"| r1["Software requirements"]
    r1 -->|"implemented by"| d1["Contractor"]
    d1 -->|"delivers"| s1["Custom software for one client"]
  end
  subgraph Q ["Product-based"]
    o2["Business opportunity"] -->|"inspires"| d2["Software company"]
    d2 -->|"decides and builds"| f2["Product features"]
    f2 -->|"sold to"| c2["Many customers"]
  end`,
  },
  "se107-execution-models": {
    title: "Software execution models",
    source: L1,
    code: `flowchart TB
  subgraph SA ["Stand-alone"]
    a1["User's computer: UI, all functionality, user data"]
    a2["Vendor's servers: product updates only"]
    a2 -->|"updates"| a1
  end
  subgraph HY ["Hybrid"]
    b1["User's computer: UI, partial functionality, user data"]
    b2["Vendor's servers: extra functionality, backups, updates"]
    b1 <-->|"shares work with"| b2
  end
  subgraph SS ["Software as a service"]
    c1["User's computer: browser or app UI only"]
    c2["Vendor's servers: all functionality and user data"]
    c1 <-->|"accesses"| c2
  end`,
  },
  "se107-pm-interactions": {
    title: "Technical interactions of product managers",
    source: L1,
    code: `flowchart LR
  PM(["Product manager"])
  PM --- V["Product vision management"]
  PM --- R["Product roadmap"]
  PM --- S["User stories and scenarios"]
  PM --- B["Product backlog management"]
  PM --- A["Acceptance testing"]
  PM --- C["Customer testing"]
  PM --- U["User interface design"]`,
  },

  // Agile
  "se107-incremental": {
    title: "Incremental development",
    source: L2,
    code: `flowchart LR
  A["Choose features for the increment"] --> B["Refine feature descriptions"]
  B --> C["Implement and test"]
  C --> D["Integrate feature and test"]
  D --> E["Deliver system increment"]
  E -->|"feedback, next most important feature"| A`,
  },
  "se107-scrum-cycle": {
    title: "A Scrum sprint cycle",
    source: L2,
    code: `flowchart LR
  PB["Product backlog"] -->|"sprint planning picks items"| SB["Sprint backlog"]
  SB -->|"2 to 4 week timebox, daily scrums"| EX["Sprint execution"]
  EX -->|"produces"| INC["Potentially shippable increment"]
  INC -->|"checked at"| RV["Sprint review"]
  RV -->|"unfinished items and new ideas return to"| PB`,
  },
  "se107-pbi-states": {
    title: "Product backlog item states",
    source: L2,
    code: `flowchart LR
  A["Ready for consideration: tentative high-level idea"] -->|"team agrees it is important"| B["Ready for refinement: clear but needs work"]
  B -->|"detailed enough to estimate, dependencies known"| C["Ready for implementation"]`,
  },

  // Features, scenarios and stories
  "se107-personas-to-features": {
    title: "From personas to features",
    source: L3,
    code: `flowchart LR
  P["Personas: a way of representing users"] -->|"inspire"| S["Scenarios: narratives of a user interacting with the product"]
  S -->|"inspire"| U["User stories: something needed or wanted by users"]
  U -->|"define"| F["Features: fragments of product functionality"]
  S -->|"define"| F`,
  },
  "se107-feature-description": {
    title: "Input, activation, action, output feature template",
    source: L3,
    code: `flowchart LR
  I["Input: from the user and other sources"] --> A["Action: how the input data is processed"]
  T["Activation: how the user activates the feature"] --> A
  A --> O["Output: to the user and the system"]`,
  },

  // Architecture
  "se107-web-layers": {
    title: "Generic layered architecture for a web-based application",
    source: L4,
    code: `flowchart TB
  L1["Browser-based or mobile user interface"] -->|"uses"| L2["Authentication and user interaction management"]
  L2 -->|"uses"| L3["Application-specific functionality"]
  L3 -->|"uses"| L4["Basic shared services"]
  L4 -->|"uses"| L5["Transaction and database management"]`,
  },
  "se107-mvc": {
    title: "The model-view-controller pattern",
    source: L4,
    code: `flowchart TB
  subgraph CL ["Client"]
    B["Browser"] -->|"user inputs"| C["Controller"]
    V["View"] -->|"page to display"| B
    V -->|"user changes"| C
  end
  subgraph SV ["Server"]
    M["Model"]
  end
  C -->|"view update request"| M
  M -->|"change notification"| V
  V -->|"view refresh request"| M`,
  },
  "se107-multitier-vs-soa": {
    title: "Multi-tier client-server versus service-oriented",
    source: L4,
    code: `flowchart LR
  subgraph MT ["Multi-tier client-server"]
    c1["Clients"] <--> w1["Web server"] <--> a1["Application server"] <--> d1["Database server"]
  end
  subgraph SO ["Service-oriented"]
    c2["Clients"] <--> w2["Web server"] <--> g2["Service gateway"]
    g2 <--> s1["Service 1"]
    g2 <--> s2["Service 2"]
    g2 <--> s3["Service n"]
  end`,
  },

  // Quality management
  "se107-process-quality": {
    title: "Process-based quality",
    source: L5,
    code: `flowchart LR
  D["Define process"] --> P["Develop product"]
  P --> A["Assess product quality"]
  A --> Q{"Quality OK?"}
  Q -->|"yes"| S["Standardize process"]
  Q -->|"no"| I["Improve process"]
  I --> P`,
  },
  "se107-review-process": {
    title: "The software review process",
    source: L5,
    code: `flowchart LR
  subgraph PRE ["Pre-review activities"]
    PL["Planning"]
    GP["Group preparation"]
    IP["Individual preparation"]
    PL --> IP
    GP --> IP
  end
  IP --> RM["Review meeting: author walks through the work"]
  subgraph POST ["Post-review activities"]
    EC["Error correction"]
    IM["Improvement"]
    FC["Follow-up checks"]
    EC --> FC
    IM --> FC
  end
  RM --> EC
  RM --> IM`,
  },
  "se107-measurement-process": {
    title: "The process of product measurement",
    source: L5,
    code: `flowchart LR
  A["Choose measurements to be made"] --> B["Select components to be assessed"]
  B --> C["Measure component characteristics"]
  C --> D["Identify anomalous measurements"]
  D --> E["Analyze anomalous components"]`,
  },

  // Evolution
  "se107-evolution-cycle": {
    title: "A continuous evolution cycle",
    source: L6,
    code: `flowchart LR
  M["Monitor: use, defects, feedback"] --> A["Assess: current state, new requirements"]
  A --> P["Plan: select and prioritize changes"]
  P --> X["Modify: maintenance or re-engineering"]
  X --> V["Validate: test and confirm client needs"]
  V -->|"feedback informs the next cycle"| M`,
  },
  "se107-forward-reverse": {
    title: "Forward engineering versus reverse engineering",
    source: L6,
    code: `flowchart LR
  subgraph F ["Forward engineering"]
    f1["Requirements and design"] -->|"toward a working system"| f2["Implementation"]
  end
  subgraph R ["Reverse engineering"]
    r1["Existing implementation"] -->|"toward higher-level understanding"| r2["Recovered design and models, like an ERD"]
  end`,
  },
};
