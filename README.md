# Radiology Associates of Hollywood (RAH) — Physician Referral Demo

A lightweight, 3-page interactive microsite demonstrating the end-to-end physician referral funnel for **Geniculate Artery Embolization (GAE)** and **Uterine Artery Embolization (UAE / UFE)** across Memorial Healthcare System.

## 3 Pages Included

1. **`/` (`index.html`) — Doctor's Facebook & Instagram Feed ("In the Wild")**
   - Skeleton MVP of a referring physician's Facebook Feed and Instagram Feed/3-Card Story with RAH's sponsored GAE and UAE / UFE ads shown in context.
   - Clicking any ad CTA carries the selected condition and ad placement directly into Page 2.
2. **`/refer` (`refer.html`) — Targeted Referral Landing Page & Lead Form**
   - Clinical Reference Sheet layout tailored for South Florida referring physicians (GAE & UAE / UFE) with diagnostic imaging details, candidacy & workup checklists, a 4-step referral timeline, RAH's 12 Interventional Radiologists (part of RAH's 73 DR & IR physician team), and a streamlined callback request form.
   - Submitting the form captures the physician's contact details and opens Page 3.
3. **`/outlook` (`outlook.html`) — Microsoft Outlook Referral Inbox Mockup**
   - Realistic Outlook Web 3-pane inbox displaying the newly submitted referral lead alongside pre-seeded GAE and UAE / UFE referral notifications.

## Deploy on Vercel

Deploy directly from GitHub or via the Vercel CLI (`vercel --prod`). Static files with `cleanUrls: true` require no build step.
