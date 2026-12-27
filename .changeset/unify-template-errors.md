---
create-react-template: patch
---

Centralize HTTP and fetcher error definitions in `shared/error/catalog.ts`
across all React templates. Derive error types and HTTP status mappings from the
catalog while preserving existing error codes and messages.
