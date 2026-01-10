#  EcoTrack  
### Supply Chain Transparency & Life Cycle Assessment Platform

EcoTrack is a **B2B2C platform** designed to bring **radical transparency** to the manufacturing industry.  
It tracks the **Life Cycle Assessment (LCA)** of products by aggregating the carbon footprint of every individual component into a final, consumer-facing **Eco-Score**.

---

##  Vision

Most sustainability claims today are opaque, unverifiable, or based on partial data.  
**EcoTrack solves this problem** by creating a verifiable, auditable **environmental paper trail** for every material used in a product.

Consumers can scan a product and instantly view its **entire environmental journey** — from raw materials to the retail shelf.

---

##  Key Features

###  Node-Link Visualization
- Interactive, dynamic supply-chain graph
- Displays the journey of a product from raw materials to final assembly
- Built using **D3.js** for real-time exploration

###  Verification Workflow
- Multi-step approval system for third-party auditors
- Validates sustainability and “green” claims
- Ensures data integrity and traceability

###  Sustainability Passports
- Automatically generated **PDF reports**
- Detailed breakdown of environmental impact
- Designed for stakeholders, regulators, and consumers

###  Recursive Carbon Aggregation
- Automated calculation of total **CO₂e**
- Traverses all levels of the supply chain
- Supports arbitrarily deep component hierarchies

---

##  Technical Challenge: Graph Data Modeling

A core engineering challenge is managing **deeply nested supply chains**.

Traditional relational queries struggle with unknown hierarchy depth.  
EcoTrack addresses this by modeling the supply chain as a **graph structure** using **PostgreSQL Recursive CTEs**.

This enables:
- Bottom-up footprint aggregation
- Efficient traversal of complex component trees
- Scalable lifecycle calculations

##  Why PostgreSQL (Not MySQL / XAMPP)

For EcoTrack, the choice of database is a **core architectural decision**, not a convenience choice.  
We use **PostgreSQL** instead of MySQL/XAMPP for the following critical reasons.

---

### 1️⃣ The “Graph Problem” (Supply Chains)

A supply chain is **not a flat list** — it is a **deep, hierarchical graph**.

Example: 
<b>iPhone → Battery → Lithium → Mine</b>

This structure can grow to **unknown depths**, making it difficult for traditional relational queries.

#### ✅ PostgreSQL Advantage: Recursive CTEs

PostgreSQL has a powerful feature called **Recursive Common Table Expressions (CTEs)**.  
This allows EcoTrack to:

- Traverse the entire supply chain hierarchy
- Aggregate carbon footprints bottom-up
- Execute the entire traversal in **one efficient query**

While newer versions of MySQL *do* support recursive queries, **PostgreSQL was designed for complex relational and graph-like data from day one**, and performs significantly better for these use cases.

---

### 2️⃣ Data Integrity (Audit & Verification Workflow)

EcoTrack includes a **Verification Workflow** where third-party auditors approve sustainability claims.

This requires **absolute data reliability**.

#### ✅ PostgreSQL Advantage: ACID Compliance by Default

PostgreSQL is **fully ACID-compliant**:
- **Atomicity**
- **Consistency**
- **Isolation**
- **Durability**

This means:

> If the system crashes or power is lost while an auditor is approving a claim, **the database will never end up in a corrupted or half-saved state**.

This level of strictness is essential when generating **official Sustainability Passports** and audit logs.

MySQL can be configured for similar guarantees, but PostgreSQL enforces them **by default**, making it safer for mission-critical ESG data.

---

### 3️⃣ Professional & Industry Standards (ESG Software)

In **Sustainability, ESG, and Enterprise analytics platforms**, PostgreSQL is widely regarded as the **industry standard**.

Using PostgreSQL:
- Aligns EcoTrack with real-world enterprise systems
- Makes the project portfolio **enterprise-ready**
- Demonstrates professional database design skills

In contrast, **XAMPP** is primarily used for:
- Learning PHP
- Simple local websites
- Lightweight demos

EcoTrack is designed as a **production-grade platform**
