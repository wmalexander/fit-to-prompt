/**
 * Fit to Patch issue data. Newest first. This file is the source of truth for the
 * /security/ archive and is updated by /build-security-issue on every run.
 */
const PATCH_DATA = {
    meta: {
        title: "Fit to Patch",
        subtitle: "The daily web security briefing",
        buttondownUsername: "fittopatch",
        lastUpdated: "2027-01-02"
    },
    issues: [
        {
            date: "2027-01-02",
            issueNumber: 60,
            title: "A TranslatePress flaw can hand attackers a WordPress admin account",
            summary: "A TranslatePress account takeover flaw, a Contest Gallery code execution bug and fake MCP packages that steal secrets lead today.",
            url: "https://fittoprompt.com/security/issues/2027-01-02.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2027-01-01",
            issueNumber: 59,
            title: "Craft CMS sites can be attacked with no login, so update now",
            summary: "A no-login Craft CMS flaw, a CI compromise at ProjectDiscovery and an exploited HaloPSA bug lead today.",
            url: "https://fittoprompt.com/security/issues/2027-01-01.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-12-31",
            issueNumber: 58,
            title: "ShortPixel, on 300,000 WordPress sites, needs an update to 6.6.4",
            summary: "A ShortPixel code execution flaw, four ws crash bugs for Node.js and newly confirmed PaperCut attacks lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-31.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-12-30",
            issueNumber: 57,
            title: "Livewire lets strangers run code on Laravel sites, so update to 4.4.14",
            summary: "A no-login Laravel Livewire flaw, a remote Linux kernel bug and newly exploited GLPI and HTML checker flaws lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-30.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-29",
            issueNumber: 56,
            title: "Attackers are reading mail through a mailcow flaw, so update to 2026-12b",
            summary: "A mailcow webmail flaw under attack, PaperCut’s fixes and two node-forge certificate bugs lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-29.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-28",
            issueNumber: 55,
            title: "ActiveMQ brokers with WebSockets on can be taken over with no login",
            summary: "A no-login code execution flaw in Apache ActiveMQ, an unfixed Cacti admin bypass and a Vim text-file flaw lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-28.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-27",
            issueNumber: 54,
            title: "A PHP sign-on library can accept forged signatures, so check yours",
            summary: "A forged-signature flaw in xmlseclibs, leaked CI secrets at Open Mercato and an unreleased Socket.IO crash fix lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-27.html",
            pressure: "elevated",
            itemCount: 15
        },
        {
            date: "2026-12-26",
            issueNumber: 53,
            title: "WordPress upload plugins are being mass-attacked, and Adminer has a critical fix",
            summary: "A web shell campaign against WordPress upload plugins, a login-page code execution flaw in Adminer, and authentik login bypasses lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-26.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-25",
            issueNumber: 52,
            title: "A PyPI AI package stole keys, and Linux’s anacron hid a backdoor",
            summary: "Malicious AdalFlow releases on PyPI stole developer secrets, Argo CD flaws now have CVE numbers, and Debian testing and Ubuntu 26.10 shipped a backdoored anacron.",
            url: "https://fittoprompt.com/security/issues/2026-12-25.html",
            pressure: "elevated",
            itemCount: 14
        },
        {
            date: "2026-12-24",
            issueNumber: 51,
            title: "Movable Type and Forgejo are under attack, so patch both today",
            summary: "Exploited flaws in Movable Type and Forgejo, about 1,000 WordPress sites with hidden SyncPress plugins, and a GiveWP administrator takeover lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-24.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-12-23",
            issueNumber: 50,
            title: "The W3C was breached through its HTML validator, so patch yours",
            summary: "The Nu HTML Checker flaw used against the W3C, unauthenticated code execution in self-hosted eve and vm2, and an unfixed Yii 2 grid add-on lead today.",
            url: "https://fittoprompt.com/security/issues/2026-12-23.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-22",
            issueNumber: 49,
            title: "Unmerged pull requests ran attacker code, and three plugins allow takeover",
            summary: "Attacker pull requests ran code in CI and preview builds, Bricksforge, PasswordFree and Live Preview allow unauthenticated takeover, and pymilvus 3.0.6 carried a credential stealer.",
            url: "https://fittoprompt.com/security/issues/2026-12-22.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-21",
            issueNumber: 48,
            title: "Keycloak logins can be hijacked, and four WordPress plugins have critical holes",
            summary: "A critical Keycloak bypass has a public exploit and suspected attacks, User Forms and Photo & Video Reviews for WooCommerce allow unauthenticated takeover or code upload, and eight Mitel MiCollab flaws are exploited.",
            url: "https://fittoprompt.com/security/issues/2026-12-21.html",
            pressure: "high",
            itemCount: 11
        },
        {
            date: "2026-12-20",
            issueNumber: 47,
            title: "A cPanel backup plugin is under attack, and a Linux kernel TCP bug needs a reboot",
            summary: "CISA says attackers are exploiting the Acronis Backup plugin for cPanel, the critical Linux kernel TCP flaw can be reached without Multipath TCP, and fake fixes on GitHub issues push malware.",
            url: "https://fittoprompt.com/security/issues/2026-12-20.html",
            pressure: "high",
            itemCount: 6
        },
        {
            date: "2026-12-19",
            issueNumber: 46,
            title: "FortiWeb firewalls are being taken over, and hacked WordPress sites push a backdoor",
            summary: "FortiWeb has an exploited login bypass, CISA flags Grafana and Argo CD, hacked WordPress sites spread the SUOMIRAT backdoor, and 1Password explains how a fake job interview led to its breach.",
            url: "https://fittoprompt.com/security/issues/2026-12-19.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-12-18",
            issueNumber: 45,
            title: "Node.js 26 JSON.parse can run attacker code, and a WordPress plugin is under attack",
            summary: "Node.js 26 has a critical JSON.parse flaw fixed in 26.15.1, Meta Box AIO lets visitors create administrators and is being attacked, PHP fixes 15 bugs, and Drupal JSON:API joins CISA's exploited list.",
            url: "https://fittoprompt.com/security/issues/2026-12-18.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-12-17",
            issueNumber: 44,
            title: "Next.js, Apache and Cisco flaws are under attack, and PHP ships a critical fix today",
            summary: "CISA says attackers are exploiting Next.js, Apache httpd, Tomcat and Cisco firewalls, PHP releases a critical security fix today, and Redis confirmed a CI breach.",
            url: "https://fittoprompt.com/security/issues/2026-12-17.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-16",
            issueNumber: 43,
            title: "Two exploited server flaws hit ONLYOFFICE and vCenter, and Gravity Forms has a critical bug",
            summary: "CISA says attackers are exploiting ONLYOFFICE Workspace and VMware vCenter, Gravity Forms, User Frontend and Master Addons have critical WordPress bugs, and Next.js fixed eight security issues.",
            url: "https://fittoprompt.com/security/issues/2026-12-16.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-12-15",
            issueNumber: 42,
            title: "A worm now hunts unpatched IIS servers, and two WordPress plugins allow takeovers",
            summary: "A self-spreading worm is scanning for IIS and ASP.NET servers missing the NemesIIS patch, the Front End Users and UserPro WordPress plugins allow account takeover, and Apache CXF fixed a critical deserialization bug.",
            url: "https://fittoprompt.com/security/issues/2026-12-15.html",
            pressure: "high",
            itemCount: 11
        },
        {
            date: "2026-12-14",
            issueNumber: 41,
            title: "Attackers are planting a backdoor through Vite dev servers, and Popup Maker is compromised",
            summary: "Attackers are using the Vite dev server bug to steal AI coding tool logins, Wordfence reports a supply chain compromise in the Popup Maker plugin, and the AI Hulud worm is poisoning agent settings files in GitHub repositories.",
            url: "https://fittoprompt.com/security/issues/2026-12-14.html",
            pressure: "high",
            itemCount: 9
        },
        {
            date: "2026-12-13",
            issueNumber: 40,
            title: "A better-auth bug lets strangers reset passwords; a Fortinet flaw is exploited",
            summary: "A critical better-auth flaw can hand a stranger someone else's account, CISA's Fortinet FortiAnalyzer and FortiManager deadline is today, and two WordPress plugins allow uploads or admin sign-ups without a login.",
            url: "https://fittoprompt.com/security/issues/2026-12-13.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-12-12",
            issueNumber: 39,
            title: "Attackers are hitting exposed Vite dev servers, and CISA now tracks it",
            summary: "Upgrade Vite to 8.3.7, 8.2.5, 8.1.7, 7.3.8 or 6.4.6, update four WordPress plugins and Hestia Control Panel, and upgrade the CircleCI MCP server to 0.19.2.",
            url: "https://fittoprompt.com/security/issues/2026-12-12.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-12-11",
            issueNumber: 38,
            title: "Microsoft rushes out a second IIS fix as attackers use the flaw",
            summary: "Install the out-of-band IIS update by December 13, upgrade Apache httpd to 2.4.72, patch six critical Citrix NetScaler flaws, and remove the compromised zotero-mcp-server from MCP clients.",
            url: "https://fittoprompt.com/security/issues/2026-12-11.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-12-10",
            issueNumber: 37,
            title: "Apache fixes a critical HTTP/2 bug, and F5 and Cisco gateways are under attack",
            summary: "Upgrade Apache httpd to 2.4.72, patch IIS and F5 BIG-IP APM, update the Cisco Anti-Spam engine, and move Node.js to 22.24.0, 24.24.0 or 26.15.0.",
            url: "https://fittoprompt.com/security/issues/2026-12-10.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-12-09",
            issueNumber: 36,
            title: "One web request can run code on unpatched IIS, and 8 WordPress plugins made rogue admins",
            summary: "Install the December .NET Framework update on IIS servers, remove the eight ExtendThemes plugins, update Apereo CAS to 7.3.8.3, and upgrade the MongoDB Node.js driver to 7.8.0 or 6.22.0. Node.js security releases are due today.",
            url: "https://fittoprompt.com/security/issues/2026-12-09.html",
            pressure: "high",
            itemCount: 12
        },
        {
            date: "2026-12-08",
            issueNumber: 35,
            title: "CISA says an Exchange webmail bug is being exploited, and TeamViewer fixed a perfect-10 flaw",
            summary: "Apply Microsoft's Exchange mitigation, update TeamViewer to 15.84.7, and upgrade tar, unzipper and express-restify-mongoose. Node.js ships security releases on December 9.",
            url: "https://fittoprompt.com/security/issues/2026-12-08.html",
            pressure: "high",
            itemCount: 12
        },
        {
            date: "2026-12-07",
            issueNumber: 34,
            title: "A WordPress theme vendor's notices were poisoned, and Exchange has an unpatched zero-day",
            summary: "Wordfence reports an active compromise at ExtendThemes, maker of Kubio. Apply Microsoft's Exchange mitigation, update ACF Frontend Admin, Product Feed Manager, SureMembers and WP Directory Kit, and rotate keys after the HashiCorp and Pipedream breaches.",
            url: "https://fittoprompt.com/security/issues/2026-12-07.html",
            pressure: "elevated",
            itemCount: 14
        },
        {
            date: "2026-12-06",
            issueNumber: 33,
            title: "Attackers are using two PingIDM bugs, and a bad dependency can hijack pnpm 12",
            summary: "CISA lists two exploited PingIDM bugs with a December 7 deadline. Upgrade pnpm to 12.10.0 and undici, and update WooCommerce Multilingual, Quiz And Survey Master, Essential Widgets, Events Manager and Adminer.",
            url: "https://fittoprompt.com/security/issues/2026-12-06.html",
            pressure: "elevated",
            itemCount: 16
        },
        {
            date: "2026-12-05",
            issueNumber: 32,
            title: "Attackers are breaking into OpenEMR servers, and an Azure API gateway bug is now on CISA's exploited list",
            summary: "Update OpenEMR to 8.5.0, rotate secrets in Azure API Management (Classic) and Acquia, and patch four WordPress plugins and Grav. Node.js ships security releases on December 9.",
            url: "https://fittoprompt.com/security/issues/2026-12-05.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-04",
            issueNumber: 31,
            title: "Acronis's cPanel backup plugin is under attack, and vBulletin's bug now has a public exploit",
            summary: "Update the Acronis Backup plugin for cPanel and Plesk, patch vBulletin and your Linux kernels, and check Laravel, Mongoose, DOMPurify and Silverstripe. Node.js ships security releases on December 9.",
            url: "https://fittoprompt.com/security/issues/2026-12-04.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-12-03",
            issueNumber: 30,
            title: "A WordPress plugin bug lets anyone run code on the server, and so does one in vBulletin",
            summary: "Update the ActivityPub plugin to 9.4.4 and vBulletin to its latest patch level, and check TeamCity, Django and Chrome. Node.js will ship security releases on December 9.",
            url: "https://fittoprompt.com/security/issues/2026-12-03.html",
            pressure: "high",
            itemCount: 17
        },
        {
            date: "2026-12-02",
            issueNumber: 29,
            title: "Joomla patches a code-execution bug, and a Gemini CLI action runs attacker commands",
            summary: "Joomla needs 5.4.12 or 6.2.2, and Google's Gemini CLI GitHub Action could be tricked by crafted issues. A WordPress uploader plugin has no fix yet, and Next.js announced eight high-severity fixes for December 15.",
            url: "https://fittoprompt.com/security/issues/2026-12-02.html",
            pressure: "elevated",
            itemCount: 16
        },
        {
            date: "2026-12-01",
            issueNumber: 28,
            title: "WP Rocket bug is being exploited to run PHP on WordPress sites",
            summary: "Attackers are running code on WordPress sites through a flaw in WP Rocket before 3.24.2. CISA also flagged Rejetto HFS and TYPO3, and the React2Shell bug is behind a campaign that stole secrets from 400 organizations.",
            url: "https://fittoprompt.com/security/issues/2026-12-01.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-11-30",
            issueNumber: 27,
            title: "GeoServer deadline hits today, and Erlang TLS clients can be fooled",
            summary: "CISA's deadline for the exploited GeoServer bugs is today, and Erlang/OTP TLS clients can be tricked into trusting fake servers. Also a backdoored PHP obfuscator, a wfx-loot update, an Umami SQL injection and an easyDNS breach.",
            url: "https://fittoprompt.com/security/issues/2026-11-30.html",
            pressure: "elevated",
            itemCount: 12
        },
        {
            date: "2026-11-29",
            issueNumber: 26,
            title: "Admin-takeover bugs in a WordPress theme and Popup Builder",
            summary: "Themify Base lets a Subscriber become an administrator, and Popup Builder has five new flaws. Also PHP end of life nears for half of WordPress sites, a trojanized Windows tool pair, and an AI-found College Board hole.",
            url: "https://fittoprompt.com/security/issues/2026-11-29.html",
            pressure: "elevated",
            itemCount: 8
        },
        {
            date: "2026-11-28",
            issueNumber: 25,
            title: "A popular WordPress speed plugin is being hacked right now",
            summary: "WP Rocket before 3.24.2 is under active attack, and CISA says GeoServer bugs are exploited. Four more WordPress plugins and a PHP PDF library have fixes to install.",
            url: "https://fittoprompt.com/security/issues/2026-11-28.html",
            pressure: "high",
            itemCount: 13
        },
        {
            date: "2026-11-27",
            issueNumber: 24,
            title: "Cacti has an unpatched login-free code execution bug",
            summary: "Cacti 1.2.31 can be taken over in four requests when its guest account is on, with a public exploit and no patch. Also critical bugs in Ultimate Member and FunnelKit Automations, a @fastify/express authentication bypass, and the PolinRider loader hiding in GitHub repos.",
            url: "https://fittoprompt.com/security/issues/2026-11-27.html",
            pressure: "elevated",
            itemCount: 13
        },
        {
            date: "2026-11-26",
            issueNumber: 23,
            title: "Drupal's installer fix had a gap, and WP Rocket needs 3.24.2",
            summary: "Drupal says last week's installer patch left some sites open and attackers are using it, WP Rocket has a critical file-path bug fixed in 3.24.2, and the VirtueMart and ChronoForms Joomla extensions need updates.",
            url: "https://fittoprompt.com/security/issues/2026-11-26.html",
            pressure: "high",
            itemCount: 10
        },
        {
            date: "2026-11-25",
            issueNumber: 22,
            title: "Drupal's installer bug is being used to take over sites",
            summary: "CISA says attackers are exploiting a Drupal core installer flaw fixed in 11.4.13, 11.3.22 and 10.6.22. Also a login-free WHMCS SQL injection, a Joomla remote code execution fix, and Unit 42 on AI-driven attackers that start with web shells.",
            url: "https://fittoprompt.com/security/issues/2026-11-25.html",
            pressure: "high",
            itemCount: 11
        },
        {
            date: "2026-11-24",
            issueNumber: 21,
            title: "Six WordPress plugins were backdoored, and an exploited ASP.NET library has no fix",
            summary: "Six WP connect WordPress plugins carried a hidden backdoor, attackers are using the abandoned Idunno.AntiCsrf ASP.NET library with no patch available, and MONAI Label and Xen Orchestra have exploited bugs with fixes.",
            url: "https://fittoprompt.com/security/issues/2026-11-24.html",
            pressure: "elevated",
            itemCount: 12
        },
        {
            date: "2026-11-23",
            issueNumber: 20,
            title: "Cisco Expressway flaw exploited; simple-git needs 4.1.0",
            summary: "CISA says a critical Cisco Expressway bug is being exploited, simple-git has a critical command-injection fix in 4.1.0, and the Members, Simple Shopping Cart and APCu Manager WordPress plugins need updates.",
            url: "https://fittoprompt.com/security/issues/2026-11-23.html",
            pressure: "elevated",
            itemCount: 11
        },
        {
            date: "2026-11-22",
            issueNumber: 19,
            title: "A file upload can run code through Ghostscript, and Fastify login checks can be skipped",
            summary: "A Ghostscript flaw can turn an ordinary file upload into code running on the server, five Fastify add-on bugs can skip login checks, and the Nexter Blocks Pro WordPress plugin can make a visitor an administrator.",
            url: "https://fittoprompt.com/security/issues/2026-11-22.html",
            pressure: "high",
            itemCount: 11
        },
        {
            date: "2026-11-21",
            issueNumber: 18,
            title: "Attackers are using an Apache Roller bug; nginx and PHP need updates too",
            summary: "CISA says attackers are exploiting an Apache Roller bug that needs no login, nginx has a public exploit for its HTTP/2 bug, PHP's phpAfterShell fix is out, and a WordPress plugin can be hit with a single web request.",
            url: "https://fittoprompt.com/security/issues/2026-11-21.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-11-20",
            issueNumber: 17,
            title: "Drupal installer bug can let strangers take over sites; PHP fixes seven critical flaws",
            summary: "Drupal fixed a critical installer bug that can let a stranger take over a site, PHP's new releases fix seven critical flaws, and a VMware vCenter bug has been used in attacks since September.",
            url: "https://fittoprompt.com/security/issues/2026-11-20.html",
            pressure: "high",
            itemCount: 12
        },
        {
            date: "2026-11-19",
            issueNumber: 16,
            title: "NGINX with HTTP/2 can let strangers run code on your server; update to 1.30.7 or 1.31.9",
            summary: "NGINX with HTTP/2 turned on can let a stranger run code, WordPress 7.1.5 fixes 20 security issues, PHP ships critical fixes today, and CISA lists REDCap and Apache Axis 1.x as exploited.",
            url: "https://fittoprompt.com/security/issues/2026-11-19.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-11-18",
            issueNumber: 15,
            title: "Java4Shell can let strangers run code on Jenkins, Jira and Keycloak; update Java now",
            summary: "Java4Shell can let strangers run code on Jenkins, Jira and Keycloak, Apache Roller is being exploited, and Microsoft's agent-framework Python package shipped two credential stealers.",
            url: "https://fittoprompt.com/security/issues/2026-11-18.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-11-17",
            issueNumber: 14,
            title: "Hijacked Optimizely scripts hit 178 sites; WordPress Soledad theme has a no-login bug",
            summary: "Optimizely scripts on 178 organizations' sites carried a card skimmer, Soledad 8.7.7 and earlier has a no-login code bug, phpMyFAQ needs 4.1.12, and attackers are chaining LiteLLM and Starlette bugs.",
            url: "https://fittoprompt.com/security/issues/2026-11-17.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-11-16",
            issueNumber: 13,
            title: "Four WordPress plugins have critical bugs, and attackers are using AI agents to steal AI keys",
            summary: "Document Library Pro, Advanced Form Integration, Estatik and Give Peer-to-Peer need updates, Apache Shiro can let anyone log in as a known user, and Amazon describes AI agents hunting for AI keys.",
            url: "https://fittoprompt.com/security/issues/2026-11-16.html",
            pressure: "elevated",
            itemCount: 12
        },
        {
            date: "2026-11-15",
            issueNumber: 12,
            title: "Fake Claude Code extension traced to a stolen key; WordPress plugins need updates",
            summary: "Cursor says a stolen Fireworks AI key led to a trojan Claude Code extension, four WordPress plugins have takeover or code-running bugs, and UnrealIRCd 6.2.7.1 fixes a bug attackers are exploiting.",
            url: "https://fittoprompt.com/security/issues/2026-11-15.html",
            pressure: "elevated",
            itemCount: 12
        },
        {
            date: "2026-11-14",
            issueNumber: 11,
            title: "PostgreSQL fixes a 22-year-old code-running bug, and an AI hacking tool gets an FBI alert",
            summary: "PostgreSQL 18.7, 17.12, 16.16, 15.20 and 14.25 fix a 22-year-old bug that can run code on the server, OpenMage and FrankenPHP have critical fixes, and the FBI warns about the AI hacking tool ARTEX.",
            url: "https://fittoprompt.com/security/issues/2026-11-14.html",
            pressure: "elevated",
            itemCount: 16
        },
        {
            date: "2026-11-13",
            issueNumber: 10,
            title: "PHP's code-running bugs are now exploited, and CISA lists two Barracuda flaws",
            summary: "PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35 fix two remote code execution bugs that CISA lists as exploited, Barracuda gateways are being attacked through two chained bugs, and MongoDB has a critical crash bug.",
            url: "https://fittoprompt.com/security/issues/2026-11-13.html",
            pressure: "critical",
            itemCount: 18
        },
        {
            date: "2026-11-12",
            issueNumber: 9,
            title: "Apache's HTTP/2 module has a code-running bug, and Node.js fixes key-leaking flaws",
            summary: "Apache HTTP Server 2.4.71 fixes a critical HTTP/2 bug that can let strangers run code, Node.js fixes flaws that can leak TLS keys, and a GitHub Actions secret stealer is hitting thousands of repositories.",
            url: "https://fittoprompt.com/security/issues/2026-11-12.html",
            pressure: "high",
            itemCount: 14
        },
        {
            date: "2026-11-11",
            issueNumber: 8,
            title: "React, Rails and Git all have serious bugs to patch before you clone anything",
            summary: "React Server Components has a critical remote code execution bug fixed in 19.0.9 and later, Rails Active Storage can leak secrets, and Git fixes a submodule clone attack.",
            url: "https://fittoprompt.com/security/issues/2026-11-11.html",
            pressure: "high",
            itemCount: 15
        },
        {
            date: "2026-11-10",
            issueNumber: 7,
            title: "Chrome fixes an exploited zero-day, and CISA lists the OpenSSH login bug",
            summary: "Chrome patches an exploited zero-day in its XML code, CISA adds the OpenSSH SSHole bug to its exploited list, and a German web host says attackers got in through its AI assistant connector.",
            url: "https://fittoprompt.com/security/issues/2026-11-10.html",
            pressure: "high",
            itemCount: 16
        },
        {
            date: "2026-11-09",
            issueNumber: 6,
            title: "Attackers are testing a long-password bug in OpenSSH on Alpine Linux",
            summary: "Attackers are trying very long passwords against OpenSSH on Alpine-style Linux, Contact Form 7 before 6.2.4 allows risky file uploads, and a poisoned npm release steals wallet data.",
            url: "https://fittoprompt.com/security/issues/2026-11-09.html",
            pressure: "high",
            itemCount: 10
        },
        {
            date: "2026-11-08",
            issueNumber: 5,
            title: "SonicWall is patching a VPN bug that lets attackers skip two-step login",
            summary: "SonicWall's firewall VPN has an exploited bug that can skip two-step login, a LatePoint booking plugin bug can let strangers take over accounts, and Node.js security releases arrive Wednesday.",
            url: "https://fittoprompt.com/security/issues/2026-11-08.html",
            pressure: "elevated",
            itemCount: 8
        },
        {
            date: "2026-11-07",
            issueNumber: 4,
            title: "Installing the WordPress security fix can still expose a site while it updates",
            summary: "Installing the WordPress core fix can still expose a site for a moment, attackers are trying the OpenSSH *sshole bug on Alpine, and Claude Code's saved approvals have leaked secrets into public repositories.",
            url: "https://fittoprompt.com/security/issues/2026-11-07.html",
            pressure: "critical",
            itemCount: 12
        },
        {
            date: "2026-11-06",
            issueNumber: 3,
            title: "WordPress Core Upgrade Bug: Attackers Are Probing, Federal Deadline Is Today",
            summary: "Attackers are probing the WordPress core upgrade bug as the federal deadline arrives, OpenSSH fixes a login bypass on Alpine Linux, and fake cPGuard updates and a trojanized Control Web Panel put backdoors on hosting servers.",
            url: "https://fittoprompt.com/security/issues/2026-11-06.html",
            pressure: "critical",
            itemCount: 14
        },
        {
            date: "2026-11-05",
            issueNumber: 2,
            title: "A Rails Upload Bug Can Leak Your App's Secret Keys",
            summary: "Rails Active Storage can leak secret keys through crafted uploads, Debian and Ubuntu fix a root-level APT flaw, a WooCommerce security plugin lets anyone create admin accounts, and a poisoned analytics script served iPhone exploits.",
            url: "https://fittoprompt.com/security/issues/2026-11-05.html",
            pressure: "elevated",
            itemCount: 15
        },
        {
            date: "2026-11-04",
            issueNumber: 1,
            title: "Attackers Are Now Exploiting the WordPress Core Upgrade Bug",
            summary: "CISA confirms attacks on a WordPress core upgrade flaw, HTTP2Shell needs host-level Brotli patching, Next.js fixes two critical RCE bugs, Node.js security releases land November 11, and Tomcat fixes three critical bugs.",
            url: "https://fittoprompt.com/security/issues/2026-11-04.html",
            pressure: "critical",
            itemCount: 19
        }
    ]
};

function getAllPatchIssues() {
    return PATCH_DATA.issues.slice();
}
