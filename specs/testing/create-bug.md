 # BuggyBoard Create Bug E2E Test Plan

## Application Overview

Plan browser end-to-end coverage for creating bugs in BuggyBoard. Tests use the authenticated board state established by tests/seed.spec.ts. Playwright MCP exploration confirmed the Create bug dialog includes Title, Severity, Owner, and Description; Severity defaults to MID, Owner defaults to the logged-in user, and Save, Cancel, and Close controls are present. Saving a valid bug closes the dialog and adds a row to the board. Submitting with Title and Description blank keeps the dialog open and displays required-field errors. The Severity select has no blank option, so blank severity cannot be exercised through the normal UI.

## Test Scenarios

### 1. Creating bugs

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows the create form with default values

**File:** `tests/create-bug/create-bug-form.spec.ts`

**Steps:**
  1. From the authenticated board, click New Bug.
    - expect: A dialog titled Create bug is visible.
    - expect: The dialog contains Title, Severity, Owner, and Description fields, plus Save and Cancel controls and a Close button.
  2. Inspect the initial field values.
    - expect: Severity is MID by default.
    - expect: Owner is prefilled with the logged-in user's username.
    - expect: Title and Description are empty.

#### 1.2. creates a bug and displays the saved data

**File:** `tests/create-bug/create-bug-save.spec.ts`

**Steps:**
  1. Open New Bug and enter a unique title, choose HIGH severity, keep or enter the current username as Owner, and enter a description.
    - expect: All required fields have valid values.
  2. Click Save.
    - expect: The dialog closes.
    - expect: A row for the new bug appears on the Open board with the entered title, HIGH severity, and owner.
    - expect: Opening that row shows the saved title, severity, owner, and description.

#### 1.3. blocks saving when a required text field is blank

**File:** `tests/create-bug/create-bug-validation.spec.ts`

**Steps:**
  1. Open New Bug and leave one required text field blank (Title, Owner, or Description), filling the others with valid data; repeat for each field.
    - expect: Save does not create a bug.
    - expect: The dialog remains open and identifies the blank field as required.
    - expect: No matching new bug row appears on the board.

#### 1.4. cancel and close discard unsaved bug data

**File:** `tests/create-bug/create-bug-dismiss.spec.ts`

**Steps:**
  1. Open New Bug, enter a title, then click Cancel.
    - expect: The dialog closes without creating a bug.
  2. Reopen New Bug, enter a title, then click the upper-right Close control.
    - expect: The dialog closes without creating a bug.
  3. Reopen New Bug, enter a title, then press Escape.
    - expect: The dialog closes without creating a bug.

#### 1.5. clicking the backdrop preserves the open form

**File:** `tests/create-bug/create-bug-backdrop.spec.ts`

**Steps:**
  1. Open New Bug and enter a title and description.
    - expect: The dialog is open with the entered values.
  2. Click the dimmed area outside the dialog.
    - expect: The dialog remains open.
    - expect: The entered values remain unchanged.
