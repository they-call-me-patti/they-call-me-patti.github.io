---
title: "NemesIIS not just another Resident Evil boss"
description: "The marketing is now the final boss of your organization's security posture."
pubDate: 2026-12-11
# updatedDate: 2026-12-09
# ogImage: images/nemesiis-not-just-another-resident-evil-boss/cover.png
tags: ["security"]
# pinned: true
draft: false
---
## Your cyber security marketing is enabling the adversary

![Cyber Security Headlines detailing the attack from Dec 8 -10.](images/nemesiis-not-just-another-resident-evil-boss/image-2.png)

In my line of work, dealing typically with external attack surface management, we like to point out that the marketing department brings the most shadow IT to the business (anecdotal not empirical evidence) by creating campaigns and microsites that harness WordPress plugins for contact forms.  Contact forms that potentially cause data leaks because the site and underlying information is neglected until someone finds a vulnerable form with a Shodan scan. Companies don't normally see what happens until after the data is scraped and leaked through a Telegram channel or listed for sale on a data leak site.

In the race to be first, security firms are rushing out research on freshly patched vulnerabilities. It's how a firm shows its value and, by extension, markets what it can do. But a patch and a public PoC landing within hours of each other is a hard pill to swallow. Even when a write-up stops short of releasing exploit code, it can explain enough about the vulnerability, and point to enough of the patch, to give attackers a head start. That's what happened here: Microsoft shipped a major patch for IIS, and within hours, research was out detailing how to exploit it.

We are in new territory with AI-enabled attackers.  The speed at which a capable adversary or a nation state can perform patch diffing and come up with an exploit for the cost of a latte is quickly becoming the norm.  I performed a similar test by uploading the transcript of a Fortra talk about browser hijacking and cookie theft by injecting shellcode into the Chrome process and starting a Chrome DevTools Protocol server.  The total cost to build the exploit was ~$6 using Flint40B from Recursive SI. (I might create a blog post about that).

## Not your dad's Log4j

I don't believe that we have seen a vulnerability of this magnitude since Log4j hit the scene.  

The main difference between Log4j and NemesIIS is where the pain sits. Log4j was hard to _find_.  It was a Java logging library buried inside apps and vendor products, but once you found it you could defuse it in place by setting `formatMsgNoLookups` or by ripping the JndiLookup class out of the jar until the official patch landed.  I distinctly remember all of the VMSAs being released while I was at Carbon Black when this was all going down.  NemesIIS by comparison is easy to find because it lives in the .NET Framework on any IIS server running classic ASP.NET. However, there isn't a simple configuration switch to flip this time.

The fix to the vulnerability is the December .NET Framework update plus a restart.  Until you can handle that downtime, the only other cover is in front of the server through a WAF or restricting access to the server. I was listening to an episode of [Breach Please](https://www.youtube.com/watch?v=I3Q1oByXg0U) where the host described an organization that confirmed it was being hit by NemesIIS, and its infrastructure team still didn't want to take systems down to patch because of the downtime, in the middle of an active incident.  NemesIIS is now listed in the CISA KEV list, and if the Verizon Data Breach Investigation Report can tell us anything, historically the median time for an organization to patch is 43 days.  CISA has a deadline of Dec 12th for agencies to patch the vulnerability. [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

Because the impact is similar but the mitigation is vastly different, it is now more important that vulnerabilities like this get less time in the limelight.  We have seen in the last few months the explosion in popularity of *2shell vulnerabilities, to the point that people are registering domains in preparation to release their research as soon as the coordinated disclosure is done and the patch is released. SOCRadar's CEO Huzeyfe Onal just pushed out a LinkedIn post treating these domain registrations as a source of threat intelligence: spot the domain and that could be a leading indicator that a new vulnerability is about to be disclosed.

![SOCRadar CEO suggesting that new 2shell site registrations could be used to prepare for the next vulnerability release](images/nemesiis-not-just-another-resident-evil-boss/image-3.png)

I'm not sure I've seen the InfoSec social media space lit up like this since Log4j, except for maybe EternalBlue or Zerologon Windows Server exploits.

![Infosec professionals are weighing in on the impact that NemesIIS brings to bear.](images/nemesiis-not-just-another-resident-evil-boss/image-4.png)


## What can you do?

**Listen to the warnings**  Work out your patching strategy now.  If you pay for an exposure management service, look at your tooling.  If you don't, head over to Shodan and start looking.  If you're not looking, someone else is, and they are going to capitalize on it.

![An example of a Shodan search quickly looking for exposed IIS servers](images/nemesiis-not-just-another-resident-evil-boss/image-5.png)

**Patch and restart** The cumulative update is not enough; the .NET Framework update needs to be applied.  If you suspect that your server has been compromised, rotate the machine keys.  It is possible for an attacker with stolen machine keys to still run code even on patched systems.

## Patch & remediation

**Official advisory:** [Microsoft Security Update Guide: CVE-2026-142748](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)

1. **Install the December 8, 2026 .NET Framework security update** that matches each server's Windows and .NET Framework version. The Windows cumulative update on its own does **not** fix NemesIIS.
2. **Restart the server** once the update is installed.
3. **Patch internet-facing IIS first**, including servers behind Exchange/OWA, SharePoint, WSUS and RD Web Access.
4. **Treat any server left exposed and unpatched after Dec 8 as possibly compromised.**
   - Check web roots for `.aspx` files created or modified since Dec 8.
   - Look for unexpected processes started by `w3wp.exe`.
   - Rotate ASP.NET machine keys. Attackers have been stealing them, and stolen keys can still work after you patch.
5. **Can't patch today?** Restrict access to the server or put a WAF rule in front of it (Azure WAF and Cloudflare both have rules for this). That's a stopgap, not a fix.

ASP.NET Core and .NET 5+ are **not** affected. Only classic ASP.NET on .NET Framework is.

**More guidance:** [UK NCSC alert](https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet) · [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)