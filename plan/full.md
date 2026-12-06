# Proof of Concept Plan

## Project Title

**An Incomplete-Record-Aware Product Recall Impact Assessment and Containment Decision Support System**

## 1. Purpose of the PoC

The Proof of Concept will be a **non-functional interactive UI prototype** that demonstrates how the proposed product recall decision-support solution could operate.

The prototype will focus on:

- how users would view product traceability records;
- how a recall incident would be entered;
- how affected and uncertain product batches would be presented;
- how incomplete traceability records would be highlighted;
- how the system would explain why a batch was classified in a certain way;
- how users would review recommended containment or verification actions.

The PoC does **not** need to perform actual calculations, database queries, record matching, or automated risk assessment.

All displayed results may be predetermined mock data.

---

# 2. Main Concept to Demonstrate

The main idea of the prototype is:

**A missing record should not automatically mean that a product is unaffected.**

The proposed solution distinguishes between:

### Confirmed Affected

There is sufficient recorded evidence connecting a recalled ingredient or lot to a production batch.

### Potentially Affected

Available records are incomplete, inconsistent, or insufficient to safely exclude the batch.

### Not Matched

Available records do not show a documented connection to the recall.

The interface should make clear that:

**Not Matched does not mean certified safe.**

The prototype is therefore not simply showing inventory information. Its main purpose is to demonstrate how incomplete traceability data can be made visible during a recall assessment.

---

# 3. Prototype Type

Recommended platform:

**Figma**

Alternative tools may include Adobe XD, Penpot, Framer, Canva interactive prototypes, or a simple static HTML interface.

Figma is recommended because the prototype only requires:

- screen design;
- buttons;
- overlays;
- navigation;
- clickable cards;
- tabs;
- dropdown simulations;
- modal windows;
- predetermined screen states.

No coding is required.

---

# 4. Prototype Scope

The prototype should contain approximately:

**6 main screens**

with approximately:

**8–10 total Figma frames**

because some screens will need alternate states.

The prototype does not need:

- Login
- Registration
- User account management
- Password recovery
- Real authentication
- Real database
- Backend
- APIs
- Working search
- Actual filters
- Actual decision rules
- Actual recall calculations
- Live supplier data
- Real inventory updates
- Real notifications
- Real report generation
- Real file uploads
- Actual audit logging
- Mobile version

The PoC should concentrate only on the functionality directly related to the research concept.

---

# 5. Proposed Prototype Structure

## Screen 1 — Dashboard

### Purpose

Provide an immediate overview of the simulated recall situation.

This is the starting screen of the prototype.

### Header

Display:

**Product Recall Decision Support**

Optional subtitle:

**Traceability and Recall Assessment**

Navigation:

- Dashboard
- Traceability Records
- Recall Assessments
- Containment Worklist

No user profile section is necessary.

### Summary Cards

Use four cards:

**Active Recalls**  
1

**Confirmed Affected**  
3 batches

**Potentially Affected**  
2 batches

**Incomplete Records**  
4 records

These numbers are only demonstration values.

### Active Recall Panel

Example:

**Recall RC-2027-001**

Affected ingredient:

**Wheat Flour**

Affected lot:

**FL-025**

Reason:

**Supplier-issued product recall**

Status:

**Assessment in Progress**

Button:

**View Assessment**

### Recent Assessments Table

| Recall | Item | Date | Status |
|---|---|---|---|
| RC-2027-001 | Wheat Flour — FL-025 | Apr. 14, 2027 | In Review |
| RC-2027-002 | Milk Powder — MP-008 | Apr. 08, 2027 | Completed |

Only the first recall needs to be clickable.

### Important Prototype Interaction

Clicking:

**View Assessment**

opens the Assessment Results screen.

Clicking:

**New Recall Assessment**

opens the Create Recall Assessment screen.

---

# 6. Screen 2 — Traceability Records

## Purpose

Demonstrate the types of records that would be used in recall assessment.

The page should not resemble a complete ERP system.

It only needs enough records to communicate traceability.

### Tabs

Use:

**Ingredient Lots**

**Production Batches**

**Products**

**Distribution Records**

The default tab may be:

**Production Batches**

### Example Table

| Batch ID | Product | Production Date | Ingredient Records | Distribution |
|---|---|---|---|---|
| B-104 | Bread Mix 500g | Apr. 04 | Complete | Complete |
| B-107 | Bread Mix 500g | Apr. 06 | Incomplete | Complete |
| B-112 | Pancake Mix 250g | Apr. 09 | Complete | Complete |
| B-114 | Cookie Mix 400g | Apr. 10 | Incomplete | Missing |

### Status Indicators

Use clear visual labels:

**Complete**

**Incomplete**

**Missing**

### Available Actions

Each row can have:

**View Traceability**

Only one or two rows actually need clickable prototype links.

For example:

B-107 → View Traceability

opens the Evidence / Traceability Details screen.

---

# 7. Screen 3 — Create Recall Assessment

## Purpose

Demonstrate how a user would start a recall investigation.

Nothing needs to actually save.

The form only needs to look realistic.

### Form Fields

**Recall Reference**

RC-2027-001

**Recall Type**

Ingredient Recall

**Affected Ingredient**

Wheat Flour

**Affected Lot Number**

FL-025

**Supplier**

Supplier A

**Recall Date**

April 14, 2027

**Reason**

Supplier notified the company that ingredient lot FL-025 is subject to recall.

**Notes**

Optional textarea.

### Main Button

**Run Recall Assessment**

This button does not calculate anything.

It simply links to the predetermined Assessment Results screen.

### Optional Secondary Button

**Cancel**

Returns to Dashboard.

### Prototype State

You may create two frames:

**Frame A — Blank form**

**Frame B — Completed form**

But this is optional.

To save time, the form can already contain the sample values.

---

# 8. Screen 4 — Assessment Results

## Purpose

This is the most important screen of the entire PoC.

It demonstrates the main research concept.

### Page Header

**Recall Assessment**

Recall:

**RC-2027-001**

Affected Lot:

**Wheat Flour — FL-025**

Assessment Status:

**Needs Review**

### Summary

Display three result cards:

**Confirmed Affected**

3 batches

**Potentially Affected**

2 batches

**Not Matched**

5 batches

### Important Information Banner

Display a visible notice:

**Assessment Notice**

Classification is based on available traceability records. A “Not Matched” result indicates that no documented connection was identified and does not independently certify product safety.

This helps communicate the proposal's conservative decision approach.

---

# 9. Assessment Results Table

Example:

| Batch | Product | Classification | Reason | Recommended Action |
|---|---|---|---|---|
| B-104 | Bread Mix 500g | Confirmed Affected | FL-025 recorded in batch | Hold |
| B-105 | Cookie Mix 400g | Confirmed Affected | FL-025 recorded in batch | Hold |
| B-106 | Bread Mix 500g | Confirmed Affected | FL-025 recorded in batch | Hold |
| B-107 | Bread Mix 500g | Potentially Affected | Ingredient lot missing | Verify |
| B-114 | Cookie Mix 400g | Potentially Affected | Incomplete production record | Review |
| B-112 | Pancake Mix 250g | Not Matched | Different ingredient lot documented | No Match |

### Buttons

Each row should contain:

**View Evidence**

The prototype only needs B-107 to be clickable.

Clicking B-107 opens the detailed evidence screen.

---

# 10. Filter Simulation

At the top of the table, include:

**All**

**Confirmed Affected**

**Potentially Affected**

**Not Matched**

These do not need real filtering.

If desired, create one additional frame where:

**Potentially Affected**

appears selected and only B-107 and B-114 are displayed.

This makes the prototype appear more interactive without implementing actual functionality.

---

# 11. Screen 5 — Evidence and Traceability Details

## Purpose

Demonstrate why the proposed system is considered “incomplete-record-aware.”

This screen should visually explain the classification.

Use:

**Batch B-107**

Product:

**Bread Mix 500g**

Classification:

**Potentially Affected**

Recommended Action:

**Verify before release**

---

# 12. Traceability Visualization

Display the traceability chain visually.

Example:

**Supplier A**

↓

**Wheat Flour**

↓

**Ingredient Lot**

**Record Missing**

↓

**Production Batch B-107**

↓

**Bread Mix 500g**

↓

**Distribution D-021**

The missing ingredient lot should be visually emphasized.

Example:

**⚠ Ingredient Lot Record Missing**

The prototype should immediately communicate:

“We know this batch exists, but one important connection is missing.”

---

# 13. Evidence Panel

Create two sections.

## Available Evidence

- Production batch B-107 exists.
- Wheat flour was used as an ingredient.
- Batch was produced during the relevant production period.
- Distribution record D-021 exists.

## Missing or Unresolved Evidence

- Ingredient lot number is unavailable.
- The available record cannot confirm whether FL-025 was used.

---

# 14. Classification Explanation

Display:

**Why was this classified as Potentially Affected?**

Suggested explanation:

The ingredient lot used in production batch B-107 is not recorded. Because the available records cannot confirm whether the recalled lot FL-025 was used, the batch cannot be excluded from the recall assessment.

### Recommended Action

**Verify production records**

Optional secondary recommendation:

**Temporarily hold batch pending verification**

Again, nothing actually happens when the recommendation is generated.

It is simply presented as an intended system output.

---

# 15. Action Buttons

Include:

**Add to Containment Worklist**

**Back to Results**

The first button opens the Containment Worklist.

---

# 16. Screen 6 — Containment and Verification Worklist

## Purpose

Demonstrate what happens after the assessment identifies products requiring action.

This is not supposed to execute real inventory holds.

It only represents the recommended workflow.

### Summary

**Items Requiring Action**

5

### Table

| Batch | Classification | Recommended Action | Reason | Review Status |
|---|---|---|---|---|
| B-104 | Confirmed Affected | Hold | Direct FL-025 connection | Pending |
| B-105 | Confirmed Affected | Hold | Direct FL-025 connection | Pending |
| B-106 | Confirmed Affected | Hold | Direct FL-025 connection | Pending |
| B-107 | Potentially Affected | Verify | Ingredient lot missing | Needs Verification |
| B-114 | Potentially Affected | Review | Production record incomplete | Needs Review |

### Available Mock Actions

**Review**

**Verify**

**Mark Reviewed**

Nothing needs to update dynamically.

If you want one extra interaction, create another frame where B-107 changes from:

**Needs Verification**

to:

**Reviewed**

This would visually demonstrate the intended workflow.

---

# 17. Recommended Total Figma Frames

A strong PoC can be completed with approximately nine frames.

| Frame | Content |
|---|---|
| 1 | Dashboard |
| 2 | Traceability Records |
| 3 | Recall Assessment Form |
| 4 | Assessment Results — All |
| 5 | Assessment Results — Potentially Affected Filter |
| 6 | B-107 Evidence Details |
| 7 | B-104 Evidence Details |
| 8 | Containment Worklist |
| 9 | Containment Worklist — Reviewed State |

Frames 5, 7, and 9 are optional.

Therefore:

**Minimum:** 6 frames

**Recommended:** 8–9 frames

Do not build dozens of screens.

---

# 18. Main Clickable User Flow

The primary demonstration should follow one continuous path:

**Dashboard**

↓

**New Recall Assessment**

↓

**Recall Form — FL-025**

↓

**Run Assessment**

↓

**Assessment Results**

↓

**Potentially Affected — B-107**

↓

**View Evidence**

↓

**Missing Ingredient Lot Identified**

↓

**Add to Containment Worklist**

↓

**Containment Worklist**

This should be the main PoC scenario used during presentation.

---

# 19. Secondary Clickable Flow

A shorter secondary flow can demonstrate a confirmed match.

**Assessment Results**

↓

**B-104 — Confirmed Affected**

↓

**View Evidence**

↓

Traceability:

**Supplier A → Wheat Flour → FL-025 → B-104 → Bread Mix 500g → Distribution D-018**

↓

**Recommended Action: Hold**

This allows the evaluator to compare:

**complete evidence**

versus

**incomplete evidence**

which is the main conceptual distinction of the project.

---

# 20. Mock Dataset

Keep the dataset intentionally small.

## Suppliers

- Supplier A
- Supplier B
- Supplier C

## Ingredients

- Wheat Flour
- Sugar
- Milk Powder
- Vegetable Oil
- Cocoa Powder

## Ingredient Lots

- FL-025 — recalled
- FL-026
- SG-014
- MP-008
- VO-011
- CP-005

## Products

- Bread Mix 500g
- Pancake Mix 250g
- Cookie Mix 400g

## Production Batches

- B-104
- B-105
- B-106
- B-107
- B-112
- B-114

## Distribution Records

- D-018
- D-019
- D-020
- D-021
- D-022

Do not create hundreds of records just to make the interface look realistic.

The evaluator only needs enough information to understand the concept.

---

# 21. Core Example Cases

The prototype should contain three clearly different cases.

## Case A — Confirmed Affected

**Batch:** B-104

Traceability:

Supplier A  
→ Wheat Flour  
→ FL-025  
→ B-104  
→ Bread Mix 500g

Classification:

**Confirmed Affected**

Reason:

A documented traceability path connects recalled ingredient lot FL-025 to production batch B-104.

Recommended Action:

**Hold**

---

## Case B — Potentially Affected

**Batch:** B-107

Traceability:

Supplier A  
→ Wheat Flour  
→ **Lot Record Missing**  
→ B-107  
→ Bread Mix 500g

Classification:

**Potentially Affected**

Reason:

The ingredient lot used in B-107 is unavailable, preventing the batch from being excluded.

Recommended Action:

**Verify / Hold Pending Review**

---

## Case C — Not Matched

**Batch:** B-112

Traceability:

Supplier B  
→ Wheat Flour  
→ FL-026  
→ B-112  
→ Pancake Mix 250g

Classification:

**Not Matched**

Reason:

Available records identify another ingredient lot rather than FL-025.

Recommended Action:

**No recall match identified from available records**

Include the warning:

**Not Matched does not independently certify safety.**

---

# 22. Navigation Structure

Use a very simple sidebar.

### Dashboard

Overview of recall activity.

### Traceability Records

Ingredient, batch, product, and distribution information.

### Recall Assessments

Create and view recall assessments.

### Containment Worklist

Review batches that require action.

Nothing else is required.

Avoid adding:

- Settings
- Profile
- Help center
- Billing
- User management
- Analytics
- Messages
- Supplier portal
- Customer portal
- Notifications center

They are outside the PoC's research purpose.

---

# 23. Dashboard Design

The dashboard should communicate the situation within a few seconds.

Recommended layout:

### Top Row

Project/application name and **New Recall Assessment** button.

### Second Row

Four KPI cards.

- Active Recalls
- Confirmed Affected
- Potentially Affected
- Incomplete Records

### Third Row

Large Active Recall card.

### Bottom

Recent Assessment table.

Avoid charts unless they add something useful.

A pie chart or bar chart is unnecessary for the concept.

---

# 24. Color and Status System

Use a restrained interface.

Suggested meaning:

**Red**

Confirmed Affected / Hold

**Amber or Orange**

Potentially Affected / Needs Verification

**Neutral Gray**

Not Matched

**Blue**

General information / navigation

**Green**

Reviewed / Resolved

The actual visual theme can differ, but the classifications should remain easy to distinguish.

---

# 25. Component Library to Create First

Before designing all screens, create reusable Figma components for:

- Sidebar item
- Top navigation/header
- KPI card
- Table row
- Status badge
- Primary button
- Secondary button
- Text field
- Dropdown
- Warning banner
- Information card
- Modal
- Traceability node
- Traceability connector
- Action badge

This will make all screens visually consistent.

---

# 26. Prototype Interactions

Only prototype interactions that contribute to the demonstration.

Recommended clickable interactions:

| Component | Action |
|---|---|
| New Recall Assessment | Opens recall form |
| Run Assessment | Opens predetermined assessment results |
| Confirmed/Potential/Not Matched tabs | Switches between mock result frames |
| View Evidence | Opens evidence details |
| Back | Returns to results |
| Add to Worklist | Opens containment worklist |
| View Traceability | Opens traceability details |
| Mark Reviewed | Opens reviewed-state frame |

No other controls need to work.

---

# 27. Simulated Functionalities to Demonstrate

Although they are not implemented, the prototype should communicate that the proposed system is intended to support:

### Traceability Record Viewing

Viewing relationships between:

supplier → ingredient lot → production batch → product → distribution

### Recall Incident Recording

Entering the item and lot involved in the recall.

### Recall Impact Assessment

Displaying batches classified as:

- Confirmed Affected
- Potentially Affected
- Not Matched

### Missing Record Identification

Showing which traceability information is missing.

### Evidence-Based Explanation

Showing the recorded information behind the assessment result.

### Containment Recommendation

Displaying intended actions such as:

- Hold
- Verify
- Review

### Human Review

Making clear that recommendations remain subject to human review.

---

# 28. What Should Not Be Claimed

Because the prototype is not functional, avoid wording such as:

- “The system automatically detects…”
- “The system successfully calculates…”
- “The algorithm accurately identifies…”
- “The PoC reduced recall time by…”
- “The system prevents unsafe products…”
- “The prototype has proven that…”

Instead use:

- “The proposed functionality would…”
- “The interface demonstrates…”
- “The prototype represents…”
- “The intended assessment output is…”
- “The PoC illustrates how incomplete records could be presented…”
- “The proposed solution is designed to…”

This keeps the presentation accurate.

---

# 29. Design Development Order

Build the PoC in this order.

### Phase 1 — Structure

Finalize:

- navigation;
- screen list;
- user flow;
- mock recall scenario.

### Phase 2 — Low-Fidelity Wireframes

Create simple grayscale layouts for:

- Dashboard
- Traceability
- Recall Form
- Assessment Results
- Evidence Details
- Worklist

Do not spend time styling yet.

### Phase 3 — Mock Data

Insert the FL-025 recall case and the B-104, B-107, and B-112 examples.

Ensure the same batch IDs and classifications are consistent on every screen.

### Phase 4 — High-Fidelity UI

Apply:

- typography;
- spacing;
- status colors;
- cards;
- tables;
- badges;
- icons.

### Phase 5 — Prototype Links

Create the main clickable flow.

### Phase 6 — Review

Verify that every screen clearly supports the research concept.

---

# 30. Suggested Work Schedule

Because the PoC is non-functional, it should not require the six-month implementation schedule described for a working research prototype.

A practical prototype schedule could be:

| Stage | Output |
|---|---|
| Day 1 | Final information architecture and user flow |
| Day 2 | Wireframes |
| Day 3 | Dashboard, Records, Recall Form |
| Day 4 | Assessment Results and Evidence screens |
| Day 5 | Containment Worklist and alternate states |
| Day 6 | Figma interactions and visual consistency |
| Day 7 | Final review and presentation preparation |

The exact duration can be shortened depending on the submission deadline.

---

# 31. PoC Completion Criteria

The prototype is complete when an evaluator can understand the entire proposed concept without the creator having to explain every element.

A successful PoC should allow the evaluator to see:

1. what information the proposed solution handles;
2. how a recall assessment begins;
3. what the three assessment categories mean;
4. how a confirmed connection looks;
5. how an incomplete traceability connection looks;
6. why an incomplete record produces a potentially affected result;
7. what evidence is shown to the user;
8. what containment or verification action is recommended;
9. that the user, not the prototype, remains responsible for reviewing the recommendation.

No actual processing is required.

---

# 32. Recommended Presentation Scenario

Use only one main recall incident for the demonstration.

### Scenario

Supplier A reports that:

**Wheat Flour Lot FL-025**

is subject to recall.

The user creates:

**Recall RC-2027-001**

The prototype displays:

**B-104 — Confirmed Affected**

because FL-025 is explicitly recorded.

It displays:

**B-107 — Potentially Affected**

because the ingredient lot field is missing.

It displays:

**B-112 — Not Matched**

because its complete records identify FL-026 instead.

The presenter then opens B-107 and shows the missing record.

The presenter adds B-107 to the verification worklist.

This single scenario demonstrates practically the entire research concept.

---

# 33. Suggested Defense Explanation

The PoC is intended to demonstrate the user interface and functional concept of the proposed recall decision-support solution. It does not perform actual recall computations or maintain a live database. Predetermined records are used to illustrate how complete, incomplete, and conflicting traceability information could be presented to users during a recall assessment.

The primary feature demonstrated by the PoC is its treatment of incomplete records. Instead of presenting an unavailable traceability connection as evidence that a product is unaffected, the interface identifies the missing information and presents the product as potentially affected for further verification.

The PoC also demonstrates how assessment results could be supported by visible evidence and linked to recommended containment or verification actions. The purpose is to establish the proposed workflow and interface before a functional implementation is developed.

---

# 34. Final Recommended Deliverable

The final submission should consist of:

**One Figma file**

containing:

- 6 core UI screens;
- approximately 8–9 total frames;
- one primary clickable recall scenario;
- one confirmed traceability example;
- one incomplete traceability example;
- one not-matched example;
- predetermined mock data;
- consistent status labels;
- clear evidence explanations;
- containment/verification worklist.

The ideal demonstration length should be short enough that the full concept can be shown in a few minutes.

The PoC should feel like a **preview of the proposed solution**, not an unfinished attempt at building the actual system.