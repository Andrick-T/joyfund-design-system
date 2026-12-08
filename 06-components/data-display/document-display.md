# Document Display

## 1. Purpose

Document Display components present documents and file attachments within JoyFund interfaces.

They help users identify, review, and access relevant files associated with campaigns, beneficiaries, donations, and operational workflows.

The component provides a consistent presentation of document metadata and available actions without owning file storage, processing, or access-control logic.

## 2. Component Scope

Document Display may be used in:

- Campaign supporting documents.
- Authorized beneficiary records.
- Frontline operational workflows.
- Administrative document management interfaces.
- Donation receipts and financial records.

The information and actions displayed must depend on the user's authorized context.

## 3. Anatomy

A Document Display item may include:

1. **File icon or thumbnail:** Represents the document type.
2. **Document name:** The visible filename or approved display title.
3. **File type:** PDF, image, spreadsheet, or another supported format.
4. **File size:** Optional file size when relevant.
5. **Supporting metadata:** Upload date, document category, or associated record.
6. **Status:** Optional processing or availability status.
7. **Actions:** Available operations such as preview, download, or open.

Only relevant metadata should be displayed. Avoid unnecessarily dense file descriptions.

## 4. Variants

| Variant    | Purpose                                                       |
| ---------- | ------------------------------------------------------------- |
| List Item  | Displays a document within a file list                        |
| Compact    | Presents a minimal document reference in a dense interface    |
| Detailed   | Displays document metadata and available actions              |
| Preview    | Presents an authorized visual preview                         |
| Attachment | Represents a file associated with a form, record, or workflow |

Variants must preserve consistent document identification and action behavior.

## 5. File Type Presentation

Use recognizable icons or thumbnails to distinguish supported file categories.

Examples include:

- PDF documents.
- Images such as JPEG, PNG, and WebP.
- Text documents.
- Spreadsheets.
- Other explicitly supported file formats.

Use a generic file icon when the format is unknown or unsupported.

Do not use an extension alone as proof that a file is safe or valid.

## 6. Document States

Document Display may represent the following states:

| State       | Presentation                                          |
| ----------- | ----------------------------------------------------- |
| Available   | Document can be accessed through an authorized action |
| Uploading   | Upload is currently in progress                       |
| Processing  | Document is being processed                           |
| Failed      | Upload or processing failed                           |
| Unavailable | Document cannot currently be accessed                 |
| Restricted  | Access is not permitted in the current context        |

The component must distinguish between a file that does not exist, one that is temporarily unavailable, and one that the user is not authorized to access.

State definitions and transitions remain the responsibility of the application.

## 7. Actions and Interaction

Depending on the context, a document may expose:

- Preview
- Open
- Download
- Remove, when explicitly authorized and relevant to the workflow

Actions must be clearly labeled and accessible.

### Preview

- Provide an inline preview or dedicated viewer when supported.
- Preserve the document's aspect ratio.
- Offer an appropriate fallback for unsupported formats.
- Do not expose documents through publicly accessible preview URLs.

### Download

- Make the download action explicit.
- Preserve the original filename when appropriate.
- Use authorized, secure download mechanisms.
- Do not assume that a visible download control guarantees successful retrieval.

### Remove

- Show this action only when the current workflow permits removal.
- Require confirmation when removal is consequential.
- Keep the action separate from preview and download controls.

The component does not execute file storage operations or determine whether an action is authorized.

## 8. Privacy and Security

JoyFund may handle sensitive documents, including identity records, medical information, financial records, and beneficiary-related attachments.

Document presentation must follow strict privacy principles.

- Display documents only to authorized users.
- Enforce access restrictions on the backend for every preview and download request.
- Never rely on hidden buttons or client-side checks as authorization.
- Avoid permanent public URLs for private documents.
- Use secure, appropriately scoped access mechanisms.
- Avoid exposing sensitive filenames or metadata in public interfaces.
- Do not include document contents in URLs, analytics events, or notification previews.
- Clear sensitive previews and temporary client-side references when leaving the authorized context.
- Avoid caching private documents in shared or publicly accessible locations.

Public campaign documents must be explicitly approved for publication.

## 9. Loading, Errors, and Empty States

Document Display must handle asynchronous operations clearly.

- **Loading:** Show a restrained loading indicator or skeleton.
- **Uploading:** Communicate upload progress when reliable progress information is available.
- **Processing:** Explain that the document is not yet ready.
- **Failure:** Provide a concise explanation and an appropriate retry action when supported.
- **Unavailable:** Communicate that the document cannot currently be accessed.
- **Restricted:** Avoid revealing sensitive document details to unauthorized users.
- **Empty:** Use a contextual empty state when no documents are available.

Never present an incomplete upload or failed operation as a successfully stored document.

## 10. Responsive Behavior

### Web

- Use list or table layouts for multiple documents.
- Provide adequate space for filenames and metadata.
- Support inline previews where appropriate.
- Keep actions consistently positioned.
- Avoid excessive horizontal scrolling.

### Mobile

- Use vertically arranged document items.
- Keep filenames readable and allow wrapping where necessary.
- Make preview and download actions easy to reach.
- Use native document viewing or sharing capabilities when appropriate.
- Respect platform safe areas and accessible touch targets.

The same document and permission rules must apply across Web and native mobile implementations.

## 11. Accessibility

- Provide meaningful accessible names for documents and their actions.
- Associate file type and relevant metadata with the document entry.
- Do not rely on file icons or color alone to communicate format or status.
- Ensure all actions are keyboard accessible on Web.
- Support screen readers and dynamic text scaling.
- Provide visible focus indicators.
- Communicate upload and processing states accessibly.
- Ensure previews have appropriate accessible alternatives when possible.

Actions such as opening and downloading must have distinguishable labels.

## 12. Localization

All interface labels, action names, status messages, errors, and accessibility descriptions must use JoyFund's localization system.

- Support French and English.
- Keep internal file identifiers separate from visible filenames.
- Preserve original filenames unless an approved presentation rule requires otherwise.
- Use localized date, time, and file-size formatting.
- Avoid hardcoded interface text.

Document contents are not automatically translated by this component.

## 13. Conceptual API

| Property     | Purpose                                              |
| ------------ | ---------------------------------------------------- |
| `document`   | Document metadata supplied by the parent context     |
| `variant`    | List Item, Compact, Detailed, Preview, or Attachment |
| `name`       | Visible document name                                |
| `fileType`   | Recognized document format                           |
| `size`       | Optional file size                                   |
| `metadata`   | Optional supporting information                      |
| `status`     | Current document availability or processing state    |
| `previewUrl` | Authorized preview reference, when supported         |
| `actions`    | Actions explicitly made available by the parent      |
| `onPreview`  | Optional preview callback                            |
| `onDownload` | Optional download callback                           |
| `onRemove`   | Optional removal callback                            |

The parent application supplies document data, controls action availability, and enforces authorization. Secure access mechanisms must be handled outside the presentation component.

## 14. Boundaries

Document Display does not:

- Upload, store, or permanently delete files.
- Validate document authenticity.
- Perform antivirus or malware scanning.
- Extract or interpret document contents.
- Manage document retention policies.
- Grant access to private documents.
- Generate public access links.
- Replace secure document storage or backend authorization.
- Guarantee that a document is downloadable or previewable.
