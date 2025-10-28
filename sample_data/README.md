# Sample Data Upload Templates

These CSV files are templates for uploading data into the Tallac system.

## Files Included:

### 1. territories_template.csv
Upload territories using this file at: `/territories/upload`
- Fields: name, region, doingBusinessAs, status, territoryOwner, mobile, address, territoryManager, email, mapAddress
- Only Corporate Admin can upload

### 2. prospects_template.csv
Upload prospects using this file at: `/prospects/upload`
- Fields: firstName, lastName, company, email, phone, status, assignedUserId
- All authenticated users can upload

### 3. companies_template.csv
Upload companies using this file at: `/companies/upload`
- Fields: name, email, phone, address, status
- All authenticated users can upload

## How to Use:

1. Download the template file
2. Open in Excel or Google Sheets
3. Fill in your data (keep header row)
4. Save as CSV file
5. Use the upload feature in the frontend or call the API directly

## Notes:

- Leave `assignedUserId` empty if you don't have a user ID
- Status values for prospects: new, contacted, qualified, converted, lost
- Status values for companies: Active, Inactive
- Email addresses should be valid format

