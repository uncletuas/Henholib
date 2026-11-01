# Validation Evidence

**Project:** Loopital Doc on Nigeria's sovereign AI stack (N-ATLaS)
**Host validated:** https://henholib.loopital.com
**Captured:** 2026-10-12, from the live production deployment

This file records how the artefact was tested and what the testing showed. It is
written to match what is verified today. Where live-user validation is still in
progress, it says so plainly rather than overclaiming.

---

## 1. Automated test suite (gates every deploy)

The build cannot ship unless the full suite passes. The deploy pipeline runs it
as a hard gate before any restart.

```
== API suite (gate)
 Test Files  58 passed (58)
      Tests  507 passed (507)
== HMS7 suite (gate)
 Test Files  1 passed (1)
      Tests  10 passed (10)
== DEPLOY OK
```

Coverage relevant to the N-ATLaS build: the stack switch, the voice-turn service,
the speech router, the safety wrapper, and the login/auth paths. The safety
wrapper is validated to run the emergency check before any model call, so a
dangerous message cannot reach the model unscreened on either stack.

---

## 2. Live deployment on real infrastructure and real data

The sovereign host is not a sandbox. It runs on the production server against the
same PostgreSQL database that loopital.com uses, so accounts, patient records and
the facility directory are real, not seeded fixtures. One patient account works
across both hosts.

Post-deploy smoke test, run automatically after each release:

```
== smoke
   loopital.com         /              200
   loopital.com         /hospitals     200
   loopital.com         /academy       200
   loopital.com         /hub/health    200
   hms7.loopital.com    /login         200
   zina.loopital.com    /              200
== DEPLOY OK
──> DEPLOYED d81745e
```

---

## 3. Stack-isolation validation (live benchmark of sovereignty)

The most important thing to validate for Track 02 is that the sovereign host uses
only Nigerian AI with no foreign-model fallback. Verified from the open internet:

```
-- /api/portal/doc/live (the Gemini live-voice route) --
  loopital.com               401 Unauthorized   (route present)
  henholib.loopital.com      404 Not Found       (route not exposed)
```

Result: the Gemini real-time voice path is absent on the sovereign host at the
proxy, and blocked again inside the application (`503 "Live voice is not
available on this deployment"`). A reviewer can reproduce this with a single
curl.

---

## 4. Login / availability validation

The sovereign host was validated to sign users in without an SMS code (the panel
can test freely), while loopital.com keeps full SMS verification. Confirmed:

```
DOC_AI_STACK=ncair                        (set on the sovereign process)
[OTP] NCAIR deployment - phone OTP step-up disabled (password-only sign-in)
POST /api/portal/auth/phone-login (bad creds) -> 401   (correct auth, not a 500)
```

Before this, a Do-Not-Disturb number produced a 500 on login; the fix was
validated by the 401 above and the clean boot log.

---

## 5. Real-user validation harness (in progress)

Each real interaction is logged for the Track 02 evidence count by
`naic/server/tools/make_evidence.py`, which records, per turn: language detected,
transcript, N-ATLaS reply, latency, and model used, into an evidence file
(`evidence.csv`, git-ignored so no personal data is committed).

**Honest status:** structured real-user sessions and model-level benchmarks
(transcription accuracy per language, end-to-end latency) require the hosted
N-ATLaS inference endpoint to be online. That is the one remaining dependency.
Until it is live, the figures that need the model answering are not yet
available, and this document does not invent them. The system, integration,
deployment, and sovereignty validations above are complete and reproducible
today.

---

## What a reviewer can reproduce right now

1. Open https://henholib.loopital.com - loads, noindex, shares the loopital.com database.
2. `curl -I` the live-voice route on both hosts - 404 on sovereign, 401 on Gemini.
3. Run `verify.sh` - full public differentiation report.
4. Run the test suite - 507 + 10 green.
