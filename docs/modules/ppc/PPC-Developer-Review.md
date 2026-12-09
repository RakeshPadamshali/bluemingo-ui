# PPC — developer review of 08-Dec-2026: the ten points, one by one

The ten points the developers raised on 08-Dec-2026, answered one at a time. Every answer follows the attribute model of the PPC data model, section 35, which holds attributes the way the production-confirmation application and the Quality module do. Each answer says which tables hold the data, what fills them and what is still open.

**Design status (09-Dec-2026):** the items that need no decision are written into the PPC data model, section 36; what still waits on a decision or an answer is listed there, in 36.10.

| # | Point | Answer |
|---|---|---|
| 1 | Order attributes | [below](#1-order-attributes) |
| 2 | Monthly plan saving data | [below](#2-monthly-plan-saving-data) |
| 3 | Campaign plan attributes | [below](#3-campaign-plan-attributes) |
| 4 | Scheduling constraints — how rules are defined | [below](#4-scheduling-constraints--how-rules-are-defined) |
| 5 | Rolling sequence attributes | [below](#5-rolling-sequence-attributes) |
| 6 | Rolling sequence rules — definition and configuration | [below](#6-rolling-sequence-rules--definition-and-configuration) |
| 7 | Partial pieces in a rolling sequence — allocation | [below](#7-partial-pieces-in-a-rolling-sequence--allocation) |
| 8 | Casting indent attributes | [below](#8-casting-indent-attributes) |
| 9 | SMS batch arrival attributes (integration) | [below](#9-sms-batch-arrival-attributes-integration) |
| 10 | Inventory table with attributes | [below](#10-inventory-table-with-attributes) |

---

## 1. Order attributes

**Which table holds them:** two tables of the production-confirmation application. Each order line has one row in each:

| Table | Holds | Columns |
|---|---|---|
| `mes_order_attr_value` | value and dynamic attributes (text) | `va_1` … `va_256` |
| `mes_order_attr_range` | range attributes (minimum and maximum) | `ra_1_min` / `ra_1_max` … `ra_256_min` / `ra_256_max` |

- **Linked by:** `order_line_id` → `mes_order_line_items`. Attributes belong to the order line; the order header (`mes_orders`) has none.
- **Which column holds which attribute:** `mes_global_attributes.column_reference` says so. For example, Customer Size is `VA_18`, so its value is in `mes_order_attr_value.va_18`.
  - Only attributes flagged `use_for_order` are used on orders.
  - Allowed values are in `mes_attribute_possible_value`.
  - Code never writes a slot number down; it looks it up by attribute code.
- **How they are filled:** by the Order Data upload of the production-confirmation application, which has one column per active order attribute.
  - A re-upload deletes the line's two rows and writes them again.
  - "One row per line" is how the upload behaves; no unique key enforces it.
- **Not attributes:** the line's own columns, such as quantity, pending quantity, delivery date, SKU, material form, TDC no and routing.

**PPC's side (data model section 35):**
- PPC only reads these two tables; it never writes the order record itself.
- An attribute the order carries can be changed on the Order Book only through the per-line update asked of the production-confirmation application (PPC-R-36, off by default). Until then the Order Book's attribute panel is read-only.
- Attributes PPC works out itself, such as the rolling section, go in the side table's pair, `mes_order_line_ext_attr_value` / `_attr_range`. In the build that side table is still called `mes_ppc_order_line`.
- The order attributes PPC uses are set in `mes_ppc_object_attribute`, in the rows for ORDER_LINE: shown in the grid, part of a key, and so on. They are set by attribute id, so a code that changes cannot break the link.
- PPC's own planning fields, such as order category, tolerance and customer priority, also come from order attributes. The rule ORDER_ATTRIBUTE_MAP says which attribute fills which field (R-PPC-174).

**Open:**
- The first plant's rows have not been listed yet: which order attributes PPC uses (the ORDER_LINE rows) and the ORDER_ATTRIBUTE_MAP rows.
- The order length has no attribute PPC can read yet (build deviation BD-048). With section 35 it becomes an ORDER_LINE row as soon as the plant's length attribute is in the registry.

---

## 2. Monthly plan saving data

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_ppc_monthly_plan` | One row per **version** of a mill's month: plan code, month, mill, version number, status, approved by and when, remarks |
| `mes_ppc_monthly_plan_line` | One row per line of that version: planned tonnes, blocked period (from, to, reason), and either the basis value or one order line. The basis value is product type or family for one mill and input size for another. |
| `mes_ppc_monthly_plan_line_attr_value` / `_attr_range` (data model section 35) | The line's attributes. The basis value sits in the key columns. Extra attributes such as grade, shape, size and length narrow the line, and an empty one means "any". |

**How saving works:**
- Only a **DRAFT** can be edited. The planner creates it on screen or uploads a sheet; the upload returns each row as OK or REJECTED with the reason.
- **Approve** (PPC-HOD) sets the first version to APPROVED and a later one to AMENDED; every earlier version becomes SUPERSEDED.
- **Amend** copies the version in force into a new DRAFT, and a reason is required. The old version stays in force until the new one is approved.
- Every version is a full copy (header, lines and attributes); nothing is overwritten. "What changed against the previous version" comes from comparing two versions.
- Two lines may have the same basis value only if their attributes differ. The service checks this (BR-MPL-10).

**The mill:**
- A monthly plan belongs to one mill and one month.
- The mill is `mes_ppc_monthly_plan.mill_operation_id`, a required link to `mes_operations`. A mill is an operation row, such as BRM or BLM, and is never a fixed word in code.
- A unique key on (`mill_operation_id`, `plan_month`, `version_no`) allows one plan per mill, month and version. The plan code also names the mill, for example `MP-BRM-2026-10`.
- `mes_ppc_monthly_plan_line` has no mill column. A line belongs to its plan, and so to that plan's mill.
- The screen lists every operation that has a CAMPAIGN_BASIS row, the same list Campaign Planning uses. The upload sheet has a mill column, and each row goes to the plan of its own mill.
- The mill's own settings are in its CAMPAIGN_BASIS row (`mes_ppc_scheduling_constraint.unit_operation_id`): the basis, the period limits, and whether plan lines may name order lines. With section 35, the mill's key attributes are the `mes_ppc_object_attribute` rows for MONTHLY_PLAN_LINE that carry that `operation_id`.

**Versioning:**
- **Each mill's month has its own version series.** Versions belong to a mill and a month, not to the mill as a whole: each mill-and-month pair has its own plan code, and numbering starts again at v1 every month. Amending BRM's October plan creates BRM October v3 and leaves BLM and BRM November untouched.

| Plan code | Mill | Month | Versions |
|---|---|---|---|
| MP-BRM-2026-10 | BRM | Oct | v1 (superseded), v2 (in force) |
| MP-BLM-2026-10 | BLM | Oct | v1 (in force) |
| MP-BRM-2026-11 | BRM | Nov | v1 (draft) |

- **Statuses:**
  - DRAFT can be edited.
  - Approval makes the first version APPROVED and any later one AMENDED.
  - When a newer version is approved, the older one becomes SUPERSEDED.
  - At month end the plan becomes CLOSED.
- **One version in force:** the newest APPROVED or AMENDED version. A draft is never in force.
- **One open draft per plan code:** a discarded draft's number is not reused. Approving a version after v1 raises PPC_MONTHLY_PLAN_AMENDED.
- **Whole quantity:** a version states the whole month's quantity, not what is left, so v1 and v2 can be compared.
- **The rules are the same for every mill.** Only the content differs by mill: which attributes form the key, and whether plan lines may name order lines. The approver is PPC-HOD for every mill.

**Links to the other plans** (plan versions, the build team's data model section 32):
- `mes_ppc_campaign.monthly_plan_id` holds the exact plan version each campaign was built from.
- A new plan version never rewrites a campaign. The campaign shows "built from v1, v2 in force", and its owner either updates it or keeps it with a reason.
- An approved amendment opens a `mes_ppc_open_change` from the monthly plan, with one `_item` per affected campaign.
- `mes_ppc_plan_baseline` / `_item` are named snapshots of document versions.
- Reports show the original target (the first approved version) beside the latest one; versions are never added together.

**What section 35 changes:**
- `product_type_id`, `family_id` and `input_section` leave the line, and the basis value moves into the key columns.
- The build's narrow `mes_ppc_monthly_plan_line_attr` is replaced by the pair of attribute tables.
- `order_line_id` stays as a plain link.
- The open question of planning one mill by product type or by family (Q-MPL-02) becomes that mill's choice of key attribute.

**Gaps:**
1. **A mill must be an operation.** Campaigns and rolling schedules are keyed the same way, on `mill_operation_id`. Some plants run their mills as equipment under one rolling operation, and the production-confirmation application supports that layout: an operation can be set to suggest a rolling mill per row. Such a plant cannot plan per mill, because there is no equipment column. Proposed: an optional mill equipment link (`mill_equipment_id` → `mes_equipments`) on the monthly plan, campaign and rolling schedule. Not yet decided.
2. **The mill list depends on a constraint row.** An operation shows up as a mill as soon as it has a CAMPAIGN_BASIS row; a stand-in test operation once appeared in the list this way.

**Other open points:**
- The build's order-line option (R2.3), its narrowing attributes (R2.2) and the build team's section 32 (plan versions) are now in our copy of the data model (sections 32 and 36.1).
- The per-mill switch for order-line plan lines (`allow_order_lines`) is stored inside the CAMPAIGN_BASIS constraint row. That is a setting stored in the constraints table (see point 4).
- **Q-MPL-06:** does a month close automatically at month end, or does a user close it? Still unanswered.
- **Approval not enforced:** approver roles are recorded but not checked (BD-006).

---

## 3. Campaign plan attributes

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_ppc_campaign` | One row per **version** of a campaign: campaign code, version number, mill, period from and to, status, planned tonnes, tonnes bound for ABGM, planning basis with its reason, drift count, who finalised it and when, release time, remarks, and the monthly plan version it was built from (`monthly_plan_id`) |
| `mes_ppc_campaign_attr_value` / `_attr_range` (data model section 35) | The campaign's **key**: its basis value, such as a product type for one mill or an input size for another |
| `mes_ppc_campaign_order` | One row per order line in the campaign: planned quantity, balance when planned, work-in-progress cover (total and per source), net quantity to cast, slot score, priority rank, four check results, included, dropped or forced in (with who and why), rolled length (a link to the length master), drift status (the order changed after the figures were worked out) with reason and time |
| `mes_ppc_campaign_day` | One row per day of the period: planned tonnes, priority note, number of section changes |
| `mes_ppc_feasibility_result` | One row per campaign order and constraint: PASS, WARN, BLOCK or EXEMPT, measured value and limit, message, who overrode it and why. The same table holds the checks of rolling blocks, casting indent lines, and ABGM and downstream lines. |
| `mes_ppc_campaign_review` | The review rounds between PPC and the mills: round, from role, to role, proposal, decision, comment, who acted and when. The rolling schedule's rounds are in the same table. |

- **Unique keys:** campaign code and version; campaign and order line; campaign and day.
- **Statuses:** DRAFT, UNDER_REVIEW, FINALISED, RELEASED, CLOSED, CANCELLED, SUPERSEDED.

**Where the attributes are:**
- The campaign carries only its key, in its attribute pair. Which attributes form the key is set per mill: the CAMPAIGN rows of `mes_ppc_object_attribute` marked `is_key`.
- The material attributes (grade, size, shape and so on) are **not copied** into the campaign or its order rows. They are read from each campaign order's order line, as the ORDER_LINE rows of the set name them (point 1), so they cannot fall out of step with the order.
- Quantities, scores, check results and dates are planning results, so they stay columns.

**The mill:** `mes_ppc_campaign.mill_operation_id`, a required link to `mes_operations`, as for the monthly plan. A campaign belongs to one mill.

**Versioning** (build deviation D-1, following BR-CMP-19; the build team's versioning design, section 4):
- Each campaign code has its own version series, and a campaign belongs to one mill, so versions are per campaign and per mill, as for the monthly plan.
- **New version:** only to change orders, quantities, period or planning basis once the campaign is FINALISED or RELEASED.
- **No new version:** draft edits, review rounds, a changed order balance (the drift warning), or a monthly plan amendment that the campaign still fits or that PPC accepts with a reason.
- v1 stays in force while v2 goes through DRAFT, the mills' agreement, FINALISED and RELEASED; then v1 becomes SUPERSEDED.
- Each version states the whole quantity. Steel already rolled is deducted before working out what to cast.
- While v2 is open, other campaigns see the higher of v1's and v2's quantity for each order line, so neither outcome can over-commit it.
- Each version keeps the monthly plan version in force when it was created (`monthly_plan_id`). A later plan amendment does not change it.

**What section 35 changes:**
- The `campaign_basis` word, `product_type_id` and `input_section` leave the campaign; its key goes into the pair (R-PPC-186).
- The mill's CAMPAIGN_BASIS constraint row keeps the period limits (2 to 15 days). The basis word and the master its values come from (`values_from`) give way to the key attributes and their possible values.

**Gaps:**
1. **Checks built into columns.** `campaign_order` has one yes/no column per check: `seq_moq_ok`, `section_load_ok`, `family_load_ok`, `abgm_capacity_ok`. Two name an attribute (section, family) and one names a unit (ABGM); so does the campaign's `abgm_bound_t`. `mes_ppc_feasibility_result` already holds every check as rows, and the build notes that a fifth check would go there. Proposed: drop the four columns and read the result rows, one per active constraint, with a capacity check for each downstream unit the orders pass through.
2. **Section changes built into a column.** `campaign_day.section_changes` counts changes of the rolling section. Proposed: count changes of the mill's key attribute, whatever the mill uses, as the rolling block's change flags compare key slots (R-PPC-186). The constraint behind it, the maximum section changes per day, belongs to point 4.
3. **A mill must be an operation:** the same gap as in point 2.
4. **Planning basis named after the ERP.** Its values are SAP and FP (the planner's reference plan). Section 24 renamed SAP_SALES to ERP_SALES and SAP_AMEND to ERP_AMEND but did not cover this value. Proposed: ORDER_BOOK, since basis SAP means the lines come from the order book (R-PPC-99). The screen label can still read "SAP", because labels are data.

**Other open points:**
- Campaign versions as built (build deviation D-1: unique on campaign code and version, with SUPERSEDED), the drift columns (D-2) and the monthly plan link (section 32) are now in our copy of the data model (sections 32 and 36.2). The build team's copy still lacks D-1 and D-2.
- The build also keeps the monthly plan's order-line switch (`allow_order_lines`) in the CAMPAIGN_BASIS row, while section 35 says that row keeps only the period limits. To be settled in point 4.

---

## 4. Scheduling constraints — how rules are defined

**Where a rule lives:** one table, `mes_ppc_scheduling_constraint`. Each row is one rule for one unit (an operation), and can be narrowed to one piece of equipment. An equipment row wins over the unit's row of the same type; the unit schedule already reads them this way.

| Column | Holds |
|---|---|
| `constraint_code` | Unique code, such as BRM_SECTION_LOAD |
| `unit_operation_id`, `equipment_id` | Where it applies |
| `constraint_type` | The kind of rule: MOQ_RULE, SECTION_LOAD, ABGM_CAPACITY and so on. The database has no fixed list |
| `sense` | MINIMUM or MAXIMUM |
| `param_num`, `param_text`, `param_json` | The limit and any other parameters |
| `reference_rule_id` | A master row to take the limit from instead. Designed, but the build does not read it |
| `tolerance_pct` | A breach within this only warns |
| `enforcement` | WARN or BLOCK, for a breach beyond the tolerance |
| `exempt_json` | Order categories or sources the rule skips, such as the planner's orders |
| `override_action_code` | The action that may override a warning |
| `precedence`, `effective_from`, `effective_to` | Evaluation order and validity dates |

**Two kinds of row** (a database check allows only these two):
- **Limits** have a sense and an enforcement. They give PASS, WARN, BLOCK or EXEMPT.
- **Settings** have neither. They configure a feature:
  - the mill's campaign basis and period;
  - a caster's heat size;
  - the charging-pool mode;
  - the rolling block key.
- Other screens keep their policies in this table too: swapping, the shortage watch, and unit-schedule capacities and groups.

**How the build checks a limit:**
- The code knows each limit type by name and has a measure for it:
  - MOQ_RULE: tonnes per input section;
  - SECTION_LOAD: tonnes per rolling section (shape and size);
  - ABGM_CAPACITY: tonnes that need grinding, against the daily capacity times the campaign's days;
  - FAMILY_LOAD: not measured, because there is no grade family (build deviation BD-008).
- The breach is how far the measure falls short of a minimum or goes over a maximum, as a share of the limit:
  - no breach → PASS;
  - within the tolerance → WARN;
  - beyond it → the row's enforcement.
  - Example: a 120 t section load with 10 % tolerance passes at 120 t, warns at 110 t and blocks at 100 t.
- Each result is saved in `mes_ppc_feasibility_result`. A warning can be overridden with a reason.
- A type with no row, or no measure, is not checked, and the planner is told so.

**How users maintain the rules:**
- **Designed:** a Scheduling Constraints screen under Masters. Every change needs approval from a second PPC super-user (R-PPC-158). The screen also has a "which row applies?" check and an upload.
- **Built:** only the table and the checks. The screen is not built yet (task PPC-T-15), so the rows are set by configuration scripts and the plant cannot edit them.

**What section 35 changes (R-PPC-188):**
- Each rule gets a scope pair, `mes_ppc_scheduling_constraint_attr_value` / `_attr_range`. It says which material the rule applies to, for example only grade 316L or only sizes 20 to 40.
  - A rule can have several scope rows, matched the way routing is matched. An empty scope means all material.
  - Where several rules match, the most specific wins, then precedence.
- A parameter that names an attribute names it by id.

**Gaps:**
1. **Attribute words in the rule types and in the code.**
   - These types each name an attribute: SECTION_LOAD, FAMILY_LOAD, SECTION_CHANGE_MINUTES, MAX_SECTION_CHANGES_PER_DAY, GRADE_INTEGRITY_GAP, and the EXISTING_SIZE / NEW_SIZE lead times.
   - The code groups orders by fixed columns on the side row, but nothing in the build fills those columns (build deviation BD-077). So on real data, MOQ and section load have nothing to measure.
   - Section 35 does not cover this.
   - Proposed: a few generic types that take the attribute as a parameter:
     - minimum tonnes per value of an attribute (replacing MOQ_RULE, SECTION_LOAD and FAMILY_LOAD);
     - minutes per change, and maximum changes per day, of an attribute;
     - the gap needed when an attribute changes;
     - lead time for a new value of an attribute versus one already rolling.
2. **ABGM_CAPACITY names one unit.** Proposed: one capacity type for any unit, loaded by the orders that need that unit.
3. **One rule per type per mill.** The campaign check uses only the first row of each type, so a rule cannot differ by material. The scope in R-PPC-188 fixes this once it is built.
4. **Settings stored inside other rows.** The monthly plan's order-line switch sits in the JSON of the CAMPAIGN_BASIS row (points 2 and 3). The unit schedule's mixing rule keeps its enforcement in JSON. Proposed: one setting per row, each with its own type.

**Other open points:**
- **Q-OPEN-03** is still open: should limits live in this table or in a Master Data master (`reference_rule_id`)? The same question applies to the swap rules: the design keeps them in Master Data's swap-rule master, which does not exist yet, and the build keeps them as SWAP_RULE rows in this table.
- The `sense` column (build deviation BD-011) and the build's type list are now in our copy of the data model (section 36.3). The build team's copy still lacks `sense`.

---

## 5. Rolling sequence attributes

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_ppc_rolling_schedule` | One row per **revision** of a schedule: schedule code, revision number, campaign, mill and monthly plan version; product family, product form, schedule number and sequence template; plan date, shift and status; negotiation round, who proposed and who accepted, release time and revision reason; a snapshot of tonnes by size and grade |
| `mes_ppc_rolling_schedule_block` | One row per block, in rolling order: the key values (today `size` and `grade`), shape, PSN, input section and grinding; planned tonnes and billets; rolled length and cut length with their source, and any length bypass; charge condition; planned start, end, hours and output; retrieval notice; change flags (section change, grade-change gap, new size) and MOQ forced; execution state and charged tonnes |
| `mes_ppc_rolling_schedule_block_attr_value` / `_attr_range` (data model section 35) | The block's key and any other attributes the mill's ROLLING_BLOCK rows name |
| `mes_ppc_rolling_schedule_block_order` | The order lines in a block, with planned quantity |
| `mes_ppc_schedule_change_log` | Every change after acceptance: type, before and after, reason, approval |

- **Release records:** `mes_ppc_queue_link` holds the lots sent to the mill's queue. `mes_ppc_program_upload` holds the program sheet sent to the production-confirmation application.
- **Unique keys:** schedule code and revision; schedule and block sequence; block and order line.

**Where the attributes are today (build):**
- **The block key is set per mill.** The BLOCK_KEY constraint row's JSON names attribute codes; at the first plant these are SIZE and GRADE.
- **The key is stored by position.**
  - The first attribute goes in `size`, and its values must be numbers.
  - The second goes in `grade`.
  - A third attribute cannot be stored (build decision SCR-09 D-9).
- **Where values come from:** first the side row's fixed columns (size, shape, input section, grinding, PSN), then order attributes by code.
  - Nothing fills the side row's size, shape and input-section columns (build deviation BD-077). So a key on SIZE groups nothing on real data.
- **The block keeps its own copy of the key.** The block is what was agreed, so an amended order does not reshuffle the rolling order.

**Versioning (data model section 30):**
- After release, a schedule changes only through a revision:
  - started and finished blocks are locked;
  - the mills and PPC agree the revision again in rounds, and it is released;
  - the old version then becomes SUPERSEDED.
- There is one row per revision under the schedule code. `version_no` counts the negotiation rounds within that row.

**What section 35 changes:**
- The block gets a slot pair. Its key is the mill's ROLLING_BLOCK rows marked `is_key`: any number of attributes, of any type. The BLOCK_KEY rows go, and so does the two-attribute limit.
- `shape`, `size`, `grade` and `input_section` move from block columns into slots. Their values are copied slot to slot from the order line and its side pair. The PSN stays a column.
- The change flags stay, computed by comparing key slots with the previous block's.

**Gaps:**
1. **The schedule's family and product form are fixed columns.**
   - They link to two masters that PPC created itself (build deviation BD-067), and schedule numbers run per mill and family (BR-SEQ-08).
   - Section 35 does not cover the schedule.
   - Proposed: give the schedule its own key in the set and a slot pair, like the campaign. The two masters become the attributes' possible values.
2. **`grinding_required` is a fixed column** on the side row, the block and the casting indent line. It is worked out from the grinding rules, and section 35 does not list it. Proposed: make it a derived attribute in the side pair, like the rolling section.
3. **Attribute words in the change types and the pivot.**
   - Two change types name an attribute: SIZE_ADD and GRADE_CHANGE. The tonnes snapshot is fixed to size by grade.
   - Proposed: "key value added" and "key changed" as change types, and a snapshot grouped by the key attributes. The build's screen pivot already groups by the key.
4. **Rolling speed is matched on size only.** The build matches a block's size against one band on the platform's equipment-speed rows. With block slots, the match can use every speed attribute, the same way routing is matched.
5. **A mill code inside a value.** `cut_length_source` has the value BRM_CHARGE_LENGTH. Proposed: a neutral value, such as NEXT_MILL_CHARGE_LENGTH.
6. **A mill must be an operation:** the same gap as in point 2.

**Other open points:**
- Part of a lot's pieces in a block: see point 7.

---

## 6. Rolling sequence rules — definition and configuration

There are two kinds of rule:
- **Ordering rules** (sequence templates) propose the order of the blocks.
- **Mill rules** (constraint rows) say what makes a block, what a change costs and when to warn.

**Ordering rules — which tables hold them:**

| Table | Holds |
|---|---|
| `mes_ppc_sequence_template` | Code and name; the mill, and optionally one piece of equipment or one product family; a default flag (one default per mill); validity dates |
| `mes_ppc_sequence_template_rule` | The rules, in order: a sort key and a direction (ASC, DESC or LIST). For LIST, the values in the order wanted, such as a grade sequence |

**How a template works:**
- **Which template applies:** the equipment's template if there is one, otherwise the family's, otherwise the mill default (BR-STM-01). The screen says why it chose it.
- **How it orders blocks:**
  - The rules apply in order. Each rule only settles ties left by the rules before it.
  - A template with no rules leaves the blocks in their current order.
- **Sort keys today:** PPC's own order-line columns (SIZE, SHAPE, PSN, INPUT_SECTION, GRINDING, SLOT_SCORE, DELIVERY_DATE), then any order attribute by its code, such as GRADE.
  - A block takes the value from its own columns first, then from its order lines.
  - A key that nothing resolves sorts last. An upload with such a key is refused, and the message lists the keys that do work (BR-STM-06).
- **Who decides:** the template only proposes. The mills apply it when it is their turn and may re-arrange the result, and their order stands (BR-STM-02).

**How users configure it:**
- The Sequence Templates screen is built. It can:
  - add a template, which starts with one rule (size ascending), and add, edit, move or delete rules (never the last one);
  - make a template the default, or deactivate one that is not the default (schedules already ordered keep their order);
  - upload templates from a sheet;
  - show a live preview that uses the same code as the real ordering.
- A PPC super-user maintains it. Changes are audited but need no second approval, unlike the constraint rows (R-PPC-158).
- **Seeded:** one default template per mill, sorting by size ascending. The grade order is each plant's own choice, so it is not seeded.

**Mill rules — rows of `mes_ppc_scheduling_constraint`** (point 4):

| Type | Rule | First plant |
|---|---|---|
| BLOCK_KEY | What makes one block | size and grade |
| SECTION_CHANGE_MINUTES | Minutes lost for each change of the key's first attribute | 90 |
| GRADE_INTEGRITY_GAP | Warn when the key's second attribute changes but the first does not | WARN |
| RETRIEVAL_LEAD_HOURS | Notice needed to add a size: one row for a size already rolling, one for a new size | 6 h / 24 h |
| MOQ_RULE | Minimum tonnes for a block; below it an MOQ push is needed. The same row the campaign checks | 60 t |
| SHORTAGE_TOLERANCE_PCT, SHORTAGE_LEAD_HOURS | When a released block that is short raises an alert | 2 % / 12 h |
| BILLET_WEIGHT_T, MILL_CAPACITY_HOURS | The billet count, and the check of the schedule's span against the mill's hours | not set |
| MAX_SECTION_CHANGES_PER_DAY | How many section changes one day may carry | 4, but nothing checks it |

- Rolling speed comes from the platform's equipment-speed rows. PPC shows their unit and never converts it.
- A missing row means "not checked", never a default value, and the screen says so.
- These rows have no screen yet (point 4).

**What section 35 changes (R-PPC-187):**
- A template rule names its attribute by `attribute_id`. `sort_key` stays only for keys that are not attributes: PSN, SLOT_SCORE and DELIVERY_DATE.
- The attributes offered as sort keys are the mill's ROLLING_BLOCK rows in the set marked `sortable`.
- A range attribute sorts by its lower bound, then by its upper bound. A LIST holds the attribute's values in order, checked against its allowed values.
- The block key comes from the set rows (point 5).

**Gaps:**
1. **Changeover rules work by the key's position.**
   - A section change is a change of the key's first attribute. The grade gap is a change of its second while the first stays the same.
   - The engine already has the general form: when an attribute changes between neighbouring blocks, it costs time or raises a warning. But a constraint row cannot name the attribute.
   - Proposed: each changeover row names its attribute, its minutes or its warning, and the attributes that must stay the same for it to apply. These are the generic change types proposed in point 4.
2. **The daily limit on section changes is not checked.**
   - MAX_SECTION_CHANGES_PER_DAY is seeded, but no code reads it, and `campaign_day.section_changes` is never written.
   - Proposed: check it as "maximum changes per day of an attribute" (point 4).
3. **"Size" is written into the notice rows.**
   - The two lead times are told apart by the text EXISTING_SIZE or NEW_SIZE.
   - Proposed: "key value already rolling" and "new key value" (point 4).
4. **Templates are scoped by a family column.** That column links to a master PPC created itself (point 5). Proposed: scope templates by attributes, the way constraints are scoped (R-PPC-188), plus equipment. The most specific template wins.

**Other open points:**
- Our copy of the data model gave the template `family_id`, linked to `mes_product_family`; the build has `product_family_id`, linked to `mes_mst_product_family` (BD-067). Both give way to the template's attribute scope (data model section 36.5).
- **Q-SEQ-08:** PPC shows the speed rows' unit and never converts it. This stance still needs confirming.
- **Q-SEQ-09:** the billet weight and the mill's hours need rows from the plant. Until then the billet count and the span check are not worked out.

---

## 7. Partial pieces in a rolling sequence — allocation

**The question:** a lot can hold several pieces, and a block may need only some of them. That happens when the block's tonnes run out part-way through a lot, or when one order line is split across two blocks. Which pieces go to which block, and where is that recorded?

**What the production-confirmation application already supports:**

| Table | Allows |
|---|---|
| `mes_order_inventory` | One lot pegged to several order lines, each with its share (`allocated_qty`) |
| `mes_operation_program` (the rolling programme) | One row per demand and heat: the order's Demand UID, the heat, and the pieces and tonnes to roll (`rec_pcs`, `rec_wt_mt`). A further row for the same demand and heat is dropped as a duplicate. The one exception is a double-rolled demand's second pass, whose row is keyed by the cut lot |
| `mes_material_sequence` (the mill's queue) | For each lot: its position, its mill, and planned pieces and tonnes taken from the programme row |
| `mes_inventory_charges` | Charging part of a lot by pieces. The rest stays on the same lot and can be charged later |

- **One place per lot:** the queue holds one position per lot and operation. So within one release, a lot can be in only one block.

**What PPC does today (build):**
- Nothing records which lots, pieces and tonnes a block will take. Lots are only picked at release.
- The release takes every lot pegged to the block's order lines, whole, with no limit at the block's tonnes. Each programme row carries the lot's full pieces and weight.
- When an order line is in two blocks, or in two schedules of one campaign, the first block takes all of its lots. The second block's lots are reported as "already in this release under an earlier block".
- Only a revision that lowers a block's tonnes trims it, and then only by whole lots, until the block's tonnes are reached.
- `mes_ppc_queue_link` records whole lots, with no pieces or tonnes.

**What the design says:**
- The design says one programme row per pegged billet, and the build writes one row per lot. But the production-confirmation application's programme holds one row per demand and heat, and drops any further row for the same demand and heat as a duplicate.
- When several orders share one lot, their shares may not add up to more than the lot, and at charging each piece goes to one order line (BR-BAL-04).
- Swaps move whole lots. Swapping part of a lot is an open point (OPEN-PPC-16). The build lets a swap line take part of a lot but refuses to post it (BD-055).
- Nothing covers part of a lot in a block. Section 35 leaves it open.

**Proposed:**
1. **A planned list of lots per block.** A new table, `mes_ppc_rolling_schedule_block_lot`, with one row per block and lot:
   - the order line, planned pieces and planned tonnes;
   - how the row was chosen (AUTO or MANUAL) and its status (PLANNED, RELEASED, CHARGED or DROPPED);
   - the lot as `inventory_id`, with no foreign key, because lots are hard-deleted.
2. **How PPC fills it**, whenever a block's tonnes are set or changed:
   - only lots pegged to the block's order lines, up to each line's share of the lot and the line's tonnes in the block;
   - cleared lots first; lots under inspection are shown but not released;
   - whole lots first, oldest heat first;
   - the last lot may be split by whole pieces to reach the block's tonnes. A piece weighs the lot's tonnes ÷ its pieces, the rule the confirmation already uses (R-PPC-162).
   - The rest of a split lot stays on the same lot and order line, and is offered to the next block of that line.
   - The planner can change the list by hand, under the same checks.
3. **The release follows the list.** The programme gets one row per demand and heat, with the pieces and tonnes planned from that heat, and each lot takes its block's position in the queue. `mes_ppc_queue_link` also records each lot's pieces and tonnes released.
4. **The rest of a split lot.** A lot has only one place in the queue, so its remaining pieces can join the next block only after the first part is charged. PPC then moves the lot to that block's position at the next release or revision.

**To decide:**
- **May a lot be split across blocks?** If not, a setting row per mill would allow whole lots only, and each block would be rounded to whole lots.
- **Planned pieces in the queue:** each lot in the queue shows the pieces and tonnes of the programme row for its demand and heat, and a second row for that demand and heat is dropped. So the queue's figures are the demand's from that heat, not the lot's or the block's. Charging itself works from the pieces actually left. If the queue figures matter, it needs a request to the production-confirmation application.

---

## 8. Casting indent attributes

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_ppc_casting_indent` | One row per campaign and caster: indent number, campaign, caster, period, status, when it was sent and acknowledged, the SMS reference, total balance to cast, and the casting plan's load state and file name |
| `mes_ppc_casting_indent_line` | One row per line. **Planning:** line number, plan day and priority, demand source (order, as-cast sale, make-to-stock or NCO filler), and the order line when there is exactly one. **Material:** grade, PSN, output shape and size, cast section, cast form. **Quantities:** balance to cast (and PPC's own figure once a planner changes it), heats, cast lengths (primary, two alternatives, the chosen one and its source), billets per heat, last piece, cast and rejected tonnes. **Process:** hot charging, pit cooling, grinding, double rolling, special requirements. **Control:** priority lock, required date, slot score, block number in the casting plan, status, origin, upload and reason |
| `mes_ppc_casting_indent_line_attr_value` / `_attr_range` / `_attr_source` (data model section 35) | The line's attributes, and where each value came from |
| `mes_ppc_casting_indent_upload` | Each upload of the indent sheet, with every row's result |
| `mes_ppc_casting_indent_event` | Every change to the indent, newest first |
| `mes_ppc_nco_declaration` | Steel cast beyond the tolerance, booked to an internal order |
| `mes_ppc_plan_revision` | A copy of the lines each time a changed casting plan is issued |

- **Unique keys:** the indent number; one live indent per campaign and caster; line number and block number within an indent.
- **The caster:** `caster_operation_id`, a link to `mes_operations`, picked by the planner. Its heat size and tolerance come from its HEAT_SIZE_T setting row.

**Where the attributes are today (build):**
- **Fixed columns:** `grade`, `output_shape`, `output_size` and `cast_section`, plus `psn_no`.
- **Lines are grouped in code,** on grade, PSN, output shape, output size and input section. The design's rule groups on grade, PSN, output size and plan day (BR-CST-01).
- **Grade** is read from the order attribute whose code is GRADE, a constant in the code. Where the plant's grade attribute has another code, lines get a blank grade (Q-CST-10).
- **Output shape, output size and cast section** are read from the side row's columns, which nothing fills (BD-077). On real data they are blank.
- **Hot charging, pit cooling and grinding** should come from the PSN and the rules. Those masters don't exist, so the planner enters the values (Q-CST-05).

**How it reaches the production-confirmation application:**
- PPC builds the casting-plan sheet in that application's template: 21 columns, one row per block. The planner uploads it there, and PPC reads the planned heats back.
- The application maps the sheet's Grade, Size, SHAPE, No. of Pcs, Billet Length and Finish Length to its own attributes on each casting child. It then copies every other attribute from the child's order line, and records where each value came from (the sheet, the order or the Allocation plan).
- It finds the order line from the order code and the Demand UID together. A row with neither is cast as free stock.

**Versioning** (the build team's versioning design, section 5):
- There is one indent per campaign code and caster, whichever campaign version is in force. It is edited in place.
- Issuing a changed casting plan raises the revision number, which also goes into the file name, and keeps a copy of the lines.
- Each block keeps its number for life. A re-issued plan holds only new and changed blocks. Once a heat of a block has started, extra steel goes into a new block.

**What section 35 changes:**
- `grade`, `output_shape`, `output_size` and `cast_section` move into the line's slots. `psn_no` stays a column.
- The line's key is the caster's CASTING_INDENT_LINE rows marked `is_key`, together with the PSN and the plan day. This replaces the grouping in code.
- Values are copied slot to slot from the order line. Uploaded or entered values go into the same slots, and `_attr_source` records where each came from.
- The grade is found by attribute id, which settles Q-CST-10.

**Gaps:**
1. **A line made from several orders loses them.**
   - A line keeps its order line only when it has exactly one (BD-043). Nothing records which orders a grouped line was made from.
   - On the casting-plan sheet, the order column gets the order and line (for example SO-88012/10) when the line has one order, and the PSN or the grade otherwise. The UID column is left blank. The production-confirmation application needs the bare order code with the Demand UID. So every order row has to be corrected by hand before the upload, and a grouped block cannot name its orders.
   - Proposed: keep each line's order lines with their tonnes, in a line-order table like the rolling block's. Write one sheet row per order line in the block, with the order code and the Demand UID taken from the order line. The template already merges BPL No and No. of Heats over the rows of one block.
2. **Process requirements are fixed columns.** `grinding_required`, `hot_charging_required`, `pit_cooling_hours` and `double_rolling` are worked out from the PSN and the rules, and section 35 does not list them. Proposed: make them derived attributes in the line's pair, with source DERIVED, or ENTRY when the planner sets them, as proposed for grinding in point 5.
3. **The indent sheet has fixed attribute columns:** Grade, Output size and Cast section. Proposed: one column per set row marked `allow_upload`, headed by its `import_header`, the way the order upload has one column per order attribute.
4. **A caster must be an operation,** like a mill (point 2). A plant whose casters are equipment under one casting operation needs the same optional equipment link.

**Other open points:**
- **Section 35 needs a correction.** It says the line's set holds at least the attributes flagged `use_for_heat_plan`, which the casting-plan upload stamps on the casting children. In fact nothing in the production-confirmation application reads that flag yet: its upload maps its own fixed columns and copies everything else from the order line. Proposed wording: the line's set is the caster's CASTING_INDENT_LINE rows, and it must include the attributes the casting-plan sheet carries.
- The revision copy of the lines should also carry their attribute values, by attribute id.
- The event table, the plan file name and the rule that a grouped line has no order line are recorded in the build team's copy of the data model (section 28.1). The block number and the revision copies (section 32) are now in our copy too.

---

## 9. SMS batch arrival attributes (integration)

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_ppc_sms_batch_feed` | One row per heat and batch as reported. **Identity:** arrival number, source and its reference, caster, the planned heat and its indent line, the actual heat and batch numbers. **Material:** grade, section, PSN, TDC number, tonnes, pieces, length, SMS inspection status, ERP order number and order line. **Progress:** how it was matched (with the reason, if by hand), the replay step and status, the records created in the production-confirmation application, and when each step was done |
| `mes_ppc_sms_batch_piece` | One row per piece as SMS cut it: piece number, batch, section, length, tonnes, whether it is the last piece, order line, and what PPC decided (planned, overridden, free, corrected or cut) with the reason |
| `mes_ppc_sms_batch_feed_attr_value` / `_attr_range` / `_attr_source` and `mes_ppc_sms_batch_piece_attr_value` / `_attr_range` (data model section 35) | The batch's and the piece's attributes |
| `mes_ppc_batch_link_discrepancy` | Each mismatch with the order: the piece, what was checked, the expected and actual values, hard or soft, the status, and how it was closed (overridden, left free or corrected by SMS) |
| `mes_ppc_free_lot_attach` | A planner's request to give a free lot an order, carried out as a swap |

- **Unique keys:** the arrival number; source, heat and batch; one arrival per planned heat; piece number within an arrival.
- **Sources:** SMS_MES, IVL_MES, PURCHASE and STO. There are also two stand-ins: PPC_PLAN, which is PPC's own casting plan brought in, and SAMPLE, which marks sample data.

**How an arrival is handled:**
- **Matched** to the first unmatched planned heat with the same caster, grade and PSN, in casting order (BR-BAL-08). Failing that, PPC matches it by hand. Grade and PSN must still match, another caster is allowed, and a reason is required.
- **Checked** against the order of its planned heat (BR-BAL-11):
  - the heat's grade and each piece's section are hard checks;
  - each piece's length is a soft check, within the tolerance set on the order line or in the caster's LENGTH_TOLERANCE_MM row;
  - the last piece's length is not checked.
- **Replayed** into the production-confirmation application (BR-BAL-01), in three steps:
  - heat generation, with the real heat number;
  - the charge, which creates the cast lot;
  - billet cutting, which creates the billets as SMS cut them, each with the order of its planned heat.
- **Free pieces** can be given an order through a FREE_TO_SO swap. PSN, grade, section and input size must match; length is a soft check (BR-BAL-02).

**The integration today:**
- The SMS MES message is not defined yet. Still open are its fields, how it identifies the caster, how pieces are numbered, and whether SMS can support the matching rule (OPEN-PPC-19, Q-BAL-01). Where Quality's SMS clearance is recorded is also open (OPEN-PPC-18).
- Until it is defined, the planner enters arrivals by hand, or brings in PPC's own casting plan (source PPC_PLAN) and corrects it against what SMS actually did.
- The replay posts nothing. Each step is recorded as not run, pending the interface (BD-045).

**What section 35 changes:**
- The batch and the piece get slot pairs (objects SMS_BATCH and SMS_BATCH_PIECE). `grade` and `section` move into slots. The PSN and TDC numbers, tonnes, pieces and lengths stay columns.
- A message field goes into the slot of the attribute whose `import_header` names that field. A field with no set row is not stored as an attribute. Heat chemistry stays with Quality's heat chemistry.
- `_attr_source` on the batch records where each value came from: the message, the indent line or the planner.

**Gaps:**
1. **Matching and checks name attributes in code.**
   - The match uses grade and PSN; the checks use grade, section and length. The discrepancy's `attribute_code` accepts only GRADE, SECTION, PSN, QTY and LENGTH.
   - Proposed: match on the SMS_BATCH set rows marked `is_key`, plus the PSN and the caster. A discrepancy names its attribute by `attribute_id`. PSN and tonnes stay as separate checks, because they are columns, not attributes.
2. **Two sets of rules for the same judgement.**
   - Swapping reads its rules from SWAP_RULE constraint rows: which attributes must match, which are soft, and the tolerance. The arrival's free-lot and piece checks are written in code, and its screen says the rule master is missing.
   - Proposed: the arrival reads the same rows, with a stage of its own. The rows name their attributes by attribute id (R-PPC-188), not by a code inside JSON as the build does today.
3. **A lot's attributes are read from arrival rows.**
   - Swapping and the Charging Pool take a lot's grade, PSN, section and length from its arrival rows first, matched on the batch number. A lot that did not arrive through PPC falls back to other sources.
   - Proposed: read them from the lot's own pair (R-PPC-189). The replay's job is to get the values SMS reported onto the lot; the arrival rows should not stand in for the lot.
4. **The message is not defined.**
   - Proposed shape:
     - identity: source, caster, heat, batch and piece numbers;
     - PSN and TDC numbers;
     - tonnes, pieces and lengths;
     - inspection status;
     - a list of attribute fields, which PPC maps through `import_header`.
   - To be agreed with SMS MES (OPEN-PPC-19).

**Other open points:**
- Once the replay is built: what does a created billet carry when SMS reported something different from the plan, for example a piece left free because its section differs? BR-BAL-01 does not say.
- Several things are recorded only in the build team's copy of the data model (section 28.2) and two later migrations:
  - the piece table and the free-lot request;
  - the caster and the arrival number on the feed;
  - the sources PURCHASE, STO, PPC_PLAN and SAMPLE.

---

## 10. Inventory table with attributes

**Short answer:** PPC adds no inventory table. A lot is the production-confirmation application's `mes_inventory` row, and its attributes are in that application's pair, one row per lot. PPC only reads them. The LOT rows of the attribute set say which attributes each PPC screen shows (R-PPC-189).

**Which tables hold it:**

| Table | Holds |
|---|---|
| `mes_inventory` | One row per lot: material number, mother and parent lot, batch, SKU, material form, inventory type, plant, state, quantity, weight, pieces, Quality's usage decision (`ud_status`), the confirmation that produced it and when, previous and next operation, and whether its route is complete. There is no grade, size, section, heat or specification column |
| `mes_inventory_attr_value` / `mes_inventory_attr_range` | The lot's attributes: 256 value slots and 256 range slots, numbered by `column_reference` as on the order |
| `mes_consumed_inventory_attr_value` / `_attr_range` and `mes_reversed_inventory_attr_value` / `_attr_range` | What a lot carried when it was consumed, and when a consumption was reversed |
| `mes_order_inventory`, `mes_inventory_holds`, `mes_inventory_charges`, `mes_material_sequence` | Pegging to order lines, holds, charges (including part of a lot's pieces) and the queue position at each operation |

PPC's own tables that point at a lot carry no attributes. They are the PPC hold (`mes_ppc_hold_lot`), the route PPC expects (`mes_ppc_lot_route`), the free-lot request (`mes_ppc_free_lot_attach`) and the queue link.

**How a lot gets its values** (the production-confirmation application writes them; PPC only reads):
- **Upload:** the inventory upload fills the attributes flagged `use_for_inventory`, matched by code (or by name in older files).
- **Production:** each confirmation fills the new lot's slots in three layers, weakest first:
  1. what the consumed material carried;
  2. what the plan's child row says (for a cast lot, the casting child, which the casting-plan upload and the order line fill; see point 8);
  3. what the operator measured.
- **Consumption and reversal:** consuming a lot keeps a copy of what it carried. A reversal gives the re-created lot its values back from that copy.
- **Samples:** a sample cut shortens a range slot by what was cut, so a 5980–6000 length becomes 5780–5800.
- **The production-confirmation application's Inventory screen** shows the attributes flagged `use_for_inventory`, even where no lot holds a value yet. A slot that holds values but has no flag stays off the screen.

**What PPC reads today:**
- **Unit Scheduling's material list** takes every active lot whose next operation is the chosen one. It checks no state, route, hold, clearance or other schedule. It shows the mother lot as the heat, and its grade column is always blank.
- **Swapping, the Charging Pool and the free-lot screen** read a lot's grade and section from its pair. They find the slots through the codes GRADE and SECTION, which are written in the code. Where arrival rows exist, their values win (point 9, gap 3).
- **None of PPC's inventory views exist yet.** That covers sections 8 and 9 (lot code state, WIP by stage, stock per order, billet availability, daily stock) and section 33's `v_ppc_schedulable_inventory`. Each screen queries lots its own way.

**What section 35 changes:**
- LOT is a read-only object of the set. Its rows say which lot attributes a screen shows, filters on and sorts by, with different rows per operation where needed. Values come straight from the lot's pair through `column_reference`. There is no PPC copy and no `_attr_source`.
- In `v_ppc_schedulable_inventory`, the fixed grade and section-or-size columns give way to the set's attributes. PSN stays a column.
- Swapping and the free-lot checks take the lot's values from its pair. Which attributes must match comes from the SWAP_RULE rows, by attribute id (R-PPC-188).

**Gaps:**
1. **No single way to read lots.**
   - Proposed: build section 33's view and the views of sections 8 and 9 on one base: the lot, its pair, its pegging, holds, Quality clearance and charges. The service picks the slots the LOT set names, so every screen shows the same attributes the same way.
   - The list needs an index on `mes_inventory (next_operation)`. The production-confirmation application still has none, and no request for it has been written yet.
2. **Attribute codes in code** (GRADE, SECTION) → LOT set rows and SWAP_RULE rows by attribute id, as in point 9.
3. **A free lot has no PSN.**
   - The production-confirmation application keeps no specification number on a lot. PSN is not an attribute either: the developers decided on 29-Oct that it has its own masters and stays a column.
   - So the build takes a lot's PSN from its arrival, or from the order line it is pegged to. A lot with no arrival row loses its PSN once it is unpegged, and migrated or older stock never has one.
   - BR-BAL-02 needs the PSN to match, so such a lot can never be offered to an order.
   - Proposed: a lot's PSN is its heat's. PPC already holds a heat's PSN on the arrival and on the planned heat's indent line. A heat that never passed through PPC gets its PSN recorded once, as an arrival with its own source; the arrival already accepts PURCHASE and STO.
   - To decide: a source for opening and migrated stock, or leaving those lots out of PSN-matched swaps.
4. **A lot's heat is read two ways.**
   - A lot has no heat column either. The build team's R-PPC-181 (billets by heat, their data model section 34) already gives the rule: the heat is the material number of the confirmation that produced the lot, else the inward record's heat.
   - The Charging Pool follows that rule, but Unit Scheduling's list shows the mother lot instead.
   - Proposed: every lot view uses R-PPC-181's rule. Section 34 is now in our copy of the data model too.
