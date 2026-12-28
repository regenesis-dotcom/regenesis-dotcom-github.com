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

## Report back

Write a short report for Lys covering: the exact DNS records now on both domains (copy them from the DNS page),
which option was chosen for `regenesisventures.com`, how `info@` was created and who receives its mail, the results
of the checks above, and anything skipped or left for a human.
