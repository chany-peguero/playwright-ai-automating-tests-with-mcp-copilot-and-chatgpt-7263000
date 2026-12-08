# BuggyBoard Delete Bug E2E Test Plan

## Application Overview

Plan browser end-to-end coverage for deleting bugs in BuggyBoard. Deletion starts from the board by opening a bug row in the Edit bug modal. The modal includes a Delete control that removes the selected bug from the database immediately, closes the modal, and removes only that bug row from the board.

Each delete scenario must create a fresh, uniquely titled bug during test setup. Setup creates each bug through the test API, and cleanup removes it afterward so the scenario never depends on seed data or state left by another test.

## Test Scenarios

### 1. Deleting bugs

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows the delete control in the edit modal

**File:** `tests/delete-bug/delete-control.spec.ts`

**Setup:**
  1. Sign in to the authenticated board.
  2. Create a fresh bug with a unique title through the test setup API.
  3. Reload the board so the fresh bug is displayed.
    - expect: The unique bug appears on the board.

**Steps:**
  1. Open the freshly created bug by clicking its row.
    - expect: The Edit bug modal is visible.
    - expect: The modal title contains the fresh bug's ID.
  2. Inspect the modal controls.
    - expect: The Delete button is visible.
    - expect: The Delete button is enabled.

#### 1.2. deletes the selected bug and closes the edit modal

**File:** `tests/delete-bug/delete-selected-bug.spec.ts`

**Setup:**
  1. Sign in to the authenticated board.
  2. Create a fresh bug with a unique title such as `Delete test <unique suffix>` through the test setup API.
  3. Reload the board so the fresh bug is displayed.
    - expect: A row for the fresh bug appears on the Open board.

**Steps:**
  1. Open the fresh bug by clicking its row.
    - expect: The Edit bug modal is visible.
    - expect: The modal contains the fresh bug's title and data.
  2. Click Delete.
    - expect: The Edit bug modal closes.
    - expect: The fresh bug row is no longer displayed on the board.
  3. Reload or refresh the board.
    - expect: The fresh bug remains absent after the page reload.

#### 1.3. deleting one bug leaves the other bugs unchanged

**File:** `tests/delete-bug/delete-only-selected-bug.spec.ts`

**Setup:**
  1. Sign in to the authenticated board.
  2. Create two separate fresh bugs through the test setup API, assigning each a unique title and valid required fields.
    - expect: Both fresh bug rows appear on the Open board.

**Steps:**
  1. Open the first fresh bug and click Delete.
    - expect: The Edit bug modal closes.
    - expect: The first fresh bug row is no longer displayed.
  2. Inspect the board for the second fresh bug.
    - expect: The second fresh bug row remains displayed.
    - expect: The first fresh bug title is not displayed.
