# Request register — Operations design → MES PC

**Direction:** the Operations design (`OPS-Data-Model.md`) is a platform design: every table lives in the production-confirmation application (`Bluemingo_MES`), so the whole design is raised here as change requests to the platform team. The Allocator receives no new item (ALC-R-05 … 08 of the PPC register already cover swap effects, holds and the feed). Same rules as the other registers (append, one item = one ask, permanent ids, raise before the migration). Drafted 2026-09-15. **Confirmed 04-Dec-2026:** Operations is built in this application (the separate module of 30-Oct-2026 is withdrawn); every item is off by default and switched on per plant and operation, so a running plant sees no change (R-OPS-58).

**Statuses:** `DRAFT` → `OPEN` · `NEEDS_INFO` · `ACCEPTED` · `IN_PROGRESS` · `DONE` · `REJECTED` · `WITHDRAWN`

**Flags:** `[P4]` device foundation deferred — records and manual fallback only · `[D-08]` Level-1/2 exchange designed as messages under assumption · `[D-01]` ERP posting MES side only — SAP postings deferred to the PPC module's single outbox (22-Oct-2026) · `[D-05]` ABGM in scope.

---

## MES PC items

### OPS-R-01 — Pulpit configuration, stage events and pulpit notes
*Amended 22-Dec-2026 — `mes_stage_event` carries the lot's manufacturing order (`mo_id`) and, for a rework, its rework order (`rework_order_id`) in place of a production order, which the planning module no longer keeps (Operations data model section 23, R-OPS-72, R-OPS-73).*
**Date:** 2026-09-15 · **From:** Operations design §2 · **Status:** DRAFT
**Ask:** (05-Dec-2026: the line and pulpit now come from the pulpit master of OPS-R-18); `mes_pc_screen_config` + `pulpit_mode` (FULL / ACKNOWLEDGE / HMI), the panel flags, `dimension_check_mode`, `order_tolerance_mode`, `require_scan_before_confirm`, `charge_overrun_pieces`, `mass_balance_tolerance_pct`, `downtime_alert_minutes`, `confirm_warning_text`, `wallboard_enabled`; new `mes_stage_event`, `mes_pulpit_note`, `mes_pulpit_note_ack`; a pulpit screen = the union of the queues of the operations sharing the line and pulpit code; ACKNOWLEDGE mode creates a normal confirmation (`pulpit_ack`, not `is_auto` — a heat reversal reverses every automatic confirmation of the heat) from the acknowledgement so PC step 9 promotes the next pulpit unchanged; a wallboard (read-only) mode.
**Why:** BRD 9.1 additional point 1, PLT-001…003, IBA-002, SEQ-009, CHG-04 — station-wise screens, paper-free hand-over between pulpits, CAPA / instruction display.
**Affects:** Production Confirmation screen and screen-config service; queue endpoints.
**Revised 22-Oct-2026:** `erp_trigger_mode` removed — SAP postings: through the PPC outbox, designed when the contract is available (OPS-R-05 withdrawn).

### OPS-R-02 — Scan events and charging validation
*Amended 22-Oct-2026 — aligned with the planning decisions: `deviation_action` values REMOVE / ACCEPT only (05-Dec-2026: the swap of the lot due next is its own record, OPS-R-18); the scan box on the Charging screen is planning request PPC-R-33 (installation setting); only sequenced billets are chargeable through the existing setting "charge only sequenced billets".*
*Amended 09-Dec-2026 — a rework's charge takes the lot's rework production order when the planning module created one, else the production order the lot was produced on, marked rework by the confirmation's `is_rework`; the built rework confirmation is unchanged (R-OPS-71).*
*Amended 22-Dec-2026 — the charge log and `mes_charges` carry the lot's manufacturing order (`mo_id`) in place of a production order, and a rework's charge log line also its rework order (`rework_order_id`); with the planning module's rework order switched off, or without the module, a rework's charge takes the lot's MO and the confirmation's `is_rework` marks it (R-OPS-72, R-OPS-73).*
**Date:** 2026-09-15 · **From:** §3 · **Status:** DRAFT `[P4]`
**Ask:** new `mes_scan_event` and `mes_charge_log` (04-Dec-2026, in place of columns on the charge line, which is deleted at confirmation): `scan_event_id`, `charge_seq`, `planned_seq`, `sequence_deviation`, `deviation_action`, `psn_check`, `mo_id`, `rework_order_id`, weights and `weight_source`, `charged_at`, `discharged_at`, `charge_ack_mode`, `hot_out_id`, `status`; `mes_charges` + `mo_id`, `block_id`, `assigned_pieces`, `overrun_allowance`; the validation order of R-OPS-04 (exists → cleared → code allowed → section limit → PSN match → duplicate → sequence → quantity) with the REMOVE / ACCEPT choices and the privileged overrides; manual entry mode with image reference; theoretical weight from `mes_billet_master`.
**Why:** CHG-001…010, CHG-04…08, BLM-001/002, SEQ-006 — barcode-driven charging with PSN validation, duplicate prevention, sequence alerts, quantity control.
**Affects:** Material Charging screen and service (ChargeMath, release, reconciliation); Manual Sequencing (edits re-stamp `planned_seq`).

### OPS-R-03 — Furnace SOP panel, dwell and overstay
**Date:** 2026-09-15 · **From:** §4 · **Status:** DRAFT `[D-08]`
**Ask:** `mes_process_attributes` + `parameter_group`, `zone_code`, `l2_tag`, `dwell_min_minutes`, `dwell_max_minutes`; the SOP panel resolved by R-S (furnace, PSN, grade family, size family) on the furnace pulpit; dwell from the charge line timestamps with the overstay hot-out event; `discharged_at` on the confirmation when the standalone discharge screen is removed.
**Why:** RHF-001…005, HOT-001, F8.1-02, F8.2-04.
**Affects:** process-parameter capture on the confirmation card.

### OPS-R-04 — Virtual identities and the reconciliation queue
**Date:** 2026-09-15 · **From:** §5 · **Status:** DRAFT
**Ask:** new `mes_virtual_id`; `mes_inventory` + `virtual_id`, `identity_kind`; the missing-number check on a NOT_FOUND scan against the heat's planned numbers; creation gated by VIRTUAL_ID_CREATE; the placeholder inventory row; ERP rows HELD_VIRTUAL; reconciliation in one transaction — the existing rename cascade (MaterialNumberCascade) for the schedule rows, and the lot, consumption, confirmation, batch and Operations records with it (04-Dec-2026); the held rows re-addressed; the overdue alert.
**Why:** VID-001…006, 9.6 additional point, 9.15.1 sensor swap — production must not stop for a late batch id.
**Affects:** heat generation / material-number cascade; charging.
**Revised 22-Oct-2026:** the held SAP postings and their re-addressing wait for the PPC outbox — SAP postings: through the PPC outbox, designed when the contract is available (OPS-R-05 withdrawn); the register, the placeholder row and the reconciliation stay.

### OPS-R-05 — ERP outbound queue and bypass mode
**Date:** 2026-09-15 · **From:** §6, annex D · **Status:** WITHDRAWN (22-Oct-2026; was DRAFT `[D-01 — design part only]`)
**Withdrawn 22-Oct-2026** — SAP postings go through the PPC module's single outbox when the SAP contract exists; nothing is built now.
**Ask:** new `mes_erp_outbound`, `mes_bypass_mode`; rows written on confirmation, reversal, scrap, sample scrap, by-product, code conversion, storage location, weight correction and the Quality usage decision; AUTO / MANUAL trigger per unit with multi-select send; `depends_on_id` ordering (input weight before output confirmation); bypass by ERP_BYPASS_ENABLE with threshold and background sync; the transport and message formats wait for D-01.
**Why:** SAP-001…006, 9.15.1, ANL-004/009/011, DSP-001.
**Affects:** confirmation, reversal and sample services (queue writes); a background sync worker (the application has no scheduler today — add one, see PPC-R-03).

### OPS-R-06 — Declarations, route deviations, loss classes, guide positions, labels
**Date:** 2026-09-15 · **From:** §7 · **Status:** DRAFT `[P4 for printing]`
**Ask:** `mes_production_confirmation` + `declaration`, `discharged_at`, `route_deviation_id`, `order_tolerance_check`, `excess_qty`, `nco_declaration_id`, `dimension_check`, `l2_pdi_message_id`, `pulpit_code`, `stage_event_id`, `cut_plan_id`; new `mes_route_deviation` (feasibility from the equipment-routing and linkage rules, approval when infeasible, visible to PPC); `mes_operation_loss_config` + `loss_class`; `mes_secondary_equipment_instance` + `equipment_id`, `position_code`, `mounted_at`, `removed_at`; new `mes_label_template`, `mes_label_print` with auto-print on confirmation and reprint by reason; `v_ops_heat_yield`.
**Why:** MO-001…007, F8.1-04…14, F8.2-06…19 — declaration-driven routing, cobble handling, yield with scale loss, labels.
**Affects:** confirmation card, next-operation selection, loss engine, secondary-equipment usage.
**Revised 22-Oct-2026:** `erp_outbound_id` and the loss-configuration `posts_to_erp`, `byproduct_sku_code` and `movement_type` removed — SAP postings: through the PPC outbox, designed when the contract is available (OPS-R-05 withdrawn).

### OPS-R-07 — Hot-out events, pieces and the digital shift log
**Date:** 2026-09-15 · **From:** §8 · **Status:** DRAFT
**Ask:** new `mes_hot_out_event`, `mes_hot_out_piece`, `mes_shift_log`; direct hot-out from charging / furnace (charge line HOT_OUT, inventory back to AVAILABLE, re-weigh on re-charge, single loss booking); indirect hot-out split 2–6 through the batch-derivation SPLIT rule with re-measure, classification and re-sequencing; the Quality decision written back by the Quality module — `qa_decision` (RE_ROLL_OK / REWORK / SCRAP / DIVERT / HOLD), `qa_next_operation_id` naming the destination for REWORK and DIVERT, and `qa_keep_code` telling the receiving operation to skip the form conversion — with an overstay piece held until it is given; shift-log auto-entries and the hand-over acknowledgement alert.
**Why:** HO-001…005, HOT-001, 9.9 gap note.
**Affects:** charging, salvage / scrap confirmation, Manual Sequencing, inventory holds.

### OPS-R-08 — Finishing interlocks and the NCO prompt
**Date:** 2026-09-15 · **From:** §9 · **Status:** DRAFT
**Ask:** `dimension_check_mode` = BLOCK turns the attribute guard into a refusal against the dimensional-tolerance master (MDM-R); remaining allowable quantity from the PPC stage balance and tolerance matrix on the card; EXCEEDED sets `order_tolerance_check` / `excess_qty` and prompts the NCO declaration (PPC-R-12); sample label with the sample position.
**Why:** QA-001…004, F8.1-15, F8.2-20, F8.2-07.
**Affects:** confirmation validation (SkuAttributeGuard), NCO declaration service.

### OPS-R-09 — Cut plan, bundles, weighing, cooling boxes, segregation
*Amended 22-Dec-2026 — `mes_batches` carries the lot's manufacturing order (`mo_id`) in place of a production order; bundle numbering follows it (R-OPS-72).*
**Date:** 2026-09-15 · **From:** §10 · **Status:** DRAFT `[P4 for scales]`
**Ask:** new `mes_cut_plan` (calculator R-OPS-29 pre-filling the cooling-bed entry; BLOOM_LENGTH multi-length mode), `mes_weighing_event`, `mes_cooling_box_entry`, `mes_segregation_entry`, `mes_segregation_line`; `mes_batches` + `tag_no`, `scale_weight_kg`, `weight_source`, `weighing_event_id`, `input_weight_kg`, `exit_hold`, `exit_hold_reason`, `double_rolled`, `mo_id`, `label_print_id`, `handover_status`; bundles keep the application's own Bundle Number (04-Dec-2026 — no second one); mix-up hold on the built mass balance with BUNDLE_WEIGHT_CORRECT; MERGE of linked billets on the declaration; segregation booking the SEGREGATION loss and the rejected-code conversion.
**Why:** BND-001…004, BLM-003…005, F8.1-06/07, F8.2-02/11/12/14/15, 9 additional point 2, 9.11 additional point, SEG-001…004.
**Affects:** Cooling Bed / Batch Formation (BundleRules, IC5a mass balance), batch derivation, inventory holds.

### OPS-R-10 — Device register and Level-1/2 message ledger
**Date:** 2026-09-15 · **From:** §11 · **Status:** DRAFT `[P4]` `[D-08]`
**Ask:** new `mes_device`, `mes_l2_message`; PDI rows on the charge scan, PDO rows applying stage events and counts, feedback rows writing CHARGED / DISCHARGED events, RUN_STOP rows opening / closing downtime, PARAMETER_ACTUAL rows writing captured parameters with `captured_from = L2`, CYCLE_DOWNLOAD / SCADA_STATUS for annealing; status, retries, duplicate and acknowledgement flags, latency; the transport, the HMI / historian adapter and the Level-1 work-stream wait for D-08 and P4.
**Why:** 9.15.1, PLT-004, IBA-003, RHF-004, MO-006, CHG-005, F8.1-13, F9.1-05, F9.2-03.
**Affects:** PDI endpoint (`POST /schedule/{id}/pdi` becomes a message writer), process-parameter capture, downtime.

### OPS-R-11 — Downtime events and OEE
**Date:** 2026-09-15 · **From:** §12 · **Status:** DRAFT
**Ask:** new `mes_downtime_event`; manual start / stop on the pulpit's downtime panel, RUN_STOP automation, COBBLE auto-open, maintenance-plan windows (MDM-R-16) opening PLANNED events; batch / heat / order linkage at the stop; views `v_ops_equipment_status`, `v_ops_downtime_pareto`, `v_ops_oee`; alerts on threshold and overrun.
**Why:** DWN-001…006, F12.3-02, F8.3-11.
**Affects:** confirmation delay capture (kept for in-run delays), dashboards, PPC plan-vs-actual.

### OPS-R-12 — Mill reports
**Date:** 2026-09-15 · **From:** §13 · **Status:** DRAFT
**Ask:** views `v_ops_daily_production`, `v_ops_so_wise_production`, `v_ops_heat_yield`, `v_ops_process_parameters`, `v_ops_monthly_trend`, `v_ops_delay_cobble`, `v_ops_yield_by_size`; the report screen lists them with filters; layouts on the deferred document service.
**Why:** F8.3-01…11, F9.0-02/03.
**Affects:** report endpoints (19 existing reports stay).
**Revised 22-Oct-2026:** `v_ops_erp_confirmation` removed — the posting-status report comes with the PPC outbox, designed when the SAP contract is available (OPS-R-05 withdrawn).

### OPS-R-13 — Annealing and pickling jobs
**Date:** 2026-09-15 · **From:** §14 · **Status:** DRAFT `[D-08 for SCADA]`
**Ask:** new `mes_ht_job`, `mes_ht_job_line`, `mes_ht_sample_position_rule`; `mes_production_sample` + `input_weight_kg`, `theoretical_cut_kg`, `cut_confirmed_at`; jobs built from the PPC downstream schedule with hook / base / layer positions, the HT-cycle code from the PSN, cycle download and SCADA status, probable unloading time, invisible loss and by-product, sample cutting after confirmation, auto-swap of inaccessible coils through the swap engine; views `v_ops_ht_status`, `v_ops_base_utilisation`.
**Why:** ANL-001…013, SCH-001/002, F9.1-01…10, F9.2-01…04, F9.3-01…03, 12.1.4 additional points.
**Affects:** confirmation card for batch operations, production sample, swap engine (PPC-R-09), routing attribute rules (data).
**Revised 22-Oct-2026:** `erp_outbound_id` and the by-product and sample-scrap postings removed — SAP postings: through the PPC outbox, designed when the contract is available (OPS-R-05 withdrawn).

### OPS-R-14 — ABGM, Bright Bar and GMM objects: code conversion, packs, bar outputs, bunkers
**Date:** 2026-09-15 · **From:** §15, §16, §17, §18 · **Status:** DRAFT `[D-05]`
**Ask:** new `mes_code_conversion_event`, `mes_pack`, `mes_pack_line`, `mes_gmm_zone_config`, `mes_gmm_bar_output`, `mes_bunker_movement`; new `mes_schedule_line_execution` (04-Dec-2026, in place of columns on the planning module's schedule lines): `status`, `scan_event_id`, `machine_priority`, `day_priority`, `confirmation_id`, `code_conversion_id`, `location_after`, `dispatch_due_date`, `tempering_buffer_days`, `lead_time_days`, `required_production_date`; the ABGM screen over the schedule lines with the section-limit check and the grinding confirmation producing the converted code; bright-bar conversion per BOM level and packing; GMM counts and yield (R-OPS-51), segregation, bunker movements and bag numbering with heat shares, dispatch weight variance, the one-way save warning; views `v_ops_pending_material`, `v_ops_genealogy_flow`, `v_ops_gmm_prime_yield`.
**Why:** F9.5-01…03, F9.6-01…06, F9.4-01…08, GMM-001…011, SEG-001…004, PCK-001…006, DSP-001…003, F9.0-01.
**Affects:** confirmation card (produced SKU from the conversion rule), form-conversion rules (MDM-R), GMM lots (PPC-R-14), dispatch challan.
**Revised 22-Oct-2026:** `mes_code_conversion_event` and `mes_pack` carry no `erp_outbound_id`; the code-change, weight-correction and confirmation postings to SAP go through the PPC outbox, designed when the contract is available (OPS-R-05 withdrawn).

---

### OPS-R-15 — Caster pulpit stations and the Quality feedback note
The caster crew works on the MES pulpit screen: `mes_operations.pulpit_code` gains the caster stations (CASTER_CCM1, CASTER_CCM2) so the casting operations resolve to a pulpit of their own. `mes_pulpit_note.note_type` gains QA_FEEDBACK and the table gains `blocks_confirmation`; a Quality feedback note is displayed as a pop-up that must be acknowledged but never blocks a confirmation. `mes_pulpit_note_ack` gains `ack_remark` (what was corrected), and the acknowledgement — user, time, remark — is readable by the Quality module, which shows it against the online inspection that raised the note. Raised with the Quality module's own request for the same loop (SMS QA SOW rows 15 and 16).

### OPS-R-16 — Route stage on execution and on the deviation
`mes_route_deviation` gains `route_stage_id` FK `mes_ppc_material_route_stage` (Y) so a runtime diversion is recorded against the composite-route stage the material left. The pulpit queue shows the stage the material stands at, read from the planning module (`mes_ppc_lot_route`) where it is installed (04-Dec-2026). The route tables, their resolution at order-line release and the inventory pointers themselves are raised in the Planning design as PPC-R-17 and PPC-R-18; this request covers only what Operations writes and reads at execution time.

**Affects:** pulpit queue and route-change dialog, hot-out and ABGM stage status, the schedule view PPC reads.

### OPS-R-17 — Grade change at the cooling bed
**Date:** 2026-10-19 · **From:** §10 R-OPS-57 · **Status:** DRAFT
**Ask:** `mes_pulpit_note.note_type` + GRADE_CHANGE and the table + `change_basis` (GRADE / GRADE_SERIES / PSN), `qa_check_first_bars`, `qa_check_bars`; `mes_stage_event.event_type` + GRADE_SEPARATED. On the cooling-bed pulpit, when the next batch differs from the last one confirmed on the bed by the note's basis, raise the note as a pop-up (previous and next batch, heat, grade, block, instruction) and block the next confirmation until the separation is acknowledged with a remark; store the acknowledgement against the first batch of the new grade with a GRADE_SEPARATED stage event; show a separator in the queue at each change.
**Why:** BRD SEQ-010 / 011 — the grade-change separation instruction at the cooling bed, not storied; the rolling sequence marks grade-change gaps but nothing reaches the bed today.
**Affects:** cooling-bed pulpit queue and confirmation, Pulpit Notes master, batch traceability.

### OPS-R-18 — Lines, pulpits with process-wise acknowledgement, furnace zones and capacity, the swap at charging
**Date:** 2026-12-05 · **From:** §21 (developer review) · **Status:** DRAFT
**Ask:** new `mes_line`, `mes_line_equipment` (the mill, furnaces and stands of a line), `mes_pulpit`, `mes_pulpit_process` (processes of a pulpit in order, each with its acknowledgement), `mes_furnace_zone`, `mes_parameter_reading` (every station reading over time), `mes_discharge_temperature`, `mes_furnace_capacity_rule`, `mes_charge_swap`; the line chosen on the Charging, Furnace and Pulpit screens; acknowledgement process by process; zone readings and every temperature at discharge; FURNACE_FULL at charging; numbers on hot-outs, route deviations and downtime; the ARRIVED event and the pulpit log (`v_ops_pulpit_log`); the swap at charging — applied in the sequence when both lots are on the same order line, otherwise a request for the Allocation module (connected later). Replaces the line and pulpit columns first asked on `mes_operations` (OPS-R-01).
**Why:** developer review of 05-Dec-2026 — mill selection, process-wise acknowledgement, furnace zones and temperatures, furnace capacity, virtual billets and swapping at charging.
**Affects:** Material Charging screen and service, Manual Sequencing (`planned_seq` exchange on a swap), confirmation (`pulpit_ack`), parameter master (`zone_id`).

### OPS-R-19 — Material route card (read-only)
**Date:** 2026-12-09 · **From:** section 22, R-OPS-70 (client walkthrough point 33) · **Status:** DRAFT
**Ask:** `mes_pc_screen_config` + `show_route_card` (boolean, default false); a read-only Material Route card opened by scanning or typing a lot, heat or bundle at any station, and from the pulpit queue and the confirmation screen where the switch is set — the lot's order line, the stages done with their confirmation and time, the current stage and the expected next operation, conditional stages with their trigger, the quality gates the next stage waits for, open holds and every deviation, rework passes included. It reads the planning module's lot route where that module is installed (read-only, as the pulpit queue does — OPS-R-16), otherwise the application's own pointer (`prev_operation`, `next_operation`, `routing_complete`), the order line's routing and the route deviations. Writes nothing; no new table; a plant that leaves the switch off sees no change (R-OPS-58). *(Amended 09-Dec-2026 — Planning data model section 38: the card also names the lot's route version and the stages the lot skipped.)* *(Amended 21-Dec-2026 — Planning data model section 39, manufacturing orders:)* with the planning module the card also names the lot's manufacturing order and its routing and lists the lot's moves between MOs, reading `mes_manufacturing_order` and `mes_ppc_mo_lot_move` read-only; it no longer shows a route version or stages skipped.
**Why:** client walkthrough point 33 — Operations needs the material route on the shop floor; for Planning the Material Route screen is good-to-have.
**Affects:** pulpit queue and confirmation screen (an action that opens the card), screen configuration.

## Quality module items (designed in the QA Data-Model §30, not requests)
- §30.1 hot-out decision worklist item writing `mes_hot_out_event.qa_decision` (RE_ROLL_OK / REWORK / SCRAP / DIVERT / HOLD) with `qa_next_operation_id` and `qa_keep_code`.
- §30.2 bar segregation entry screen over `mes_segregation_entry` / `_line` (`entered_by_role = QUALITY`).
- §30.3 auto-clearance rule trigger on the PPC outbox acknowledgement of the confirmation (pickling) — deferred 22-Oct-2026 with the PPC outbox.
- §30.4 GMM hardness tests against the ball lot; downstream sampling frequency from the PSN.
