# Tutorial: Fictional library desk

Serve the root over loopback HTTP. These independent fictional exercises use local data only. No real lending, commerce, physical production or external actions.

## Circulation Desk

Open [Circulation Desk](../circulation-desk/index.html). Check sample library books out and return them locally with a clear inventory count.

Three fixed titles. Borrowed Set stores title indices. Per-row button toggles borrowing and return; Return all clears Set. Invariant borrowed plus available is three.

Borrow Garden Folio: one borrowed two available. Borrow Cloud Diary: two borrowed. Return Garden: one. Return all: zero. Check button text changes with state.

Named Borrow/Return title buttons and visible summary. Rows redraw after selection so verify focus and next Tab explicitly.

No actual circulation database, identities, notifications or persistence.

Run its [executable example](../circulation-desk/examples/index.html) to verify 1 BORROWED · 2 AVAILABLE at #summary. See the [detailed component guide](../circulation-desk/docs/usage.md).

## Return Date

Open [Return Date](../return-date/index.html). Calculate a fictional library due date from the selected checkout date and loan length.

Native date plus whole loan length 1–60; UTC noon avoids DST edge in date arithmetic. Due date is selected date plus interval, not inclusive counting.

Set 2026-12-24 and eight days: 2027-01-01. Set one day: December 25. Clear date or set zero: INVALID; previous due display may remain, so heed summary. Restore valid value.

Native date and number labels; visible ISO date and summary. Date control locale may change display independently of actual ISO value.

Fictional arithmetic; no real due date notices, legal lending terms or calendar integration.

Run its [executable example](../return-date/examples/index.html) to verify 2027-01-01 at #due. See the [detailed component guide](../return-date/docs/usage.md).

## Reservation Queue

Open [Reservation Queue](../reservation-queue/index.html). Manage sample anonymous reservations for a fictional volume, serving first-in order.

Array of exact trimmed case-sensitive aliases, initially Reader A then Reader B. Join rejects empty or duplicate alias. Serve shifts oldest item; button disabled when empty.

Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again.

Native text field, Join/Serve buttons and numbered visible queue; summary reports waiting count, status names served or conflict.

Fictional aliases only, no waitlist contacts, reservation service or notifications.

Run its [executable example](../reservation-queue/examples/index.html) to verify 1. Reader B at #queue .card:first-child. See the [detailed component guide](../reservation-queue/docs/usage.md).

## Catalog Search

Open [Catalog Search](../catalog-search/index.html). Filter original fictional book titles by genre and search text.

Four fixed title/genre records. Filters are conjunctive; query lowercase substring, not trimmed; genre All allows every genre. Rows derived without modifying catalog.

Choose Nature: Garden Folio and Cloud Diary. Query Cloud: one. Query Paper: zero until choose All. Clear search to restore four. Leading whitespace affects substring match.

Native search and genre select. Count changes reflect visible records. Zero result is expected under conflicting predicates rather than data loss.

No external search or real library catalogue, persistence or export.

Run its [executable example](../catalog-search/examples/index.html) to verify 1 BOOKS at #summary. See the [detailed component guide](../catalog-search/docs/usage.md).

## Reading Timer

Open [Reading Timer](../reading-timer/index.html). Start, pause and reset a local reading countdown. No sound or notification is sent.

Remaining and total seconds start at 30. Valid integer input 1–3600 sets both and stops timer, Start sets local one-second interval, Pause stops, Reset restores total. Zero remaining stops and marks COMPLETE.

Set two seconds, Start, wait for COMPLETE and 0:00, then Reset returns 0:02. Pause midway retains count. Change valid duration stops previous run. Browser throttling may change tick scheduling.

Named Start/Pause/Reset and numeric field; visible time and progress. No live announcement certification; no audio or notification when complete.

No precise timer guarantee, medical or official timing, reminders, persistence or sound.

Run its [executable example](../reading-timer/examples/index.html) to verify 0:02 at #clock. See the [detailed component guide](../reading-timer/docs/usage.md).

## Reading Checklist

Open [Reading Checklist](../reading-checklist/index.html). Track completion of sample reading tasks with a progress indicator.

Four fixed task checkboxes; checked DOM flags are local state. Progress and summary count checked flags. Clear explicitly unchecks each task.

Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together.

Native wrapping labels make activation possible through text, click and Space. Textual count complements progress bar. Do not assume completion saves on reload.

No real reading history, assignment submission or external persistence.

Run its [executable example](../reading-checklist/examples/index.html) to verify 1/4 DONE at #summary. See the [detailed component guide](../reading-checklist/docs/usage.md).

## Review

Distinguish mutation from derived preview and invalid from valid empty state. Check labels, focus, disabled controls and narrow viewport output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).
