# Recommended action plan

1. **P0** Remove the public credential hint, rotate the affected credential and review sessions.
2. **P0** Remove the deployment credential fallback and rotate any credential it could expose.
3. **P1** Replace force seeding in routine releases with scoped, transactional changes and test recovery.
4. **P1** Establish a disposable MySQL staging fixture and exercise each admin mutation with readback and cleanup.
5. **P1** Verify roles, object access, uploads, validation and export permissions across PHP and Node.
6. **P1** Document PHP and Node route, role and storage parity with contract tests where needed.
7. **P2** Finish the screenshot matrix before changing responsive code.
8. **P2** Improve narrow admin listings in the shared table and size touch targets, filters and dialogs.
9. **P2** Profile the initial animation requests and defer assets that do not contribute to the first render.
10. **P3** Inventory unreachable scripts and consolidate only code confirmed to duplicate behavior.
