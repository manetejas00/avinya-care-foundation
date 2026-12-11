# Performance audit

| Evidence | Result | Measurement to add |
| --- | --- | --- |
| Desktop home frame assets | 39 MiB on disk | Cold-navigation transferred bytes and loading order |
| Mobile home frame assets | 23 MiB on disk | Mobile first-render bytes, CPU and decode time |
| Doctor page frame assets | 32 MiB on disk | Asset requests before and after first interaction |
| Gallery table at 320 px viewport | 286 px scroll region holding 977 px of table content | Time to locate and activate a row action |
| Admin sidebar counters | Camp, email and activity views displayed 200 each in the session | Compare against actual totals and check whether the list cap is disclosed |

Directory sizes measure disk usage, not network transfer. No Core Web Vitals, peak-load estimates, backend timings, or SQL query plans were measured. Next evidence should include cold and warm browser traces, API latency distributions from authorized read-only requests, and query plans against a representative database. Measure payloads before deciding which admin datasets need server-side pagination.
