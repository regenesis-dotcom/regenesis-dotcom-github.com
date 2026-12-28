# GoDaddy and Microsoft 365 setup for regenesis-capital.com

Instructions for a Claude agent working in the browser (Claude in Chrome), on behalf of a Regenesis colleague who
is logged in to GoDaddy. The leading underscore keeps this file off the public website (GitHub Pages builds with
Jekyll, which skips such files); it is still readable in the public GitHub repository, so it holds no secrets.

## Context

- The Regenesis Capital website lives in the GitHub repository `regenesis-dotcom/regenesis-dotcom-github.com` and is
  served by GitHub Pages. Its custom domain has moved from `regenesisventures.com` to `regenesis-capital.com` (the
  repository's `CNAME` file). The GitHub side is done.
- Both domains are registered at GoDaddy and their DNS is hosted there (nameservers `*.domaincontrol.com`).
- `regenesis-capital.com` currently shows a GoDaddy parking page. Its email already runs on Microsoft 365 bought
  through GoDaddy ("Email & Office").
- `regenesisventures.com` currently points at GitHub Pages and must stop doing so. Its email is a separate
  Microsoft 365 setup and must keep working.
- `regenesis-ventures.com` (with a hyphen) is a third domain at GoDaddy, carrying a GoDaddy Website Builder page
  ("Regenesis Ventures", French "coming soon" text). It is what search engines show for "Regenesis Ventures".

## Status (28 Dec 2026)

- Task 1: done. `regenesis-capital.com` serves the site over HTTPS.
- Task 2: done, option A. `regenesisventures.com` (and `www`) 301-redirects to `https://regenesis-capital.com/`.
- Task 3: not confirmed. Check whether `info@regenesis-capital.com` exists before redoing it.
- Tasks 4 and 5: to do.

## Rules

- Never touch MX records, TXT records (`MS=…`, `v=spf1…`, `NETORGFT…`), or anything named `autodiscover`,
  `_dmarc`, `selector1._domainkey`, `selector2._domainkey`, `lyncdiscover`, `sip`, `_sip*`, `enterpriseregistration`
  or `enterpriseenrollment`. They carry the email.
- Before deleting any record, read it back to the human and get a yes.
- Stop and ask the human on any login, two-factor prompt, payment, upsell, plan change or anything that costs money.
- Change only the records listed below. If the page looks different from what is described, describe what you see
  and ask rather than guess.

## Task 1: point regenesis-capital.com at GitHub Pages

GoDaddy → My Products → `regenesis-capital.com` → DNS (Manage DNS).

1. If the domain has **Forwarding** set (DNS page, Forwarding section) or is listed as **parked**, remove the
   forwarding/parking. GoDaddy may warn that this changes DNS records: that is expected.
2. In DNS Records, delete the `A` records for `@` that point to `15.197.148.33` and `3.33.130.190` (GoDaddy's
   parking servers). Confirm with the human first.
3. Add four `A` records, name `@`, TTL 1 hour (or default):
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Set `www` as a `CNAME` to `regenesis-dotcom.github.io` (edit the existing `www` record if there is one, which
   currently points to `@`).
5. Optional, only if the form accepts it: four `AAAA` records, name `@`: `2606:50c0:8000::153`,
   `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

Check: after a few minutes, open `https://dns.google/resolve?name=regenesis-capital.com&type=A`. The `Answer` list
should hold the four `185.199.*` addresses and nothing else. `https://dns.google/resolve?name=regenesis-capital.com&type=MX`
must still show `regenesiscapital-com02c.mail.protection.outlook.com`.

## Task 2: stop regenesisventures.com pointing at GitHub Pages

The site no longer serves this domain. Left pointing at GitHub, it shows a GitHub 404 and anyone could claim the
domain with their own GitHub Pages site, so its web records must go.

GoDaddy → My Products → `regenesisventures.com` → DNS.

Ask the human which they want, then do only that:

- **A. Redirect (default suggestion):** in the Forwarding section, forward `regenesisventures.com` to
  `https://regenesis-capital.com`, type **Permanent (301)**, "Forward only" (no masking). GoDaddy replaces the `@`
  A records itself.
- **B. Off:** delete the four `A` records for `@` that point to `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`, and the `www` CNAME if it points to `regenesis-dotcom.github.io`.

Either way the MX and TXT records stay. Check: `https://dns.google/resolve?name=regenesisventures.com&type=A` no
longer lists any `185.199.*` address, and `…&type=MX` still shows `regenesisventures-com.mail.protection.outlook.com`.

## Task 3: create info@regenesis-capital.com

Microsoft 365 for `regenesis-capital.com` is managed through GoDaddy.

1. GoDaddy → My Products → **Email & Office** → open the Microsoft 365 account for `regenesis-capital.com`. Find the
   link to the **Microsoft 365 admin center** (or go to `https://admin.microsoft.com` and have the human sign in
   with that account's admin login).
2. Check the address is free: Users → Active users, and Teams & groups → Shared mailboxes. If
   `info@regenesis-capital.com` already exists, stop and report it.
3. Create it as a **shared mailbox** (free, no licence): Teams & groups → Shared mailboxes → Add a shared mailbox.
   - Name: `Regenesis Capital`
   - Email: `info` @ `regenesis-capital.com`
4. Members: ask the human who should read it, and add those users. Only users of this same Microsoft 365 account
   can be members; people on `@regenesisventures.com` are a separate account and cannot be added. If they should
   receive it, ask the human whether to (a) set forwarding on the shared mailbox to their addresses (Exchange admin
   center → Recipients → Mailboxes → `info@` → Mail flow settings → Email forwarding), or (b) buy a licence and
   make `info@` a normal user. Do not buy anything without the human's explicit yes.
5. If GoDaddy's version of the admin center has no Shared mailboxes page, stop and report what it offers instead.

Check: the human sends a test email from another address to `info@regenesis-capital.com` and it arrives where
intended.

## Task 4: redirect regenesis-ventures.com to regenesis-capital.com

The aim: every visit and every search engine following `regenesis-ventures.com` lands on
`https://regenesis-capital.com/` through a permanent (301) redirect, as `regenesisventures.com` already does.

1. GoDaddy → My Products → find the **Website Builder** (or "Websites + Marketing" / "Airo") site attached to
   `regenesis-ventures.com`. Ask the human before changing it: the site must stop being published on this domain
   (unpublish it, or disconnect the domain from it). Do not cancel or delete any paid product without an explicit
   yes; unpublishing is enough.
2. GoDaddy → My Products → `regenesis-ventures.com` → DNS → **Forwarding**: forward `regenesis-ventures.com` to
   `https://regenesis-capital.com`, type **Permanent (301)**, "Forward only" (no masking). If GoDaddy offers to
   forward `www` too, accept.
3. Leave every MX and TXT record as it is.

Check: `https://dns.google/resolve?name=regenesis-ventures.com&type=A` no longer lists `76.223.105.230` or
`13.248.243.5` (the Website Builder), and opening `http://regenesis-ventures.com` in a new private window ends on
`https://regenesis-capital.com/`. Changes can take up to an hour.

## Task 5: verify regenesis-capital.com with Google and Bing

This lets the owner see how the site appears in search and submit its sitemap. The human needs a Google account
and a Microsoft account; each service gives a verification value that the agent cannot invent.

1. With the human: open `https://search.google.com/search-console`, add a **Domain** property for
   `regenesis-capital.com`. Google shows a TXT record value starting `google-site-verification=`.
2. GoDaddy → `regenesis-capital.com` → DNS → **Add** a `TXT` record, name `@`, value exactly as Google shows it.
   Add it as a new record: do not edit or replace the existing TXT records (`MS=…`, `v=spf1…`).
3. Back in Search Console, press **Verify** (it can take a few minutes). Then Sitemaps → submit
   `https://regenesis-capital.com/sitemap.xml`, and URL inspection → `https://regenesis-capital.com/` →
   **Request indexing**.
4. With the human: open `https://www.bing.com/webmasters`, choose **Import from Google Search Console** (no extra DNS
   record needed). If import is not offered, Bing gives its own TXT or CNAME value; add it the same way as step 2.
   Submit the same sitemap there. Bing also feeds ChatGPT search and Copilot.

Check: both consoles show the domain as verified and the sitemap as "Success" (or "Pending" on the first day).

## Report back

Write a short report for Lys covering: the exact DNS records now on both domains (copy them from the DNS page),
which option was chosen for `regenesisventures.com`, how `info@` was created and who receives its mail, what was done
with the Website Builder site on `regenesis-ventures.com`, whether Google and Bing verified the domain, the results of
the checks above, and anything skipped or left for a human.
