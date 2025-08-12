# Frontend-Backend Field Consistency Audit

## Issues Identified

### 1. Document Edit Page Content Loading Issue
**Problem**: Document edit page at `/documents/[id]/edit` doesn't properly load content into form fields.
**Root Cause**: Form data mapping from API response to form state is incomplete.

### 2. Agency Edit Page Content Loading Issue  
**Problem**: Agency edit page at `/agencies/[id]/edit` doesn't properly load agency data into form fields.
**Root Cause**: Form data mapping from API response to form state is incomplete.

### 3. Missing Admin Category Route
**Problem**: `/admin/categories/new` returns "Page Not Found" error.
**Root Cause**: Missing admin category creation page.

### 4. Field Inconsistencies Between Frontend and Backend

## Document Fields Analysis

### Backend Document Model Fields (from models/document.go):
```
- id, created_at, updated_at, deleted_at
- title, slug, abstract, content, type, status
- fr_document_number, fr_citation, cfr_citations
- publication_date, effective_date, termination_date, comment_due_date
- page_count, word_count, language, original_format, file_size, checksum
- agency_id, created_by_id, updated_by_id
- parent_document_id
- categories[], tags[], subjects[], files[]
- reviews[], comments[]
- view_count, download_count
- workflow_stage, approved_at, approved_by_id, published_at, published_by_id
- regulatory_identifier, docket_number, significant_rule, economic_impact, small_entity_impact
- accepts_comments, comment_count, comment_instructions, public_hearing_date, public_hearing_info
- visibility_level, is_public
- regulation_count, regulation_relationships[]
```

### Backend Document API Create Request (from handlers/documents.go):
```
- title (required), abstract, content, type (required)
- agency_id (required), category_ids[], tag_ids[], subject_ids[]
- publication_date, effective_date, termination_date, comment_due_date
- fr_document_number, fr_citation, cfr_citations[], docket_number, regulatory_identifier
- accepts_comments, comment_instructions, public_hearing_date, public_hearing_info
- significant_rule, economic_impact, small_entity_impact
- visibility_level, is_public
```

### Backend Document API Update Request (from handlers/documents.go):
```
- title, abstract, content, type
- category_ids[], tag_ids[], subject_ids[]
- publication_date, effective_date, termination_date, comment_due_date
- fr_document_number, fr_citation, cfr_citations[], docket_number, regulatory_identifier
- accepts_comments, comment_instructions, public_hearing_date, public_hearing_info
- significant_rule, economic_impact, small_entity_impact
- visibility_level, is_public
```

### Frontend Document Form Data (from types/index.ts):
```
- title, slug, abstract, content, type, status
- fr_document_number, fr_citation, cfr_citations
- publication_date, effective_date, termination_date, comment_due_date
- page_count, word_count, language, original_format, file_size, checksum
- agency_id, created_by_id, updated_by_id, parent_document_id
- category_ids[], tag_ids[], subject_ids[]
- regulatory_identifier, docket_number, significant_rule, economic_impact, small_entity_impact
- accepts_comments, comment_count, comment_instructions, public_hearing_date, public_hearing_info
- visibility_level, is_public
- view_count, download_count
```

### Frontend Document Edit Form (from documents/[id]/edit/page.tsx):
```
- title, abstract, content, type
- agency_id, category_ids[], tag_ids[], subject_ids[]
- publication_date, effective_date, termination_date, comment_due_date
- fr_document_number, fr_citation, cfr_citations, docket_number, regulatory_identifier
- accepts_comments, comment_instructions, public_hearing_date, public_hearing_info
- page_count, word_count, language, original_format, file_size, checksum
- visibility_level, is_public, significant_rule, economic_impact, small_entity_impact
```

## Agency Fields Analysis

### Backend Agency Model Fields (from models/agency.go):
```
- id, created_at, updated_at, deleted_at
- name, short_name, slug, description
- website, email, phone, address, city, state, zip_code, country
- parent_agency_id
- is_active, agency_type, jurisdiction, established_at
- logo_url, primary_color, secondary_color
- document_count, active_documents, recent_documents (computed)
- documents[], users[]
- regulation_count, regulation_relationships[]
```

### Backend Agency API Create Request (from handlers/agency.go):
```
- name (required), short_name, slug, description
- website, email, phone, address
- agency_type, jurisdiction, is_active
```

### Backend Agency API Update Request (from handlers/agency.go):
```
- name, short_name, slug, description
- website, email, phone, address
- agency_type, jurisdiction, is_active
```

### Frontend Agency Form Data (from agencies/[id]/edit/page.tsx):
```
- name, short_name, description, agency_type
- website, email, phone, fax, address, city, state, zip_code, country
- logo_url, parent_agency_id, is_active, established_date, jurisdiction
- mission_statement, contact_person, contact_title, contact_email, contact_phone
```

## Category Fields Analysis

### Backend Category Model Fields (from models/category.go):
```
- id, created_at, updated_at, deleted_at
- name, slug, description
- parent_category_id, parent_category, sub_categories[]
- color, icon, sort_order, is_active
- document_count (computed)
- documents[]
- regulation_count, regulation_relationships[]
```

### Backend Category API Create Request (from handlers/categories.go):
```
- name (required), slug (required), description
- color, icon, sort_order, parent_category_id, is_active
```

### Backend Category API Update Request (from handlers/categories.go):
```
- name, slug, description
- color, icon, sort_order, parent_category_id, is_active
```

## Key Issues Found

### Document Issues:
1. **Missing agency_id in UPDATE**: Backend update handler doesn't accept agency_id changes
2. **CFR Citations format**: Backend expects array, frontend sends string
3. **Form loading**: Edit form doesn't properly populate all fields from API response

### Agency Issues:
1. **Missing fields in backend API**: Backend doesn't handle city, state, zip_code, country, logo_url, primary_color, secondary_color, established_at, parent_agency_id
2. **Extra fields in frontend**: Frontend has fax, mission_statement, contact_* fields not in backend
3. **Form loading**: Edit form doesn't properly populate all fields from API response

### Category Issues:
1. **Missing admin route**: `/admin/categories/new` page doesn't exist
2. **Field consistency**: Backend and frontend mostly aligned but need verification

## Recommended Actions:
1. Fix document edit form data loading
2. Fix agency edit form data loading  
3. Create missing admin category page
4. Standardize all API endpoints to handle same field sets
5. Update frontend forms to match backend capabilities
6. Add comprehensive field validation
