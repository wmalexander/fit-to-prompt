/**
 * Fit to Commit issue data. Newest first. This file is the source of truth for the
 * /commit/ archive.
 */
const COMMIT_DATA = {
    meta: {
        title: "Fit to Commit",
        subtitle: "How developers are working with Claude Code right now",
        lastUpdated: "2027-01-02"
    },
    issues: [
        {
            date: "2027-01-02",
            issueNumber: 12,
            title: "Agents can learn a tool they have never seen, if they can test it",
            summary: "An agent reverse engineers a new language, a prompt that saves your internal tool as a skill, and two notes on what agents make possible.",
            url: "https://fittoprompt.com/commit/issues/2027-01-02.html",
            version: "2.1.358",
            itemCount: 4
        },
        {
            date: "2027-01-01",
            issueNumber: 11,
            title: "Anthropic confirms Claude Code on Desktop sent chat titles to a vendor",
            summary: "Anthropic's notice on titles shared with Sift, permission rules that stop an agent before it posts as you, license-check complaints and two notes on staying in the loop.",
            url: "https://fittoprompt.com/commit/issues/2027-01-01.html",
            version: "2.1.358",
            itemCount: 5
        },
        {
            date: "2026-12-31",
            issueNumber: 10,
            title: "One developer says Opus 5.6 removed project features without asking",
            summary: "An unverified report of unasked removals, a review prompt that checks a diff against your request, a genealogy false positive, a privacy claim about Claude Desktop and FastAPI's MCP support.",
            url: "https://fittoprompt.com/commit/issues/2026-12-31.html",
            version: "2.1.358",
            itemCount: 5
        },
        {
            date: "2026-12-30",
            issueNumber: 9,
            title: "A developer traced what changed in Claude Code's compaction",
            summary: "One developer's traces of thinner compaction summaries, how to control what survives, the software factory debate, video editing with agents and Google's Workspace MCP cap.",
            url: "https://fittoprompt.com/commit/issues/2026-12-30.html",
            version: "2.1.358",
            itemCount: 5
        },
        {
            date: "2026-12-29",
            issueNumber: 8,
            title: "Anthropic lists what its Desktop device check collected",
            summary: "Anthropic's account of the Claude Desktop device check, a two-subagent prompt that makes findings prove themselves, the DeClaude thread and an interview-first habit.",
            url: "https://fittoprompt.com/commit/issues/2026-12-29.html",
            version: "2.1.358",
            itemCount: 4
        },
        {
            date: "2026-12-28",
            issueNumber: 7,
            title: "Anthropic says it switched off a hidden Claude Desktop device check",
            summary: "A device check found in Claude Desktop that Anthropic calls a test, a way to teach Claude how to run your app, and two arguments about whether to keep reading code.",
            url: "https://fittoprompt.com/commit/issues/2026-12-28.html",
            version: "2.1.358",
            itemCount: 4
        },
        {
            date: "2026-12-27",
            issueNumber: 6,
            title: "Opus 5.6 acting overcautious? Audit the instructions it keeps reading",
            summary: "A one-command audit of your instruction files, a big Hacker News thread about Opus 5.6 changing code unasked, and two takes on keeping up with agent output.",
            url: "https://fittoprompt.com/commit/issues/2026-12-27.html",
            version: "2.1.358",
            itemCount: 4
        },
        {
            date: "2026-12-26",
            issueNumber: 5,
            title: "Claude may be editing files through Bash. Check what your hooks can see",
            summary: "A Stop hook that checks every change however it was made, one developer's test of Bash-only agents, and a Swift framework built with Claude Code.",
            url: "https://fittoprompt.com/commit/issues/2026-12-26.html",
            version: "2.1.358",
            itemCount: 3
        },
        {
            date: "2026-12-25",
            issueNumber: 4,
            title: "Claude Code got lighter in 2.1.339. If it will not start on Linux, check this",
            summary: "What the move to compiled binaries changed, a two-event hook that logs every Bash command, and METR's test of the monitors on Anthropic's own agents.",
            url: "https://fittoprompt.com/commit/issues/2026-12-25.html",
            version: "2.1.358",
            itemCount: 4
        },
        {
            date: "2026-12-24",
            issueNumber: 3,
            title: "Windows auto mode now judges unclear rm commands. Next, teach it your setup",
            summary: "Claude Code 2.1.358 and the Windows rm check, how to tell auto mode what you trust, and a very busy Hacker News thread about refusals.",
            url: "https://fittoprompt.com/commit/issues/2026-12-24.html",
            version: "2.1.358",
            itemCount: 9
        },
        {
            date: "2026-12-23",
            issueNumber: 2,
            title: "Safeguards are blocking some security work. Here is what to do",
            summary: "Defense Access for blocked security work, how to see what triggered a model fallback, a structured output change for API users, and fixes you may have missed in 2.1.354.",
            url: "https://fittoprompt.com/commit/issues/2026-12-23.html",
            version: "2.1.357",
            itemCount: 12
        },
        {
            date: "2026-12-22",
            issueNumber: 1,
            title: "Opus 5.6 and Sonnet 5.6 are the new defaults in Claude Code",
            summary: "Claude Code 2.1.354 makes Opus 5.6 and Sonnet 5.6 the defaults, effort resets to medium, flagged requests fall back to older models, and Addy Osmani on testing for coding agents.",
            url: "https://fittoprompt.com/commit/issues/2026-12-22.html",
            version: "2.1.355",
            itemCount: 12
        }
    ]
};

function getAllCommitIssues() {
    return COMMIT_DATA.issues.slice();
}
