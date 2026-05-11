# Security Specification - Lions Club Kurunegala Apex Roar

## Data Invariants
1. Only authorized admins (listed in `/admins/`) can perform write operations (create, update, delete) on any collection.
2. Public can read `members`, `events`, and `gallery` collections.
3. Member order must be a number.
4. Timestamps must be server-generated.
5. All IDs must be valid alphanumeric strings.

## The Dirty Dozen (Attacker Payloads)
1. **Unauthorized Write**: Non-admin attempting to add a new member.
2. **Identity Spoofing**: User attempting to set themselves as an admin by writing to `/admins/`.
3. **Invalid ID**: Document ID injection with 1MB of junk characters.
4. **Member Role Escalation**: Attempting to change an admin's role field (if it existed in a user profile).
5. **PII Leak**: Non-admin attempting to list the `/admins/` collection.
6. **Bypassing Validation**: Adding a member without a name or role.
7. **Future Dating**: Attempting to set a `createdAt` date in the future.
8. **Shadow Field Injection**: Adding `isVerified: true` to a member document when it's not in the schema.
9. **Terminal State Break**: Attempting to set an event date to a string instead of a timestamp/date-time string.
10. **Query Scraping**: Attempting a blanket `list` on a sensitive collection (not applicable here as most is public, but still guarded).
11. **Resource Exhaustion**: Uploading a 10MB string as a bio.
12. **Relationship Orphan**: Creating an event linked to a non-existent parent (not applicable for these flat collections).

## Test Runner
A `firestore.rules.test.ts` will verify these rejections.
