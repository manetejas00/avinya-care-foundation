# Dynamic WhatsApp enquiry flow

Updated: 2 January 2027 · Branch: `feature/dynamic-whatsapp-enquiry-flow`

## Scope

All public Foundation enquiry paths use WhatsApp with a prefilled, editable message. The only public form workflows retained are:

1. The donation/UPI acknowledgement flow.
2. The official free-membership Google Form, once its URL is supplied; until then the Members page uses a WhatsApp membership enquiry.

Camp, volunteer, partnership, CSR, patient-support, screening, RAC and general enquiries do not use internal forms.

## Shared implementation

- `lib/whatsapp.ts` contains the topic metadata, standard message builder and `waLink(topic, pageUrl?)` helper.
- `components/site/WhatsAppButton.tsx` is the reusable client component. It adds the current page URL and opens WhatsApp with an editable message.
- `BRAND.whatsappNumber` is `917447441116`.

## Message contract

```text
Hello, I would like to enquire about the following:

Enquiry Details (Automatically Filled)

* Test/Package/Service Name:
* Included Tests/Services:
* Service Category:
* Website Page Link:

Patient Details (User Can Fill)

* Name:
* Age:
* Gender:
* Location:
* Preferred Appointment Date:
* Home Collection Required:
* Additional Requirements:

Please share availability and further details.
```

`Included Tests/Services` is included only when a service or package supplies items. Patient fields remain blank for the sender to complete in WhatsApp. The website does not collect those fields in a form.

## Privacy

Messages contain only general service context and the current page URL. They must not include medical reports, government IDs, payment credentials, private registration records or sensitive personal data.

## Cleanup in this branch

- Removed stale root Next.js export payloads (`_next/`, `__next*`, route `.txt` and route payload directories). The deployable site is generated into ignored `out/` by `npm run build`.
- Removed temporary root PowerShell API scripts that contained a hard-coded session token and referenced retired diagnostic bookings/doctors.
- Removed the unused `motion` dependency after scroll/GSAP-style motion code had already been removed.

## Verification

- `npm test`: 81 passed, 0 failed, 3 skipped (SQLite CLI unavailable).
- `npm run build`: passed; 37 static routes generated.
- No WhatsApp message was sent during automated checks.

## Remaining owner items

- Official free-membership Google Form URL.
- Verified 12AB, 80G, CSR-1 and PAN details.
- Approved RAC Project and member data.
- Production Hostinger SSH secrets and a successful deployment run.
