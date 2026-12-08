---
title: "What a pre-Y2K pop punk anthem can teach you about security"
description: "what 1999's 'My own worst enemy' can teach us about the dangers of Agentic Offensive Frameworks."
pubDate: 2026-12-07
# updatedDate: 2026-12-07
# ogImage: images/what-a-pre-y2k-pop-punk-anthem-can-teach-you-about-security/cover.png
tags: ["security","ai"]
# pinned: true
draft: true
---
- Theme
  - Lit's My Own Worst Enemy is topical for a couple of reasons.  The theme of the song is about how the main character is responsible for thier own problems.
    - This works hand in hand with how Agentic Offensive Frameworks are taking advantage of stolen credential material to compromise accounts. 
    - thematically, smoke alarm is going off and theres a cigarette still burning (You didn't fix the problem of course there is an alarm).  It's a weak comparison but it might get the point across. This applies to something like n-day and exploit_agent.  Read anthropics read team article about patch diffing to fully understand what you are talking about. 
    - Also, the song came out in 1999 on the precipice of another potentially over hyped problem, Y2K.  The problem did exist but work to prevent largely prevented any major outages.  Some credit the diligence of coders correcting the code, others believe that it was an example of an overhyped problem.
    - We can talk through the hype cycle of Agentic Frameworks.
    - tough conversations need to be had.  If a tool is telling you CVE xyz is on the KEV list and it was listed on the KEV list more than 28 days ago, there is a chance that exploit has POC Code, and its a matter of time before an attacker armed with an AI based attack framework finds you and exploits the vulnerability.  To quote the source song, thats the cigarette still burning, thats the fire waiting to happen. Compromise is inevitable but breaches are avoidable (I heard that from the CEO of Randori when I first started working there)  Is that a conclusion worth working toward in the blog post?

## Please tell me _whyyy_

The recent rise of AI, and Agentic Offensive Frameworks had me thinking about 1999.  For two reasons specifically.

1. Lit's My Own Worst Enemy was released.
2. Y2K was breathing down our necks and set to pose a huge problem for the banking industry.

Michael, its 2026, we survived Y2K and what does 1999's absolute banger of a hit really tell us about the state of cyber security today?

Great question fictional reader!

Lets look at the two items for what they are.

Lit's My Own Worst Enemy focuses the listener on the exploits of the songs protagonist.  Constantly missing the warning signs that caused some form of self inflicted harm.  While the song itself leans a bit hard into the self deprecating negative self talk, the lessons learned are still there.  The line that sticks out for me, you know the one about cigarettes and smoke alarms lends itself nicely to the cyber security landscape. 

Y2K was a pretty serious bug that needed to be addressed, and thankfully it did have a dedicated timeline.  At midnight 1999 one of two things could have happened, machines could have rolled over to 1900 [VERIFY: what date was actually going to show up if the work wasn't done]and cause the end of the world as we know it or calmly roll over to 2000.  With hard work and dedication Y2K was avoided, and resulted in only small issues if any at all. [VERIFY: what were the actual impacts of Y2K].

I think the two meet in the middle.  The Agentic Offensive Framework, as branded by Google Threat Intelligence Group, brings an unprecedented level of speed and accuracy to AI based threats.  While other technologies like Anthropics exploit_agent [VERIFY: name of the tool/technology] has been working on patch diffing to generate an N-day vulnerability before anyone has a chance to successfully patch.   AI is a threat that is looming, and based on findings from the FBI we can see that ARTEX and the like are decent at finding a way to take over an account once they have a chance to operate. [VERIFY: find FBI findings that cite the time from 3-5 hours]  Some would argue the threat is here, but for comparison sake, we don't know when AI is going to crest the hill of fully autonomous attack and penetration.  While we are waiting for the eventual robot uprising we can't ignore whats currently burning in the ash tray.

## The smoke alarm is going off

What do we know about AI based threats today?

- They are fast
- They are noisy
- They are relatively easy to detect thanks to the efforts of the CTI community.  That, and they leave a lot of artifacts that set them apart from human operators.

The way that they attack is the shocking thing about them.  They employ the same techniques as a human adversary.  Lets use this years Verizon Data Breach Incidents Report as an anchor.  We know that an alarming number of vulnerable instances remain unpatched up to four weeks after they have been added to the CISA Known Exploited Vulnerabilities list.  According to VulnCheck about 72.9% of those on the CISA KEV list have publicly available exploit code.

### Where AI Changes the game

Understanding that vulnerable system information is just a Shodan search away, we have frameworks like ARTEX that can create and manage their own agents using the planner capability in the framework.  Adversaries could task ARTEX with discovering vulnerable services with Shodan and Censys searches, place those targets in the scope for ARTEX and sit back and watch as ARTEX attempts to compromise each service.  Meanwhile, the planner is setting the intention for each worker.  This is shockingly effective as each active ARTEX instance could potentially replace multiple human attackers.

## The car is in the front yard

We need to take a serious look at our own security posture, and behavior.  The alarms are going off, and we've ignored the warning signs of our own behavior and that is turning us into our own worst enemy.