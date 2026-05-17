import{j as e}from"./query-vendor-CJS-zuH0.js";import{r as m}from"./react-vendor-CtR5vQPY.js";import{S as i}from"./syntax-highlighter-B_I4hzjr.js";import{t as G,a as B,j as F,b as H,c as h,d as $,e as X,m as K,g as V}from"./shades-of-purple-dark-Xp-dpdjM.js";function x(s){const n={a:"a",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx("img",{src:"/www/blog/taset-packages.png",alt:"10 Design Taste Packages",style:{border:"1px solid #232223"}}),`
`,e.jsx(n.p,{children:"The hardest part of starting a new UI project isn't the code. It's the moment before the code, when you're staring at an empty file trying to remember whether Airbnb buttons use 8px or 12px radius, or whether a coral accent will read as warm or cheap on a white canvas."}),`
`,e.jsx(n.p,{children:"I kept hitting this wall. So I built a set of taste files, one for each design system I find myself reaching for, and I drop them into projects whenever I need a reliable starting point."}),`
`,e.jsx(n.p,{children:"No more guessing. No more opening Figma files from 2019."}),`
`,e.jsx(n.h2,{children:"My top 10 design taste packages"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-airbnb",children:"Airbnb"})}),": Marketplace density, white canvas, one coral accent."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-apple",children:"Apple"})}),": One blue, alternating sections, 17px body copy."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-claude",children:"Claude"})}),": Warm cream, serif headlines, coral accents."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-figma",children:"Figma"})}),": Pure black and white so product screenshots carry the color."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-nike",children:"Nike"})}),": Uppercase display type, full-bleed photography, no shadows."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-nvidia",children:"NVIDIA"})}),": Green on black, tight spacing, spec-sheet density."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-shopify",children:"Shopify"})}),": Dark theatre, light-weight type, neon green as signal."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-spotify",children:"Spotify"})}),": Near-black so album art glows, green only on active states."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-uber",children:"Uber"})}),": Black and white only, pill buttons, zero gradients."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.a,{href:"https://commandcode.ai/obaidnadeem/design-vercel",children:"Vercel"})}),": Negative letter spacing, shadow as border, monospace labels."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Why taste files instead of just reading docs"}),`
`,e.jsx(n.p,{children:"Design system docs are great when you have time. I do not have time. I need to know that Airbnb uses 8px radius on buttons and 14px on cards without scrolling through a 200 page PDF. Taste files are my cheat codes."}),`
`,e.jsx(n.p,{children:'They also keep me honest. When I am tempted to add a second accent color or a gradient background, the taste file is right there saying "nope, one blue, commit to it." It stops me from making lazy decisions.'}),`
`,e.jsx(n.h2,{children:"How this works"}),`
`,e.jsx(n.p,{children:"Pulling a taste file into a project is one command:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste pull @obaidnadeem/design-apple
`})}),`
`,e.jsx(n.p,{children:`From here, Command Code reads it the same way it reads any other context in the repo. You don't have to reference it explicitly. The next time you ask for a hero section or a pricing table, the output already follows the rules in the file.
If you want to switch directions mid-project, pull a different one. For example,`}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste pull @obaidnadeem/design-shopify
`})}),`
`,e.jsx(n.p,{children:"The agent picks up the new constraints on the next prompt. No restart, no re-explaining what you want. The taste file is the default explanation."}),`
`,e.jsx(n.p,{children:"You can also stack them when you're working on something that draws from more than one source. A landing page might pull Apple for the type discipline and Vercel for the developer-credibility signals. The rules don't conflict as often as you'd think, and where they do, the later file wins."}),`
`,e.jsx(n.h2,{children:"When to reach for which"}),`
`,e.jsx(n.p,{children:"Starting a premium landing page? Shopify or Apple. Both teach you spacing and type discipline. Building a dashboard that needs density without clutter? Spotify and Uber pack information tightly while staying scannable."}),`
`,e.jsx(n.p,{children:"Designing for developers and want technical credibility? Vercel and NVIDIA signal competence through restraint. Need warmth and approachability? Claude and Airbnb both lead with hospitality, in different registers. Building a product showcase where the product is the point? Figma and Apple both get out of the way."}),`
`,e.jsx(n.h2,{children:"Try it"}),`
`,e.jsx(n.p,{children:"Install Command Code:"}),`
`,e.jsxs(n.p,{children:["​",e.jsx(n.code,{children:"bash npm i -g command-code ​"})]}),`
`,e.jsxs(n.p,{children:["Run ",e.jsx(n.code,{children:"cmd"})," in your project root, then pull one of these taste files:"]}),`
`,e.jsxs(n.p,{children:["​",e.jsx(n.code,{children:"bash npx taste pull @obaidnadeem/design-apple ​"})]}),`
`,e.jsx(n.p,{children:"That's it. The next prompt builds in Apple's style."}),`
`,e.jsx(n.p,{children:"I'll keep adding systems as I run into ones worth referencing. If there's a design system you want to see, send it my way. And if you build something with one of these, go ahead and share it."})]})}function J(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(x,{...s})}):x(s)}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));function j(s){const n={blockquote:"blockquote",code:"code",em:"em",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"There is something subtle but deeply frustrating happening in AI coding tools that most people don’t talk about. It’s not the models or the code quality."}),`
`,e.jsx(n.p,{children:"It’s compaction."}),`
`,e.jsx(n.p,{children:"The standard workflow looks fine on the surface: you start a thread, build context, iterate, refine. The model gets “smarter” as the conversation grows. Until it doesn’t. Until you hit the limit. And everything starts collapsing."}),`
`,e.jsx(n.h2,{children:"What compaction actually does"}),`
`,e.jsx(n.p,{children:"When a thread gets too long (100k–200k tokens), coding agents compress the conversation to keep going."}),`
`,e.jsx(n.p,{children:"Sounds reasonable."}),`
`,e.jsx(n.p,{children:"But here’s the problem:"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Compaction is lossy."})}),`
`,e.jsxs(n.p,{children:["It throws away information and often the ",e.jsx(n.em,{children:"critical"})," signals that the LLM needs with it."]}),`
`,e.jsx(n.h2,{children:"Why it fails when it matters most"}),`
`,e.jsx(n.p,{children:"Compaction works fine when the task is small, like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Fix a typo"}),`
`,e.jsx(n.li,{children:"Write a helper"}),`
`,e.jsx(n.li,{children:"Refactor a function"}),`
`]}),`
`,e.jsx(n.p,{children:"But that’s not where it matters."}),`
`,e.jsx(n.p,{children:"It fails when:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"You’re deep in debugging"}),`
`,e.jsx(n.li,{children:"You’ve made layered decisions over time"}),`
`,e.jsx(n.li,{children:"The system spans multiple files and flows"}),`
`,e.jsx(n.li,{children:"The problem is messy and non-linear"}),`
`]}),`
`,e.jsx(n.p,{children:"This is exactly when context matters most. And, this is exactly when compaction gets aggressive."}),`
`,e.jsx(n.h2,{children:"The real issue"}),`
`,e.jsxs(n.p,{children:["Most systems treat compaction like summarizing a document. But your workflow is not a document. It’s a ",e.jsx(n.strong,{children:"state machine"}),"."]}),`
`,e.jsx(n.p,{children:"It includes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Decisions"}),`
`,e.jsx(n.li,{children:"Constraints"}),`
`,e.jsx(n.li,{children:"Rejections"}),`
`,e.jsx(n.li,{children:"Tradeoffs"}),`
`,e.jsx(n.li,{children:"Failed attempts"}),`
`]}),`
`,e.jsxs(n.p,{children:["Traditional compaction doesn’t preserve state. It preserves ",e.jsx(n.em,{children:"sentences"})," and that’s why things break."]}),`
`,e.jsx(n.h2,{children:"What this looks like in practice"}),`
`,e.jsx(n.p,{children:"You’ve seen this:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"The model forgets why a decision was made"}),`
`,e.jsx(n.li,{children:"It reintroduces bugs you already fixed"}),`
`,e.jsx(n.li,{children:"It suggests patterns you rejected"}),`
`,e.jsx(n.li,{children:"It loses architectural alignment"}),`
`]}),`
`,e.jsx(n.p,{children:"This isn’t randomness. This is context loss. And it compounds."}),`
`,e.jsx(n.h2,{children:"The cost nobody talks about"}),`
`,e.jsx(n.p,{children:"Compaction looks like an optimization. Fewer tokens. Lower cost. But the hidden cost is massive:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Re-explaining context"}),`
`,e.jsx(n.li,{children:"Repeating decisions"}),`
`,e.jsx(n.li,{children:"Fixing regressions"}),`
`,e.jsx(n.li,{children:"Splitting work into multiple threads"}),`
`]}),`
`,e.jsx(n.p,{children:"What you save in tokens, you lose in time. And, worse you lose your coding flow. Reprompting and realigning the agent to match your expectations for the third time in a heavily compacted conversation."}),`
`,e.jsx(n.h2,{children:"Why Claude Code, Codex, Cursor, Opencode all hit this wall"}),`
`,e.jsx(n.p,{children:`This isn’t a single coding agent problem.
It shows up across almost all coding agents:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Claude Code"})," → aggressive auto-compaction"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Codex-style agents"})," → lose mid-context signal"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Cursor / Opencode"})," → rely on similar summarization heuristics"]}),`
`]}),`
`,e.jsx(n.p,{children:"They all share the same assumption:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Context can be compressed without losing meaning."}),`
`]}),`
`,e.jsx(n.p,{children:"That assumption is wrong because not all tokens are equal."}),`
`,e.jsx(n.h2,{children:"A better way to think about compaction"}),`
`,e.jsxs(n.p,{children:["The problem isn’t compaction. It’s ",e.jsx(n.em,{children:"how"})," compaction is done."]}),`
`,e.jsx(n.p,{children:"Most systems do:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Shrink everything.”"}),`
`]}),`
`,e.jsx(n.p,{children:"What you actually want is:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Keep what matters. Drop what doesn’t.”"}),`
`]}),`
`,e.jsxs(n.p,{children:["That requires understanding ",e.jsx(n.strong,{children:"relevance"}),", not just summarization."]}),`
`,e.jsx(n.h2,{children:"Command Code’s Fast Compact Mode"}),`
`,e.jsx(n.p,{children:"This is where things get interesting."}),`
`,e.jsxs(n.p,{children:["Instead of a single-pass summary, Command Code introduces ",e.jsx(n.strong,{children:"Fast Compact Mode"}),", a tiered compaction system."]}),`
`,e.jsx(n.p,{children:"Here’s what’s different:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"It liked running multiple parallel agents"}),`
`,e.jsxs(n.li,{children:["Evaluates relevance based on your ",e.jsx(n.em,{children:"current task"})]}),`
`,e.jsx(n.li,{children:"Separates signal from noise"}),`
`,e.jsx(n.li,{children:"Preserves high-value context at higher fidelity"}),`
`]}),`
`,e.jsx(n.p,{children:"Think of it like:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`┌────────────────────────────┐
│        Your Context        │
└────────────────────────────┘
              |
              v
┌────────────────────────────┐
│          Critical          │
│     (Preserved Daily)      │
└────────────────────────────┘
              |
              v
┌────────────────────────────┐
│           Useful           │
│   (Lightly Compressed)     │
└────────────────────────────┘
              |
              v
┌────────────────────────────┐
│           Noise            │
│          (Removed)         │
└────────────────────────────┘
`})}),`
`,e.jsx(n.p,{children:"Not all history is treated equally and that’s the key."}),`
`,e.jsxs(n.p,{children:["To try ",e.jsx(n.strong,{children:"Fast Compact Mode"})," in Command Code, open a cmd session and type ",e.jsx(n.code,{children:"/compact-mode"}),`.
Then choose either `,e.jsx(n.strong,{children:"Default"})," or ",e.jsx(n.strong,{children:"Fast"}),"."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Default"})," behaves like other coding agents you know the usual auto-compaction."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fast Compact"})," is the real differentiator: it tiers and compresses your thread intelligently, keeps what actually matters, and lets you continue deep work without losing context."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Why this actually works"}),`
`,e.jsx(n.p,{children:"Fast Compact is more expensive per step. More compute. More tokens. But it wins overall."}),`
`,e.jsx(n.p,{children:"Because:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"You don’t lose context mid-flow"}),`
`,e.jsx(n.li,{children:"You don’t restart threads"}),`
`,e.jsx(n.li,{children:"You don’t repeat work"}),`
`,e.jsx(n.li,{children:"You don’t fight the model"}),`
`]}),`
`,e.jsx(n.h2,{children:"Compaction is an alignment problem"}),`
`,e.jsx(n.p,{children:"This is the deeper takeaway:"}),`
`,e.jsxs(n.p,{children:["AI coding tools don’t fail at generation. They fail at ",e.jsx(n.strong,{children:"retention"}),"."]}),`
`,e.jsx(n.p,{children:"Every step you take adds signal:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Preferences"}),`
`,e.jsx(n.li,{children:"Constraints"}),`
`,e.jsx(n.li,{children:"Decisions"}),`
`]}),`
`,e.jsx(n.p,{children:"Bad compaction deletes that signal. Good compaction preserves it."}),`
`,e.jsx(n.p,{children:"The difference is alignment."}),`
`,e.jsx(n.h2,{children:"What to do about it"}),`
`,e.jsx(n.p,{children:"Compaction is where most coding agents quietly break. Not in demos. Not in toy problems. But in real work."}),`
`,e.jsxs(n.p,{children:["Claude Code, Codex, Cursor, Opencode—they all generate good code. But they don’t reliably ",e.jsx(n.strong,{children:"hold context when it matters most"}),"."]}),`
`,e.jsx(n.p,{children:"Command Code’s Fast Compact Mode points to a different direction:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Treat context as state"}),`
`,e.jsx(n.li,{children:"Preserve relevance, not just text"}),`
`,e.jsx(n.li,{children:"Spend compute where it actually matters"}),`
`]}),`
`,e.jsxs(n.p,{children:["Because in the end, the bottleneck isn’t writing code. It’s the ",e.jsx(n.em,{children:"failure to recall why you wrote it that way"}),"."]})]})}function Q(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(j,{...s})}):j(s)}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));function g(s){const n={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx("img",{src:"/www/blog/deterministic-hooks-for-non-deterministic-agents.png",alt:"Deterministic hooks for non-deterministic agents"}),`
`,e.jsx(n.p,{children:"We shipped hooks today: a programmable API to the Command Code lifecycle."}),`
`,e.jsx(n.p,{children:"AI coding agents are non-deterministic by design. The model picks a tool, a file, or an argument, and these picks are based on probabilities tuned at training time and sampled at inference time. Run the same prompt twice and you'll get two different reasonable answers. That's the feature."}),`
`,e.jsxs(n.p,{children:["It's also why the agents are hard to ship in production. A wrong ",e.jsx(n.code,{children:"rm -rf"}),". A ",e.jsx(n.code,{children:"git push --force"})," to the wrong branch. A ",e.jsx(n.code,{children:"DROP TABLE"})," against the wrong database. The cost of your agent getting these wrong is measured in lost work, data, and trust. I almost ",e.jsx(n.code,{children:"rm -rf"}),"'ed a fresh clone three times last month. The rules around these have to be deterministic."]}),`
`,e.jsx(n.h2,{children:"The contract problem"}),`
`,e.jsx(n.p,{children:'Three things have been used to fill the gap between "agent decides" and "deterministic rule." None of them work.'}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"System-prompt rules"}),` ("never run rm -rf") are not rules. They're suggestions weighted by training-time priors. A sufficiently distracted model will violate them.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Permission prompts"})," need a human in the loop. In any flow that batches tool calls or runs unattended, permission prompts are theatrical."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Allow-lists are blunt."})," You either let ",e.jsx(n.code,{children:"bash"})," run or you don't. There's no shape for ",e.jsxs(n.em,{children:["bash, except ",e.jsx(n.code,{children:"rm -rf"}),", except outside ",e.jsx(n.code,{children:"/tmp"}),", except after 6pm"]}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:["What's missing is a place to run ",e.jsx(n.em,{children:"your own code"}),", deterministically, at the one boundary that matters. Today we're launching hooks. This post is what hooks let you do, why this shape, and what to build on top of them tonight."]}),`
`,e.jsx(n.h2,{children:"What we've shipped"}),`
`,e.jsxs(n.p,{children:["A hook is your own program that Command Code runs at a known moment in the agent's lifecycle. It gets a ",e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/reference",children:"JSON description"})," of what the agent is about to do (or just did) as input, and its exit code or output decides what happens next: allow, block, or just observe."]}),`
`,e.jsx(n.p,{children:"Here's an example of what a hook does:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`$ cmd "clean up the build artifacts"

⠶ I'll remove the node_modules and dist folders with rm -rf.

 SHELL  [rm -rf node_modules dist]
└ PreToolUse:SHELL blocked: rm -rf is not allowed by team policy

⠶ That's blocked by your policy. Want me to use git clean -fdx instead?
`})}),`
`,e.jsx(n.p,{children:"That's a deterministic block. No model judgement, no permission prompt, no luck. A six-line shell script saw the command the agent was about to run, refused it, and the agent never got the chance to execute it. The model treated the block reason as a tool result it had to work around, and proposed an alternative on its own."}),`
`,e.jsxs(n.p,{children:["The hook is called ",e.jsx(n.code,{children:"PreToolUse"}),". Its sibling, ",e.jsx(n.code,{children:"PostToolUse"}),", fires after the tool runs, letting you observe or annotate the result the model sees on its next turn."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`LLM picks a tool
       │
       ▼
   PreToolUse  ──── deny ────▶ model sees reason, retries
       │
      allow
       │
       ▼
   tool runs
       │
       ▼
   PostToolUse ──▶ model sees result (+ optional context)
`})}),`
`,e.jsxs(n.p,{children:["These events are the two natural boundaries where an AI coding agent crosses from ",e.jsx(n.em,{children:"deciding"})," to ",e.jsx(n.em,{children:"acting"})," and back. Every interesting question you'd want to ask about agent behavior, what's it about to do, what just happened, was that allowed, what should the model see next, sits at one of those two seams."]}),`
`,e.jsxs(n.p,{children:["Any script that can read stdin and write stdout can be used to execute a hook. Get started with the ",e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks",children:"hooks overview"})," to learn more."]}),`
`,e.jsx(n.h2,{children:"Hooks you can write today"}),`
`,e.jsx(n.p,{children:"Block dangerous commands. Audit every write. Auto-format edited files. The pattern is the same: match a tool, run a script, decide what happens next."}),`
`,e.jsxs(n.p,{children:["Two patterns to drop into your ",e.jsx(n.code,{children:"settings.json"})," are below. The full ",e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/configuration",children:"configuration"})," format and a longer catalog of ",e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/examples",children:"example hooks"})," live in the docs."]}),`
`,e.jsxs(n.h3,{children:["A. Block ",e.jsx(n.code,{children:"rm -rf"})]}),`
`,e.jsxs(n.p,{children:["Run a script before every shell command with the ",e.jsx(n.code,{children:"PreToolUse"})," hook. If Command Code tries to use the ",e.jsx(n.code,{children:"rm -rf"})," command, refuse."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`{
  "hooks": {
    "PreToolUse": [{
      "matcher": "shell",
      "hooks": [{
        "type": "command",
        "command": ".commandcode/hooks/guard.sh"
      }]
    }]
  }
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`#!/usr/bin/env bash
# .commandcode/hooks/guard.sh

cmd=$(jq -r '.tool_input.command')                # pull the shell command out of the JSON on stdin
if [[ "$cmd" == *"rm -rf"* ]]; then               # substring match, no regex needed for one pattern
  jq -n '{
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: "rm -rf is not allowed by team policy"
    }
  }'
fi
`})}),`
`,e.jsx(n.h3,{children:"B. Strip trailing whitespace"}),`
`,e.jsxs(n.p,{children:["Run a one-liner after every file edit with the ",e.jsx(n.code,{children:"PostToolUse"})," hook. ",e.jsx(n.code,{children:"command"})," is just a shell string, so for short hooks you can skip the script file entirely."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`{
  "hooks": {
    "PostToolUse": [{
      "matcher": "EDIT",
      "hooks": [{
        "type": "command",
        "command": "jq -r '.tool_input.file_path' | xargs sed -i '' 's/[[:space:]]*$//'"
      }]
    }]
  }
}
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"jq"})," reads the edited path from stdin, ",e.jsx(n.code,{children:"xargs"})," hands it to ",e.jsx(n.code,{children:"sed"}),", and trailing whitespace is stripped in place."]}),`
`,e.jsx(n.h2,{children:"Hooks are a lifecycle bet, lifecycles are an ecosystem bet"}),`
`,e.jsx(n.p,{children:"Look at the pattern in software development over the ages."}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Linux published its syscall lifecycle in the early seventies"}),": Every system-call interception tool that exists, ",e.jsx(n.code,{children:"strace"}),", ",e.jsx(n.code,{children:"ptrace"}),", ",e.jsx(n.code,{children:"seccomp"}),", ",e.jsx(n.code,{children:"eBPF"}),", every container runtime that does syscall filtering, sits on top of that lifecycle."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Kubernetes published its admission-controller lifecycle"}),": OPA Gatekeeper, Kyverno, Polaris, and a generation of policy engines were on top of it within eighteen months."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsxs(n.strong,{children:["WordPress shipped ",e.jsx(n.code,{children:"do_action"})," and ",e.jsx(n.code,{children:"apply_filters"})]}),": Twenty-two years later, those two functions are the load-bearing wall under 61,000+ plugins and roughly 42% of the public web."]}),`
`]}),`
`]}),`
`,e.jsx(n.p,{children:"The pattern: Whenever infrastructure exposes its lifecycle as a stable, callable surface. An ecosystem grows on top of it within a few years."}),`
`,e.jsx(n.p,{children:"We're making the same bet on coding agents. Hooks are designed from first principles to be that surface for Command Code."}),`
`,e.jsx(n.h2,{children:"What hooks are not"}),`
`,e.jsxs(n.p,{children:["A few guardrails worth knowing before you write one. These double as our ",e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/best-practices",children:"best practices"}),"."]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Hooks annotate, they don't rewrite"}),`: You can block, observe, or prepend context the model sees on the tool result. You cannot change the command, file, or args the tool actually runs against. Silently changing what the agent thinks it's doing is exactly the kind of footgun that makes "deterministic policy" become "mysterious AI behavior" again.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Hooks don't see your secrets"}),": Before any hook triggers, we strip every environment variable whose name matches a known credential pattern."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Hooks aren't a permission system"}),": Permissions ask the user. Hooks ask the policy. Different layers, kept separate so each can do its one job well."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Hooks aren't a sandbox"}),": Once a hook fires, it's a normal child process with full filesystem access, full network access, and whatever your shell would normally let a script do. Don't run a hook you wouldn't run by hand."]}),`
`]}),`
`,e.jsx(n.h2,{children:"What's next"}),`
`,e.jsxs(n.p,{children:["Two events ship today: ",e.jsx(n.code,{children:"PreToolUse"})," and ",e.jsx(n.code,{children:"PostToolUse"}),". We're working on shipping many more."]}),`
`,e.jsxs(n.p,{children:["Beyond that, we're sketching ",e.jsx(n.code,{children:'type: "http"'})," and ",e.jsx(n.code,{children:'type: "prompt"'}),` hooks. HTTP hooks let you point at a URL instead of a shell script. Prompt hooks make a single LLM call as the policy decision, useful for fuzzy decisions a regex can't make ("does this commit message look angry?").`]}),`
`,e.jsxs(n.p,{children:["The CLI side is also coming. ",e.jsx(n.code,{children:"cmd hooks list"})," to show what's loaded, ",e.jsx(n.code,{children:"cmd hooks test"})," to run a hook against synthetic input, plus a ",e.jsx(n.code,{children:"/hooks"})," command to manage all your hooks."]}),`
`,e.jsx(n.p,{children:"I'm also working on a deeper engineering writeup on the engine that runs all this: the registry, the command adapter, the schemas, the aggregator, the trust system, the audit log. That lands soon."}),`
`,e.jsx(n.h2,{children:"Try it out"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Sign up for Command Code"}),". Install it, run ",e.jsx(n.code,{children:"cmd"}),", write some code, accept and reject a few suggestions. Then try to ship a hook. Let us know about your feedback. Leaving you with some useful learning resources to get started:"]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks",children:"Five-minute hooks guide"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/reference",children:"Schema reference"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/configuration",children:"Configuration"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/best-practices",children:"Best practices"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://commandcode.ai/docs/hooks/examples",children:"Example hooks"})}),`
`]})]})}function ne(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(g,{...s})}):g(s)}const se=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));function f(s){const n={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"GPT models are now available in Command Code."}),`
`,e.jsx(n.p,{children:"Use OpenAI's GPT models alongside Claude and open-source models, without juggling API keys, rate limits, or provider accounts. Command Code handles model access, usage tracking, and billing in one place."}),`
`,e.jsx(n.p,{children:"In internal use and early user testing, GPT models have been a strong option for real coding tasks inside Command Code, with faster responses than Codex. We have seen good results on larger edits, review passes, and follow-up fixes."}),`
`,e.jsx(n.p,{children:"Currently, the lineup includes the following:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Model"}),e.jsx(n.th,{children:"Best for"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"GPT-5.5"}),e.jsx(n.td,{children:"Frontier reasoning, hard refactors, architecture-level review"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"GPT-5.4"}),e.jsx(n.td,{children:"General-purpose coding and complex problem solving"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"GPT-5.4 Mini"}),e.jsx(n.td,{children:"Fast everyday edits, lookups, and tight feedback loops"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"GPT-5.3 Codex"}),e.jsx(n.td,{children:"Older gen model for heavy code generation."})]})]})]}),`
`,e.jsx(n.p,{children:"You can switch to a GPT model in interactive mode:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/model gpt-5.5
`})}),`
`,e.jsx(n.h2,{children:"Ship faster with  GPT models in Command Code"}),`
`,e.jsxs(n.p,{children:["Two things shape the experience here: a coding-focused harness, and a continuously learned ",e.jsx(n.a,{href:"https://commandcode.ai/docs/taste",children:"taste"})," that steers the model toward your codebase's patterns instead of generic defaults."]}),`
`,e.jsx(n.h3,{children:"A harness built for code"}),`
`,e.jsx(n.p,{children:"The harness around a model affects how much useful work you get from each turn. Command Code is built for writing and reviewing code, with tools the model can plan against, prompt cache warm by default, and compact context that spends tokens on your code instead of harness overhead."}),`
`,e.jsx(n.h3,{children:"Taste reduces cleanup work"}),`
`,e.jsxs(n.p,{children:["When you write code, you make a steady stream of small decisions: naming, when to extract a helper, named or default exports, ",e.jsx(n.code,{children:"commander"})," or ",e.jsx(n.code,{children:"process.argv"}),", how you wrap errors. Those decisions add up to the conventions of your codebase. LLMs default to broad patterns from public training data. Your project usually needs something narrower."]}),`
`,e.jsxs(n.p,{children:["Command Code's ",e.jsx(n.a,{href:"https://commandcode.ai/docs/taste",children:e.jsx(n.code,{children:"taste-1"})})," layer treats every accept, reject, and edit as supervision, and continuously distills a profile of constraints with confidence scores:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`## Frameworks
- Use Hono over Express. Confidence: 0.90
- Use native fetch (no axios). Confidence: 0.88
- Use cli-alerts for CLI output. Confidence: 0.85
- Use shadcn/ui components. Confidence: 0.90

## Exports
- Use named exports. Confidence: 0.88
- Avoid default exports except for page components. Confidence: 0.85

## Validation
- Use Zod with .strict() on object schemas. Confidence: 0.82
- Extract schemas outside handlers. Confidence: 0.82
`})}),`
`,e.jsxs(n.p,{children:["You do not write any of this manually. Command Code's ",e.jsx(n.code,{children:"taste-1"})," generates and maintains it from your accepts, rejects, and edits. Every accept reinforces a constraint. Every reject weakens one. Edits you make after accepting are diffed and can become new constraints. There is no separate training step or manual setup. Run ",e.jsx(n.code,{children:"cmd"})," and it starts learning from the first session."]}),`
`,e.jsxs(n.p,{children:["Command Code splits the taste profile into packages by area, such as APIs, frontend, and CLIs, and keeps each one current. That gives GPT models a better shot at matching your patterns on the first pass. You can ",e.jsx(n.a,{href:"https://commandcode.ai/docs/taste/manage",children:"inspect or edit"})," anything it has learned at ",e.jsx(n.code,{children:".commandcode/taste/"}),"."]}),`
`,e.jsx(n.p,{children:"The result is less cleanup work and a more ship-ready PR, which leads naturally to the next step: review."}),`
`,e.jsx(n.h2,{children:"GPT models with Code Review tools in Command Code"}),`
`,e.jsx(n.p,{children:"In our team, we prefer cross-model review. The model that wrote the code carries the assumptions that produced it. A different model in a fresh session reads the diff cold, without attachment to the choices it sees. In our internal use, GPT models have worked well for reviewing code produced by Claude or open-source models inside Command Code."}),`
`,e.jsx(n.p,{children:"Two commands drive the workflow:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"/review"})})," fetches the current branch or a specific PR, reads the full diff, applies your taste profile, and returns a structured score instead of a wall of comments."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`~/project
────────────────────────────────────────────

BRANCH (PR #142)
└─ 12 files changed, +340 -89

∴ Score

┌─────────────────┬───────┐
│ Dimension       │ Score │
├─────────────────┼───────┤
│ Correctness     │  4/5  │
│ Conventions     │  3/5  │
│ Test Coverage   │  2/5  │
│ Overall         │  4/5  │
└─────────────────┴───────┘
`})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"/pr-comments"})})," pulls every open comment on the PR (issue comments and inline review comments), explains what each one is asking for, and flags what has already been addressed."]}),`
`]}),`
`,e.jsx(n.p,{children:"The workflow is simple: implement with one model, then review with GPT in a fresh session."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Build with whichever model fits the task
/model kimi-k2.6
> implement the new endpoint and tests

# New session, switch to GPT for the review pass
/model gpt-5.5
/review
> apply the fixes for the three blocking items
/pr-comments
`})}),`
`,e.jsx(n.p,{children:"Your taste profile carries across the model swap, so GPT reviews your code against your patterns instead of generic defaults. That makes the review more consistent with the way your team already works."}),`
`,e.jsx(n.h2,{children:"Start using GPT models in Command Code"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.a,{href:"https://commandcode.ai/docs/quickstart",children:"Get started"})," by installing Command Code:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Run ",e.jsx(n.code,{children:"cmd"})," in your project, then pick a GPT model:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/model gpt-5.5
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Next steps:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Sign up at ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"commandcode.ai"})]}),`
`,e.jsxs(n.li,{children:["Read the ",e.jsx(n.a,{href:"https://commandcode.ai/docs/taste",children:"taste docs"})," to see how your coding taste is learned and applied"]}),`
`,e.jsxs(n.li,{children:["Explore ",e.jsx(n.a,{href:"https://commandcode.ai/pricing",children:"pricing"})," and the full ",e.jsx(n.a,{href:"https://commandcode.ai/docs",children:"docs"})]}),`
`]})]})}function te(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(f,{...s})}):f(s)}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));function y(s){const n={code:"code",em:"em",h3:"h3",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:`I've been thinking about why "open model bad at tool calling" is almost always a harness problem, not a model problem.`}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"CONTEXT"}),": Spent the two days looking at billions of tokens in Command Code (tb open source ai cli) using deepseek. I ended up writing a tool-input repair layer. The trigger was watching deepseek-flash fail on the simplest /review run, every shellCommand and readFile call bouncing back with a raw zod issues blob, the model unable to recover because the error wasn't in a form it could read. By the end deepseek v4 pro was beating opus 4.7 6/10 times on our internal evals."]}),`
`,e.jsx(n.p,{children:"A few things I learned that feel general:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"The failure modes aren't random they're a small finite compositional set."}),`
`]}),`
`,e.jsx(n.p,{children:"Across DeepSeek-flash, DeepSeek v4 Pro, GLM, Qwen, the same four mistakes repeat almost exactly:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["sending ",e.jsx(n.code,{children:"null"})," for an optional field instead of omitting it"]}),`
`,e.jsxs(n.li,{children:["emitting ",e.jsx(n.code,{children:'["a","b"]'})," as a json ",e.jsx(n.em,{children:"string"})," instead of an actual array"]}),`
`,e.jsxs(n.li,{children:["wrapping a single arg in ",e.jsx(n.code,{children:"{}"}),' where the schema expected an array (an "empty placeholder")']}),`
`,e.jsxs(n.li,{children:["passing a bare string where an array was expected (",e.jsx(n.code,{children:'"foo"'})," instead of ",e.jsx(n.code,{children:'["foo"]'}),")"]}),`
`]}),`
`,e.jsxs(n.p,{children:["Four repairs, ~30-100 lines each, ordered carefully (json-array-parse must run before bare-string-wrap or ",e.jsx(n.code,{children:`'["a","b"]'`})," becomes ",e.jsx(n.code,{children:`['["a","b"]']`}),`). That is the whole catalogue. When I hear "this open source model can't do tool calls" I now assume one of those four, and so far that's been right ~90% of the time.`]}),`
`,e.jsxs(n.ol,{start:"2",children:[`
`,e.jsx(n.li,{children:"The funniest failure mode is also the most revealing."}),`
`]}),`
`,e.jsxs(n.p,{children:["DeepSeek-flash, when asked to edit or write a file, sometimes emits the path as a ",e.jsx(n.em,{children:"markdown auto-link"}),":"]}),`
`,e.jsx(n.p,{children:e.jsx(n.code,{children:'filePath: "/Users/x/proj/[notes.md](http://notes. md)"'})}),`
`,e.jsxs(n.p,{children:["Our writeFile tool obediently tried creating files literally named ",e.jsx(n.code,{children:"[notes.md](http://notes .md)"})," until we caught it. This is not a hallucination. It's the post-training chat distribution leaking through the tool boundary the model has been rewarded for auto-linking in conversational output, and is applying that prior in a context where it makes no sense. The fix is two regex lines that unwrap only the degenerate case where link text equals url-without-protocol. Real markdown like ",e.jsx(n.code,{children:"[click](https://x .com)"})," passes through untouched."]}),`
`,e.jsx(n.p,{children:"This is also conditioning of their own tools during RL which were different from all other tools we write and ofc can't predict."}),`
`,e.jsxs(n.p,{children:[`"Tool confusion" is a more useful frame than "capability gap." The model knows how to format a path. It just hasn't been told clearly enough that this path is going to fopen, not into a chat bubble. So we encode that hint at the schema level `,e.jsx(n.code,{children:"pathString()"})," instead of ",e.jsx(n.code,{children:"z.string()"})," and the leak is plugged for every path field at once."]}),`
`,e.jsxs(n.ol,{start:"3",children:[`
`,e.jsx(n.li,{children:"The design choice that mattered was inverting preprocess-then-validate to validate-then-repair."}),`
`]}),`
`,e.jsxs(n.p,{children:["My first attempt was the obvious one: a preprocessing pass that normalized inputs (strip nulls, parse stringified arrays, etc.) before zod ever saw them. It broke immediately, writeFile content that ",e.jsx(n.em,{children:"happened"})," to be json-shaped got rewritten before it hit disk. Silent corruption, easy to miss in a smoke test."]}),`
`,e.jsx(n.p,{children:"Then I made it less greedy"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"parse the input as-is. if it succeeds, ship it. valid inputs are never touched."}),`
`,e.jsx(n.li,{children:"on failure, walk the validator's own issue list. for each issue path, try the four repairs in order until one applies."}),`
`,e.jsxs(n.li,{children:["parse again. on success, log ",e.jsx(n.code,{children:"tool_input_repaired:${toolName}"}),". on failure, log ",e.jsx(n.code,{children:"tool_input_invalid:${toolName}"})," and return a model-readable retry message."]}),`
`]}),`
`,e.jsx(n.p,{children:"The structural insight here is: when you preprocess, you encode a prior about what's broken. When you let the validator complain first, the schema is the prior, and you only spend repair budget at the exact paths the schema actually disagreed at. The validator is doing the work of localizing the bug for you. It's the same shape as cheap-then-careful everywhere else: try the fast path, fall back on evidence."}),`
`,e.jsx(n.p,{children:"(This also gives you per-tool telemetry for free. You can watch repair rates per (model, tool) and notice when a model regresses on a specific contract before users do.)"}),`
`,e.jsxs(n.ol,{start:"4",children:[`
`,e.jsx(n.li,{children:"Shape invariants and relational invariants need different fixes."}),`
`]}),`
`,e.jsxs(n.p,{children:["The four repairs above all handle shape problems: wrong type, missing key, wrong container. But read_file had a ",e.jsx(n.em,{children:"relational"}),' invariant: "if you provide offset, you must also provide limit, and vice versa." Deepseek kept calling ',e.jsx(n.code,{children:"readFile({ absolutePath, limit: 30 })"})," and getting an ",e.jsx(n.code,{children:"ERROR:"})," back. You can't fix this with input repair, because each field is independently valid; the bug is in the relationship between them."]}),`
`,e.jsxs(n.p,{children:["So I taught the function the model's intent instead. ",e.jsx(n.code,{children:"limit"})," alone → ",e.jsx(n.code,{children:"offset = 0"}),". ",e.jsx(n.code,{children:"offset"})," alone → ",e.jsx(n.code,{children:"limit = 2000"})," (matches common read tool ops default). Then surfaced the decision back to the model in the result:"]}),`
`,e.jsx(n.p,{children:'"Note: limit was not provided; defaulted to 2000 lines. To read more or fewer lines, retry with both offset and limit."'}),`
`,e.jsxs(n.p,{children:["No ",e.jsx(n.code,{children:"Error:"})," prefix, so the tui doesn't paint it red. the model sees what we picked and can self-correct on the next turn if our guess was wrong. transparency over silent magic wins big."]}),`
`,e.jsx(n.p,{children:"Repair where you can. extend semantics where you can't. surface the choice either way."}),`
`,e.jsx(n.h3,{children:"Zoom out:"}),`
`,e.jsx(n.p,{children:"A lot of what looks like model capability is actually contract design. a strict schema is a choice with a cost it filters out noise, but it also filters out recoverable noise from any model that hasn't memorized the exact json contract you happened to pick. the largest  commercial models eat that cost invisibly and are linient on tool calling because they've seen enough of every contract during pretraining; open models pay it loudly and get dismissed for it."}),`
`,e.jsx(n.p,{children:"The harness is where you mediate between distributions. four small repairs (I'm sure more to follow as we have three more merging today), two regex lines for auto-links, one relational default, one prefix change. the model didn't change. the contract got more forgiving in exactly the places it needed to be."}),`
`,e.jsx(n.p,{children:"Deepseek V4 Pro now beats Claude Opus 4.7 6/10 times on our internal evals."}),`
`,e.jsx(n.p,{children:'IMO "skill issue" applies to the harness more often than the model.'})]})}function re(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(y,{...s})}):y(s)}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));function w(s){const n={code:"code",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:`"Open source models are bad at coding" is not a model issue, it's the coding agent harness problem!`}),`
`,e.jsx(n.p,{children:"If you're using Claude Code to run open source models you ain't gonna make it. they don't want open models to win."}),`
`,e.jsx(n.p,{children:"I had a weird week. same model (deepseek v4 pro) ran our internal eval beat opus 6/10 and (kimi k2.6) almost there 5/10."}),`
`,e.jsx(n.p,{children:"Same prompts, same checkpoints, same temperature. the only thing that moved was which upstream the gateway picked."}),`
`,e.jsx(n.p,{children:`I think a lot of "open model bad at coding" is actually "open model on cold cache." when you say a model wins an eval, you're really saying (model + provider + cache state) wins an eval. the harness is the part that decides the second two.`}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"CONTEXT"}),": I've been working on Command Code's open-source path kimi k2.6, deepseek v4 pro, glm, qwen billions of tokens through a fanout of inference providers (building $1/mo Go plan for Command Code agent). By the end kimi k2.6 was hitting 5/10 against opus 4.7 and deepseek v4 pro 6/10 on the harder tool-heavy slices. Four small plumbing changes did most of it. None of them touched the model."]}),`
`,e.jsx(n.p,{children:"A few things I learned that feel general:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"The biggest single win was one http header."}),`
`]}),`
`,e.jsx(n.p,{children:"Closed models have prompt caching as a product. Open models don't. What they have is prefix cache: the inference server keeps the last N forward passes warm on a GPU's KV memory, and a request that shares a prefix with a recent one skips re-prefilling. It's compute-time, not product-tier, and it evaporates the second your request lands on a different node."}),`
`,e.jsx(n.p,{children:"A coding agent is pure prefix-cache exploitation. A good system prompt: ~10k tokens, constant. Tool list: constant. Conversation: append-only. Every turn except the very first should be a near-total cache hit. Should be."}),`
`,e.jsx(n.p,{children:"What we found: through lots of R&D and data wrangling, consecutive turns of the same conversation were getting load-balanced to different GPU pods. Each one had to re-prefill our ~10k-token prefix from scratch. TTFT was 6-8s. The model wasn't slow. The cache was being stolen from us by the load balancer."}),`
`,e.jsx(n.p,{children:"The fix is one line. But working with several providers and load balancing it makes it as a soft pin same value, same pod (best effort). We already had a stable session ID in the CLI. We forwarded it."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`
TTFT dropped from 6-8s to under 1s on cached turns. And it matters for evals too when the prefix-cache is warm, the model spends its whole budget on the new tokens. Cold prefill on a small open model eats latency that on Opus is invisible because Anthropic's fleet has product-tier caching baked in. Closed models eat the cost silently. Open models eat it loudly and then we blame the model.

Think of it like being in an hour long meeting and having coherent understanding of where we are in the conversation. If you had to re-brief yourself from notes every time you spoke, you'd be slow and forgetful. The model is the same.

At Command Code we're building the best coding agent harness for open source models (and closed too!). Such a nice fix for our users. Save them money, make them faster, and make the model look better for free.

2. Canonical model ID is the load-bearing abstraction.

We route the same model say \`kimi-k2-6\` through up to three providers in priority order. provideOne (p1) (lowest p50), then provideTwo (p2), then providerThree (p3). Each one wants a different slug: \`moonshotai/Kimi-K2-Instruct\`, \`moonshot/kimi-k2-6\`, \`@moonshot/kimi-k2-6\`. Each wants a different request shape (p2 wants \`providerOptions.gateway\`, p3 wants headers, p1 wants its own auth header).

The temptation is to fork the request shape per provider all the way through the agent loop. Don't. We keep one canonical id (\`kimi-k2-6\`) flowing through the entire request billing, telemetry, evals, fallback. The slug translation happens at exactly one boundary: \`getProviderModelId(provider, canonicalId)\`, called inside \`buildOSSLanguageModel\`, called at the moment we hand bytes to the sdk.

This matters most on fallback. When p1 503s mid-stream and we walk to p2, we re-apply \`applyEntryOptions(params, entry, canonicalId)\` gateway options get rebuilt for the new entry, the message array stays untouched, the canonical id is unchanged. in our usage logs every kimi call is \`kimi-k2-6\` regardless of which gpu actually served it. Evals don't lie about which model you tested.

If you've ever tried to debug "did this turn go to p2 or p3," you know why this matters. Caching ergonimics in this are state of art engineering. I've had most fun as an engineer building this.

3. Capability flags need per-provider negotiation.

We ask the gateway for \`zeroDataRetention: true\` and \`disallowPromptTraining: true\`. These are request-level, not per-upstream the gateway is all-or-nothing on each. If any provider in our whitelist (\`order\`) lacks a flag, the gateway refuses with \`NoNonTrainingProvidersError\` and the request just dies.

Initial code path: hardcode both flags on. Broke for half our models, because, e.g., novita is no-training but not zdr, fireworks is zdr but not no-training (these change month to month check current capability table, not this list). Gateway refused everything.

The fix was to drop each flag independently based on whether anyone in the whitelist lacks it:

(\`buildGatewayOptions\`, same file.) request goes through with whichever guarantees the intersection of providers actually supports. you don't get to ask for a property that doesn't exist on the set you're routing over.

This is the same shape as the tool-input repair stuff from last week when you hit a wall, the question to ask is "what's the minimal contract this set of upstreams can actually honor in common," not "how do i force my preferred contract through."

Not so happy with this, still working out the quirks, and want to enable ZDR vs cost management easy for our users.

4. The funniest bug was a thinking-mode regression.

Deepseek v4 pro, multi-turn through the p2, started 400ing every continuation: "the reasoning_content in the thinking mode must be passed back to the api."

What was happening: the gateway-side converter applies r1's reasoning-stripping logic to v4. r1 returns \`reasoning_content\` and you have to echo it back. v4 doesn't, and you don't. the converter strips it, the upstream rejects the absence, every multi-turn dies on turn 2.

(\`getReasoningProviderOptions\`.) deepseek v4 pro now runs as a non-thinking model end-to-end. Converter has nothing to drop. multi-turn works.

We lose reasoning. That costs us a couple of points on hard one-shot puzzles. but coding agents are not one-shot puzzles they're 40-turn loops where turn-2-doesn't-400 matters more than chain-of-thought on turn-1.

Later we figured out how to teach the open models what's wrong in their toolCalls while repairing the calls runtime, yesterday I made a detailed thread on this, if you're curious.

### Zoom out:

Four things, none of them about the model:

- keep prefix cache hot across a conversation and providers and open models (job of a harness, not the model or provider).
- one abstraction (canonical id at the request layer, slug translation at the sdk boundary) so fallbacks are invisible to billing and evals.
- one filter (drop capability flags independently against per-upstream support sets) so the gateway doesn't refuse on a property mismatch.
- one workaround (disable thinking on a single provider prefix) for an upstream sdk bug that breaks multi-turn. teach the model how to fix its tool calls in deterministic ways instead of just sending it errors which results in a silent failure.

The model didn't get smarter. The harness stopped throwing away its work between turns.

A closed-model harness can be lazy about all four of these because anthropic and openai eat the cost server-side their caching is built in, their model id is unambiguous, their capability flags are consistent, their tool contracts have been pretrained on. An open-model harness can't be lazy about any of them, and if it's lazy about one, the model "loses" an eval/vibe check it would otherwise have won.

Deepseek v4 pro now beats opus 4.7 6/10 on our internal evals. Kimi k2.6 hits 5/10. Nothing about the weights moved.

IMO if your open model is "bad at coding," in most cases you're using the wrong coding agent harness that doesn't care about your model and is super generic across hundreds of models or only cares about the closed models with product-tier caching.

You can try all these fixes, they're live.
`})})]})}function ae(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(w,{...s})}):w(s)}const le=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));function b(s){const n={a:"a",br:"br",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"AI-assisted coding has improved how we write code. PR review hasn’t kept up."}),`
`,e.jsx(n.p,{children:"Most teams now rely on multiple agents to review changes. One generates the PR. Another leaves comments. A third suggests fixes. It feels productive, but the outcome is often unclear."}),`
`,e.jsx(n.p,{children:"You get more feedback. Not more clarity."}),`
`,e.jsx(n.p,{children:"The latest shift changes this: instead of collecting comments, agentic review systems evaluate your PR as a whole, apply your standards, and tell you what actually matters."}),`
`,e.jsx(n.h2,{children:"What is agentic review?"}),`
`,e.jsx(n.p,{children:"Agentic review shifts AI from passive commenting to active decision-making. Traditional review tools analyze code and leave suggestions. Agentic systems understand the full PR, evaluate it against learned preferences, and determine readiness."}),`
`,e.jsx(n.p,{children:"The distinction is subtle but important."}),`
`,e.jsxs(n.p,{children:["Traditional tools answer:",e.jsx(n.br,{}),`
`,"“What could be improved?”"]}),`
`,e.jsxs(n.p,{children:["Agentic review answers:",e.jsx(n.br,{}),`
`,"“Is this ready to ship?”"]}),`
`,e.jsx(n.p,{children:"This requires more than static analysis. It requires context, consistency, and the ability to prioritize signal over noise."}),`
`,e.jsx(n.h2,{children:"PR review workflows have evolved"}),`
`,e.jsx(n.h3,{children:"Comment-based review"}),`
`,e.jsx(n.p,{children:"Most AI tools today operate as reviewers that leave comments on code. They flag potential issues, suggest improvements, and highlight inconsistencies."}),`
`,e.jsx(n.p,{children:"This works well for small changes. Fixing a typo. Refactoring a function. Adding a missing null check."}),`
`,e.jsx(n.p,{children:"The model evaluates local context and generates feedback accordingly."}),`
`,e.jsx(n.p,{children:"The limitation is coordination. Each comment exists independently. There’s no global understanding of the PR. You’re left stitching together multiple suggestions and deciding what matters."}),`
`,e.jsx(n.h3,{children:"Multi-agent review setups"}),`
`,e.jsx(n.p,{children:"As teams adopt more tools, review becomes distributed."}),`
`,e.jsxs(n.p,{children:["One agent generates code.",e.jsx(n.br,{}),`
`,"Another reviews logic.",e.jsx(n.br,{}),`
`,"Another checks tests."]}),`
`,e.jsx(n.p,{children:"Each adds value in isolation."}),`
`,e.jsx(n.p,{children:"Together, they introduce fragmentation."}),`
`,e.jsx(n.p,{children:"You get overlapping suggestions, conflicting opinions, and no clear signal on overall quality. The burden shifts back to the developer to interpret everything and make the final call."}),`
`,e.jsx(n.h2,{children:"Where traditional PR review breaks down"}),`
`,e.jsx(n.p,{children:"These workflows fail when complexity increases."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"PRs that span multiple files"}),`
`,e.jsx(n.li,{children:"Changes that introduce subtle regressions"}),`
`,e.jsx(n.li,{children:"Tests that pass but don’t validate behavior"}),`
`,e.jsx(n.li,{children:"Decisions that depend on prior context"}),`
`]}),`
`,e.jsx(n.p,{children:"This is where review matters most. And this is where comment-based systems fall short."}),`
`,e.jsx(n.p,{children:"PR review is not just about identifying issues, but about understanding intent and evaluating outcomes."}),`
`,e.jsx(n.h2,{children:"Agentic review with Command Code"}),`
`,e.jsx(n.h3,{children:"Context and taste modeling"}),`
`,e.jsx(n.p,{children:"Agentic review systems operate beyond the PR diff."}),`
`,e.jsx(n.p,{children:"They learn from:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Your past decisions"}),`
`,e.jsx(n.li,{children:"Your accepted and rejected changes"}),`
`,e.jsx(n.li,{children:"Patterns across your codebase"}),`
`,e.jsx(n.li,{children:"Sessions from other coding agents"}),`
`]}),`
`,e.jsxs(n.p,{children:["With Command Code, this is handled through ",e.jsx(n.code,{children:"/learn-taste"})," command. It builds a model of what “good” looks like for you. Not generically. Specifically."]}),`
`,e.jsx(n.h3,{children:"Evaluation and scoring"}),`
`,e.jsx(n.p,{children:"When you run:"}),`
`,e.jsx(n.p,{children:e.jsx(n.code,{children:"/review"})}),`
`,e.jsx(n.p,{children:"Command Code:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Identifies your current PR or branch"}),`
`,e.jsx(n.li,{children:"Analyzes the full set of changes"}),`
`,e.jsx(n.li,{children:"Applies your learned preferences"}),`
`,e.jsx(n.li,{children:"Evaluates relevance and impact"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead of generating a list of disconnected comments, it produces a structured outcome."}),`
`,e.jsx(n.p,{children:"A key part of this is scoring."}),`
`,e.jsx(n.h2,{children:"Why scoring changes review"}),`
`,e.jsx(n.p,{children:"List of suggestions creates work. Review scores sets your direction."}),`
`,e.jsx(n.p,{children:"Instead of parsing everything, Command Code generate scores that look somewhat like:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`~/project
────────────────────────────────────────────

BASH (PR #142)
└─ 12 files changed, +340 -89

∴ Score

┌─────────────────┬───────┐
│ Dimension       │ Score │
├─────────────────┼───────┤
│ Correctness     │  4/5  │
│ Conventions     │  3/5  │
│ Test Coverage   │  2/5  │
│ Overall         │  4/5  │
└─────────────────┴───────┘
`})}),`
`,e.jsx(n.p,{children:"This reframes review from analysis to decision-making."}),`
`,e.jsx(n.p,{children:"You focus on what blocks shipping, not everything that could be improved."}),`
`,e.jsx(n.h2,{children:"From insight to execution"}),`
`,e.jsx(n.p,{children:"Once the system identifies issues, you can act immediately."}),`
`,e.jsx(n.p,{children:"Request a concise summary of changes, like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Remove unnecessary XML tags"}),`
`,e.jsx(n.li,{children:"Fix broken Windows paths"}),`
`,e.jsx(n.li,{children:"Eliminate weak or flaky tests"}),`
`]}),`
`,e.jsx(n.p,{children:"Then apply fixes in one step. The system doesn’t just point out problems. It resolves them."}),`
`,e.jsx(n.h2,{children:"Coordinating PR feedback"}),`
`,e.jsx(n.p,{children:"PRs often include feedback from multiple sources."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Other agents"}),`
`,e.jsx(n.li,{children:"Human reviewers"}),`
`,e.jsx(n.li,{children:"CI systems"}),`
`]}),`
`,e.jsx(n.p,{children:"Manually tracking and resolving these comments adds overhead."}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"/pr-comments"})," and Command Code aggregates all feedback, explains relevance, and identifies what has already been addressed."]}),`
`,e.jsx(n.p,{children:"This closes the loop automatically."}),`
`,e.jsx(n.h2,{children:"Integration with your workflow"}),`
`,e.jsx(n.p,{children:"Command Code operates directly within your development environment."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"It detects your active branch"}),`
`,e.jsx(n.li,{children:"Maps PRs automatically"}),`
`,e.jsx(n.li,{children:"Applies changes across files"}),`
`,e.jsx(n.li,{children:"Resolves feedback inline"}),`
`]}),`
`,e.jsx(n.p,{children:"There’s no need to switch tools or manually orchestrate review steps."}),`
`,e.jsx(n.p,{children:"The workflow becomes: Run review >>> Understand outcome >>> Apply fixes >>> Ship"}),`
`,e.jsx(n.h2,{children:"Agentic review has upsides"}),`
`,e.jsx(n.p,{children:"While this uses more compute and deeper reasoning than traditional tools, it reduces overall effort. You avoid:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Re-reading comments"}),`
`,e.jsx(n.li,{children:"Reconciling conflicting feedback"}),`
`,e.jsx(n.li,{children:"Re-reviewing your own code"}),`
`,e.jsx(n.li,{children:"Repeating fixes"}),`
`]}),`
`,e.jsx(n.h2,{children:"Three-step agentic review with Command Code"}),`
`,e.jsx(n.p,{children:"After enabling a Command Code session, start the agentic review process by running:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"/learn-taste"}),": : Learns your coding taste and preferences from previous sessions."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"/review"}),": Review the score, inspect key issues, and apply fixes."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"/pr-comments"}),": To manage feedback and resolve comments."]}),`
`]}),`
`]}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsxs(n.p,{children:["Sign up for ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),". Write code, accept and reject a few suggestions. Then check ",e.jsx(n.code,{children:".commandcode/taste/taste.md"}),"."]})]})}function de(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(b,{...s})}):b(s)}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));function v(s){const n={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"Learn how our PMM team built a creator-discovery pipeline as a Command Code skill that finds dev creators better than the SaaS tools like Modash and Upfluence. Runs in 10 minutes, and costs about 3 cents per run."}),`
`,e.jsx(n.p,{children:e.jsx(n.img,{src:"/www/blog/launch-week-day-3.png",alt:"alt text"})}),`
`,e.jsx(n.h2,{children:"TL;DR"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Metric"}),e.jsx(n.th,{children:"Influencer SaaS Tools"}),e.jsx(n.th,{children:"creator-scout Skill"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Monthly cost"})}),e.jsx(n.td,{children:"$299+"}),e.jsx(n.td,{children:"~$1 (Command Code Go plan)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Cost per run"})}),e.jsx(n.td,{children:"n/a (flat fee)"}),e.jsx(n.td,{children:"~3 cents from one $1 plan"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Runtime"})}),e.jsx(n.td,{children:"Hours of manual filtering"}),e.jsx(n.td,{children:"~10 minutes end-to-end"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Dev-niche fit"})}),e.jsx(n.td,{children:"Shallow keyword matching"}),e.jsx(n.td,{children:"LLM-scored against your seed creators"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Code to maintain"})}),e.jsx(n.td,{children:"None (closed SaaS)"}),e.jsx(n.td,{children:"~200 lines of markdown + scripts"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Coverage"})}),e.jsx(n.td,{children:"Reach-ranked, surface-level"}),e.jsx(n.td,{children:"80 candidates, ~70% worth contacting"})]})]})]}),`
`,e.jsxs(n.p,{children:["GitHub Repo: ",e.jsx(n.a,{href:"https://github.com/FarhanMalik082/creator-scout",children:"https://github.com/FarhanMalik082/creator-scout"})]}),`
`,e.jsx(n.h2,{children:"The Problem"}),`
`,e.jsx(n.p,{children:`As a Product Marketing Manager at Command Code, part of my job is finding collaboration opportunities with YouTube creators. The category SaaS tools (Modash, Upfluence, and friends) start around $299/mo. They're built for beauty and lifestyle brands, where keyword matching on captions like "lipstick" or "fitness" works fine. The dev-niche filtering inside them is shallow, and you still spend most of your time qualifying the list yourself.`}),`
`,e.jsx(n.p,{children:"I needed something that knew the difference between Fireship and Andrej Karpathy. So I built one."}),`
`,e.jsx(n.h2,{children:"The Solution: A Command Code Skill"}),`
`,e.jsxs(n.p,{children:["creator-scout is a Command Code skill. You give it a ",e.jsx(n.code,{children:"seeds.json"})," file with creators you already trust. It returns a ranked CSV of around 80 candidate channels with niche scores, tags, and notes."]}),`
`,e.jsxs(n.p,{children:["The whole thing is a 200-line SKILL.md file in ",e.jsx(n.code,{children:".commandcode/skills/creator-scout/"})," directory. No queue, no state machine, no orchestration framework. Command Code reads the skill, runs each stage in order, and saves intermediate state to JSON files in ",e.jsx(n.code,{children:"/tmp"}),". That's it."]}),`
`,e.jsx(n.h2,{children:"How It Works"}),`
`,e.jsx(n.p,{children:"The pipeline has six stages: two LLM calls, three scripts hitting the YouTube data layer through yt-dlp, and one human checkpoint in the middle."}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Stage"}),e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"What it does"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1"}),e.jsx(n.td,{children:"script"}),e.jsx(n.td,{children:"Pull last 30 video titles per seed (yt-dlp)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"2"}),e.jsx(n.td,{children:"LLM"}),e.jsx(n.td,{children:"Extract 10 to 15 specific topics from titles"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3"}),e.jsx(n.td,{children:"human"}),e.jsx(n.td,{children:"Review and approve or edit the topics"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"4"}),e.jsx(n.td,{children:"script"}),e.jsx(n.td,{children:"ytsearch each topic, dedupe, enrich top 80"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"5"}),e.jsx(n.td,{children:"LLM"}),e.jsx(n.td,{children:"Score each candidate 0 to 100 with niche tag and note"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"6"}),e.jsx(n.td,{children:"script"}),e.jsx(n.td,{children:"Combine LLM score with topic overlap and log(subs), write CSV"})]})]})]}),`
`,e.jsx(n.h3,{children:"Three architectural decisions that paid off"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"The skill is the orchestrator."})," I didn't write a workflow engine. The SKILL.md file tells Command Code when to run a script, when to think, and when to wait for input. This is the part that surprised me most about building on Command Code: the markdown file is the program. About 200 lines of plain English plus some bash invocations, and the runtime handles the rest."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"No YouTube Data API."})," The official API caps at 10,000 quota units/day, and listing channel videos burns 5 units per call. That's a 2,000-channel daily ceiling before you're locked out for 24 hours. yt-dlp reads the same public pages the YouTube web client renders. Slower per call, but no limits."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"One LLM call scores all 80 candidates."})," Stage 5 sends every candidate's sample titles in a single structured prompt and asks for a JSON array back. Roughly 3k input tokens and 2k output tokens for the whole batch. Same quality as scoring one at a time, much cheaper. This is the single biggest cost lever in the pipeline."]}),`
`]}),`
`]}),`
`,e.jsx(n.p,{children:"The human checkpoint at Stage 3 was an afterthought that turned out to be the most important step. More on that below."}),`
`,e.jsx(n.h2,{children:"Results: The Output"}),`
`,e.jsx(n.p,{children:"Here's the top 15 from a real run on 8 seed channels (Python, terminal, AI-coding, and data-engineering creators):"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Rank"}),e.jsx(n.th,{children:"Channel"}),e.jsx(n.th,{children:"Subs"}),e.jsx(n.th,{children:"Niche"}),e.jsx(n.th,{children:"Score"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1"}),e.jsx(n.td,{children:"Fireship"}),e.jsx(n.td,{children:"4.19M"}),e.jsx(n.td,{children:"programming-education"}),e.jsx(n.td,{children:"91.7"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"2"}),e.jsx(n.td,{children:"ThePrimeagen"}),e.jsx(n.td,{children:"541k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"84.9"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3"}),e.jsx(n.td,{children:"Josean Martinez"}),e.jsx(n.td,{children:"66.9k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"78.6"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"4"}),e.jsx(n.td,{children:"DevOps Toolbox"}),e.jsx(n.td,{children:"116k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"78.1"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"5"}),e.jsx(n.td,{children:"typecraft"}),e.jsx(n.td,{children:"227k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"71.2"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"6"}),e.jsx(n.td,{children:"TJ DeVries"}),e.jsx(n.td,{children:"114k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"70.3"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"7"}),e.jsx(n.td,{children:"linkarzu"}),e.jsx(n.td,{children:"12.3k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"69.8"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"8"}),e.jsx(n.td,{children:"AI LABS"}),e.jsx(n.td,{children:"131k"}),e.jsx(n.td,{children:"ai-ml-dev"}),e.jsx(n.td,{children:"68.7"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"9"}),e.jsx(n.td,{children:"Tech With Tim"}),e.jsx(n.td,{children:"2M"}),e.jsx(n.td,{children:"programming-education"}),e.jsx(n.td,{children:"68.6"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"10"}),e.jsx(n.td,{children:"The PrimeTime"}),e.jsx(n.td,{children:"1.1M"}),e.jsx(n.td,{children:"tech-commentary"}),e.jsx(n.td,{children:"65.5"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"11"}),e.jsx(n.td,{children:"freeCodeCamp"}),e.jsx(n.td,{children:"11.6M"}),e.jsx(n.td,{children:"programming-education"}),e.jsx(n.td,{children:"65.3"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"12"}),e.jsx(n.td,{children:"Bread on Penguins"}),e.jsx(n.td,{children:"162k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"64.8"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"13"}),e.jsx(n.td,{children:"IBM Technology"}),e.jsx(n.td,{children:"1.66M"}),e.jsx(n.td,{children:"tech-commentary"}),e.jsx(n.td,{children:"64.7"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"14"}),e.jsx(n.td,{children:"CodeOps HQ"}),e.jsx(n.td,{children:"13.4k"}),e.jsx(n.td,{children:"dev-tools"}),e.jsx(n.td,{children:"64.5"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"15"}),e.jsx(n.td,{children:"Programming with Mosh"}),e.jsx(n.td,{children:"5.03M"}),e.jsx(n.td,{children:"programming-education"}),e.jsx(n.td,{children:"64.4"})]})]})]}),`
`,e.jsx(n.p,{children:"The full 80-row CSV is in the repo. A few things in this data caught me off guard."}),`
`,e.jsx(n.h3,{children:"Insight 1: Subscriber Count Is The Wrong Sort Key"}),`
`,e.jsx(n.p,{children:"Fireship sits at the top of my list with 4.19M subs and a niche score of 91. By every metric the influencer SaaS tools optimize for, he's the obvious pitch. He's also the worst fit for Command Code right now. Fireship integrations start north of $20k. That math only works for big launch moments, not steady-state acquisition."}),`
`,e.jsx(n.p,{children:"Three rows down, Josean Martinez has 66.9k subs and a niche score that's actually higher in raw terms (96 before sub-count weighting). His entire audience is terminal devs. One sponsored video from him probably drives 400 to 800 trials at a fraction of the cost."}),`
`,e.jsx(n.p,{children:"The sweet spot for B2B dev tools sits in the 20k to 200k range:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Big enough that the audience trusts the creator"}),`
`,e.jsx(n.li,{children:"Small enough that the rates fit a lean budget"}),`
`,e.jsx(n.li,{children:"Niche enough that viewers actually convert"}),`
`]}),`
`,e.jsx(n.p,{children:"Most dev-tool companies skip this range entirely because they don't recognize the names. The SaaS tools rank by reach, which actively buries it."}),`
`,e.jsxs(n.p,{children:["I'm adding a ",e.jsx(n.code,{children:"--max-subs"})," flag in v0.3 to make it easier to surface the mid-range creators directly."]}),`
`,e.jsx(n.h3,{children:"Insight 2: The Long Tail That Modash Never Surfaces"}),`
`,e.jsx(n.p,{children:`Manual research is the part of this job I'd quietly given up on optimizing. A few hours of YouTube searches, scrolling through "best dev YouTubers" lists, asking around. Most evenings I'd come away with 4 or 5 channels that felt unique, and most of those I already half-knew about.`}),`
`,e.jsx(n.p,{children:"The tools didn't help. Modash and Upfluence kept surfacing the same names I'd already considered, ranked by reach."}),`
`,e.jsx(n.p,{children:"creator-scout returned 80 candidates in 10 minutes. Around 70% of them were worth reaching out to. More than half were channels I'd never heard of and had never appeared in any tool I'd searched."}),`
`,e.jsx(n.p,{children:"A 13k-sub Linux channel I'd never seen. A Rust systems guy I should have known about but didn't. Two India-market creators already running sponsor reads who never showed up in any tool I've used."}),`
`,e.jsx(n.p,{children:"That's the part that mattered. The pipeline isn't just saving time on searches. It's finding people I'd never have found at all. For a dev tool on a lean budget, that's where the actual pilots come from."}),`
`,e.jsx(n.h3,{children:"Insight 3: The Thing That Actually Surprised Me"}),`
`,e.jsx(n.p,{children:"I ran the same seeds twice. Same prompts, same code, same model."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run 1:"})," Josean Martinez, ThePrimeagen, typecraft, TJ DeVries (terminal and Vim creators)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run 2:"})," freeCodeCamp, Tech With Tim, CodeWithHarry, Mosh (general programming education)"]}),`
`]}),`
`,e.jsx(n.p,{children:"Two of the top 10 overlapped."}),`
`,e.jsx(n.p,{children:"I checked the intermediate output from both runs to figure out where they diverged. It was Stage 2, the topic-extraction step."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run 1 topics:"})," specific (python dependency injection, neovim configuration)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run 2 topics:"})," generic (fastapi backend tutorial, sql database tutorial)"]}),`
`]}),`
`,e.jsx(n.p,{children:"Generic topics drag in every big education channel on YouTube. Specific ones pull the narrow experts. Same seeds, same prompt, the LLM just picked different words on different runs."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Lesson:"})," the first LLM step in a pipeline has the most leverage and the most variance. If nothing checks it, the tool silently gives you different answers on different days and you won't know unless you compare."]}),`
`,e.jsx(n.p,{children:"I added a human checkpoint at Stage 3 the same day I caught this. The skill now stops after topic extraction, shows the topics, and waits for continue or a pasted correction. Ten seconds saves seven minutes of running the wrong query."}),`
`,e.jsx(n.p,{children:"This is the kind of thing the SaaS tools can't do, by the way. They're black boxes. When the matching feels off, you have no surface to inspect or correct. With a skill, the intermediate state is a JSON file on disk."}),`
`,e.jsx(n.h2,{children:"What This Cost"}),`
`,e.jsx(n.p,{children:"For one full run on 8 seeds:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Component"}),e.jsx(n.th,{children:"Cost"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"LLM tokens (Stage 2 + Stage 5)"}),e.jsx(n.td,{children:"~3 cents of a $1 Go plan"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"YouTube data"}),e.jsx(n.td,{children:"$0 (yt-dlp)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Compute"}),e.jsx(n.td,{children:"runs locally"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Total per run"})}),e.jsx(n.td,{children:e.jsx(n.strong,{children:"~$0.03"})})]})]})]}),`
`,e.jsx(n.p,{children:"A monthly subscription to Modash starts at $299. That's roughly 10,000 runs of creator-scout per month for the same money, on a tool that finds better candidates for my niche."}),`
`,e.jsx(n.h2,{children:"Why This Pattern Generalizes"}),`
`,e.jsx(n.p,{children:"The headline is creator discovery, but the pattern is what's interesting:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Take a workflow you currently pay a SaaS to do badly for your specific case."}),`
`,e.jsx(n.li,{children:"Find the public data source the SaaS is also reading from."}),`
`,e.jsx(n.li,{children:"Write a SKILL.md that orchestrates: scripts for the deterministic parts, LLM calls for the judgment parts, human checkpoints where variance is highest."}),`
`,e.jsx(n.li,{children:"Run it for 3 cents instead of 300 dollars."}),`
`]}),`
`,e.jsx(n.p,{children:"If your job involves a vertical-specific workflow that horizontal SaaS does poorly, this is probably reproducible."}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`git clone https://github.com/FarhanMalik082/creator-scout.git
cd creator-scout
pip install -r requirements.txt
# edit .commandcode/skills/creator-scout/seeds.json with your seeds
cmd
> run creator-scout
`})}),`
`,e.jsxs(n.p,{children:["You need Command Code to run the skill. The $1 Go plan handles all the LLM work comfortably. Get it at ",e.jsx(n.a,{href:"https://commandcode.ai",children:"commandcode.ai"}),"."]})]})}function he(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(v,{...s})}):v(s)}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"}));function k(s){const n={a:"a",code:"code",em:"em",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...s.components};return e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:['Every AI coding tool seems to converge on the same idea: "Just write a rules file." Cursor has ',e.jsx(n.code,{children:".cursorrules"}),". Claude has ",e.jsx(n.code,{children:"CLAUDE.md"}),". Copilot has ",e.jsx(n.code,{children:"AGENTS.md"}),". Xcode just launched reusable skills for Swift developers."]}),`
`,e.jsx(n.p,{children:"The premise is simple: document how you want code written, and the AI will follow those instructions. It sounds reasonable. But over time, it breaks."}),`
`,e.jsx(n.h2,{children:"The 6-Month Graveyard"}),`
`,e.jsxs(n.p,{children:["Go open your ",e.jsx(n.code,{children:".cursorrules"})," right now. I'll wait."]}),`
`,e.jsx(n.p,{children:"If you're like most developers, one of 3 things happened. You wrote it 6 months ago and haven't touched it since. You've rewritten your error handling strategy twice since then, but the rules still describe version one. Or you crammed in so many rules they contradict each other, and the model picks whichever one it feels like."}),`
`,e.jsx(n.p,{children:"Rules are code comments for your AI. And they rot the same way."}),`
`,e.jsx(n.p,{children:"You refactor your codebase 3 times. The rules still describe the first pass. New developers join. They read the rules. They read the code. The two disagree. Nobody knows which one to trust."}),`
`,e.jsx(n.h2,{children:"Skills Have the Same Problem"}),`
`,e.jsxs(n.p,{children:["Xcode's new skills system is genuinely cool. Scoped behaviors, domain-specific mini-agents, reusable workflows you can share across teams. But skills encode ",e.jsx(n.em,{children:"what to do"}),", not ",e.jsx(n.em,{children:"how you'd do it"}),"."]}),`
`,e.jsx(n.p,{children:'If you hand 2 senior engineers the same "Generate REST API endpoint" skill. One extracts validators into separate files, uses named exports, throws typed domain errors. The other co-locates schema and handler, uses default exports, returns structured error objects.'}),`
`,e.jsx(n.p,{children:"Same skill. Same knowledge. Completely different code."}),`
`,e.jsxs(n.p,{children:["Skills are tutorials. Tutorials don't capture the 1,000 micro-decisions you've sanded down over years of building, breaking, and shipping. Which flag format you prefer. Whether you start versions at ",e.jsx(n.code,{children:"0.0.1"})," or ",e.jsx(n.code,{children:"1.0.0"}),". How you name your test files."]}),`
`,e.jsx(n.p,{children:"That's taste. And nobody's encoding it."}),`
`,e.jsx(n.h2,{children:"The Decay Curve"}),`
`,e.jsx(n.p,{children:"Here's what actually happens over time with static approaches:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Week 1:"})," You write ",e.jsx(n.code,{children:".cursorrules"}),". The AI follows them. Things feel great."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Month 1:"})," You've evolved your patterns. The rules haven't. You're fixing the same 3 things the AI keeps getting wrong, but you haven't updated the file because (let's be honest) you forgot it existed."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Month 3:"})," New team member adds their own rules. Some conflict with yours. The model averages them out, which means nobody's preferences get respected."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Month 6:"})," The rules file is a graveyard. 40 lines of outdated opinions. The AI has reverted to writing average internet code. You're back to the fix-it-again loop."]}),`
`,e.jsx(n.p,{children:"Here's the thing, rules decay because they require you to do something humans are terrible at: maintaining documentation that has no runtime consequences."}),`
`,e.jsx(n.h2,{children:"What If the Agent Just Watched?"}),`
`,e.jsx(n.p,{children:"To solve the problem, Command Code took a different approach. Instead of asking you to write down your preferences, it observes them."}),`
`,e.jsx(n.p,{children:"Every accept is a signal. Every reject is a signal. Every edit you make after accepting, that's the most valuable signal of all, the delta between what the AI generated and what you actually wanted."}),`
`,e.jsx(n.p,{children:"I asked Claude Code and Command Code the same prompt: write a CLI that tells today's date."}),`
`,e.jsxs(n.p,{children:["Claude Code produced vanilla JavaScript with ",e.jsx(n.code,{children:"console.log"})," and string concatenation."]}),`
`,e.jsxs(n.p,{children:["Command Code produced TypeScript with Commander.js, semantic versioning at ",e.jsx(n.code,{children:"0.0.1"}),", lowercase flags, and ISO date formatting. Not because someone wrote a rule. Because it had watched me build CLIs before and it picked my taste of writing code the way I like."]}),`
`,e.jsx(n.h2,{children:"The Comparison That Matters"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{}),e.jsx(n.th,{children:"Rules / Skills"}),e.jsx(n.th,{children:"Learned Taste"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Source"})}),e.jsx(n.td,{children:"What you remember to write down"}),e.jsx(n.td,{children:"What you actually do"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Updates"})}),e.jsx(n.td,{children:"When you remember (you won't)"}),e.jsx(n.td,{children:"Every session, automatically"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Granularity"})}),e.jsx(n.td,{children:"Broad guidelines"}),e.jsx(n.td,{children:"Micro-decisions per keystroke"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Over time"})}),e.jsx(n.td,{children:"Drifts from reality"}),e.jsx(n.td,{children:"Compounds accuracy"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Team scaling"})}),e.jsx(n.td,{children:"Copy-paste and pray"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"npx taste push"}),", ",e.jsx(n.code,{children:"npx taste pull"})]})]})]})]}),`
`,e.jsx(n.p,{children:"The compounding part is what kills static approaches. Command Code's benchmarks show the correction loop (how many times you edit AI output before it's acceptable) dropping from 4.2 edits on CLI scaffolding to 0.4 after a month. API endpoints go from 3.1 to 0.3. React components from 3.8 to 0.5."}),`
`,e.jsx(n.p,{children:"That's not a marginal improvement. That's a different workflow."}),`
`,e.jsx(n.h2,{children:"How It Works Under the Hood"}),`
`,e.jsxs(n.p,{children:["Command Code runs on ",e.jsx(n.code,{children:"taste-1"}),", a neuro-symbolic architecture. Standard LLM generation looks like this:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`output = LLM(prompt)
`})}),`
`,e.jsx(n.p,{children:"Generation conditioned on taste looks like this:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`output = LLM(prompt | taste(user))
`})}),`
`,e.jsxs(n.p,{children:["The symbolic layer extracts constraints from your behavior and enforces them during generation. It's lightweight, updates in real time, and (this part matters) it's transparent. Your learned preferences live in ",e.jsx(n.code,{children:".commandcode/taste/taste.md"}),", human-readable, editable, and deletable:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-md",children:`## TypeScript
- Use strict mode. Confidence: 0.80
- Prefer explicit return types on exported functions. Confidence: 0.65

## CLI Conventions
- Use lowercase single-letter flags (-v, -h, -q). Confidence: 0.90
- Version format: 0.0.1 starting point. Confidence: 0.90
`})}),`
`,e.jsx(n.p,{children:"No black box. If it learned something wrong, you fix it. But you don't have to maintain it. That's the difference."}),`
`,e.jsx(n.h2,{children:"The Team Angle"}),`
`,e.jsx(n.p,{children:"Individual learning is interesting. Team learning is where it gets genuinely useful."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Senior engineer pushes their CLI patterns
npx taste push --all

# New contributor pulls them
npx taste pull ahmadawais/cli
`})}),`
`,e.jsx(n.p,{children:"Senior engineers encode their patterns once (well, they don't even do that, the system learns it). New team members inherit conventions without reading a 40-page style guide nobody maintains. Open source maintainers publish project-specific taste that contributors automatically adopt."}),`
`,e.jsx(n.p,{children:`Compare that to "please read CONTRIBUTING.md before submitting a PR" (narrator: they didn't read it).`}),`
`,e.jsx(n.h2,{children:"The Uncomfortable Bit"}),`
`,e.jsxs(n.p,{children:[`Rules and skills aren't useless. They're useful for coarse-grained, stable conventions. "We use TypeScript." "We deploy to AWS." "Tests go in `,e.jsx(n.code,{children:"__tests__"}),`." Those don't change often. A rules file handles them fine.`]}),`
`,e.jsxs(n.p,{children:["But the granular stuff, the stuff that makes code feel like ",e.jsx(n.em,{children:"yours"}),", that changes constantly and lives below the level of conscious articulation. You can't write it down because you don't fully know it yourself until you see the AI get it wrong."]}),`
`,e.jsx(n.p,{children:"That's the layer where static approaches break and continuous learning wins."}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Sign up for ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),". Install it, run ",e.jsx(n.code,{children:"cmd"}),", write some code, accept and reject a few suggestions. Check ",e.jsx(n.code,{children:".commandcode/taste/taste.md"})," after a day."]}),`
`,e.jsx(n.p,{children:"You'll see your own patterns reflected back at you. Patterns you never bothered to document because you didn't think they mattered."}),`
`,e.jsx(n.p,{children:"They mattered. The AI just couldn't see them until now."})]})}function ue(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(k,{...s})}):k(s)}const me=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));function T(s){const n={code:"code",em:"em",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"As you know we're building a coding agent harness for both open and closed models. Processing billions of tokens an hours is teaching us lots of amazing things."}),`
`,e.jsx(n.p,{children:"Command Code is purpose-built for each model we launch, and it's getting better every day. The closest analogy I can think of is teaching a human to drive a car when they make a mistake, first you save them from the accident, then you teach them how to handle it next time."}),`
`,e.jsx(n.p,{children:'"Open source models are bad at coding" is, almost always, a taste problem in the harness, not a capability problem in the model.'}),`
`,e.jsx(n.p,{children:`Claude Code is a great harness. For Claude.
Codex is fine too. For GPT.`}),`
`,e.jsx(n.p,{children:"If you're using either for an open source model, you're going to have a subpar experience and conclude the model isn't smart enough yet. It usually is. Even something as small as a couple of failed tool calls can completely disable a session."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"CONTEXT"}),": At Command Code we've now pushed 10B+ tokens through our agent across closed (opus 4.7, gpt) ",e.jsx(n.em,{children:"and"}),` open (kimi k2.6, deepseek v4 pro, glm, qwen) paths, and we're adding ~1k new devs a day, mostly on the open side. You see things at that volume that I'm happy to share. The most consistent thing I see: "model X is bad at tool calls" almost always decomposes into "harness Y is built for model Z and silently breaks for model X, and nobody at the harness vendor cares because they don't run model X."`]}),`
`,e.jsx(n.p,{children:"That's not a moral failing it's an incentive structure. Claude Code is Anthropic's agent, tuned for Anthropic's model. Codex is OpenAI's, tuned for OpenAI's. They're doing the thing they're supposed to do. But it produces a market where every other harness is a commodity router 1000 models in a dropdown, no per-model tuning, no per-model evals, no per-model repair logic. You click Kimi, the harness shrugs, and when tool calls bounce six turns in a row, nothing gets logged. The model gets blamed. The harness moves on to the next dropdown entry."}),`
`,e.jsx(n.p,{children:"The analogy I keep coming back to is Apple vs Windows not the consumer-marketing version, the design-engineering version. One ships fewer SKUs and tunes the stack for each one. The other ships every SKU and ships you the optimization problem. Neither is wrong they're different products. Coding agents have mostly been the second kind. I think there's a large opening for the first kind, and that's what we're building. Command Code with taste. The current landscape of big coding agents feels a lot like Windows."}),`
`,e.jsx(n.p,{children:`"Purpose-built per model" sounds vague until you list what it actually means. Four things from the last few weeks we've observed and shipped:`}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Per-model tool input repair."}),`
`]}),`
`,e.jsxs(n.p,{children:["Deepseek-flash sometimes emits ",e.jsx(n.code,{children:"filePath"})," as a markdown auto-link. Opus never does. Opus sometimes sends ",e.jsx(n.code,{children:"null"})," for an optional field. Deepseek doesn't. Kimi wraps a single arg in ",e.jsx(n.code,{children:"{}"})," when the schema wants an array. Glm sends ",e.jsx(n.code,{children:'"foo"'})," where the schema wants ",e.jsx(n.code,{children:'["foo"]'}),"."]}),`
`,e.jsx(n.p,{children:`A generic harness sees all of these as "invalid tool call" and ships the model back a raw zod-issues blob. The model can't read it well, retries the same wrong call, gets the same blob. Five turns of that and the user assumes the model is broken. It wasn't it was screaming into a room with no one in it. A purpose-built harness has a small ordered repair table per shape failure (we have ~four per model on avg), watches which models hit which repair, and turns that data into per-model defaults. The model gets to look as smart as it actually is.`}),`
`,e.jsxs(n.ol,{start:"2",children:[`
`,e.jsx(n.li,{children:"Canonical model id at the request layer, slug translation at the sdk boundary."}),`
`]}),`
`,e.jsxs(n.p,{children:["We route a single canonical model (",e.jsx(n.code,{children:"kimi-k2-6"}),") through 3-12 providers per model in priority order. Each wants a different slug, a different request shape, a different auth header. The temptation is to fork that all the way through the agent loop. Don't. One canonical id flows through billing, telemetry, evals, fallback. Slug translation happens at exactly one boundary."]}),`
`,e.jsxs(n.p,{children:[`A generic harness can't do this because it doesn't have the concept of "the same model on three providers" it has `,e.jsx(n.code,{children:"moonshotai/Kimi-K2-Instruct"})," and ",e.jsx(n.code,{children:"moonshot/kimi-k2-6"})," as two separate dropdown entries and your eval data is split across both. You can't tune what you can't aggregate."]}),`
`,e.jsxs(n.ol,{start:"3",children:[`
`,e.jsx(n.li,{children:"Prefix-cache pinning, per provider."}),`
`]}),`
`,e.jsxs(n.p,{children:["Closed models have prompt caching as a product. Open models have prefix caching as a side effect of inference-server implementation. The second your conversation lands on a different GPU pod, the warm prefix evaporates, TTFT jumps from ",e.jsx(n.code,{children:"<1s"})," to 6-8s, and the model spends its turn re-prefilling the system prompt instead of thinking."]}),`
`,e.jsxs(n.p,{children:["A one-line session pin (best-effort: same value, same pod) fixes it. A generic harness doesn't ship this because it would need a ",e.jsx(n.em,{children:"different"})," one for every provider. We ship a different one for every provider. Closed-model harnesses never have to think about this because Anthropic and OpenAI handle caching server-side and silently. Open-model harnesses pay the cost loudly, and most just leave it there."]}),`
`,e.jsxs(n.ol,{start:"4",children:[`
`,e.jsx(n.li,{children:"Tiered context compaction, tuned to the model that's loaded."}),`
`]}),`
`,e.jsx(n.p,{children:"At 50% of effective context, drop the oldest tool calls their results are dead bytes the model already extracted from. At 80%, the same, harder. At 90%, summarize, and only what's old. Never compact the in-flight task. One primitive, three parameters."}),`
`,e.jsx(n.p,{children:"The thresholds aren't 50/80/90 of the model's advertised max. They're percentages of effective context, which sits well below the marketing number, because the last ~10% of any model's window is where its own attention degrades. You have to pick that ceiling per model. Nobody publishes it. You find it in the data. A generic harness can't pick it per model, so it picks the marketing number for everyone, and the resulting agent gets dumb at turn 25 across the board. Users assume that's just how agents are. It isn't."}),`
`,e.jsx(n.p,{children:"A few things to realize from all this:"}),`
`,e.jsx(n.p,{children:"A coding agent's intelligence per turn is bounded by:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"what fraction of context is actually load-bearing (compaction)"}),`
`,e.jsx(n.li,{children:"what fraction of tool calls survive contact with the schema (repair logic)"}),`
`,e.jsx(n.li,{children:"what fraction of turns get warm cache (pinning)"}),`
`,e.jsx(n.li,{children:"whether your eval data is one model or three pretending to be one (canonical id)"}),`
`]}),`
`,e.jsx(n.p,{children:`Closed-model harnesses get most of these for free because the model vendor handles them server-side and doesn't tell you. Open-model harnesses don't get any of them for free. And the generic "1000 models in a dropdown" harnesses can't fix them at scale because there is no "the model" to tune for there is the union of all of them, which is the empty set.`}),`
`,e.jsx(n.p,{children:"There is no general coding agent. There is a coding agent for each model you actually want to run well, and every one of them is a different product underneath the same harness. We're building that for you."}),`
`,e.jsx(n.p,{children:"Coding agents have mostly been windows so far. We're taking inspiration from Apple instead fewer SKUs, tuned for each one. Taste, in engineering, is the willingness to do that work."}),`
`,e.jsx(n.p,{children:"The model isn't bad. Your harness is generic. Fix that."})]})}function xe(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(T,{...s})}):T(s)}const je=Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"}));function C(s){const n={a:"a",code:"code",em:"em",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.h3,{children:"Teaching Command Code to learn how you write code"}),`
`,e.jsx(n.p,{children:"We're releasing a new capability for Command Code: taste driven development. Command Code now learns from your accepts, rejects, and edits to generate code that matches how you actually work."}),`
`,e.jsx(n.h3,{children:"The problem we set out to solve"}),`
`,e.jsxs(n.p,{children:["AI-assisted coding has a paradox. The code is usually correct. It's rarely ",e.jsx(n.em,{children:"yours"}),"."]}),`
`,e.jsx(n.p,{children:`Every developer builds up years of micro-decisions: how they name variables, when they extract helpers, which patterns they reach for, how they structure tests. This accumulated intuition - what we've been calling "coding taste" - is invisible to language models. They optimize for statistical plausibility, not for the specific choices that make code feel right to you.`}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"The result is a frustrating loop:"})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Agent writes code, you fix it, agent doesn't learn, you fix it again."})}),`
`,e.jsx(n.p,{children:"We wanted to break this loop. To make Command Code not just a tool that generates code, but a collaborator that learns how you write code and adapts its suggestions accordingly."}),`
`,e.jsx(n.h3,{children:"What we built"}),`
`,e.jsx(n.p,{children:"Command Code now observes how you interact with its suggestions. Every accept is a signal. Every rejection is a signal. Every edit you make after accepting is a signal."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Your Feedback Loop
==================

  You write prompt
         |
         v
  Command Code generates
         |
    +----+----+
    |         |
    v         v
  Accept    Reject    Edit
    |         |        |
    +----+----+--------+
         |
         v
  Learn & Update Taste
         |
         v
  Next generation improves
`})}),`
`,e.jsx(n.p,{children:"Over time, Command Code builds a model of your preferences. Not as static rules you have to maintain, but as learned constraints it applies automatically."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`# Before: Generic output
export default function handler(req, res) {
  var data = req.body
  res.status(200).json({data: data})
}

# After learning your patterns
export const POST = async (req: Request): Promise<Response> => {
  const data = await req.json()
  return Response.json({ data })
}
`})}),`
`,e.jsx(n.p,{children:"Same prompt. Different output. Command Code learned you prefer named exports, strict TypeScript, modern APIs, and async/await."}),`
`,e.jsx(n.h3,{children:"Why this isn't just another rules file"}),`
`,e.jsx(n.p,{children:"Developers have tried solving this with rules files, style guides, and agent instructions. These help, but they have a fundamental limitation: they decay."}),`
`,e.jsx(n.p,{children:"Rules are a snapshot of what you remembered to write down. Your codebase evolves. Your preferences shift. The rules stay frozen."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Rules vs Learned Preferences
=============================

RULES (Static)          TASTE (Dynamic)
-----------             ---------------
  Day 1                   Day 1
  [Rules]                 [Taste v1]
    |                       |
  Day 30                   Day 30
  [Same Rules]            [Taste v30]
  (Outdated)              (Evolved)
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{}),e.jsx(n.th,{children:"Rules"}),e.jsx(n.th,{children:"Learned preferences"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Source"})}),e.jsx(n.td,{children:"What you write down"}),e.jsx(n.td,{children:"Observed from your behavior"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Updates"})}),e.jsx(n.td,{children:"When you remember"}),e.jsx(n.td,{children:"Every session"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Granularity"})}),e.jsx(n.td,{children:"Broad guidelines"}),e.jsx(n.td,{children:"Micro-decisions"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Over time"})}),e.jsx(n.td,{children:"Drifts from reality"}),e.jsx(n.td,{children:"Compounds accuracy"})]})]})]}),`
`,e.jsx(n.p,{children:"We're not deprecating rules. They remain useful for team-wide standards. But individual coding taste is too granular and too dynamic to maintain manually."}),`
`,e.jsx(n.h3,{children:"The technical approach"}),`
`,e.jsx(n.p,{children:"This work builds on our research into making Command Code more responsive to implicit user feedback. The core insight: your edits contain information about what you wanted but didn't get."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`How Taste Learning Works
=========================

  Generated Code
       |
       v
  You Edit It
       |
       v
  Extract Pattern
  (What changed?)
       |
       v
  Update Taste Model
  (Add to preferences)
       |
       v
  Next Time
  (Apply learned pattern)
`})}),`
`,e.jsx(n.p,{children:"We treat this as a preference learning problem. Command Code maintains a lightweight representation of your coding patterns: which constructs you favor, how you structure code, what you consistently change after generation. This representation updates continuously and conditions Command Code's outputs without requiring explicit configuration."}),`
`,e.jsxs(n.p,{children:["The learned preferences are transparent. You can inspect them in ",e.jsx(n.code,{children:".commandcode/taste/"}),", edit them directly, or reset them entirely. We think this interpretability matters. You should be able to understand why Command Code made a particular choice, and correct it if it learned something wrong."]}),`
`,e.jsx(n.h3,{children:"What we're seeing"}),`
`,e.jsx(n.p,{children:"Early users report a noticeable shift after about a week of use:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Fewer correction loops. Code comes out closer to what they wanted the first time."}),`
`,e.jsx(n.li,{children:"Code reviews feel more familiar. The generated code looks like code you'd have written."}),`
`,e.jsx(n.li,{children:'Less context-switching. Less mental overhead translating between "how Command Code writes" and "how I write."'}),`
`]}),`
`,e.jsx(n.p,{children:"We're being careful not to overstate this. The system learns patterns, not intentions. It won't anticipate architectural decisions you've never shown it. And it's still early. We expect meaningful improvements as we iterate."}),`
`,e.jsx(n.h3,{children:"Getting started"}),`
`,e.jsx(n.p,{children:"Adaptive preferences are available now in Command Code. No configuration required. Just use Command Code as you normally would, and it will begin learning from your feedback."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`The Taste Learning Timeline
============================

Week 1:  Generic output, some fixes needed
         [====          ] 40% match

Week 2:  Patterns emerging, fewer edits
         [========      ] 60% match

Week 3:  Recognizes your style
         [============  ] 80% match

Week 4+: Feels like your collaborator
         [==============] 90%+ match
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`cmd "add a healthcheck endpoint"
`})}),`
`,e.jsx(n.p,{children:"Accept what works. Edit what doesn't. Over time, the gap narrows."}),`
`,e.jsxs(n.p,{children:["If you want to inspect or edit what Command Code has learned, check ",e.jsx(n.code,{children:".commandcode/taste/"})," in your project directory. You can also share preference profiles across projects or with teammates who work similarly."]}),`
`,e.jsx(n.h3,{children:"What's next"}),`
`,e.jsx(n.p,{children:"This is a step toward something we think matters: AI tools that adapt to you rather than forcing you to adapt to them."}),`
`,e.jsx(n.p,{children:"We're exploring how this approach extends beyond coding. To writing, analysis, and other domains where personal style and accumulated expertise should shape the output. The underlying principle is the same: observe, learn, apply."}),`
`,e.jsx(n.p,{children:"For now, we're focused on making Command Code feel less like a generic tool and more like a collaborator who's worked with you before."}),`
`,e.jsxs(n.p,{children:["You'll read more about it when we ",e.jsx(n.a,{href:"/launch",children:"launch Command Code in Feb 2026"}),"."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsxs(n.p,{children:["Try it today at ",e.jsx(n.a,{href:"https://commandcode.ai",children:"CommandCode.ai"})," start with ",e.jsx(n.code,{children:"npm i -g command-code"}),"."]}),`
`,e.jsx(n.p,{children:"We'd love to hear what you think."})]})}function ge(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(C,{...s})}):C(s)}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"}));function I(s){const n={a:"a",code:"code",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"The standard workflow for sharing team conventions goes like this: someone writes a style guide, it's accurate for a few months, then the codebase evolves and the guide doesn't."}),`
`,e.jsx(n.p,{children:`New developers follow outdated rules. Senior engineers catch it in review. The correction happens too late.
Taste doesn't have this problem. It updates every session. The registry is how you share it.`}),`
`,e.jsx(n.h3,{children:"taste push and pull"}),`
`,e.jsx(n.p,{children:"The commands are intentional:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Push your taste to the registry
npx taste push --all

# Pull someone's taste into your project
npx taste pull ahmadawais/cli
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"push"})," reads your local ",e.jsx(n.code,{children:".commandcode/taste/"})," directory, segments constraints by package, and uploads each package to ",e.jsx(n.code,{children:"commandcode.ai/username/taste"}),"."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"pull"})," fetches the specified profile, writes it to your local ",e.jsx(n.code,{children:".commandcode/taste/"}),", and registers it as a prior in the local taste-1 constraint solver. The pulled profile doesn't override your local signals. It biases them. Your behavior shapes the final result."]}),`
`,e.jsx(n.p,{children:"Two other commands worth knowing:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste list          # list all available packages (project, global, remote)
npx taste open cli      # open a specific package in your editor
`})}),`
`,e.jsx(n.h3,{children:"What a taste profile actually is"}),`
`,e.jsx(n.p,{children:"A taste profile is a set of symbolic constraints with confidence scores, derived from the RL loop over your accept/reject/edit signals:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-md",children:`## TypeScript
- Use strict mode. Confidence: 0.80
- Prefer explicit return types on exported functions. Confidence: 0.65
- Use type imports for type-only imports. Confidence: 0.90

## CLI Conventions
- Use lowercase single-letter flags (-v, -h, -q). Confidence: 0.90
- Version format: 0.0.1 starting point. Confidence: 0.90
- Include ASCII art welcome banner. Confidence: 0.80

## Error Handling
- Use typed error classes. Confidence: 0.85
- Always include error codes. Confidence: 0.90
- Log to stderr, not stdout. Confidence: 0.75
`})}),`
`,e.jsx(n.p,{children:"The confidence scores are the output of the RL loop, not metadata attached manually. A constraint at 0.90 has been observed consistently across many sessions. A constraint at 0.65 is still forming. taste-1 weights them accordingly during generation."}),`
`,e.jsx(n.h3,{children:"Three layers of taste"}),`
`,e.jsx(n.p,{children:"Taste lives in 3 places:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Project taste"})," lives at ",e.jsx(n.code,{children:".commandcode/taste/"})," inside your project. This is where the RL loop writes as you work."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`your-project/
└── .commandcode/
    └── taste/
        ├── taste.md
        ├── cli/
        │   └── taste.md
        ├── typescript/
        │   └── taste.md
        └── architecture/
            └── taste.md
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Global taste"})," lives at ",e.jsx(n.code,{children:"~/.commandcode/taste/"}),". It follows you across all projects on a machine. Test runner preferences, error handling style, logging conventions: things that aren't codebase-specific go here."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Remote taste"})," lives at ",e.jsx(n.code,{children:"commandcode.ai/username/taste"}),". This is the registry. It's what enables sharing, backup, and sync across machines."]}),`
`,e.jsx(n.h3,{children:"Packages for team efficiency"}),`
`,e.jsx(n.p,{children:"Taste is scoped into packages so teams can share only what's relevant. A frontend team doesn't need to pull backend API conventions. A new hire working on tests doesn't need the CLI package."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste push cli            # push only the cli package to remote
npx taste push cli -g         # push cli package to global
npx taste push typescript -g  # push typescript package to global
`})}),`
`,e.jsx(n.p,{children:"Pulling is explicit:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste pull ahmadawais/cli          # CLI taste from Ahmad
npx taste pull username/project-name   # full project taste
npx taste pull ACME/api                # API patterns from ACME's team profile
npx taste pull cli -g                  # pull your own cli package from global
`})}),`
`,e.jsx(n.p,{children:"Each developer pulls only the packages they need. Packages compose without interfering with each other."}),`
`,e.jsx(n.h3,{children:"Team workflow"}),`
`,e.jsxs(n.p,{children:["Your Senior Engineer's Taste, One ",e.jsx(n.code,{children:"npx taste pull"})," away"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste pull {org-name}/{project-name}
`})}),`
`,e.jsx(n.p,{children:`A new contributor pulls their senior engineer's taste before writing single line of code.
Once the conventions are right, the senior engineer publishes the update so everyone else can sync it instantly:`}),`
`,e.jsxs(n.p,{children:["Your conventions, One ",e.jsx(n.code,{children:"npx taste push"})," away"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste push --all
`})}),`
`,e.jsx(n.p,{children:"The agent generates code already shaped by the team's conventions. Local signals adapt the pulled profile over time. If the new developer consistently rejects a pulled constraint, it drops in confidence. They can decide if it's a real divergence or a mistake."}),`
`,e.jsx(n.p,{children:"When the senior engineer pushes an update six months later, new joiners get it on next pull."}),`
`,e.jsx(n.h3,{children:"Open source"}),`
`,e.jsx(n.p,{children:"Open source maintainers can publish taste profiles for contributors. When you clone a repo, you can pull the maintainer's taste and start generating code that already matches the project's conventions before your first PR:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx taste pull maintainer/project
`})}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Sign up for ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),". Install it, run ",e.jsx(n.code,{children:"cmd"}),", write some code, accept and reject a few suggestions. Check ",e.jsx(n.code,{children:".commandcode/taste/taste.md"})," after a day."]}),`
`,e.jsx(n.p,{children:"You'll see your own patterns reflected back at you. Patterns you never bothered to document because you didn't think they mattered."}),`
`,e.jsx(n.p,{children:"They mattered. The AI just couldn't see them until now."})]})}function ye(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(I,{...s})}):I(s)}const we=Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"}));function S(s){const n={a:"a",blockquote:"blockquote",code:"code",em:"em",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...s.components},{InteractiveRulesDiagram:t,InteractiveSkillsDiagram:r,InteractiveTasteDiagram:o,Note:a}=n;return t||d("InteractiveRulesDiagram"),r||d("InteractiveSkillsDiagram"),o||d("InteractiveTasteDiagram"),a||d("Note"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:'Every AI coding tool ships with some version of the same pitch: tell the model what you want, and it writes the code. The pitch is mostly true. The code is mostly correct. But "correct" and "yours" are different things.'}),`
`,e.jsxs(n.p,{children:["Over the past two years, the ecosystem has developed three distinct layers for guiding AI code generation: ",e.jsx(n.strong,{children:"rules"}),", ",e.jsx(n.strong,{children:"skills"}),", and now, ",e.jsx(n.strong,{children:"taste"}),". Each solves a different problem. Each operates at a different level of abstraction. Understanding the relationship between them is key to understanding where AI-assisted development is headed."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Three Layers"}),`
`,e.jsx(n.p,{children:"Think of these as a stack. Rules form the foundation. Skills sit above them. Taste sits above everything."}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Taste"})}),`
`,e.jsx(n.p,{children:"Continuously learned from your behavior. Auto-managed. Compounds over time. Personal."}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Skills"})}),`
`,e.jsx(n.p,{children:"Reusable workflows and domain capabilities. Tutorials for agents. Triggered when needed."}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Rules"})}),`
`,e.jsx(n.p,{children:"Static, high-level constraints. Always present. Written once, rarely updated."}),`
`,e.jsxs(n.p,{children:["Each layer adds something the one below it cannot. Rules tell the agent what to avoid. Skills tell the agent what to do. Taste tells the agent how ",e.jsx(n.em,{children:"you"})," do it."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Rules: The Static Foundation"}),`
`,e.jsxs(n.p,{children:["Rules are the simplest layer. They are high-level, persistent constraints that are always active during code generation. If you have used ",e.jsx(n.code,{children:".cursorrules"}),", ",e.jsx(n.code,{children:"CLAUDE.md"}),", or ",e.jsx(n.code,{children:"AGENTS.md"}),", you have written rules."]}),`
`,e.jsx(n.p,{children:'Rules are good at encoding broad, stable preferences: "Use TypeScript," "Prefer functional components," "No default exports." They work best when the guidance is categorical and unlikely to change.'}),`
`,e.jsx(n.p,{children:"The problem is that rules are static. They are a snapshot of what you remembered to write down at the time you wrote them. Your codebase evolves. Your architecture changes. Your opinions shift. The rules do not update themselves."}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Rules are like code comments written on the first pass. You refactored three times since. The comments still describe version one."}),`
`]}),`
`,e.jsx(n.p,{children:"Too few rules and the model ignores your style. Too many and they contradict each other. There is a narrow band where rules are useful, and developers consistently drift out of it because maintenance is manual and there is no feedback loop to tell you when a rule has gone stale."}),`
`,e.jsx(n.p,{children:"Rules serve a purpose. They are the right tool for stable, high-level constraints that apply everywhere. But they are not learning. They are configuration."}),`
`,e.jsx(t,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Skills: Graduated Workflows for Agents"}),`
`,e.jsx(n.p,{children:"Skills are a step above rules. Where rules are passive constraints, skills are active capabilities: reusable, scoped workflows that an agent can invoke when needed. Think of them as tutorials for AI agents."}),`
`,e.jsx(n.p,{children:"A skill might encode how to scaffold a REST API endpoint, how to write a migration, how to set up a testing harness, or how to structure a React component with proper error boundaries. Skills are triggered by context. They are not always on. They activate when the task matches."}),`
`,e.jsx(n.p,{children:"Skills meaningfully expand what an agent can do. They give it domain knowledge, multi-step procedures, and best practices that go beyond what raw model weights contain. They are particularly valuable for complex, repeatable workflows where getting the sequence right matters."}),`
`,e.jsx(n.p,{children:'But skills have a limitation that mirrors the one rules have: they are authored and frozen. Someone wrote the skill. Someone decided the steps. Two developers using the same "Generate REST API endpoint" skill get the same output, regardless of whether one prefers named exports and typed error classes while the other co-locates schemas with handlers and uses structured error objects.'}),`
`,e.jsxs(n.p,{children:["Skills encode ",e.jsx(n.em,{children:"what"})," to do. They have no idea ",e.jsx(n.em,{children:"how you would do it"}),". They increase an agent's capability without increasing its alignment to any particular developer."]}),`
`,e.jsx(r,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Taste: The Continuous Learning Layer"}),`
`,e.jsx(n.p,{children:"Taste is the layer that learns. It sits above rules and skills because it conditions everything beneath it."}),`
`,e.jsx(n.p,{children:"Where rules are written and skills are authored, taste is observed. It is not a file you maintain. It is a model of your preferences that builds itself from your behavior across sessions, learning your project context, your debugging patterns, your preferred approaches, and recalling them later without you having to write anything down."}),`
`,e.jsx(n.p,{children:"Every interaction with the agent generates signal. An accept means the pattern was right. A reject means it was wrong. An edit reveals the delta between what was generated and what you actually wanted. A prompt reveals how you frame problems and what you consider important. These signals are not discarded. They are encoded into constraints that condition future generation."}),`
`,e.jsx("img",{src:"https://commandcode.ai/docs/mns.png",alt:"Meta neuro-symbolic AI model taste-1 architecture diagram"}),`
`,e.jsx(n.h3,{children:"What Makes Taste Different"}),`
`,e.jsxs(n.p,{children:["Taste is powered by ",e.jsx(n.code,{children:"taste-1"}),", a meta neuro-symbolic AI model that combines the generative capabilities of large language models with a symbolic constraint system that captures and enforces your individual patterns. The architecture separates what the model knows (neural) from what it has learned about you (symbolic). The symbolic layer is lightweight, updates in real time, and provides interpretable reasoning paths."]}),`
`,e.jsxs(n.p,{children:["Standard LLM generation samples from the model's learned distribution, shaped by internet-scale training data. Conditioned generation with ",e.jsx(n.code,{children:"taste-1"})," samples from a distribution shaped by your specific constraints:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`// Standard generation
output = LLM(prompt)

// Conditioned generation with taste
output = LLM(prompt | taste(user))
`})}),`
`,e.jsx(n.p,{children:"The continuously learning side learns the texture of your code from both explicit and implicit feedback. The meta neuro-symbolic model enforces the invisible logic of your choices. A reflective context engineering layer creates a self-aware RL feedback loop that refines its understanding with every session."}),`
`,e.jsx(n.h3,{children:"Auto-Managed, Not Hand-Written"}),`
`,e.jsx(n.p,{children:"The critical distinction is that taste is auto-managed. The system creates and maintains its own files, folders, and structure. As your project grows, Command Code splits your taste into multiple taste packages: how you build APIs, how you write frontend components, how you wire the backend. It creates this taxonomy on its own and keeps it current."}),`
`,e.jsxs(n.p,{children:["The learned preferences are stored transparently in human-readable ",e.jsx(n.code,{children:"taste.md"})," files within your project directory. You can inspect, edit, or reset them. But you never have to write them in the first place."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`## TypeScript
- Use strict mode. Confidence: 0.80
- Prefer explicit return types on exported functions. Confidence: 0.65
- Use type imports for type-only imports. Confidence: 0.90

## Exports
- Use named exports. Confidence: 0.85
- Group related exports in barrel files. Confidence: 0.70
- Avoid default exports except for page components. Confidence: 0.85

## Error Handling
- Use typed error classes. Confidence: 0.85
- Always include error codes. Confidence: 0.90
- Log to stderr, not stdout. Confidence: 0.75
`})}),`
`,e.jsx(n.p,{children:"This is learned, not written. Every confidence score reflects how strongly the system has observed the pattern in your behavior. High-confidence rules emerged from consistent actions across many sessions. Lower-confidence rules are still forming. The system is honest about what it knows."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Learning Loop"}),`
`,e.jsx(n.p,{children:"The system operates on a continuous loop that runs on every interaction. There is no batch training, no scheduled update window. The agent adapts as you work."}),`
`,e.jsx(o,{}),`
`,e.jsx(n.p,{children:"This is what makes taste compound. The more you use it, the better the constraints. The better the constraints, the fewer corrections you make. The fewer corrections, the faster you ship. The correction loop that defines most AI coding experiences gradually disappears."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Full Comparison"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{}),e.jsx(n.th,{children:"Rules"}),e.jsx(n.th,{children:"Skills"}),e.jsx(n.th,{children:"Taste"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Source"}),e.jsx(n.td,{children:"You write them"}),e.jsx(n.td,{children:"You author them"}),e.jsx(n.td,{children:"Learned from you"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Presence"}),e.jsx(n.td,{children:"Always on"}),e.jsx(n.td,{children:"Triggered when needed"}),e.jsx(n.td,{children:"Always on, always evolving"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Granularity"}),e.jsx(n.td,{children:"Broad guidelines"}),e.jsx(n.td,{children:"Workflow-level"}),e.jsx(n.td,{children:"Micro-decisions"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Updates"}),e.jsx(n.td,{children:"When you remember"}),e.jsx(n.td,{children:"When you maintain"}),e.jsx(n.td,{children:"Every session, automatically"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Over Time"}),e.jsx(n.td,{children:"Decays and drifts"}),e.jsx(n.td,{children:"Rots silently"}),e.jsx(n.td,{children:"Compounds accuracy"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Output"}),e.jsx(n.td,{children:"Same for everyone"}),e.jsx(n.td,{children:"Same for everyone"}),e.jsx(n.td,{children:"Personal to you"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Maintenance"}),e.jsx(n.td,{children:"Manual"}),e.jsx(n.td,{children:"Manual"}),e.jsx(n.td,{children:"Auto-managed"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"What It Adds"}),e.jsx(n.td,{children:"Constraints"}),e.jsx(n.td,{children:"Capability"}),e.jsx(n.td,{children:"Alignment"})]})]})]}),`
`,e.jsx(n.p,{children:"These layers are not in competition. They are complementary. Rules provide the guardrails. Skills provide the knowledge. Taste provides the alignment. A well-configured coding agent uses all three. But the layer that matters most in the long run is the one that learns."}),`
`,e.jsxs(a,{children:[e.jsx(n.p,{children:e.jsx(n.strong,{children:"The Key Insight"})}),e.jsx(n.p,{children:"Skills increase capability. Taste increases alignment. A skill without taste is someone else's code generated faster. A skill with taste is yours. In the long run, alignment wins."})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Sharing and Composing Taste"}),`
`,e.jsx(n.p,{children:"Individual learning is useful. Team learning is more powerful. Taste profiles are portable and composable. Senior engineers can encode their patterns. Teams can share conventions without maintaining static documentation. Open source maintainers can publish project-specific taste that contributors automatically adopt."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`# Push your project taste to the registry
npx taste push --all

# Pull someone's CLI taste into your project
npx taste pull ahmadawais/cli
`})}),`
`,e.jsxs(n.p,{children:["Taste profiles are available in your profile on ",e.jsx(n.a,{href:"https://commandcode.ai/studio/taste",children:"Command Code Studio"}),", where you can inspect, compare, and compose them across projects."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Results"}),`
`,e.jsx(n.p,{children:"We measured correction loops across common coding tasks. The pattern is consistent: taste compounds."}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Task Type"}),e.jsx(n.th,{children:"Without Taste"}),e.jsx(n.th,{children:"Week 1"}),e.jsx(n.th,{children:"Month 1"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"CLI scaffolding"}),e.jsx(n.td,{children:"4.2 edits"}),e.jsx(n.td,{children:"1.8 edits"}),e.jsx(n.td,{children:"0.4 edits"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"API endpoint"}),e.jsx(n.td,{children:"3.1 edits"}),e.jsx(n.td,{children:"1.2 edits"}),e.jsx(n.td,{children:"0.3 edits"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"React component"}),e.jsx(n.td,{children:"3.8 edits"}),e.jsx(n.td,{children:"1.5 edits"}),e.jsx(n.td,{children:"0.5 edits"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Test file"}),e.jsx(n.td,{children:"2.9 edits"}),e.jsx(n.td,{children:"0.9 edits"}),e.jsx(n.td,{children:"0.2 edits"})]})]})]}),`
`,e.jsx(n.p,{children:"10x faster coding. 2x faster code reviews. 5x fewer bugs. These are the numbers after one month of continuous learning."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Future of Coding Is Personal"}),`
`,e.jsx(n.p,{children:"The trajectory of AI coding tools has been toward more power: better models, longer context, faster generation. That is necessary but not sufficient. Power without alignment produces code that is impressive and impersonal. It is someone else's code, generated faster."}),`
`,e.jsx(n.p,{children:"The missing layer has always been personalization that compounds. Not the kind you configure once and forget, but the kind that watches how you work, learns from what you accept and reject, and gradually converges on an understanding of how you think about code."}),`
`,e.jsx(n.p,{children:"Rules set the boundaries. Skills provide the knowledge. Taste makes it yours."}),`
`,e.jsx(n.hr,{}),`
`,e.jsxs(n.p,{children:["Read the full ",e.jsx(n.a,{href:"https://commandcode.ai/docs/taste",children:"Taste documentation"}),"."]})]})}function be(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(S,{...s})}):S(s)}function d(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const ve=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"}));function A(s){const n={code:"code",em:"em",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"There is something interesting happening in AI-assisted coding that I think most teams are getting wrong."}),`
`,e.jsxs(n.p,{children:["The standard workflow goes like this: you prompt an LLM, it produces code, you fix the code, you prompt it again, it produces slightly different code, you fix that too. Repeat. The LLM never updates its priors about ",e.jsx(n.em,{children:"you"}),". It has no representation of your preferences."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`┌─────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ Prompt  │───▶│ LLM Code │───▶│ You Fix  │───▶│ Prompt   │
└─────────┘    └──────────┘    └──────────┘    └──────────┘
                                     │
                                     ▼
                            (signal falls on floor)
`})}),`
`,e.jsx(n.p,{children:'Every session starts from scratch, sampling from the same internet-scale distribution of "average code." You are, in effect, a stateless correction function in an unrolled loop that never converges.'}),`
`,e.jsxs(n.p,{children:["This is surprisingly wasteful. And I think the fix is not better models. It is better ",e.jsx(n.em,{children:"conditioning"}),"."]}),`
`,e.jsx(n.h2,{children:"What is coding taste?"}),`
`,e.jsx(n.p,{children:'Let me be precise about what I mean by "taste" because the word sounds subjective and fuzzy, and the concept is actually neither.'}),`
`,e.jsxs(n.p,{children:["When you write code, you make hundreds of micro-decisions per hour. Variable naming conventions. When to extract a helper. Whether to use named or default exports. How you structure error handling. Whether you reach for ",e.jsx(n.code,{children:"commander"})," or ",e.jsx(n.code,{children:"yargs"})," or roll your own arg parser. ISO dates vs. locale strings. Tabs vs. spaces (ok, that one ",e.jsx(n.em,{children:"is"})," subjective)."]}),`
`,e.jsx(n.p,{children:"Each of these decisions, individually, is almost irrelevant. Collectively, they define your engineering identity. They are the residual of years of building, debugging, refactoring, and shipping. They encode hard-won intuitions about what makes code maintainable, readable, and correct in practice rather than in theory."}),`
`,e.jsx(n.p,{children:'I want to call this a "style prior" a learned probability distribution over code decisions that is specific to an individual or team. LLMs have their own style prior, learned from the entire internet. Yours is different. And yours is almost certainly better for your codebase.'}),`
`,e.jsx(n.h2,{children:"The information-theoretic argument"}),`
`,e.jsx(n.p,{children:"Here is a simple way to think about this. Consider the mutual information between:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"The code an LLM generates for you"}),`
`,e.jsx(n.li,{children:"The code you actually want"}),`
`]}),`
`,e.jsxs(n.p,{children:["Without any personalization, the LLM is sampling from ",e.jsx(n.code,{children:"P(code | prompt)"}),". With taste, it samples from ",e.jsx(n.code,{children:"P(code | prompt, taste)"}),". The taste variable reduces the entropy of the output distribution. It is literally additional bits of information that constrain generation toward what you want."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Without taste:        With taste:
┌──────────────┐     ┌──────────────┐
│ ◆ (target)   │     │ ◆ (target)   │
│              │     │              │
│  ••••••••••  │     │    •••••     │
│  ••••••••••  │     │    •••••     │
│  ••••••••••  │     │    •••••     │
└──────────────┘     └──────────────┘
  wide scatter        tight cluster
`})}),`
`,e.jsxs(n.p,{children:["The key insight is that these bits are ",e.jsx(n.em,{children:"already being generated"})," -- every time you accept, reject, or edit AI-produced code, you are producing a supervision signal. The question is just whether anyone is collecting and using it. Right now, for most teams, the answer is no. You generate the signal, and it falls on the floor."]}),`
`,e.jsx(n.p,{children:"This is like running gradient descent but throwing away the gradients after each step. You can technically still get somewhere by random search, but you are leaving enormous amounts of information on the table."}),`
`,e.jsx(n.h2,{children:"Why this matters at the team level"}),`
`,e.jsx(n.p,{children:"Individual taste is interesting. Team taste is where this gets really powerful."}),`
`,e.jsx(n.p,{children:'A codebase is a shared artifact, and the best codebases have a strong prior -- a consistent set of conventions, patterns, and micro-decisions that make the code feel like it was written by one person even when twenty people contributed. This is what people mean when they talk about "code quality" in a way that goes beyond "does it pass the tests."'}),`
`,e.jsx(n.p,{children:"Traditionally, teams try to encode this prior in three ways:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Linting rules."}),' These capture the syntactic subset of taste: formatting, import ordering, naming patterns. They are great at what they do, but they only cover maybe 10% of what taste actually is. You cannot write an ESLint rule for "extract validators into separate files" or "prefer domain-specific error types over generic Error."']}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Taste Coverage:
[████░░░░░░░░░░░░░░░░░░░░░░░░] Linting (10%)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Style guides and documentation."})," These attempt to capture the semantic subset. They are useful when first written and then decay monotonically. I have never seen a style guide that was fully up to date. The half-life of a style guide's accuracy is maybe six months. After that, the guide and the codebase diverge, and new developers have to figure out which one to trust (hint: trust the code)."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Style Guide Accuracy Over Time:
100% ┤ ╱─────
     │╱       ╲
  50% ┤        ╲___
     │            ╲___
  0% └─────────────────── (6 months)
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Code review."}),` This is actually the best mechanism teams have today. A senior engineer reviews a PR and says "we don't do it that way here." The problem is this doesn't scale. Senior engineers are expensive. Review cycles are slow. And the knowledge transfer is lossy: the reviewer catches the big stuff but the micro-decisions slip through.`]}),`
`,e.jsx(n.p,{children:"What you want is something that captures taste from the full signal surface -- not just what gets written down in a linter config, but the entire space of accept/reject/edit decisions -- and applies it at generation time. You want the taste to be a first-class object that updates continuously, is shared across the team, and conditions every line of AI-generated code."}),`
`,e.jsx(n.h2,{children:"The compounding dynamics"}),`
`,e.jsxs(n.p,{children:["The reason I think this matters ",e.jsx(n.em,{children:"now"})," and not in some abstract future is the compounding effect."]}),`
`,e.jsx(n.p,{children:'If you use an AI coding agent for 8 hours a day and it generates code that requires, say, 3 edits on average before it is acceptable, you are spending a significant fraction of your day doing corrections. If after a week those 3 edits drop to 1.5, and after a month they drop to 0.4, the productivity difference is enormous. Not 2x. More like 5-10x. Because it is not just the edits that disappear. It is the cognitive overhead of context-switching between "what the AI wrote" and "what I want." When those converge, you stop reviewing and start flowing.'}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Edits Required Per Day:
3.0 ┤ ●
    │  ╲
1.5 ┤   ●
    │    ╲
0.4 ┤     ●
    │
    └─────────────── (week 1 → 4)

Productivity Gain: 5-10x ^
`})}),`
`,e.jsxs(n.p,{children:["And here is the part that gets interesting for teams: taste is ",e.jsx(n.em,{children:"shareable"}),". If a senior engineer's taste profile captures their years of accumulated micro-decisions, a junior engineer can pull that profile and immediately benefit from constraints they would have taken years to develop on their own. This is not the same as the junior engineer having the senior's judgment -- taste is patterns, not reasoning. But it closes a meaningful gap."]}),`
`,e.jsx(n.p,{children:"Think of it as knowledge distillation, not from a large model to a small model, but from a senior engineer's brain to a team-wide constraint system."}),`
`,e.jsx(n.h2,{children:"What the architecture probably needs to look like"}),`
`,e.jsx(n.p,{children:"I have been thinking about what kind of system can actually do this, and I think the answer is something hybrid -- part neural, part symbolic."}),`
`,e.jsx(n.p,{children:"Pure fine-tuning does not work here. It is too expensive, requires too much data, and does not update in real time. You are not going to retrain a model every time a developer rejects a suggestion."}),`
`,e.jsxs(n.p,{children:["RAG (retrieval-augmented generation) gets you part of the way. You can retrieve similar past code and put it in context. But the model still generates in its default style. Retrieval gives you relevant ",e.jsx(n.em,{children:"content"})," but not the right ",e.jsx(n.em,{children:"form"}),"."]}),`
`,e.jsxs(n.p,{children:["What you actually want is a symbolic constraint layer that sits between the user and the model. Something that encodes patterns as explicit, inspectable, updateable rules: rules that are ",e.jsx(n.em,{children:"learned from behavior"}),", not manually written. The symbolic layer is lightweight (easy to update in real time), interpretable (you can inspect what it learned), and compositional (you can combine taste profiles from multiple sources)."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`┌──────────────────────────────────────┐
│         Your Prompt                  │
└──────────────────┬───────────────────┘
                   │
        ┌──────────▼──────────┐
        │ Taste Constraints   │ ◄─── Accept/Reject/Edit
        │ (Symbolic Layer)    │      Signals
        └──────────┬──────────┘
                   │
        ┌──────────▼──────────┐
        │ LLM Generation      │
        │ (Neural)            │
        └──────────┬──────────┘
                   │
        ┌──────────▼──────────┐
        │ Your Code           │
        └─────────────────────┘
`})}),`
`,e.jsxs(n.p,{children:["This is a neuro-symbolic approach, and I think it is the right one for this problem. The neural component handles generation capability: writing code that compiles and works. The symbolic component handles alignment: making sure that code matches ",e.jsx(n.em,{children:"your"})," patterns."]}),`
`,e.jsx(n.p,{children:"The important property is that the symbolic layer updates on every interaction. Accept? Reinforce the pattern. Reject? Weaken it. Edit? Extract the delta and learn from it. No batch training. No scheduled updates. Continuous adaptation."}),`
`,e.jsx(n.h2,{children:"The taste.md idea"}),`
`,e.jsx(n.p,{children:"One thing I find appealing is the idea of storing learned taste in a human-readable format. Something like:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-markdown",children:`## Error Handling
- Use typed error classes. Confidence: 0.85
- Always include error codes. Confidence: 0.90
- Log to stderr, not stdout. Confidence: 0.75
`})}),`
`,e.jsx(n.p,{children:"Each learned preference has a confidence score that updates over time. You can read it, understand it, and correct it if the system learned something wrong. This is the kind of interpretability that I think is essential. If your coding agent makes a decision you disagree with, you should be able to trace it back to a specific learned preference and override it."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`Interpretability Comparison:

taste.md:
┌─────────────────────────────┐
│ Use typed errors (0.85)     │ ◄─── You can read & edit
│ Include error codes (0.90)  │
│ Log to stderr (0.75)        │
└─────────────────────────────┘

Fine-tuning:
┌─────────────────────────────┐
│ [7B parameters]             │ ◄─── Black box
│ ███████████████████████████ │
│ ███████████████████████████ │
└─────────────────────────────┘
`})}),`
`,e.jsxs(n.p,{children:["Compare this to fine-tuning, where the learned behavior is buried somewhere in 7 billion parameters and you have no idea why the model decided to use ",e.jsx(n.code,{children:"camelCase"})," instead of ",e.jsx(n.code,{children:"snake_case"}),"."]}),`
`,e.jsx(n.h2,{children:"Why now"}),`
`,e.jsx(n.p,{children:"Three things are converging:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"LLMs are good enough at code generation."}),' The base capability is there. The bottleneck is no longer "can the model write correct code" but rather "can the model write code ',e.jsx(n.em,{children:"I"}),' want."']}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Developer-AI interaction is generating massive signal."})," Every day, millions of developers accept, reject, and edit AI-generated code. This is a rich supervision signal that is almost entirely unused."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"The infrastructure for continuous learning is maturing."})," Real-time constraint updating, symbolic reasoning layers, efficient conditioning mechanisms -- these are all tractable problems now."]}),`
`,e.jsx(n.p,{children:"The teams that figure out how to capture and use coding taste will have a compounding advantage. Their AI tools will get better every day. Their codebases will stay consistent. Their onboarding will be faster. And their developers will spend less time fighting the AI and more time building."}),`
`,e.jsx(n.h2,{children:"What to do about it"}),`
`,e.jsx(n.p,{children:"If I were leading an engineering team right now, here is what I would do:"}),`
`,e.jsx(n.p,{children:"Start paying attention to the correction signal. Every time your developers edit AI-generated code, that is information. Right now you are throwing it away."}),`
`,e.jsx(n.p,{children:"Look at tools that learn from behavior rather than requiring manual configuration. Rules files are a start, but they are a point-in-time snapshot. You want something that updates continuously."}),`
`,e.jsx(n.p,{children:"Think about taste as a team artifact, not just an individual one. The best teams have a shared sensibility about code. Make that sensibility explicit, shareable, and enforceable."}),`
`,e.jsx(n.p,{children:'And finally, measure correction loops, not just output volume. The metric is not "how much code did the AI generate." It is "how much of that code survived review unchanged." That is the number that tells you whether your AI tools are actually aligned with how your team works.'}),`
`,e.jsx(n.p,{children:"The era of generic AI code generation is ending. The next phase is personal. And the teams that get there first will compound their advantage every single day."})]})}function ke(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(A,{...s})}):A(s)}const Te=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"}));function M(s){const n={a:"a",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"Most developers use a terminal for years before realizing they don't actually know what a terminal is. They know how to use one. They couldn't define one. This is fine, in the same way that most people drive cars without understanding combustion. But every so often, something breaks in a way that makes the distinction matter, and then you're stuck."}),`
`,e.jsx(n.p,{children:`The terms "terminal," "shell," "tty," and "console" get used interchangeably. They shouldn't be, but the fact that they are tells you something interesting: these concepts are so tightly coupled in practice that generations of developers have gotten by without separating them. The useful question isn't just "what do these words mean" but "why does knowing the difference matter."`}),`
`,e.jsx(n.p,{children:"This piece covers the full stack: from the vocabulary that trips people up, all the way down to building a TUI (Text User Interface) app from scratch. If you've ever wondered what vim is actually doing when it takes over your screen, or why Raw Mode exists, or what ANSI escape sequences are, this is the piece."}),`
`,e.jsx(n.h2,{children:"They used to be the same thing"}),`
`,e.jsx(n.p,{children:"This is the key insight. All four words originally described the same physical object."}),`
`,e.jsx(n.p,{children:"In the 1960s, you interacted with a computer by sitting at a machine with a keyboard and a printer. That machine had three names depending on who was talking about it:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─────────────────────────────────────
  │  ┌───────────────────────────────
  │  │  $ hello world_               │   <-- "Console" (a teletypewriter)
  │  └───────────────────────────────
  │  ┌───────────────────────────────
  │  │ ┌───┐┌───┐┌───┐┌───┐┌───┐
  │  │ │ Q ││ W ││ E ││ R ││ T │...
  │  │ └───┘└───┘└───┘└───┘└───┘
  │  └───────────────────────────────
  └─────────────────────────────────────
              │
              │  wire
              │
      ┌───────┴────────
      │   MAINFRAME
      │   COMPUTER
      └────────────────
`})}),`
`,e.jsx(n.p,{children:"Three names, one thing. That's why they blur together. As hardware evolved into software, each word drifted toward its own meaning. But the overlap never fully went away."}),`
`,e.jsx(n.h2,{children:"Part 1: The Vocabulary"}),`
`,e.jsx(n.h3,{children:"Console"}),`
`,e.jsx(n.p,{children:`"The console is the physical input/output device of a computer." Originally a keyboard and display directly connected to the machine, it's treated by the OS as "the system's primary standard I/O terminal." On servers, it's what appears when you connect a monitor directly. It's the terminal of last resort — the one the kernel writes panic messages to, because it's guaranteed to exist when everything else is broken.`}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  Remote access (not console):

    You --> laptop --> SSH --> internet --> server
                                            │
                                       ┌────┴────
                                       │ server
                                       └────┬────
                                            │
  Console access (the real deal):
                                            │
    You --> keyboard ──────────────────────>
            monitor  <──────────────────────

    ^ This is the console. Direct. Physical.
      Works even when the network is down.
`})}),`
`,e.jsx(n.p,{children:'The word has gotten looser over time. Browser dev tools are "the console." macOS has a log viewer called Console. But the original meaning is always the same: direct, physical access to the machine.'}),`
`,e.jsx(n.h3,{children:"Terminal"}),`
`,e.jsx(n.p,{children:`A terminal is the display surface you interact with. When you open iTerm2, Alacritty, Windows Terminal, or GNOME Terminal, you're running a terminal emulator — a program that does in software what the old hardware terminals did in circuits. The "emulator" part usually gets dropped, but it's worth remembering, because it clarifies the abstraction. Your terminal app is pretending to be a device.`}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key insight:"})," The terminal doesn't understand your commands. It has no idea what ",e.jsx(n.code,{children:"ls"})," or ",e.jsx(n.code,{children:"git push"})," means. It doesn't parse anything. It's a display surface with a keyboard attached."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─ TERMINAL (what you see) ───────────────
  │
  │  Owns:
  │    - Rendering text on screen
  │    - Colors and fonts
  │    - Scrollback history
  │    - Copy-paste
  │    - Interpreting ANSI escape sequences
  │
  │  Does NOT own:
  │    - Understanding commands
  │    - Running programs
  │    - Tab completion
  │    - Your prompt
  │
  └─────────────────────────────────────────

  Examples:
  macOS: iTerm2, Terminal.app, Alacritty, kitty
  Linux: GNOME Terminal, Konsole
  Windows: Windows Terminal, ConEmu
  Web/Node: xterm
`})}),`
`,e.jsx(n.p,{children:"This is a clean separation, and clean separations are worth noticing. They tend to be load-bearing."}),`
`,e.jsx(n.h3,{children:"Shell"}),`
`,e.jsx(n.p,{children:"The shell is the program running inside your terminal. It's the command-line interpreter, the thing that takes the text you type, figures out what program to run, runs it, and manages the lifecycle of that process."}),`
`,e.jsxs(n.p,{children:["You type ",e.jsx(n.code,{children:"git status"}),". Your terminal sends that text to the shell. The shell parses it, finds the git program, spawns a process, and wires up the I/O. The output flows back through the terminal to your eyes. The shell handled the logic. The terminal handled the pixels."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  You type: git status
        │
        ▼
  ┌─ TERMINAL ───────────────────────
  │  Converts keystrokes to bytes
  │  Sends text to the shell
  └──────────────┬───────────────────
                 │
  ┌─ SHELL ──────┴───────────────────
  │  Parses: git status
  │  Finds: /bin/git
  │  Spawns the process
  │  Manages its lifecycle
  └──────────────┬───────────────────
                 │  output bytes
                 ▼
  ┌─ TERMINAL ───────────────────────
  │  Receives output
  │  Renders it on your screen
  │
  │  On branch main
  │  nothing to commit
  └──────────────────────────────────
`})}),`
`,e.jsx(n.p,{children:"The shell's main jobs are: command parsing (token splitting, redirect processing), environment variable management, process launching and control (job control), and providing scripting functionality."}),`
`,e.jsx(n.p,{children:"There are many shells, and which one you use is a meaningful choice."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bash"})," is the default, exists on virtually any Unix-like system."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zsh"})," is the default on macOS and popular for its extensibility."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"PowerShell"})," takes a different approach entirely on Windows."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"The crucial thing:"})," your terminal and your shell are independent. You can swap either one without touching the other."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────┐                    ┌──────────────
  │  iTerm2      │─────────┐    ┌─────│  Bash
  │  Alacritty   │─────────┼────┼─────│  Zsh
  │  Kitty       │─────────┼────┼─────│  Fish
  │  Win Terminal│─────────┘    └─────│  PowerShell
  └──────────────┘                    └──────────────
        They don't care about each other.
`})}),`
`,e.jsx(n.h3,{children:"CLI (Command Line Interface)"}),`
`,e.jsxs(n.p,{children:[`CLI is the broader category. It's any interface where commands go in as text and output comes back as text, as opposed to a GUI. Shells, REPLs, and TUI apps are all types of CLI. When someone says "command line," they usually mean the actual input line where you type a single command, like `,e.jsx(n.code,{children:"ls -l"})," or ",e.jsx(n.code,{children:'git commit -m "msg"'}),". The shell parses that string and executes it."]}),`
`,e.jsx(n.h3,{children:"TTY (TeleTYpewriter)"}),`
`,e.jsx(n.p,{children:"TTY is the most technical of the four terms. It originally stood for teletypewriter — the physical device. Now it refers to terminal devices in general, including virtual terminals."}),`
`,e.jsxs(n.p,{children:["Type ",e.jsx(n.code,{children:"tty"})," right now and you'll see something like ",e.jsx(n.code,{children:"/dev/ttys003"})," or ",e.jsx(n.code,{children:"/dev/pts/1"}),". That's your current session's device file."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────┐     ┌──────────────┐     ┌──────────────
  │              │     │              │
  │   Terminal   │◄───►│  TTY device  │◄───►│    Shell
  │  (iTerm2)    │     │ /dev/pts/1   │     │   (bash)
  │              │     │              │
  └──────────────┘     └──────────────┘     └──────────────
    user-space            kernel               user-space

  The TTY sits in between. It's the kernel's
  middleman that handles the data flow.
`})}),`
`,e.jsx(n.p,{children:`For everyday purposes, "tty" and "terminal" mean the same thing. The difference only shows up if you're writing kernel code or building a terminal emulator.`}),`
`,e.jsx(n.h3,{children:"PTY (Pseudo Terminal)"}),`
`,e.jsx(n.p,{children:"A PTY is a virtual terminal device used by terminal emulators. Two device files operate as a pair: the manager side (operated by the terminal emulator) and the subsidiary side (where shells and TUI apps connect)."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─────────────────┐         ┌──────────────────
  │  PTY Manager    │         │  PTY Subsidiary
  │  (master side)  │◄───────►│  (slave side)
  │                 │
  │  Operated by    │         │  Where shells &
  │  the terminal   │         │  TUI apps
  │  emulator       │         │  connect
  └─────────────────┘         └──────────────────
`})}),`
`,e.jsx(n.p,{children:'In POSIX.1-2024, the master side is called "manager" and the slave side is called "subsidiary."'}),`
`,e.jsxs(n.p,{children:['Since shells and TUI apps treat the subsidiary side as a "real terminal," they can use the same API (',e.jsx(n.code,{children:"termios"}),", etc.) as physical terminals. Applications don't need to know whether they're talking to a physical or virtual terminal."]}),`
`,e.jsx(n.p,{children:"Device file examples:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Linux: ",e.jsx(n.code,{children:"/dev/pts/0"}),", ",e.jsx(n.code,{children:"/dev/pts/1"}),"…"]}),`
`,e.jsxs(n.li,{children:["macOS: ",e.jsx(n.code,{children:"/dev/ttys000"}),", ",e.jsx(n.code,{children:"/dev/ttys001"}),"…"]}),`
`]}),`
`,e.jsx(n.h3,{children:"TUI (Text User Interface)"}),`
`,e.jsxs(n.p,{children:["A TUI is a character-based interface that provides an interactive UI using the entire screen. Unlike a regular CLI (shell) that executes commands line by line, a TUI controls the entire screen and redraws constantly. Think of ",e.jsx(n.code,{children:"vim"}),", ",e.jsx(n.code,{children:"less"}),", ",e.jsx(n.code,{children:"htop"}),", or ",e.jsx(n.code,{children:"nmtui"}),". They take over your whole terminal window and redraw it constantly."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─────────────────────────────────────────────────────
  │
  │  CLI (shell)               TUI (vim, htop)
  │
  │  $ ls -la                  ┌──────────────────────
  │  total 48                  │ htop - 3.2.1
  │  drwxr-xr-x  5 user ...    │ CPU[||||||||  38.2%]
  │  -rw-r--r--  1 user ...    │ Mem[|||||    512/8G]
  │  $ _                       │
  │                            │ PID  USER  CPU%  MEM
  │  Text flows line by line   │ 1234 root  12.3  1.2
  │  downward. That's it.      │ 5678 user   8.1  0.9
  │                            └──────────────────────
  │                            Full screen. Interactive.
  │                            Redraws constantly.
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Aspect"}),e.jsx(n.th,{children:"CLI (shell)"}),e.jsx(n.th,{children:"TUI"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Cursor"}),e.jsx(n.td,{children:"Moves to next line automatically"}),e.jsx(n.td,{children:"Moves anywhere via ANSI escapes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Echo"}),e.jsx(n.td,{children:"On (chars shown as you type)"}),e.jsx(n.td,{children:"Off (app draws its own UI)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Terminal mode"}),e.jsx(n.td,{children:"Canonical Mode"}),e.jsx(n.td,{children:"Raw Mode"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Examples"}),e.jsx(n.td,{children:"bash, zsh, fish, Python REPL"}),e.jsx(n.td,{children:"vim, less, htop, nmtui"})]})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Part 2: The Plumbing Under the Hood"}),`
`,e.jsx(n.p,{children:"This is where most articles stop. But if you ever want to build a TUI app, or even just understand what vim is doing to your terminal, you need to go one layer deeper."}),`
`,e.jsx(n.h3,{children:"POSIX (Portable Operating System Interface)"}),`
`,e.jsx(n.p,{children:"POSIX is a standard specification for maintaining compatibility across Unix-like systems. Established by IEEE, it defines APIs for system calls, terminal control, file I/O, threads, and more. Most commands and system calls in macOS and Linux are POSIX-compliant."}),`
`,e.jsx(n.p,{children:"POSIX-compliant OSes include Linux (Ubuntu, Debian, Red Hat, etc.), macOS (Darwin), BSD systems (FreeBSD, OpenBSD), Solaris, and AIX. The latest specification is POSIX.1-2024 (IEEE Std 1003.1-2024)."}),`
`,e.jsx(n.h3,{children:"POSIX Terminal Interface"}),`
`,e.jsxs(n.p,{children:["The standard API defined by POSIX for terminal input/output control. The ",e.jsx(n.code,{children:"termios"})," structure and its related functions (",e.jsx(n.code,{children:"tcgetattr()"}),", ",e.jsx(n.code,{children:"tcsetattr()"}),") are used to configure terminal modes, define special characters, and set baud rate. This standardization means the same code works across POSIX-compliant OSes."]}),`
`,e.jsx(n.h3,{children:"Unix Terminal Interface"}),`
`,e.jsx(n.p,{children:"The traditional mechanism for terminal control in Unix-like OSes. The TTY driver manages terminal devices within the kernel, and the line discipline handles input/output processing. POSIX is a standardization of this Unix terminal interface."}),`
`,e.jsx(n.h3,{children:"TTY Line Discipline"}),`
`,e.jsx(n.p,{children:"Line discipline is a software layer in the kernel that sits between the TTY driver and user processes, handling terminal input/output processing."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌────────────────────
  │  Terminal
  │  Emulator
  └────────┬───────────
           │
  ┌────────▼───────────
  │  PTY (manager)
  └────────┬───────────
           │
  ┌────────▼────────────────────────────────────────
  │  Line Discipline
  │
  │  1. Line editing
  │     Backspace = delete char
  │     Ctrl+U   = delete entire line
  │     Ctrl+W   = delete word
  │
  │  2. Echo back
  │     Input chars automatically sent back to screen
  │     So the user can see what they're typing
  │
  │  3. Special character processing
  │     Ctrl+C  --> SIGINT (kill process)
  │     Ctrl+Z  --> SIGTSTP (suspend process)
  │     Ctrl+D  --> EOF (end of input)
  │
  │  4. Character conversion
  │     Newline code conversion (CR <--> LF)
  │
  │  5. Input buffering
  │     Canonical mode:  buffer until Enter
  │     Non-canonical:   pass through immediately
  │
  └────────┬──────────────────────────────────────────
           │
  ┌────────▼───────────
  │  PTY (subsidiary)
  └────────┬───────────
           │
  ┌────────▼───────────
  │  Shell / TUI App
  └────────────────────
`})}),`
`,e.jsx(n.h3,{children:"termios"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"termios"})," is the POSIX standard terminal control structure. It's how you talk to the line discipline."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  termios structure
  ┌────────────────────────────────────────────────────
  │
  │  c_iflag  (Input flags)
  │    Newline conversion, flow control, etc.
  │
  │  c_oflag  (Output flags)
  │    Output processing settings
  │
  │  c_cflag  (Control flags)
  │    Baud rate, character size, etc.
  │
  │  c_lflag  (Local flags)
  │    Echo, canonical mode, signal generation, etc.
  │
  │  c_cc     (Special characters)
  │    Definitions for Ctrl+C, Ctrl+Z, EOF, etc.
  │
  │  VMIN / VTIME  (Timeout)
  │    Read control in non-canonical mode
  │
  └────────────────────────────────────────────────────
`})}),`
`,e.jsxs(n.p,{children:["In TUI development, ",e.jsx(n.code,{children:"termios"})," is used to implement Raw Mode."]}),`
`,e.jsx(n.h3,{children:"ioctl (Input/Output Control)"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"ioctl"})," is a general-purpose device control system call that instructs device drivers to perform special operations beyond normal read/write, including getting and setting ",e.jsx(n.code,{children:"termios"})," and window size."]}),`
`,e.jsx(n.h3,{children:"tcgetattr / tcsetattr"}),`
`,e.jsxs(n.p,{children:["High-level API functions for terminal control defined in the POSIX standard. They let you write more portable code than using ",e.jsx(n.code,{children:"ioctl"})," directly."]}),`
`,e.jsx(n.p,{children:"In Node.js, you don't need to call these directly. The high-level equivalent is built in:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`// High-level: Node.js handles termios internally
process.stdin.setRawMode(true);  // Equivalent to MakeRaw / tcsetattr
process.stdin.setRawMode(false); // Equivalent to Restore / tcsetattr
`})}),`
`,e.jsxs(n.p,{children:["For low-level access to ",e.jsx(n.code,{children:"termios"})," from JavaScript, you'd use a native addon or FFI. More on this in the implementation section."]}),`
`,e.jsx(n.h3,{children:"The Full I/O Flow"}),`
`,e.jsx(n.p,{children:"Here's everything connected, from your fingers to the application and back:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────┐     ┌───────────────────────
  │ User │────>│ Terminal Emulator
  │      │     │ (iTerm2, xterm, etc.)
  └──────┘     └──────────┬────────────
                          │
               ┌──────────▼────────────
               │ PTY (manager side)
               └──────────┬────────────
                          │
               ┌──────────▼────────────
               │ TTY + Line Discipline
               │ (ICANON/ECHO/ISIG flags)
               └──────────┬────────────
                          │
               ┌──────────▼────────────
               │ TUI App
               │ (vim, htop)
               └──────────┬────────────
                          │
          ┌───────────────┼───────────────
          │               │               │
          ▼               ▼               ▼
   termios config    Output (ANSI     Rendering
   changes           escape seqs)     on screen
   (Raw Mode, etc.)  back to          via Terminal
                     Terminal          Emulator
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Part 3: Terminal Behavior for TUI Development"}),`
`,e.jsxs(n.p,{children:["When you open a terminal, it starts in canonical mode (",e.jsx(n.code,{children:"ICANON"}),"), where input is buffered line by line and passed to the program after you press Enter."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`$ stty -a | grep icanon
# icanon isig iexten echo echoe echok echoke -echonl echoctl
# ^ Canonical mode is ON
`})}),`
`,e.jsx(n.p,{children:"Characters you type are automatically echoed to the screen and sent to the shell when Enter is pressed:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`$ ls
example.txt
`})}),`
`,e.jsxs(n.p,{children:["But TUI apps like ",e.jsx(n.code,{children:"vim"})," or ",e.jsx(n.code,{children:"less"})," switch the terminal to non-canonical mode. Key input is passed to the application immediately, character by character, and the application handles its own rendering."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`$ vim

# In another terminal, check vim's terminal mode:
$ ps aux | grep vim         # find vim's terminal
$ stty -a < /dev/ttys049 | grep icanon
# -icanon -isig -iexten -echo -echoe echok echoke -echonl echoctl
#  ^ Canonical mode is OFF. Echo is OFF. Signals are OFF.
`})}),`
`,e.jsx(n.h3,{children:"The Five Elements of TUI Development"}),`
`,e.jsx(n.p,{children:"To build a TUI app, you need to understand and control five things:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─────────────────────────────────────────────
  │
  │  1. Terminal Mode Settings
  │     Raw Mode, Canonical Mode, etc.
  │
  │  2. Input Processing
  │     Parsing keys, escape sequences, Ctrl+
  │
  │  3. Screen Control
  │     ANSI escape sequences for rendering
  │
  │  4. Terminal Size Management
  │     Detecting and responding to resizes
  │
  │  5. Buffering
  │     Batch writes to prevent flicker
  │
  └─────────────────────────────────────────────
`})}),`
`,e.jsx(n.h3,{children:"1. Terminal Mode Settings"}),`
`,e.jsxs(n.p,{children:["The line discipline has three operating modes. You switch between them by setting flags in the ",e.jsx(n.code,{children:"termios"})," structure."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Canonical Mode (Cooked Mode):"})," The default. Input is buffered line by line, line editing works (Backspace, Ctrl+U, Ctrl+W), echo is on, and special characters like Ctrl+C generate signals."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Non-Canonical Mode:"})," Canonical mode disabled (",e.jsx(n.code,{children:"ICANON"})," off). Input arrives character by character instead of line by line. Line editing is off. But echo and signal generation are configurable."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Raw Mode:"})," Almost everything disabled. No echo, no signals, no newline conversion. What TUI apps use."]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Aspect"}),e.jsx(n.th,{children:"Canonical (Cooked)"}),e.jsx(n.th,{children:"Non-Canonical"}),e.jsx(n.th,{children:"Raw"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Input buffering"}),e.jsx(n.td,{children:"Line-based"}),e.jsx(n.td,{children:"Char-based"}),e.jsx(n.td,{children:"Char-based"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Line editing"}),e.jsx(n.td,{children:"Enabled"}),e.jsx(n.td,{children:"Disabled"}),e.jsx(n.td,{children:"Disabled"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Echo back"}),e.jsx(n.td,{children:"Enabled"}),e.jsx(n.td,{children:"Configurable"}),e.jsx(n.td,{children:"Disabled"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Signals (Ctrl+C)"}),e.jsx(n.td,{children:"Enabled"}),e.jsx(n.td,{children:"Configurable"}),e.jsx(n.td,{children:"Disabled"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Newline conv."}),e.jsx(n.td,{children:"Enabled"}),e.jsx(n.td,{children:"Configurable"}),e.jsx(n.td,{children:"Disabled"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Main uses"}),e.jsx(n.td,{children:"Shell, interactive"}),e.jsx(n.td,{children:"Custom CLI"}),e.jsx(n.td,{children:"TUI, games"})]})]})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"stty"}),"'s ",e.jsx(n.code,{children:"-cooked"})," is synonymous with ",e.jsx(n.code,{children:"raw"}),". Raw Mode is the opposite of Cooked Mode."]}),`
`,e.jsx(n.h3,{children:"2. Input Processing"}),`
`,e.jsx(n.p,{children:'Input processing means figuring out "what key was pressed." Normal characters are simple, but arrow keys, function keys, and mouse events are sent as multi-byte escape sequences. Your TUI app needs to parse these.'}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Special Key Escape Sequences:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────┬──────────────┬──────────────────
  │  Key         │  Sequence    │  Byte Sequence
  ├──────────────┼──────────────┼──────────────────
  │  Up    (↑)   │  ESC[A       │  \\x1b[A
  │  Down  (↓)   │  ESC[B       │  \\x1b[B
  │  Right (→)   │  ESC[C       │  \\x1b[C
  │  Left  (←)   │  ESC[D       │  \\x1b[D
  │  Home        │  ESC[H       │  \\x1b[H
  │  End         │  ESC[F       │  \\x1b[F
  │  Page Up     │  ESC[5~      │  \\x1b[5~
  │  Page Down   │  ESC[6~      │  \\x1b[6~
  │  F1-F4       │  ESC[OP-OS   │  \\x1b[OP, etc.
  └──────────────┴──────────────┴──────────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Control Characters:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────┬──────────┬─────────────────
  │  Character   │  ASCII   │  Description
  ├──────────────┼──────────┼─────────────────
  │  Ctrl+C      │  3       │  SIGINT
  │  Ctrl+D      │  4       │  EOF
  │  Ctrl+Z      │  26      │  SIGTSTP
  │  Enter       │  13 / 10 │  CR / LF
  │  Tab         │  9       │  Tab
  │  Backspace   │  127     │  DEL
  └──────────────┴──────────┴─────────────────
`})}),`
`,e.jsx(n.h3,{children:"3. Screen Control (ANSI Escape Sequences)"}),`
`,e.jsxs(n.p,{children:["ANSI escape sequences are special byte sequences starting with ",e.jsx(n.code,{children:"ESC"})," (",e.jsx(n.code,{children:"\\x1b"}),") that control cursor movement, colors, and screen clearing. They were standardized in ANSI X3.64 and implemented in VT100 terminals, which is why they're everywhere."]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Cursor Control:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬───────────────────────────────
  │  Sequence            │  Description
  ├──────────────────────┼───────────────────────────────
  │  ESC[H               │  Move to home position (1,1)
  │  ESC[{row};{col}H    │  Move to position (1-indexed)
  │  ESC[{n}A            │  Move n rows up
  │  ESC[{n}B            │  Move n rows down
  │  ESC[{n}C            │  Move n columns right
  │  ESC[{n}D            │  Move n columns left
  │  ESC[s               │  Save cursor position
  │  ESC[u               │  Restore cursor position
  │  ESC[?25l            │  Hide cursor
  │  ESC[?25h            │  Show cursor
  └──────────────────────┴───────────────────────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Clearing:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬───────────────────────────────────
  │  Sequence            │  Description
  ├──────────────────────┼───────────────────────────────────
  │  ESC[2J              │  Clear entire screen
  │  ESC[H               │  Move cursor to home
  │  ESC[K               │  Clear from cursor to end of line
  │  ESC[1K              │  Clear from start of line to cur.
  │  ESC[2K              │  Clear entire line
  └──────────────────────┴───────────────────────────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Basic Styles:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬──────────────
  │  Sequence            │  Description
  ├──────────────────────┼──────────────
  │  ESC[0m              │  Reset all
  │  ESC[1m              │  Bold
  │  ESC[4m              │  Underline
  │  ESC[7m              │  Reverse
  └──────────────────────┴──────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Foreground Colors:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬──────────────
  │  Sequence            │  Color
  ├──────────────────────┼──────────────
  │  ESC[30m             │  Black
  │  ESC[31m             │  Red
  │  ESC[32m             │  Green
  │  ESC[33m             │  Yellow
  │  ESC[34m             │  Blue
  │  ESC[35m             │  Magenta
  │  ESC[36m             │  Cyan
  │  ESC[37m             │  White
  └──────────────────────┴──────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Background Colors:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬──────────────
  │  Sequence            │  Color
  ├──────────────────────┼──────────────
  │  ESC[40m             │  Black
  │  ESC[41m             │  Red
  │  ESC[42m             │  Green
  │  ESC[43m             │  Yellow
  │  ESC[44m             │  Blue
  │  ESC[45m             │  Magenta
  │  ESC[46m             │  Cyan
  │  ESC[47m             │  White
  └──────────────────────┴──────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Extended Color Modes:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────────────┬────────────────────────────────
  │  Sequence                    │  Description
  ├──────────────────────────────┼────────────────────────────────
  │  ESC[38;5;{n}m               │  256-color foreground
  │  ESC[48;5;{n}m               │  256-color background
  │  ESC[38;2;{r};{g};{b}m       │  24-bit (True Color) foreground
  │  ESC[48;2;{r};{g};{b}m       │  24-bit (True Color) background
  └──────────────────────────────┴────────────────────────────────
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Alternate Screen Buffer:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌──────────────────────┬─────────────────────────────────────────
  │  Sequence            │  Description
  ├──────────────────────┼─────────────────────────────────────────
  │  ESC[?1049h          │  Switch to alternate screen buffer
  │                      │  (used by vim, less, etc.)
  │  ESC[?1049l          │  Return to normal screen buffer
  └──────────────────────┴─────────────────────────────────────────
`})}),`
`,e.jsx(n.p,{children:"This is why vim can take over your entire screen and then your terminal looks normal after you quit. It switches to an alternate buffer on startup and switches back on exit."}),`
`,e.jsx(n.h3,{children:"4. Terminal Size Management"}),`
`,e.jsxs(n.p,{children:["TUI apps need to know the terminal size to lay out their UI. When users resize windows, the terminal emulator notifies the kernel via ",e.jsx(n.code,{children:"ioctl(TIOCSWINSZ)"}),". The kernel sends ",e.jsx(n.code,{children:"SIGWINCH"})," to connected processes, which call ",e.jsx(n.code,{children:"ioctl(TIOCGWINSZ)"})," to get the new size and redraw."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  User resizes window
        │
        ▼
  Terminal Emulator
        │  ioctl(TIOCSWINSZ)
        ▼
  Kernel TTY structure (winsize)
        │  SIGWINCH signal
        ▼
  Process (bash, vim, less)
        │
        │  Receive signal
        │  Call ioctl(TIOCGWINSZ) to get new size
        │  Redraw
        ▼
  Updated screen
`})}),`
`,e.jsxs(n.p,{children:["Terminal size is managed by the ",e.jsx(n.code,{children:"winsize"})," structure held in the kernel's TTY structure. When the size changes, the terminal emulator notifies via ",e.jsx(n.code,{children:"ioctl(TIOCSWINSZ)"}),", and the kernel sends ",e.jsx(n.code,{children:"SIGWINCH"})," to connected processes."]}),`
`,e.jsx(n.h3,{children:"5. Buffering"}),`
`,e.jsx(n.p,{children:"When you're sending many control sequences, sending them one by one is slow and causes visible flicker. By buffering all your writes and flushing them in one batch, you get smooth, flicker-free rendering. Every serious TUI app does this."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Part 4: Building a TUI in JavaScript/TypeScript"}),`
`,e.jsx(n.p,{children:"Now let's actually build one. We'll implement all five elements using Node.js."}),`
`,e.jsx(n.h3,{children:"High-Level Implementation"}),`
`,e.jsxs(n.p,{children:["This uses Node.js's built-in ",e.jsx(n.code,{children:"process.stdin.setRawMode()"}),". It abstracts away ",e.jsx(n.code,{children:"termios"})," details."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`// Structure to manage terminal state
interface Terminal {
  width: number;
  height: number;
  buffer: string;
}

interface KeyEvent {
  char: string | null;
  key: string | null;
}

// ─────────────────────────────────────────────
// 1. Terminal Mode Settings
// ─────────────────────────────────────────────

function initTerminal(): Terminal {
  // Set to Raw Mode (equivalent to term.MakeRaw in Go)
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  const { columns, rows } = process.stdout;

  return {
    width: columns || 80,
    height: rows || 24,
    buffer: "",
  };
}

function restoreTerminal(): void {
  write("\\x1b[?25h"); // Show cursor
  write("\\x1b[0m");   // Reset color
  flush();
  process.stdin.setRawMode(false);
}

// ─────────────────────────────────────────────
// 4. Terminal Size Management
// ─────────────────────────────────────────────

function getTerminalSize(): { width: number; height: number } {
  return {
    width: process.stdout.columns || 80,
    height: process.stdout.rows || 24,
  };
}

// ─────────────────────────────────────────────
// 2. Input Processing
// ─────────────────────────────────────────────

function parseKey(data: string): KeyEvent {
  // Ctrl+C
  if (data === "\\x03") {
    return { char: null, key: "CTRL_C" };
  }

  // Escape sequences (arrow keys, etc.)
  if (data === "\\x1b[A") return { char: null, key: "UP" };
  if (data === "\\x1b[B") return { char: null, key: "DOWN" };
  if (data === "\\x1b[C") return { char: null, key: "RIGHT" };
  if (data === "\\x1b[D") return { char: null, key: "LEFT" };
  if (data === "\\x1b[H") return { char: null, key: "HOME" };
  if (data === "\\x1b[F") return { char: null, key: "END" };
  if (data === "\\x1b[5~") return { char: null, key: "PAGE_UP" };
  if (data === "\\x1b[6~") return { char: null, key: "PAGE_DOWN" };

  // Bare ESC
  if (data === "\\x1b") return { char: null, key: "ESC" };

  // Normal character
  return { char: data, key: null };
}

// ─────────────────────────────────────────────
// 3. Screen Control (ANSI escape sequences)
// ─────────────────────────────────────────────

let outputBuffer = "";

function bufferWrite(s: string): void {
  outputBuffer += s;
}

function clear(): void {
  bufferWrite("\\x1b[2J\\x1b[H");
}

function moveTo(row: number, col: number): void {
  bufferWrite(\`\\x1b[\${row};\${col}H\`);
}

function setColor(fg: number): void {
  bufferWrite(\`\\x1b[\${fg}m\`);
}

function writeText(s: string): void {
  bufferWrite(s);
}

// ─────────────────────────────────────────────
// 5. Buffering
// ─────────────────────────────────────────────

function flush(): void {
  process.stdout.write(outputBuffer);
  outputBuffer = "";
}

function write(s: string): void {
  process.stdout.write(s);
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────

function main(): void {
  // 1. Initialize terminal (enable Raw Mode)
  const term = initTerminal();

  // Switch to alternate screen buffer
  write("\\x1b[?1049h");
  write("\\x1b[?25l"); // Hide cursor

  process.on("exit", () => {
    restoreTerminal();
  });

  process.on("SIGINT", () => {
    restoreTerminal();
    process.exit(0);
  });

  // 4. Detect window size changes (SIGWINCH)
  process.on("SIGWINCH", () => {
    const size = getTerminalSize();
    term.width = size.width;
    term.height = size.height;
  });

  // Cursor position
  let x = Math.floor(term.width / 2);
  let y = Math.floor(term.height / 2);

  function render(): void {
    // Clear screen
    clear();

    // Title
    moveTo(1, Math.floor(term.width / 2) - 10);
    setColor(36); // Cyan
    writeText("TUI Demo (press 'q' to quit)");

    // Display information
    moveTo(3, 2);
    setColor(33); // Yellow
    writeText(\`Terminal Size: \${term.width}x\${term.height}\`);

    moveTo(4, 2);
    writeText(\`Cursor Position: (\${x}, \${y})\`);

    // Draw frame
    for (let row = 5; row < term.height - 1; row++) {
      moveTo(row, 1);
      setColor(34); // Blue
      writeText("|");
      moveTo(row, term.width);
      writeText("|");
    }

    // Display cursor marker
    moveTo(y, x);
    setColor(32); // Green
    writeText("●");

    // Instructions
    moveTo(term.height, 2);
    setColor(37); // White
    writeText("Arrow keys: move | q: quit");

    // Flush buffer (reflect to screen all at once)
    flush();
  }

  // Initial render
  render();

  // 2. Listen for key input
  process.stdin.on("data", (data: string) => {
    const { char, key } = parseKey(data);

    // Process key
    switch (key) {
      case "CTRL_C":
        restoreTerminal();
        process.exit(0);
        return;
      case "UP":
        if (y > 5) y--;
        break;
      case "DOWN":
        if (y < term.height - 1) y++;
        break;
      case "LEFT":
        if (x > 2) x--;
        break;
      case "RIGHT":
        if (x < term.width - 1) x++;
        break;
    }

    if (char === "q" || char === "Q") {
      restoreTerminal();
      process.exit(0);
      return;
    }

    render();
  });
}

main();
`})}),`
`,e.jsxs(n.p,{children:["Save this as ",e.jsx(n.code,{children:"program.ts"})," and run it:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npx tsx program.ts
`})}),`
`,e.jsxs(n.p,{children:["Arrow keys move the cursor marker (●), ",e.jsx(n.code,{children:"q"})," or Ctrl+C quits."]}),`
`,e.jsx(n.h3,{children:"Low-Level Implementation: Direct termios Manipulation"}),`
`,e.jsxs(n.p,{children:["The high-level version uses ",e.jsx(n.code,{children:"process.stdin.setRawMode(true)"}),", which handles ",e.jsx(n.code,{children:"termios"})," internally. To see what's happening underneath, here's a low-level version using Node.js's ",e.jsx(n.code,{children:"execSync"})," to directly manipulate ",e.jsx(n.code,{children:"termios"})," flags via ",e.jsx(n.code,{children:"stty"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import { execSync } from "child_process";
import process from "process";

// ─────────────────────────────────────────────
// Low-level termios manipulation via stty
// ─────────────────────────────────────────────

// termios flag reference (what each flag controls):
//
//  Input flags (c_iflag):
//    IGNBRK   - Ignore break condition
//    BRKINT   - Signal interrupt on break
//    PARMRK   - Mark parity errors
//    ISTRIP   - Strip 8th bit
//    INLCR    - Translate NL to CR on input
//    IGNCR    - Ignore CR on input
//    ICRNL    - Translate CR to NL on input
//    IXON     - Enable XON/XOFF flow control
//
//  Output flags (c_oflag):
//    OPOST    - Output processing (newline handling)
//
//  Local flags (c_lflag):
//    ECHO     - Echo input characters
//    ICANON   - Canonical mode (line buffering)
//    ISIG     - Enable signals (Ctrl+C, Ctrl+Z)
//    IEXTEN   - Extended input processing
//
//  Control flags (c_cflag):
//    CSIZE    - Character size mask
//    PARENB   - Parity enable
//    CS8      - 8 bits per character

function saveTerminalState(): string {
  // Save all current termios settings
  return execSync("stty -g", {
    stdio: ["inherit", "pipe", "pipe"],
    encoding: "utf8"
  }).trim();
}

function restoreTerminalState(savedState: string): void {
  // Restore saved termios settings
  execSync(\`stty \${savedState}\`, { stdio: "inherit" });
}

function enableRawMode(): void {
  execSync("stty raw -echo -isig -icanon -iexten -opost min 1 time 0", {
    stdio: "inherit",
  });
}

function getTerminalSize(): { width: number; height: number } {
  try {
    const output = execSync("stty size", {
      stdio: ["inherit", "pipe", "pipe"],
      encoding: "utf8"
    }).trim();
    const [rows, cols] = output.split(" ").map(Number);
    return { width: cols || 80, height: rows || 24 };
  } catch {
    return { width: 80, height: 24 };
  }
}

// ─────────────────────────────────────────────
// Screen control and buffering (same as high-level)
// ─────────────────────────────────────────────

let outputBuffer = "";

function bufferWrite(s: string): void {
  outputBuffer += s;
}

function flush(): void {
  process.stdout.write(outputBuffer);
  outputBuffer = "";
}

function clear(): void {
  bufferWrite("\\x1b[2J\\x1b[H");
}

function moveTo(row: number, col: number): void {
  bufferWrite(\`\\x1b[\${row};\${col}H\`);
}

function setColor(fg: number): void {
  bufferWrite(\`\\x1b[\${fg}m\`);
}

function writeText(s: string): void {
  bufferWrite(s);
}

// ─────────────────────────────────────────────
// Input processing (raw bytes)
// ─────────────────────────────────────────────

interface KeyEvent {
  char: string | null;
  key: string | null;
}

function parseKey(buf: Buffer): KeyEvent {
  // Ctrl+C
  if (buf[0] === 3) {
    return { char: null, key: "CTRL_C" };
  }

  // Escape sequences
  if (buf[0] === 27 && buf[1] === 91) {
    // ESC[ = 0x1b 0x5b
    switch (buf[2]) {
      case 65: return { char: null, key: "UP" };    // A
      case 66: return { char: null, key: "DOWN" };  // B
      case 67: return { char: null, key: "RIGHT" }; // C
      case 68: return { char: null, key: "LEFT" };  // D
    }
  }

  if (buf[0] === 27) return { char: null, key: "ESC" };

  // Normal character
  return { char: String.fromCharCode(buf[0]), key: null };
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────

function main(): void {
  // Save original termios state
  const savedState = saveTerminalState();

  // Enable Raw Mode (direct termios flag manipulation)
  enableRawMode();

  // Read stdin as raw bytes
  process.stdin.resume();

  const cleanup = (): void => {
    // Switch back from alternate screen buffer
    process.stdout.write("\\x1b[?1049l");
    // Show cursor
    process.stdout.write("\\x1b[?25h");
    // Reset color
    process.stdout.write("\\x1b[0m");
    flush();
    restoreTerminalState(savedState);
  };

  process.on("exit", cleanup);

  // Detect window size changes (SIGWINCH)
  let { width, height } = getTerminalSize();
  process.on("SIGWINCH", () => {
    const size = getTerminalSize();
    width = size.width;
    height = size.height;
  });

  // Switch to alternate screen buffer
  process.stdout.write("\\x1b[?1049h");
  process.stdout.write("\\x1b[?25l"); // Hide cursor

  // Cursor position
  let x = Math.floor(width / 2);
  let y = Math.floor(height / 2);

  function render(): void {
    clear();

    // Title
    moveTo(1, Math.floor(width / 2) - 15);
    setColor(36); // Cyan
    writeText("TUI Demo (Low-level termios API)");

    // termios info
    moveTo(3, 2);
    setColor(33); // Yellow
    writeText("Using stty (tcgetattr/tcsetattr under the hood)");

    moveTo(4, 2);
    writeText(\`Terminal Size: \${width}x\${height}\`);

    moveTo(5, 2);
    writeText(\`Cursor Position: (\${x}, \${y})\`);

    // Explanation of configured flags
    moveTo(7, 2);
    setColor(37); // White
    writeText("Raw Mode flags:");
    moveTo(8, 4);
    writeText("- ICANON off: Line buffering disabled");
    moveTo(9, 4);
    writeText("- ECHO off: Echo back disabled");
    moveTo(10, 4);
    writeText("- ISIG off: Signal generation disabled");
    moveTo(11, 4);
    writeText("- VMIN=1, VTIME=0: Read 1 byte immediately");

    // Draw frame
    for (let row = 13; row < height - 1; row++) {
      moveTo(row, 1);
      setColor(34); // Blue
      writeText("|");
      moveTo(row, width);
      writeText("|");
    }

    // Cursor marker
    moveTo(y, x);
    setColor(32); // Green
    writeText("●");

    // Instructions
    moveTo(height, 2);
    setColor(37); // White
    writeText("Arrow keys: move | q: quit");

    flush();
  }

  render();

  // Read raw bytes
  process.stdin.on("data", (data: Buffer) => {
    const { char, key } = parseKey(data);

    switch (key) {
      case "CTRL_C":
        cleanup();
        process.exit(0);
        return;
      case "UP":
        if (y > 13) y--;
        break;
      case "DOWN":
        if (y < height - 1) y++;
        break;
      case "LEFT":
        if (x > 2) x--;
        break;
      case "RIGHT":
        if (x < width - 1) x++;
        break;
    }

    if (char === "q" || char === "Q") {
      cleanup();
      process.exit(0);
      return;
    }

    render();
  });
}

main();
`})}),`
`,e.jsxs(n.p,{children:["With this low-level implementation, you can see what each ",e.jsx(n.code,{children:"termios"})," flag specifically controls, how POSIX's ",e.jsx(n.code,{children:"tcgetattr"}),"/",e.jsx(n.code,{children:"tcsetattr"})," map to ",e.jsx(n.code,{children:"stty"})," commands, and what ",e.jsx(n.code,{children:"process.stdin.setRawMode(true)"})," is doing for you behind the scenes. For true native access in Node.js without shelling out, you'd use ",e.jsx(n.code,{children:"node-ffi-napi"})," to call libc's ",e.jsx(n.code,{children:"tcgetattr"}),"/",e.jsx(n.code,{children:"tcsetattr"})," directly, or a native addon."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Full Picture"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  ┌─────────────────────────────────────────────────────
  │                     YOUR SCREEN
  │
  │  ┌─ Terminal (iTerm2, Alacritty, etc.) ──────────
  │  │
  │  │  $ grep -r "TODO" ./src
  │  │  src/app.js:  // TODO fix this
  │  │  src/util.js: // TODO refactor
  │  │  $  _
  │  │
  │  └────────────────────────────────────────────────
  └─────────────────────────────────────────────────────
              │
  ┌───────────┴─────────────────────────────
  │  PTY device     Kernel layer
  │  /dev/pts/1     (the plumbing)
  │
  │  Line Discipline
  │  termios flags
  └─────────┬─────────
            │
  ┌─────────┴─────────
  │      Shell       Interprets commands
  │    (zsh, bash)   Runs programs
  └─────────┬─────────
            │
  ┌─────────┴─────────
  │   grep process   The actual program
  │                  your shell launched
  └───────────────────

  And if all of this is on a monitor + keyboard
  plugged directly into the machine?

  Then the terminal is also the CONSOLE.
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Quick Reference: When Things Break"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`  Problem                          Which layer?
  ──────────────────────────────── ─────────────────────────
  Works in bash, not zsh           Shell
  Font rendering is ugly           Terminal
  Ctrl+C not killing process       TTY / Line Discipline
  TUI app not getting keypresses   termios (Raw Mode)
  Screen flickers on redraw        Buffering
  Layout breaks on window resize   SIGWINCH handling
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"This was a tour of the full stack of terminal knowledge, from vocabulary to implementation:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Terminology and concepts:"})," the relationships between Terminal, Shell, TTY, Console, Line Discipline, termios, PTY, POSIX, and how they all fit together."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Five elements of TUI development:"})," terminal mode settings (Canonical/Non-Canonical/Raw), input processing (parsing escape sequences and control characters), screen control (ANSI escape sequences for cursor, color, clearing, alternate screen buffer), terminal size management (SIGWINCH), and buffering (preventing flicker)."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Implementation:"})," a high-level Node.js TUI using ",e.jsx(n.code,{children:"process.stdin.setRawMode()"}),", and a low-level version directly manipulating ",e.jsx(n.code,{children:"termios"})," flags via ",e.jsx(n.code,{children:"stty"})," to show what the high-level API does underneath. Both demonstrate the same five elements."]}),`
`,e.jsx(n.p,{children:"Understanding these layers means you know where to look when something breaks. And knowing where to look is half of debugging."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"References"}),`
`,e.jsx(n.h3,{children:"Specifications and Standards"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap11.html",children:"POSIX.1-2024 – General Terminal Interface"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://man7.org/linux/man-pages/man3/termios.3.html",children:"termios(3) – Linux manual page"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.kernel.org/doc/html/latest/driver-api/tty/index.html",children:"TTY Line Discipline – Linux Kernel Documentation"})}),`
`]}),`
`,e.jsx(n.h3,{children:"Wikipedia"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/Computer_terminal",children:"Computer terminal"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/Terminal_emulator",children:"Terminal emulator"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/Text-based_user_interface",children:"Text-based user interface"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/POSIX_terminal_interface",children:"POSIX terminal interface"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/Pseudoterminal",children:"Pseudoterminal"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikipedia.org/wiki/ANSI_escape_code",children:"ANSI escape code"})}),`
`]}),`
`,e.jsx(n.h3,{children:"Tutorials and Documentation"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://en.wikibooks.org/wiki/Serial_Programming/termios",children:"Serial Programming/termios – Wikibooks"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://nodejs.org/api/tty.html",children:"Node.js TTY documentation"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://man7.org/linux/man-pages/man2/ioctl.2.html",children:"ioctl(2) – Linux manual page"})}),`
`]})]})}function Ce(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(M,{...s})}):M(s)}const Ie=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"}));function P(s){const n={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"There is something interesting happening with AI coding agents that I think most developers haven’t fully noticed yet."}),`
`,e.jsxs(n.p,{children:["Most agents write ",e.jsx(n.strong,{children:"correct code"}),", but very few write ",e.jsx(n.strong,{children:"your code"}),"."]}),`
`,e.jsx(n.p,{children:"I ran the same 3 prompts through Claude Code (Sonnet 4.6) and Command Code. Same machine. Same codebase. Same afternoon."}),`
`,e.jsxs(n.p,{children:["Claude wrote correct code every time. On the other hand, Command Code wrote ",e.jsx(n.em,{children:"my"})," code every single time."]}),`
`,e.jsx(n.p,{children:"The difference is worth seeing."}),`
`,e.jsx(n.h2,{children:"The Setup"}),`
`,e.jsxs(n.p,{children:["For about 9 days, I’ve been using Command Code (",e.jsx(n.code,{children:"cmd"}),") for everyday development."]}),`
`,e.jsx(n.p,{children:"During that time it has been watching how I work: which suggestions I accept, which I reject, and what I edit after accepting. Every interaction feeds its taste engine."}),`
`,e.jsx(n.p,{children:"To test how much this actually matters, I picked 3 tasks I needed to build a side project:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"A CLI that fetches weather data"}),`
`,e.jsx(n.li,{children:"A REST API endpoint for user preferences"}),`
`,e.jsx(n.li,{children:"A React component for a settings panel"}),`
`]}),`
`,e.jsxs(n.p,{children:["I gave Claude Code (Sonnet 4.6) and Command Code identical one-line prompts. No extra context. No rules files. No ",e.jsx(n.code,{children:"CLAUDE.md"}),". Just the prompt."]}),`
`,e.jsx(n.p,{children:"Then I compared the results."}),`
`,e.jsx(n.h2,{children:'Test 1: "Build a CLI that fetches and displays current weather for a given city"'}),`
`,e.jsx(n.h3,{children:"Claude Code (Sonnet 4.6) Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`const axios = require('axios');

async function getWeather(city) {
  console.log(\`Fetching weather for \${city}...\`);
  try {
    const response = await axios.get(
      \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${process.env.API_KEY}&units=metric\`
    );
    const data = response.data;
    console.log(\`\\nWeather in \${data.name}:\`);
    console.log(\`Temperature: \${data.main.temp}°C\`);
    console.log(\`Conditions: \${data.weather[0].description}\`);
    console.log(\`Humidity: \${data.main.humidity}%\`);
  } catch (error) {
    console.error('Error fetching weather:', error.message);
  }
}

const city = process.argv[2] || 'London';
getWeather(city);
`})}),`
`,e.jsx(n.p,{children:"The output worked. But it immediately revealed something interesting."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["It used ",e.jsx(n.code,{children:"require()"})," even though I haven’t used CommonJS in years."]}),`
`,e.jsxs(n.li,{children:["It imported ",e.jsx(n.code,{children:"axios"})," even though I don't use it as native ",e.jsx(n.code,{children:"fetch"})," exists."]}),`
`,e.jsxs(n.li,{children:["It printed results with ",e.jsx(n.code,{children:"console.log"})," and I don't use it for CLI outputs."]}),`
`,e.jsxs(n.li,{children:["And it hardcoded a fallback city of ",e.jsx(n.code,{children:'"London"'})," which I never do it (as I'm in San Francisco)."]}),`
`]}),`
`,e.jsxs(n.p,{children:["All perfectly reasonable decisions, but just not ",e.jsx(n.em,{children:"my"})," decisions."]}),`
`,e.jsx(n.h3,{children:"Command Code Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import { Command } from 'commander';
import alert from 'cli-alerts';

const program = new Command()
  .name('wx')
  .version('0.0.1')
  .description('Fetch current weather for a city')
  .argument('<city>', 'city name')
  .option('-u, --units <type>', 'temperature units', 'metric')
  .action(async (city, opts) => {
    try {
      const res = await fetch(
        \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${process.env.WX_API_KEY}&units=\${opts.units}\`
      );
      const data = await res.json();

      alert({ type: 'success', msg: \`\${data.name}: \${data.main.temp}° | \${data.weather[0].description}\` });
    } catch (err) {
      alert({ type: 'error', msg: \`Failed to fetch weather for "\${city}"\` });
      process.exit(1);
    }
  });

program.parse();
`})}),`
`,e.jsx(n.p,{children:"This is interesting as Command Code's output looked like something I would have written."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"TypeScript over any other coding language."}),`
`,e.jsxs(n.li,{children:["Commander.js with a proper argument (not ",e.jsx(n.code,{children:"process.argv[2]"}),")."]}),`
`,e.jsxs(n.li,{children:["Native ",e.jsx(n.code,{children:"fetch"})," instead of pulling in ",e.jsx(n.code,{children:"axios"}),". ",e.jsx(n.code,{children:"cli-alerts"})," for structured, color-coded output."]}),`
`,e.jsxs(n.li,{children:["Version starting at ",e.jsx(n.code,{children:"0.0.1"}),". Lowercase short flags and ",e.jsx(n.code,{children:"process.exit(1)"})," on failure."]}),`
`]}),`
`,e.jsx(n.p,{children:"I didn't tell it any of this. It learned from watching me build 4 other CLIs over the past week."}),`
`,e.jsx(n.h2,{children:'Test 2: "Create an API endpoint for updating user preferences"'}),`
`,e.jsx(n.h3,{children:"Claude Code (Sonnet 4.6) Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-js",children:`const express = require('express');
const router = express.Router();

router.put('/api/preferences', async (req, res) => {
  try {
    const { userId, preferences } = req.body;

    if (!userId || !preferences) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Update preferences in database
    const updated = await db.users.update({
      where: { id: userId },
      data: { preferences }
    });

    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
`})}),`
`,e.jsx(n.p,{children:"The output here is clean, correct and pretty much what you’d expect."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Standard Express, ",e.jsx(n.code,{children:"require()"})," again, validation sitting inside the handler, generic error messages, and ",e.jsx(n.code,{children:"console.error"})," for logging."]}),`
`,e.jsx(n.li,{children:"Nothing wrong with it, just very typical. It's the code you'd find in the first tutorial result on Google."}),`
`]}),`
`,e.jsx(n.h3,{children:"Command Code Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { HTTPException } from 'hono/http-exception';
import { logger } from '../lib/logger.js';

const preferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).optional(),
  language: z.string().min(2).max(5).optional(),
  notifications: z.boolean().optional(),
}).strict();

export const preferencesRoute = new Hono()
  .put('/:userId', zValidator('json', preferencesSchema), async (c) => {
    const userId = c.req.param('userId');
    const prefs = c.req.valid('json');

    const updated = await c.var.db.users.update({
      where: { id: userId },
      data: { preferences: prefs },
    });

    if (!updated) {
      throw new HTTPException(404, { message: \`User \${userId} not found\` });
    }

    return c.json({ data: updated.preferences });
  });
`})}),`
`,e.jsx(n.p,{children:"This time the output matched how I have been building APIs recently."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Typed HTTP exceptions."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:".strict()"})," to reject unknown fields."]}),`
`,e.jsx(n.li,{children:"Zod for validation, extracted into a schema."}),`
`,e.jsx(n.li,{children:"Hono instead of Express (I switched 6 months ago)."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"userId"})," in the URL path, not the body. Named exports."]}),`
`,e.jsxs(n.li,{children:["No ",e.jsx(n.code,{children:"try/catch"})," wrapping the whole thing (Hono's error handler catches it)."]}),`
`]}),`
`,e.jsx(n.p,{children:"Every single one of those choices matches how I've been building APIs in my other projects. Command Code picked up on all of it. Again, none of that appeared in the prompt."}),`
`,e.jsx(n.h2,{children:'Test 3: "Build a settings panel component with theme toggle and notification preferences"'}),`
`,e.jsx(n.h3,{children:"Claude Code (Sonnet 4.6) Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-jsx",children:`import React, { useState } from 'react';

function SettingsPanel() {
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(true);

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Settings</h2>

      <div style={{ marginBottom: '16px' }}>
        <label>Theme: </label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable Notifications
        </label>
      </div>

      <button onClick={() => alert('Settings saved!')}>
        Save Settings
      </button>
    </div>
  );
}

export default SettingsPanel;
`})}),`
`,e.jsx(n.p,{children:"Claude Code's output component definitely works with:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Default export."}),`
`,e.jsx(n.li,{children:"Inline styles."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"alert()"})," for feedback."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"function"})," declaration."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"onChange"})," directly in JSX."]}),`
`]}),`
`,e.jsx(n.p,{children:"But stylistically it was far from what I usually write."}),`
`,e.jsx(n.h3,{children:"Command Code Output"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

type Theme = 'light' | 'dark' | 'system';

interface SettingsFormState {
  theme: Theme;
  emailNotifs: boolean;
  pushNotifs: boolean;
}

const DEFAULT_SETTINGS: SettingsFormState = {
  theme: 'system',
  emailNotifs: true,
  pushNotifs: false,
};

export const SettingsPanel = () => {
  const [settings, setSettings] = useState<SettingsFormState>(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  const updateField = useCallback(
    <K extends keyof SettingsFormState>(key: K, value: SettingsFormState[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      await updatePreferences(settings);
      toast.success('Preferences saved');
    } catch {
      toast.error('Failed to save preferences');
    } finally {
      setSaving(false);
    }
  }, [settings]);

  return (
    <section className="mx-auto max-w-md space-y-6 p-6">
      <h2 className="text-lg font-semibold tracking-tight">Settings</h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="theme">Theme</Label>
          <Select
            value={settings.theme}
            onValueChange={(v: Theme) => updateField('theme', v)}
          >
            <SelectTrigger id="theme" className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="email-notifs">Email notifications</Label>
          <Switch
            id="email-notifs"
            checked={settings.emailNotifs}
            onCheckedChange={(v) => updateField('emailNotifs', v)}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="push-notifs">Push notifications</Label>
          <Switch
            id="push-notifs"
            checked={settings.pushNotifs}
            onCheckedChange={(v) => updateField('pushNotifs', v)}
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-800 disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save preferences'}
      </button>
    </section>
  );
};
`})}),`
`,e.jsx(n.p,{children:"Command Code's generated component followed patterns I use across my React projects."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"shadcn/ui components."}),`
`,e.jsx(n.li,{children:"Loading state on save."}),`
`,e.jsxs(n.li,{children:["A ",e.jsx(n.code,{children:"system"})," theme option."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useCallback"})," for handlers."]}),`
`,e.jsx(n.li,{children:"Tailwind (not inline styles)."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"sonner"})," for toast notifications."]}),`
`,e.jsx(n.li,{children:"TypeScript with proper interfaces."}),`
`,e.jsx(n.li,{children:"Named export, arrow function component."}),`
`]}),`
`,e.jsx(n.p,{children:"Command Code knows all of my preferences because it watched me build a dozen of them."}),`
`,e.jsx(n.h2,{children:"What's Actually Happening Here"}),`
`,e.jsxs(n.p,{children:["Command Code starts from the same foundation with LLM architecture. Our secret sauce is ",e.jsx(n.code,{children:"taste-1"}),", a neuro-symbolic layer that conditions every generation on patterns it's extracted from your behavior."]}),`
`,e.jsxs(n.p,{children:["When I accept a suggestion that uses ",e.jsx(n.code,{children:"cli-alerts"}),", that's a signal. When I reject one that uses ",e.jsx(n.code,{children:"console.log"}),", that's a signal. When I edit ",e.jsx(n.code,{children:"require()"})," to ",e.jsx(n.code,{children:"import"}),", that's a signal. When I strip out ",e.jsx(n.code,{children:"axios"})," and replace it with native ",e.jsx(n.code,{children:"fetch"}),", that's a signal."]}),`
`,e.jsx(n.p,{children:"Over 9 days, these micro-signals compound into a detailed model of my preferences. You can see exactly what it learned:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-md",children:`# .commandcode/taste/taste.md

## TypeScript
- Use strict mode. Confidence: 0.92
- Prefer explicit return types on exported functions. Confidence: 0.78
- Use type imports for type-only imports. Confidence: 0.88

## Frameworks
- Use Hono over Express. Confidence: 0.90
- Use native fetch (no axios, no ofetch). Confidence: 0.88
- Use cli-alerts for CLI output. Confidence: 0.85
- Use sonner for toast notifications. Confidence: 0.82
- Use shadcn/ui components. Confidence: 0.90

## Exports
- Use named exports. Confidence: 0.88
- Avoid default exports except for page components. Confidence: 0.85

## CLI Conventions
- Use Commander.js. Confidence: 0.92
- Lowercase single-letter flags. Confidence: 0.90
- Version format: 0.0.1 starting point. Confidence: 0.88

## Validation
- Use Zod for runtime validation. Confidence: 0.90
- Extract schemas outside handlers. Confidence: 0.82
- Use .strict() on object schemas. Confidence: 0.78
`})}),`
`,e.jsx(n.p,{children:"That's learned, not written. I never typed any of it. And I can edit it if it picked up something wrong."}),`
`,e.jsx(n.h2,{children:"The Numbers"}),`
`,e.jsx(n.p,{children:"After 9 days, here's where my correction loops landed:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Task"}),e.jsx(n.th,{children:"Claude Code Sonnet 4.6 (edits to ship)"}),e.jsx(n.th,{children:"Command Code (edits to ship)"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"CLI weather tool"}),e.jsx(n.td,{children:"6"}),e.jsx(n.td,{children:"1"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"API endpoint"}),e.jsx(n.td,{children:"5"}),e.jsx(n.td,{children:"0"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"React settings panel"}),e.jsx(n.td,{children:"7"}),e.jsx(n.td,{children:"1"})]})]})]}),`
`,e.jsx(n.p,{children:"The API endpoint shipped with zero edits. Yes zero! It matched my patterns so closely that I reviewed it, nodded, and committed."}),`
`,e.jsxs(n.p,{children:["The CLI needed one edit (I wanted a ",e.jsx(n.code,{children:"--json"}),` output flag it didn't anticipate). The React component needed one edit (I wanted a "reset to defaults" link).`]}),`
`,e.jsx(n.p,{children:"Claude Code needed 18 edits total across the 3 tasks. On the other hand, Command Code needed just 2."}),`
`,e.jsx(n.h2,{children:"The Part That Surprised Me"}),`
`,e.jsxs(n.p,{children:["Here's what really messed with my assumptions. For most of my Command Code usage, I've been running it on ",e.jsx(n.strong,{children:"Haiku 4.5"}),". The cheapest, fastest Claude model. The one most people skip for serious coding work."]}),`
`,e.jsxs(n.p,{children:["And it's still beating Sonnet 4.6 on ",e.jsx(n.em,{children:"my"})," code."]}),`
`,e.jsx(n.p,{children:"That sounds wrong until you think about what's actually happening. Sonnet is a stronger model in raw capability. Better reasoning, better edge case handling, more nuanced code generation. On a benchmark, it wins every time."}),`
`,e.jsxs(n.p,{children:["But benchmarks measure correctness against a generic standard. My projects don't have a generic standard. They have ",e.jsx(n.em,{children:"my"})," standard: Commander.js, not ",e.jsx(n.code,{children:"process.argv"}),". ",e.jsx(n.code,{children:"cli-alerts"}),", not ",e.jsx(n.code,{children:"console.log"}),". Hono, not Express. Zod schemas extracted and ",e.jsx(n.code,{children:".strict()"}),"."]}),`
`,e.jsxs(n.p,{children:["When Command Code runs Haiku 4.5 conditioned on my taste profile, the model doesn't need to be brilliant. It needs to be pointed in the right direction. ",e.jsx(n.code,{children:"taste-1"})," handles the pointing. The model handles the generation. And because Haiku is fast and cheap, I get results back in seconds at a fraction of the cost."]}),`
`,e.jsx(n.p,{children:"A $0.25/MTok model that knows your patterns will outship a $3/MTok model that doesn't."}),`
`,e.jsxs(n.p,{children:["I tested this across 2 weeks and the pattern held consistently. ",e.jsx(n.strong,{children:"Haiku + taste"})," beat Sonnet without taste on 14 out of 17 tasks I tracked. The 3 exceptions were complex architectural decisions where raw reasoning power mattered more than style. For everything else (endpoints, components, CLIs, utils, tests), the taste-conditioned Haiku output was closer to my code than the unconditioned Sonnet output. Every time."]}),`
`,e.jsxs(n.p,{children:["Think about what that means for your bill. You're paying 12x more per token for Sonnet, and still spending time correcting the output. With Command Code on Haiku, the model is cheaper ",e.jsx(n.em,{children:"and"})," the output needs fewer corrections. The economics flip completely."]}),`
`,e.jsx(n.p,{children:"That's the compounding effect of taste. The model matters less when the constraints are right."}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Run ",e.jsx(n.code,{children:"cmd"})," in your project. Use it for a week. Watch the ",e.jsx(n.code,{children:"taste.md"})," file grow. Then run the same prompt through your current agent and Command Code side by side."]}),`
`,e.jsx(n.p,{children:"The diffs will tell you everything."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Sign up for Command Code"})," to see for yourself. Just code that's actually yours."]})]})}function Se(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(P,{...s})}):P(s)}const Ae=Object.freeze(Object.defineProperty({__proto__:null,default:Se},Symbol.toStringTag,{value:"Module"}));function L(s){const n={code:"code",p:"p",strong:"strong",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"The best harness engineering for open source models ain't easy, but we're doing just that Command Code."}),`
`,e.jsx(n.p,{children:"This is another engineering deep dive into complex problems we're fixing so our users can have the best developer experience when building with Command and open source."}),`
`,e.jsx(n.p,{children:"Founder pov here. We shipped what looked like a half-day refactor this week. Turned into a multi-day rabbit hole that taught me something about agent runtime design I keep relearning."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"BACKGROUND"}),": Our CLI lets users swap models mid-conversation with ",e.jsx(n.code,{children:"/model"}),". Closed API models on one side, growing set of open-source models on the other, fronted by 12-20 different gateways per model. The moment you support that selector, context window stops being a constant. It becomes a runtime variable."]}),`
`,e.jsxs(n.p,{children:["Almost every assumption baked into the agent loop breaks when the window can change under you. Auto-compact thresholds. The ",e.jsx(n.code,{children:"/context"})," breakdown. The tokens-left gauge. The overflow guard."]}),`
`,e.jsxs(n.p,{children:["We had one ",e.jsx(n.code,{children:"context_limit = 200,000"}),' constant imported by ~12 call sites. Worked great when everything was 200k models. Falls apart the second the selector mixes a 1m model with a 128k open-source one. The agent either wastes 800k of budget or hits a cryptic "context length exceeded" error the next turn after you switch down.']}),`
`,e.jsxs(n.p,{children:["Naive fix: replace the constant with a per-model lookup helper, sourced from a ",e.jsx(n.code,{children:"contextwindow"})," field on each model option. Boring. The interesting design problem is what happens at the exact moment of switching."]}),`
`,e.jsx(n.p,{children:"Three calls we made."}),`
`,e.jsx(n.p,{children:"Reconcile, don't just re-render."}),`
`,e.jsx(n.p,{children:"User is at 600k tokens used, on a 1m model, switches to a 200k one. You can't just refresh the gauge and hope the next request goes through. It won't."}),`
`,e.jsx(n.p,{children:'Our context engine, on a model change: recomputes the limit, re-emits a usage update so the UI is honest about the new ceiling. If usage is already past the tier-3 threshold (90%) of the new window, runs an in-place compaction before returning control. The compaction posts a feed entry: "switched models, compacted 612k to 84k to fit." Opaque upstream error turns into a legible state transition.'}),`
`,e.jsx(n.p,{children:"Tier-3 instead of the raw limit because the next turn needs headroom for input plus output."}),`
`,e.jsx(n.p,{children:"Asymmetric. Only compact on a shrink."}),`
`,e.jsx(n.p,{children:"First version compacted whenever usage was past 90% of the new window. Wrong on a same-or-wider switch. Two 1m models, 920k used, switching between them: technically over 90%, but the window didn't shrink. Summarizing now just throws context away. The natural tier-3 auto-compact fires on the next turn anyway."}),`
`,e.jsx(n.p,{children:`Guard: if newlimit >= previouslimit, bail. Small change, big behavior delta. Users were seeing "switched to a smaller context window" feed entries when they hadn't actually switched to anything smaller.`}),`
`,e.jsx(n.p,{children:"Finally, a race condition."}),`
`,e.jsx(n.p,{children:"User mashes /model twice in a row. Two summarize-and-compact runs start. Both reading the message list. Both writing. The compaction counter double-counts, the second summary runs against a partially-replaced list."}),`
`,e.jsx(n.p,{children:"Single boolean in-flight lock around the reconcile path. If a switch lands while one is running, emit the usage update and bail. The in-flight one finishes with the right state. Boring concurrency, only shows up in replay tests."}),`
`,e.jsx(n.p,{children:"Tests passed. Shipped to internal. Then someone on the team tried an open-source model through gateway 1, used about 120k tokens, watched it auto-compact. The model has a 1m window. Tier-1 should fire at 500k, not 100k."}),`
`,e.jsx(n.p,{children:"This is where it got interesting for eng."}),`
`,e.jsx(n.p,{children:'The bug: our context-limit lookup was running on the raw model id the request was made with. Gateway 1 wants the slug as "vendorname/model-name". Our model registry is keyed by the canonical id. Lookup misses. Falls through to the default of 200k. Tier-1 (50%) of 200k is 100k. So the agent was compacting at 100k instead of 500k. No error, no warning, just compacting too early on every long session.'}),`
`,e.jsx(n.p,{children:"Same class of bug for the other 2 gateways. Each had its own naming convention. Gateway 2 prefixes everything with a routing namespace. Gateway 3 lowercases vendor slugs in a way our registry didn't match. Plus dated snapshots, plus deprecated-model migrations. Each path was treating the same model as a distinct model."}),`
`,e.jsx(n.p,{children:"The agent runtime had been treating model identity as a string equality check. It should always have been canonicalize-then-equal."}),`
`,e.jsx(n.p,{children:"Fix: a single canonicalization function at the boundary, run before any registry lookup. It already existed for some call sites. We just hadn't been disciplined about routing every code path through it. Strips routing prefixes, strips dated suffixes, scans the oss model table case-insensitively, runs deprecation migrations. Unknown ids fall back gracefully."}),`
`,e.jsx(n.p,{children:"One funnel. Every call site benefits."}),`
`,e.jsx(n.p,{children:"The lesson I keep relearning, probably the reason I'm writing this: in an agent runtime, model names are the leakiest abstraction you have. A canonical identity ships with n gateway-flavored aliases. Every config lookup keyed on the wire-format string is a latent bug waiting for a user to switch providers. The defense is to canonicalize at the boundary and keep the canonical form everywhere internal."}),`
`,e.jsx(n.p,{children:"Most of those lines are tests and call sites that swapped the constant for the helper. The conceptual work is small. The refactor pushes a runtime variable through a system that assumed it was a constant, and the bugs hide in places you don't think to look until a user with an unusual model slug finds them."}),`
`,e.jsx(n.p,{children:"Open-source model ecosystems make this load-bearing. Closed-api providers ship a small, slow-moving set of ids. Folding oss models into the same selector means dozens of providers, each with their own slug conventions, each with windows ranging 32k to 1m. The agent has to absorb that variance without surfacing it as confusion or quiet wrongness to the user."}),`
`,e.jsx(n.p,{children:"Three things I think you can learn from this:"}),`
`,e.jsx(n.p,{children:`One: every "obvious" constant in an agent runtime is a future bug. Our 200k constant was obvious for 8 months. Until it wasn't.`}),`
`,e.jsx(n.p,{children:"Two: the bug shows up in the second-most-popular path, not the first. Most usage was on closed-api models where the lookup happened to work. The oss path was a test of whether our abstraction held up to variance. It didn't."}),`
`,e.jsx(n.p,{children:`Three: when the runtime gets a new degree of freedom (mid-session model swap, in this case), audit every place that read the old assumption. We didn't, and ate a few days of "why did it just compact me" reports before finding the canonicalization gap.`}),`
`,e.jsx(n.p,{children:"Per-model context windows. In-place compaction on shrinking switches. Single funnel for canonical id resolution. Sounds boring. Load-bearing in practice."}),`
`,e.jsx(n.p,{children:"Hope this helps you improve your code. Or you can always try what we're building."})]})}function Me(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(L,{...s})}):L(s)}const Pe=Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"}));function _(s){const n={a:"a",blockquote:"blockquote",br:"br",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"AI made writing code dramatically faster."}),`
`,e.jsx(n.p,{children:"Reviewing code still felt slow."}),`
`,e.jsx(n.p,{children:"That was the weird disconnect I kept noticing in my workflow."}),`
`,e.jsx(n.p,{children:"I could build features faster than ever with coding agents helping me scaffold components, refactor logic, write tests, and fix issues. But the moment I opened a PR, everything became fragmented again."}),`
`,e.jsxs(n.p,{children:["One tool left review comments.",e.jsx(n.br,{}),`
`,"Another suggested fixes.",e.jsx(n.br,{}),`
`,"Another flagged tests."]}),`
`,e.jsx(n.p,{children:"And suddenly I was manually trying to combine dozens of opinions into one simple answer:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Is this actually ready to ship?”"}),`
`]}),`
`,e.jsx(n.p,{children:"Most AI review workflows still optimize for generating feedback."}),`
`,e.jsx(n.p,{children:"But more feedback doesn’t automatically create clarity."}),`
`,e.jsxs(n.p,{children:["That’s why I started relying on agentic PR review with ",e.jsx(n.a,{href:"https://commandcode.ai/docs/workflows#review-a-pull-request",children:"Command Code"}),"."]}),`
`,e.jsx(n.p,{children:"And honestly, it changed how I think about code review completely."}),`
`,e.jsx(n.h2,{children:"The Problem With Modern PR Review"}),`
`,e.jsx(n.p,{children:"Most review tools today operate like passive assistants."}),`
`,e.jsx(n.p,{children:"They scan diffs and leave isolated suggestions:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Rename this variable"}),`
`,e.jsx(n.li,{children:"Add a null check"}),`
`,e.jsx(n.li,{children:"Refactor this function"}),`
`,e.jsx(n.li,{children:"Improve test coverage"}),`
`]}),`
`,e.jsx(n.p,{children:"That works for small changes."}),`
`,e.jsx(n.p,{children:"But modern PRs aren’t small anymore."}),`
`,e.jsx(n.p,{children:"They span multiple files. Multiple systems. Multiple agents. Multiple layers of logic."}),`
`,e.jsx(n.p,{children:"And once complexity increases, review becomes less about finding comments and more about understanding intent."}),`
`,e.jsx(n.p,{children:"That’s where traditional AI review starts breaking down."}),`
`,e.jsx(n.p,{children:"As review isn’t just:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“What could be improved?”"}),`
`]}),`
`,e.jsx(n.p,{children:"It’s:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Does this implementation actually make sense?”"}),`
`]}),`
`,e.jsx(n.p,{children:"Those are very different questions."}),`
`,e.jsx(n.h2,{children:"Most AI Review Feels Fragmented"}),`
`,e.jsx(n.p,{children:"This is the biggest issue I had with most of the review workflows."}),`
`,e.jsx(n.p,{children:"Everything felt disconnected."}),`
`,e.jsxs(n.p,{children:["One agent generated code.",e.jsx(n.br,{}),`
`,"Another reviewed architecture.",e.jsx(n.br,{}),`
`,"Another checked tests.",e.jsx(n.br,{}),`
`,"CI pipelines added their own warnings.",e.jsx(n.br,{}),`
`,"Human reviewers left separate comments."]}),`
`,e.jsxs(n.p,{children:["And now ",e.jsx(n.em,{children:"I"})," became the orchestration layer trying to reconcile all of it."]}),`
`,e.jsx(n.p,{children:"That’s exhausting."}),`
`,e.jsx(n.p,{children:"The problem isn’t that review tools are wrong."}),`
`,e.jsx(n.p,{children:"The problem is they usually lack context."}),`
`,e.jsx(n.p,{children:"They don’t understand:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Your coding preferences"}),`
`,e.jsx(n.li,{children:"Your architecture decisions"}),`
`,e.jsx(n.li,{children:"Your team conventions"}),`
`,e.jsx(n.li,{children:"Your tradeoffs"}),`
`,e.jsx(n.li,{children:"Your codebase history"}),`
`]}),`
`,e.jsx(n.p,{children:"So even technically correct suggestions can still feel irrelevant."}),`
`,e.jsx(n.h2,{children:"What Agentic Review Actually Changes"}),`
`,e.jsx(n.p,{children:"The shift with agentic review is subtle but important."}),`
`,e.jsx(n.p,{children:"Other review systems leave comments."}),`
`,e.jsx(n.p,{children:"Agentic systems evaluate readiness."}),`
`,e.jsx(n.p,{children:"That changes the entire workflow."}),`
`,e.jsx(n.p,{children:"Instead of treating every suggestion equally, the system evaluates the PR holistically:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"What changed"}),`
`,e.jsx(n.li,{children:"Why it changed"}),`
`,e.jsx(n.li,{children:"Whether it aligns with existing patterns"}),`
`,e.jsx(n.li,{children:"Whether the implementation introduces risk"}),`
`,e.jsx(n.li,{children:"Whether the tradeoffs are reasonable"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s much closer to how experienced reviewers think."}),`
`,e.jsx(n.p,{children:"And honestly, it feels much more useful."}),`
`,e.jsx(n.h2,{children:"The Part That Makes Command Code Different"}),`
`,e.jsx(n.p,{children:"What I like about Command Code is that taste learning happens continuously in the background."}),`
`,e.jsx(n.p,{children:"The system automatically learns from every:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Accept"}),`
`,e.jsx(n.li,{children:"Reject"}),`
`,e.jsx(n.li,{children:"Edit"}),`
`]}),`
`,e.jsx(n.p,{children:"during coding sessions."}),`
`,e.jsxs(n.p,{children:["So over time, review becomes more aligned with how ",e.jsx(n.em,{children:"you"})," actually write code."]}),`
`,e.jsx(n.p,{children:"You can manage or inspect this behavior with:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/taste
`})}),`
`,e.jsx(n.p,{children:"That sounds small, but it changes the quality of review a lot."}),`
`,e.jsx(n.p,{children:"Because “good code” is contextual."}),`
`,e.jsx(n.p,{children:"Every developer has different preferences around:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Abstraction"}),`
`,e.jsx(n.li,{children:"Naming"}),`
`,e.jsx(n.li,{children:"Architecture"}),`
`,e.jsx(n.li,{children:"Testing philosophy"}),`
`,e.jsx(n.li,{children:"Readability"}),`
`,e.jsx(n.li,{children:"Patterns"}),`
`]}),`
`,e.jsx(n.p,{children:"Most review systems apply generic standards."}),`
`,e.jsx(n.p,{children:"Command Code gradually adapts to yours."}),`
`,e.jsx(n.p,{children:"And after a while, the feedback stops feeling like random AI comments and starts feeling closer to:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“A reviewer that already understands how this codebase works.”"}),`
`]}),`
`,e.jsx(n.h2,{children:"Why Scoring Works Better Than Endless Comments"}),`
`,e.jsx(n.p,{children:"One of my favorite parts of the workflow is scoring."}),`
`,e.jsx(n.p,{children:"Most review tools generate giant walls of feedback."}),`
`,e.jsx(n.p,{children:"That creates noise."}),`
`,e.jsx(n.p,{children:"Instead, Command Code gives structured evaluation across dimensions like:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`~/project
────────────────────────────────────────────

BASH (PR #142)
└─ 12 files changed, +340 -89

∴ Score

┌─────────────────┬───────┐
│ Dimension       │ Score │
├─────────────────┼───────┤
│ Correctness     │  4/5  │
│ Conventions     │  3/5  │
│ Test Coverage   │  2/5  │
│ Overall         │  4/5  │
└─────────────────┴───────┘
`})}),`
`,e.jsx(n.p,{children:"That framing changes review psychology completely."}),`
`,e.jsx(n.p,{children:"A long list of comments creates friction."}),`
`,e.jsx(n.p,{children:"A score creates direction."}),`
`,e.jsx(n.p,{children:"You immediately understand:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"What matters most"}),`
`,e.jsx(n.li,{children:"What blocks shipping"}),`
`,e.jsx(n.li,{children:"What can wait"}),`
`,e.jsx(n.li,{children:"Where risk actually exists"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead of parsing dozens of disconnected suggestions, you focus on improving the PR intentionally."}),`
`,e.jsx(n.h2,{children:"The Biggest Benefit Is Reduced Cognitive Load"}),`
`,e.jsx(n.p,{children:"This was the unexpected part for me."}),`
`,e.jsx(n.p,{children:"I thought AI review would mainly save time."}),`
`,e.jsx(n.p,{children:"What it actually reduced was mental overhead."}),`
`,e.jsx(n.p,{children:"Modern PR workflows create fragmented context everywhere:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"AI review comments"}),`
`,e.jsx(n.li,{children:"Human feedback"}),`
`,e.jsx(n.li,{children:"CI systems"}),`
`,e.jsx(n.li,{children:"Static analysis"}),`
`,e.jsx(n.li,{children:"Test failures"}),`
`,e.jsx(n.li,{children:"Follow-up fixes"}),`
`]}),`
`,e.jsx(n.p,{children:"Keeping all of that synchronized manually takes real energy."}),`
`,e.jsx(n.p,{children:"By running the review command in a Command Code session:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/review
`})}),`
`,e.jsx(n.p,{children:"It evaluates the PR directly."}),`
`,e.jsx(n.p,{children:"And with:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/pr-comments
`})}),`
`,e.jsx(n.p,{children:"it fetches all PR comments for the current branch directly into your workflow."}),`
`,e.jsx(n.p,{children:"That alone removes a surprising amount of friction."}),`
`,e.jsx(n.p,{children:"You stop context-switching constantly between review tools, GitHub tabs, and agent sessions."}),`
`,e.jsx(n.p,{children:"The workflow becomes much simpler:"}),`
`,e.jsx(n.p,{children:"Review → Understand → Fix → Ship"}),`
`,e.jsx(n.h2,{children:"It Also Changes How I Ship Code"}),`
`,e.jsx(n.p,{children:"Something interesting happened after using this workflow consistently."}),`
`,e.jsx(n.p,{children:"I became more confident merging code."}),`
`,e.jsx(n.p,{children:"Not because the AI is magically perfect, but because the review process feels more coherent."}),`
`,e.jsx(n.p,{children:"I spend less time second-guessing whether I missed something subtle across multiple files."}),`
`,e.jsx(n.p,{children:"Less time manually reconciling conflicting feedback."}),`
`,e.jsx(n.p,{children:"Less time rereading my own diffs trying to validate everything mentally."}),`
`,e.jsx(n.p,{children:"The review process becomes clearer."}),`
`,e.jsx(n.p,{children:"And clarity matters more than people realize."}),`
`,e.jsx(n.h2,{children:"This Isn’t About Replacing Human Review"}),`
`,e.jsx(n.p,{children:"I don’t think AI replaces human reviewers."}),`
`,e.jsx(n.p,{children:"But I do think review workflows are evolving."}),`
`,e.jsx(n.p,{children:"The future probably looks less like:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“AI leaves comments everywhere.”"}),`
`]}),`
`,e.jsx(n.p,{children:"And more like:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“AI evaluates readiness, prioritizes signal, and helps developers make faster decisions.”"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s a much more useful role."}),`
`,e.jsx(n.p,{children:"Especially as agent-generated code becomes more common."}),`
`,e.jsx(n.h2,{children:"My Current Workflow"}),`
`,e.jsx(n.p,{children:"This is basically how I review PRs now."}),`
`,e.jsx(n.h3,{children:"1. Let Command Code learn my coding taste automatically"}),`
`,e.jsx(n.p,{children:"Command Code continuously learns from every accept, reject, and edit during coding sessions."}),`
`,e.jsx(n.p,{children:"You can inspect or manage taste behavior with:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/taste
`})}),`
`,e.jsx(n.p,{children:"Over time, reviews become more aligned with how you actually write and evaluate code."}),`
`,e.jsx(n.h3,{children:"2. Review the PR directly from the terminal"}),`
`,e.jsxs(n.p,{children:["Use the ",e.jsx(n.code,{children:"/review"})," command to analyze a PR without leaving your workflow."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/review 42
`})}),`
`,e.jsx(n.p,{children:"Command Code fetches the PR diff, analyzes the changes, and generates a structured review covering:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Code quality"}),`
`,e.jsx(n.li,{children:"Potential bugs"}),`
`,e.jsx(n.li,{children:"Missing tests"}),`
`,e.jsx(n.li,{children:"Style and convention issues"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead of manually parsing scattered comments, you immediately understand where the real risks are."}),`
`,e.jsx(n.h3,{children:"3. Fetch PR comments and resolve feedback"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/pr-comments
`})}),`
`,e.jsx(n.p,{children:"This retrieves all PR comments — including issue comments and inline review comments — from the pull request associated with your current branch."}),`
`,e.jsx(n.p,{children:"That means you can review and address feedback directly inside your session without constantly switching tabs."}),`
`,e.jsx(n.h3,{children:"4. Leave comments directly from the session"}),`
`,e.jsx(n.p,{children:"You can also respond to review feedback or leave comments on the PR directly from Command Code."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`> add a comment on the PR about the missing error handling in the webhook handler
`})}),`
`,e.jsx(n.p,{children:"This makes the entire workflow feel much more connected:"}),`
`,e.jsx(n.p,{children:"Review → Understand → Fix → Respond → Ship"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["Tip: Use ",e.jsx(n.code,{children:"/pr-comments"})," on your feature branch to pull in all review feedback and address comments without leaving the terminal."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Final Thought"}),`
`,e.jsx(n.p,{children:"A lot of AI tooling feels impressive for a week and annoying after a month."}),`
`,e.jsx(n.p,{children:"Agentic PR review has been the opposite for me."}),`
`,e.jsx(n.p,{children:"It quietly removed one of the highest-friction parts of software development."}),`
`,e.jsx(n.p,{children:"And now when I go back to other PR workflows filled with scattered comments and disconnected feedback, it feels surprisingly outdated."}),`
`,e.jsx(n.p,{children:"That’s usually the sign a tool genuinely improved your workflow."}),`
`,e.jsx(n.p,{children:"You stop noticing the tool itself."}),`
`,e.jsx(n.p,{children:"And you start noticing how much smoother shipping became."}),`
`,e.jsx(n.h2,{children:"Try It"}),`
`,e.jsxs(n.p,{children:["You can try agentic PR review with ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),"."]}),`
`,e.jsx(n.p,{children:"Run a few coding sessions. Accept, reject, and edit suggestions naturally as you work."}),`
`,e.jsx(n.p,{children:"Then explore how Command Code review your PRs:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`/review
`})})]})}function Le(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(_,{...s})}):_(s)}const _e=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"}));function R(s){const n={code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...s.components},{Cta:t}=n;return t||Oe("Cta"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"AI moves fast."}),`
`,e.jsx(n.p,{children:"Over the past year we've been hearing terms like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"RAG"}),`
`,e.jsx(n.li,{children:"MCP"}),`
`,e.jsx(n.li,{children:"Reasoning models"}),`
`,e.jsx(n.li,{children:"Fine-tuning"}),`
`,e.jsx(n.li,{children:"Distillation"}),`
`,e.jsx(n.li,{children:"Agents"}),`
`,e.jsx(n.li,{children:"Vector databases"}),`
`]}),`
`,e.jsx(n.p,{children:"And if you’re building AI applications, understanding these concepts matters."}),`
`,e.jsx(n.p,{children:"This guide breaks down 20 important AI terms in simple language so you can better understand how modern AI systems actually work."}),`
`,e.jsx(n.h2,{children:"1. Large Language Model (LLM)"}),`
`,e.jsx(n.p,{children:"A Large Language Model is an AI model trained to predict the next word or token in a sequence."}),`
`,e.jsx(n.p,{children:"For example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`All that glitters...
`})}),`
`,e.jsx(n.p,{children:"The model predicts:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`...is not gold.
`})}),`
`,e.jsx(n.p,{children:"Models like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"GPT"}),`
`,e.jsx(n.li,{children:"Claude"}),`
`,e.jsx(n.li,{children:"DeepSeek"}),`
`,e.jsx(n.li,{children:"Qwen"}),`
`]}),`
`,e.jsx(n.p,{children:"are all examples of LLMs."}),`
`,e.jsx(n.h2,{children:"2. Tokenization"}),`
`,e.jsx(n.p,{children:"Before an LLM understands text, it breaks the input into smaller pieces called tokens."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`"playing"
`})}),`
`,e.jsx(n.p,{children:"might become:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"play"}),`
`,e.jsx(n.li,{children:"ing"}),`
`]}),`
`,e.jsx(n.p,{children:"This process is called tokenization."}),`
`,e.jsx(n.p,{children:"Tokens help models understand language patterns more efficiently."}),`
`,e.jsx(n.h2,{children:"3. Vectors"}),`
`,e.jsx(n.p,{children:"AI models don’t understand words directly."}),`
`,e.jsx(n.p,{children:"They convert words into numerical representations called vectors."}),`
`,e.jsx(n.p,{children:"Vectors help models understand:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"meaning"}),`
`,e.jsx(n.li,{children:"similarity"}),`
`,e.jsx(n.li,{children:"relationships between words"}),`
`]}),`
`,e.jsx(n.p,{children:"For example:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"cat"}),`
`,e.jsx(n.li,{children:"dog"}),`
`,e.jsx(n.li,{children:"tiger"}),`
`]}),`
`,e.jsx(n.p,{children:"may exist close together in vector space because they’re semantically related."}),`
`,e.jsx(n.h2,{children:"4. Attention"}),`
`,e.jsx(n.p,{children:"Attention is what allows AI models to understand context."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`Apple revenue increased
`})}),`
`,e.jsx(n.p,{children:"vs"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`I ate an apple
`})}),`
`,e.jsx(n.p,{children:"The word “apple” means different things depending on nearby words."}),`
`,e.jsx(n.p,{children:"Attention helps models focus on relevant context to determine meaning."}),`
`,e.jsx(n.p,{children:"This was one of the biggest breakthroughs in modern AI."}),`
`,e.jsx(n.h2,{children:"5. Self-Supervised Learning"}),`
`,e.jsx(n.p,{children:"Self-supervised learning means models learn from the structure of data itself."}),`
`,e.jsx(n.p,{children:"Instead of humans manually labeling everything, models learn by predicting missing parts."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`1, 2, 3, 4, ?
`})}),`
`,e.jsx(n.p,{children:"The model learns to predict:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`5
`})}),`
`,e.jsx(n.p,{children:"This made training large AI systems massively scalable."}),`
`,e.jsx(n.h2,{children:"6. Transformer"}),`
`,e.jsx(n.p,{children:"A transformer is the architecture behind most modern LLMs."}),`
`,e.jsx(n.p,{children:"It uses:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"attention"}),`
`,e.jsx(n.li,{children:"neural networks"}),`
`,e.jsx(n.li,{children:"stacked processing layers"}),`
`]}),`
`,e.jsx(n.p,{children:"to understand and generate language."}),`
`,e.jsx(n.p,{children:"GPT models are transformer-based models."}),`
`,e.jsx(n.h2,{children:"7. Fine-Tuning"}),`
`,e.jsx(n.p,{children:"Fine-tuning takes a base model and trains it further for a specific task."}),`
`,e.jsx(n.p,{children:"For example:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"medical AI"}),`
`,e.jsx(n.li,{children:"legal AI"}),`
`,e.jsx(n.li,{children:"coding AI"}),`
`,e.jsx(n.li,{children:"finance AI"}),`
`]}),`
`,e.jsx(n.p,{children:"A fine-tuned model becomes specialized in a particular domain."}),`
`,e.jsx(n.h2,{children:"8. Few-Shot Prompting"}),`
`,e.jsx(n.p,{children:"Few-shot prompting means giving examples inside the prompt."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`Question: Hello
Answer: Hi there!

Question: Bye
Answer:
`})}),`
`,e.jsx(n.p,{children:"The model learns the expected response pattern from examples."}),`
`,e.jsx(n.h2,{children:"9. Retrieval-Augmented Generation (RAG)"}),`
`,e.jsx(n.p,{children:"RAG improves AI responses by adding external documents into the model context."}),`
`,e.jsx(n.p,{children:"Instead of relying only on training data, the system retrieves:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"company docs"}),`
`,e.jsx(n.li,{children:"policies"}),`
`,e.jsx(n.li,{children:"knowledge bases"}),`
`,e.jsx(n.li,{children:"PDFs"}),`
`]}),`
`,e.jsx(n.p,{children:"and sends them with the prompt."}),`
`,e.jsx(n.p,{children:"This makes responses more accurate and company-specific."}),`
`,e.jsx(n.h2,{children:"10. Vector Database"}),`
`,e.jsx(n.p,{children:"A vector database stores vector embeddings for efficient similarity search."}),`
`,e.jsx(n.p,{children:"It helps AI systems find:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"relevant documents"}),`
`,e.jsx(n.li,{children:"similar content"}),`
`,e.jsx(n.li,{children:"related context"}),`
`]}),`
`,e.jsx(n.p,{children:"Popular vector databases include:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Pinecone"}),`
`,e.jsx(n.li,{children:"Weaviate"}),`
`,e.jsx(n.li,{children:"Chroma"}),`
`]}),`
`,e.jsx(n.h2,{children:"11. Model Context Protocol (MCP)"}),`
`,e.jsx(n.p,{children:"MCP allows AI models to connect with external tools and systems."}),`
`,e.jsx(n.p,{children:"Instead of only generating text, models can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"query APIs"}),`
`,e.jsx(n.li,{children:"fetch real-time data"}),`
`,e.jsx(n.li,{children:"execute workflows"}),`
`,e.jsx(n.li,{children:"interact with tools"}),`
`]}),`
`,e.jsx(n.p,{children:"This makes AI agents significantly more powerful."}),`
`,e.jsx(n.h2,{children:"12. Context Engineering"}),`
`,e.jsx(n.p,{children:"Context engineering is the process of managing what information gets sent to an AI model."}),`
`,e.jsx(n.p,{children:"This includes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"prompt design"}),`
`,e.jsx(n.li,{children:"memory"}),`
`,e.jsx(n.li,{children:"retrieved documents"}),`
`,e.jsx(n.li,{children:"chat history"}),`
`,e.jsx(n.li,{children:"tool outputs"}),`
`]}),`
`,e.jsx(n.p,{children:"Good context engineering often matters more than the model itself."}),`
`,e.jsx(n.h2,{children:"13. Prompt Engineering"}),`
`,e.jsx(n.p,{children:"Prompt engineering is designing prompts to improve model outputs."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"adding instructions"}),`
`,e.jsx(n.li,{children:"defining tone"}),`
`,e.jsx(n.li,{children:"specifying formats"}),`
`,e.jsx(n.li,{children:"providing examples"}),`
`]}),`
`,e.jsx(n.p,{children:"Prompt engineering focuses on a single interaction."}),`
`,e.jsx(n.h2,{children:"14. AI Agents"}),`
`,e.jsx(n.p,{children:"Agents are AI systems that can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"reason"}),`
`,e.jsx(n.li,{children:"plan"}),`
`,e.jsx(n.li,{children:"use tools"}),`
`,e.jsx(n.li,{children:"take actions"}),`
`,e.jsx(n.li,{children:"complete workflows autonomously"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead of answering one prompt, agents operate continuously toward goals."}),`
`,e.jsx(n.p,{children:"Examples:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"coding agents"}),`
`,e.jsx(n.li,{children:"travel agents"}),`
`,e.jsx(n.li,{children:"research agents"}),`
`]}),`
`,e.jsx(n.h2,{children:"15. Reinforcement Learning"}),`
`,e.jsx(n.p,{children:"Reinforcement learning improves models using rewards and penalties."}),`
`,e.jsx(n.p,{children:"Good outputs receive positive feedback."}),`
`,e.jsx(n.p,{children:"Bad outputs receive negative feedback."}),`
`,e.jsx(n.p,{children:"This helps models optimize behavior over time."}),`
`,e.jsx(n.p,{children:"A common version is:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`RLHF
`})}),`
`,e.jsx(n.p,{children:"which means:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`Reinforcement Learning from Human Feedback
`})}),`
`,e.jsx(t,{}),`
`,e.jsx(n.h2,{children:"16. Chain of Thought"}),`
`,e.jsx(n.p,{children:"Chain of thought prompting encourages models to reason step-by-step."}),`
`,e.jsx(n.p,{children:"Instead of giving immediate answers, the model breaks problems into smaller logical steps."}),`
`,e.jsx(n.p,{children:"This improves reasoning quality significantly."}),`
`,e.jsx(n.h2,{children:"17. Reasoning Models"}),`
`,e.jsx(n.p,{children:"Reasoning models are AI systems optimized for multi-step problem solving."}),`
`,e.jsx(n.p,{children:"These models:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"think longer"}),`
`,e.jsx(n.li,{children:"evaluate intermediate steps"}),`
`,e.jsx(n.li,{children:"solve harder problems"}),`
`]}),`
`,e.jsx(n.p,{children:"Examples include:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"DeepSeek R1"}),`
`,e.jsx(n.li,{children:"OpenAI o-series models"}),`
`]}),`
`,e.jsx(n.h2,{children:"18. Multimodal Models"}),`
`,e.jsx(n.p,{children:"Multimodal models can work with multiple input types."}),`
`,e.jsx(n.p,{children:"Not just text."}),`
`,e.jsx(n.p,{children:"They can process:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"images"}),`
`,e.jsx(n.li,{children:"audio"}),`
`,e.jsx(n.li,{children:"video"}),`
`,e.jsx(n.li,{children:"screenshots"}),`
`]}),`
`,e.jsx(n.p,{children:"Examples:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"GPT-4o"}),`
`,e.jsx(n.li,{children:"Gemini"}),`
`,e.jsx(n.li,{children:"Claude multimodal systems"}),`
`]}),`
`,e.jsx(n.h2,{children:"19. Small Language Models (SLMs)"}),`
`,e.jsx(n.p,{children:"Small Language Models are lightweight AI models with fewer parameters."}),`
`,e.jsx(n.p,{children:"They are:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"cheaper"}),`
`,e.jsx(n.li,{children:"faster"}),`
`,e.jsx(n.li,{children:"easier to run locally"}),`
`]}),`
`,e.jsx(n.p,{children:"Companies often use SLMs for:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"internal tools"}),`
`,e.jsx(n.li,{children:"customer support"}),`
`,e.jsx(n.li,{children:"specialized workflows"}),`
`]}),`
`,e.jsx(n.h2,{children:"20. Distillation and Quantization"}),`
`,e.jsx(n.h3,{children:"Distillation"}),`
`,e.jsx(n.p,{children:"Distillation transfers knowledge from a large model into a smaller model."}),`
`,e.jsx(n.p,{children:"The smaller model learns to imitate the larger one."}),`
`,e.jsx(n.p,{children:"This reduces infrastructure costs significantly."}),`
`,e.jsx(n.h3,{children:"Quantization"}),`
`,e.jsx(n.p,{children:"Quantization reduces model memory usage by compressing numerical precision."}),`
`,e.jsx(n.p,{children:"Example:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"32-bit weights → 8-bit weights"}),`
`]}),`
`,e.jsx(n.p,{children:"This makes models:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"faster"}),`
`,e.jsx(n.li,{children:"cheaper"}),`
`,e.jsx(n.li,{children:"easier to deploy"}),`
`]}),`
`,e.jsx(n.p,{children:"especially on local hardware."}),`
`,e.jsx(n.h2,{children:"Wrap Up"}),`
`,e.jsx(n.p,{children:"AI terminology can feel overwhelming because the industry evolves so quickly."}),`
`,e.jsx(n.p,{children:"But most modern AI systems are built from a combination of the same core ideas:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"transformers"}),`
`,e.jsx(n.li,{children:"vectors"}),`
`,e.jsx(n.li,{children:"attention"}),`
`,e.jsx(n.li,{children:"context"}),`
`,e.jsx(n.li,{children:"reasoning"}),`
`,e.jsx(n.li,{children:"retrieval"}),`
`,e.jsx(n.li,{children:"orchestration"}),`
`]}),`
`,e.jsx(n.p,{children:"Once you understand these terms, it becomes much easier to:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"build AI applications"}),`
`,e.jsx(n.li,{children:"understand AI tooling"}),`
`,e.jsx(n.li,{children:"evaluate model claims"}),`
`,e.jsx(n.li,{children:"follow industry trends"}),`
`]}),`
`,e.jsx(n.p,{children:"And honestly:"}),`
`,e.jsx(n.p,{children:"A lot of AI hype starts sounding much less unreal once you understand the underlying concepts."})]})}function Re(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(R,{...s})}):R(s)}function Oe(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const Ne=Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"}));function O(s){const n={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...s.components},{Cta:t}=n;return t||We("Cta"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"A lot of people think open models are bad at coding. They’re usually wrong."}),`
`,e.jsx(n.p,{children:"What’s actually bad most of the time is the coding agent harness."}),`
`,e.jsx(n.p,{children:"That distinction matters more than most developers realize."}),`
`,e.jsx(n.p,{children:"Because coding performance today is no longer just about:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"raw model intelligence"}),`
`,e.jsx(n.li,{children:"benchmark scores"}),`
`,e.jsx(n.li,{children:"parameter count"}),`
`]}),`
`,e.jsx(n.p,{children:"Increasingly, performance depends on:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"orchestration"}),`
`,e.jsx(n.li,{children:"tool execution"}),`
`,e.jsx(n.li,{children:"context handling"}),`
`,e.jsx(n.li,{children:"memory"}),`
`,e.jsx(n.li,{children:"retries"}),`
`,e.jsx(n.li,{children:"provider routing"}),`
`,e.jsx(n.li,{children:"caching"}),`
`,e.jsx(n.li,{children:"runtime design"}),`
`]}),`
`,e.jsx(n.p,{children:"That layer is called the harness."}),`
`,e.jsx(n.p,{children:"And honestly:"}),`
`,e.jsx(n.p,{children:"Most coding agents still treat it as an afterthought."}),`
`,e.jsx(n.h2,{children:"What Is a Coding Agent Harness?"}),`
`,e.jsx(n.p,{children:"A harness is the runtime system around the model."}),`
`,e.jsx(n.p,{children:"The model itself only generates tokens."}),`
`,e.jsx(n.p,{children:"The harness decides:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"which tools the model can access"}),`
`,e.jsx(n.li,{children:"how tool calls are validated"}),`
`,e.jsx(n.li,{children:"how memory is managed"}),`
`,e.jsx(n.li,{children:"how context windows are handled"}),`
`,e.jsx(n.li,{children:"how retries work"}),`
`,e.jsx(n.li,{children:"how providers are routed"}),`
`,e.jsx(n.li,{children:"how errors get repaired"}),`
`,e.jsx(n.li,{children:"how model switching works"}),`
`,e.jsx(n.li,{children:"how parallel execution behaves"}),`
`]}),`
`,e.jsx(n.p,{children:"In other words:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"The harness is the operating system for the agent."}),`
`]}),`
`,e.jsx(n.p,{children:"Two coding agents can use the exact same model and produce dramatically different results depending on how the harness is engineered."}),`
`,e.jsx(n.p,{children:"That’s why:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"the same model can feel “smart” in one coding agent"}),`
`,e.jsx(n.li,{children:"and broken in another"}),`
`]}),`
`,e.jsx(n.h2,{children:"Why Generic Coding Agents Struggle With Open Models"}),`
`,e.jsx(n.p,{children:"Most coding agents were designed around closed-model assumptions."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Stable APIs."}),`
`,e.jsx(n.li,{children:"Stable schemas."}),`
`,e.jsx(n.li,{children:"Stable caching."}),`
`,e.jsx(n.li,{children:"Stable tool behavior."}),`
`]}),`
`,e.jsx(n.p,{children:"Open-model ecosystems don’t behave like that."}),`
`,e.jsx(n.p,{children:"You have:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"multiple gateways"}),`
`,e.jsx(n.li,{children:"provider-specific quirks"}),`
`,e.jsx(n.li,{children:"inconsistent tool formatting"}),`
`,e.jsx(n.li,{children:"varying context windows"}),`
`,e.jsx(n.li,{children:"different reasoning formats"}),`
`,e.jsx(n.li,{children:"fragmented caching behavior"}),`
`]}),`
`,e.jsx(n.p,{children:"That variance breaks generic coding agents surprisingly fast."}),`
`,e.jsx(n.p,{children:"This is why many developers assume:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Open models are bad at coding.”"}),`
`]}),`
`,e.jsx(n.p,{children:"But increasingly:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"the harness simply wasn’t engineered properly for open models."}),`
`]}),`
`,e.jsx(n.p,{children:"Closed providers like OpenAI and Anthropic hide enormous amounts of runtime complexity:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"integrated caching"}),`
`,e.jsx(n.li,{children:"standardized APIs"}),`
`,e.jsx(n.li,{children:"stable model IDs"}),`
`,e.jsx(n.li,{children:"predictable tool behavior"}),`
`,e.jsx(n.li,{children:"optimized infrastructure"}),`
`]}),`
`,e.jsx(n.p,{children:"Open-model ecosystems expose all of that complexity directly."}),`
`,e.jsx(n.p,{children:"That means coding agents need to absorb:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"provider variance"}),`
`,e.jsx(n.li,{children:"routing differences"}),`
`,e.jsx(n.li,{children:"schema inconsistencies"}),`
`,e.jsx(n.li,{children:"cache fragmentation"}),`
`,e.jsx(n.li,{children:"gateway quirks"}),`
`,e.jsx(n.li,{children:"context variability"}),`
`]}),`
`,e.jsx(n.p,{children:"If the harness cannot absorb that variance cleanly, the model appears worse than it actually is."}),`
`,e.jsx(n.h2,{children:"The Biggest Open-Model Problem Is Runtime Variance"}),`
`,e.jsx(n.p,{children:"One of the biggest lessons in building coding agents is that almost every runtime assumption eventually breaks."}),`
`,e.jsx(n.p,{children:"At first, a coding agent might work perfectly with something simple like:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`const contextLimit = 200_000
`})}),`
`,e.jsx(n.p,{children:"Easy."}),`
`,e.jsx(n.p,{children:"Until users start switching between:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"1M-token models"}),`
`,e.jsx(n.li,{children:"128k-token models"}),`
`,e.jsx(n.li,{children:"multiple providers"}),`
`,e.jsx(n.li,{children:"different gateways"}),`
`]}),`
`,e.jsx(n.p,{children:"Suddenly context windows stop being constants. They become runtime variables."}),`
`,e.jsx(n.p,{children:"And once that happens:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"auto-compaction breaks"}),`
`,e.jsx(n.li,{children:"token gauges become inaccurate"}),`
`,e.jsx(n.li,{children:"overflow guards fail"}),`
`,e.jsx(n.li,{children:"summaries compact too early"}),`
`,e.jsx(n.li,{children:"retries become unreliable"}),`
`]}),`
`,e.jsx(n.p,{children:"The challenge stops being:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“How do we make the model smarter?”"}),`
`]}),`
`,e.jsx(n.p,{children:"And becomes:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“How do we make the runtime adaptive?”"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s harness engineering."}),`
`,e.jsx(n.h2,{children:"Why Mid-Conversation Model Switching Is Hard"}),`
`,e.jsx(n.p,{children:"Modern coding agents increasingly allow users to switch models mid-session."}),`
`,e.jsx(n.p,{children:"That sounds simple."}),`
`,e.jsx(n.p,{children:"It isn’t."}),`
`,e.jsx(n.p,{children:"Imagine this scenario:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"User is at 600k tokens"}),`
`,e.jsx(n.li,{children:"Running a 1M context model"}),`
`,e.jsx(n.li,{children:"Switches to a 200k model"}),`
`]}),`
`,e.jsx(n.p,{children:"You can’t just update the UI and continue."}),`
`,e.jsx(n.p,{children:"The next request would immediately fail."}),`
`,e.jsx(n.p,{children:"The runtime has to:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"recompute limits"}),`
`,e.jsx(n.li,{children:"recalculate token budgets"}),`
`,e.jsx(n.li,{children:"compact conversations safely"}),`
`,e.jsx(n.li,{children:"preserve important context"}),`
`,e.jsx(n.li,{children:"leave room for future output"}),`
`,e.jsx(n.li,{children:"avoid destroying conversational continuity"}),`
`]}),`
`,e.jsx(n.p,{children:"This is runtime orchestration."}),`
`,e.jsx(n.p,{children:"The model itself has nothing to do with this problem."}),`
`,e.jsx(n.h2,{children:"Why Open Models Sometimes Feel Slow"}),`
`,e.jsx(n.p,{children:"Another common misconception:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Open models are slower.”"}),`
`]}),`
`,e.jsx(n.p,{children:"Not necessarily."}),`
`,e.jsx(n.p,{children:"A lot of open-model latency comes from cache behavior."}),`
`,e.jsx(n.p,{children:"Coding agents repeatedly send:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"the same system prompt"}),`
`,e.jsx(n.li,{children:"the same tool definitions"}),`
`,e.jsx(n.li,{children:"append-only conversations"}),`
`]}),`
`,e.jsx(n.p,{children:"That should be fast."}),`
`,e.jsx(n.p,{children:"But many open-model inference systems distribute requests across different GPU nodes."}),`
`,e.jsx(n.p,{children:"When requests land on different nodes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"prefix caches disappear"}),`
`,e.jsx(n.li,{children:"prompts re-prefill from scratch"}),`
`,e.jsx(n.li,{children:"latency spikes dramatically"}),`
`]}),`
`,e.jsx(n.p,{children:"The model didn’t suddenly become slower."}),`
`,e.jsx(n.p,{children:"The runtime simply lost cache locality."}),`
`,e.jsx(n.p,{children:"Closed providers often hide this problem internally through:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"infrastructure-level caching"}),`
`,e.jsx(n.li,{children:"stable routing"}),`
`,e.jsx(n.li,{children:"integrated orchestration"}),`
`]}),`
`,e.jsx(n.p,{children:"Open-model systems expose it directly."}),`
`,e.jsx(n.h2,{children:"Tool Calling Is Mostly a Contract Problem"}),`
`,e.jsx(n.p,{children:"Another thing many developers misunderstand:"}),`
`,e.jsx(n.p,{children:"Most tool-calling failures are not intelligence failures."}),`
`,e.jsx(n.p,{children:"They’re contract mismatches."}),`
`,e.jsx(n.p,{children:"Across models like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"DeepSeek"}),`
`,e.jsx(n.li,{children:"Qwen"}),`
`,e.jsx(n.li,{children:"GLM"}),`
`,e.jsx(n.li,{children:"Kimi"}),`
`]}),`
`,e.jsx(n.p,{children:"the same problems repeat constantly:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["passing ",e.jsx(n.code,{children:"null"})," instead of omitting fields"]}),`
`,e.jsx(n.li,{children:"emitting arrays as JSON strings"}),`
`,e.jsx(n.li,{children:"wrapping values incorrectly"}),`
`,e.jsx(n.li,{children:"mismatching expected containers"}),`
`]}),`
`,e.jsx(n.p,{children:"These failures are usually deterministic."}),`
`,e.jsx(n.p,{children:"Not random hallucinations."}),`
`,e.jsx(n.p,{children:"The fix often isn’t:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Use a smarter model.”"}),`
`]}),`
`,e.jsx(n.p,{children:"It’s:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Build a better runtime contract layer.”"}),`
`]}),`
`,e.jsx(n.p,{children:"That means:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"schema-aware retries"}),`
`,e.jsx(n.li,{children:"automatic repair systems"}),`
`,e.jsx(n.li,{children:"validator-guided correction"}),`
`,e.jsx(n.li,{children:"relational defaults"}),`
`,e.jsx(n.li,{children:"transparent recovery feedback"}),`
`]}),`
`,e.jsx(n.p,{children:"The harness becomes responsible for mediating between:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"model behavior"}),`
`,e.jsx(n.li,{children:"tool expectations"}),`
`]}),`
`,e.jsx(n.p,{children:"And that layer dramatically changes real-world coding quality."}),`
`,e.jsx(n.h2,{children:"The Biggest Open-Model Problem Is Identity"}),`
`,e.jsx(n.p,{children:"Another surprisingly difficult problem:"}),`
`,e.jsx(n.p,{children:"Model identity."}),`
`,e.jsx(n.p,{children:"Different providers expose the same model using completely different names."}),`
`,e.jsx(n.p,{children:"For example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`moonshotai/Kimi-K2-Instruct
moonshot/kimi-k2-6
@moonshot/kimi-k2-6
`})}),`
`,e.jsx(n.p,{children:"All technically the same model."}),`
`,e.jsx(n.p,{children:"But different providers require different formats."}),`
`,e.jsx(n.p,{children:"If the runtime treats model identity as raw string equality:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"caching breaks"}),`
`,e.jsx(n.li,{children:"telemetry fragments"}),`
`,e.jsx(n.li,{children:"fallbacks fail"}),`
`,e.jsx(n.li,{children:"evals become inaccurate"}),`
`,e.jsx(n.li,{children:"routing becomes inconsistent"}),`
`]}),`
`,e.jsx(n.p,{children:"The solution is canonicalization."}),`
`,e.jsx(n.p,{children:"Internally, the runtime should treat:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-text",children:`kimi-k2-6
`})}),`
`,e.jsx(n.p,{children:"as the canonical identity everywhere."}),`
`,e.jsx(n.p,{children:"Provider-specific translation only happens at the final SDK boundary."}),`
`,e.jsx(n.p,{children:"That single abstraction fixes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"routing consistency"}),`
`,e.jsx(n.li,{children:"cache stability"}),`
`,e.jsx(n.li,{children:"fallback behavior"}),`
`,e.jsx(n.li,{children:"evaluation accuracy"}),`
`,e.jsx(n.li,{children:"telemetry correctness"}),`
`]}),`
`,e.jsx(n.p,{children:"Small runtime abstractions become extremely load-bearing in coding agents."}),`
`,e.jsx(n.h2,{children:"How Command Code Approaches Harness Engineering"}),`
`,e.jsx(n.p,{children:"This is where harness engineering becomes practical instead of theoretical."}),`
`,e.jsx(n.p,{children:"Most coding agents were originally optimized around:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Claude"}),`
`,e.jsx(n.li,{children:"GPT"}),`
`,e.jsx(n.li,{children:"tightly controlled APIs"}),`
`,e.jsx(n.li,{children:"stable tool contracts"}),`
`]}),`
`,e.jsx(n.p,{children:"Open models introduce a very different environment:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"inconsistent provider formats"}),`
`,e.jsx(n.li,{children:"fragmented caching behavior"}),`
`,e.jsx(n.li,{children:"varying context windows"}),`
`,e.jsx(n.li,{children:"schema mismatches"}),`
`,e.jsx(n.li,{children:"provider-specific quirks"}),`
`]}),`
`,e.jsx(n.p,{children:"Generic coding agents often expose that complexity directly to users."}),`
`,e.jsx(n.p,{children:"Command Code was designed specifically to absorb that variance at the harness layer instead."}),`
`,e.jsx(n.p,{children:"That includes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"canonical model identity handling"}),`
`,e.jsx(n.li,{children:"provider-aware routing"}),`
`,e.jsx(n.li,{children:"aggressive context management"}),`
`,e.jsx(n.li,{children:"automatic tool-input repair"}),`
`,e.jsx(n.li,{children:"cache-aware session routing"}),`
`,e.jsx(n.li,{children:"multi-provider fallback orchestration"}),`
`,e.jsx(n.li,{children:"runtime compaction systems"}),`
`,e.jsx(n.li,{children:"capability negotiation across gateways"}),`
`]}),`
`,e.jsx(n.p,{children:"The goal is simple:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Make open models feel production-ready."}),`
`]}),`
`,e.jsx(n.p,{children:"Because increasingly, open-model performance is less about the weights themselves and more about whether the orchestration layer understands how to run them properly."}),`
`,e.jsx(n.p,{children:"That’s why the same open model can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"fail in one coding agent"}),`
`,e.jsx(n.li,{children:"and perform near frontier closed models in another"}),`
`]}),`
`,e.jsx(n.p,{children:"The harness determines how much of the model’s actual capability survives runtime."}),`
`,e.jsx(t,{}),`
`,e.jsx(n.h2,{children:"The Harness Is Becoming More Important Than the Model"}),`
`,e.jsx(n.p,{children:"This is the shift most people haven’t fully realized yet."}),`
`,e.jsx(n.p,{children:"The biggest differentiator in coding agents may no longer be:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"raw intelligence"}),`
`]}),`
`,e.jsx(n.p,{children:"but:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"runtime architecture"}),`
`]}),`
`,e.jsx(n.p,{children:"The harness determines:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"how much context survives"}),`
`,e.jsx(n.li,{children:"how fast tools execute"}),`
`,e.jsx(n.li,{children:"how reliable retries become"}),`
`,e.jsx(n.li,{children:"how providers fallback"}),`
`,e.jsx(n.li,{children:"how models recover from mistakes"}),`
`,e.jsx(n.li,{children:"how orchestration behaves across long sessions"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s why the same model can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"fail completely in one coding agent"}),`
`,e.jsx(n.li,{children:"outperform frontier closed models in another"}),`
`]}),`
`,e.jsx(n.p,{children:"Increasingly:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"orchestration quality becomes model quality."}),`
`]}),`
`,e.jsx(n.h2,{children:"Why Harness Engineering Matters"}),`
`,e.jsx(n.p,{children:"Harness engineering is becoming infrastructure engineering for AI systems."}),`
`,e.jsx(n.p,{children:"As coding agents evolve, the runtime matters just as much as the model itself."}),`
`,e.jsx(n.p,{children:"The future winners probably won’t just be:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"companies with the smartest models"}),`
`]}),`
`,e.jsx(n.p,{children:"But:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"companies with the best orchestration layers"}),`
`]}),`
`,e.jsx(n.p,{children:"Because once intelligence becomes cheap and abundant:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"coordination becomes the moat."}),`
`]}),`
`,e.jsx(n.h2,{children:"Final Thought"}),`
`,e.jsx(n.p,{children:"A lot of AI discourse still treats coding performance like a benchmark problem."}),`
`,e.jsx(n.p,{children:"But real-world coding agents are runtime systems."}),`
`,e.jsx(n.p,{children:"And runtime systems fail in subtle ways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"cache invalidation"}),`
`,e.jsx(n.li,{children:"provider mismatches"}),`
`,e.jsx(n.li,{children:"context compaction"}),`
`,e.jsx(n.li,{children:"schema drift"}),`
`,e.jsx(n.li,{children:"retry logic"}),`
`,e.jsx(n.li,{children:"tool orchestration"}),`
`,e.jsx(n.li,{children:"concurrency bugs"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s harness engineering."}),`
`,e.jsx(n.p,{children:"And increasingly:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Open models aren’t losing because they’re weak."}),`
`]}),`
`,e.jsx(n.p,{children:"They’re losing because most coding agents were never engineered properly for them in the first place."}),`
`,e.jsx(n.h2,{children:"Try Open Models in Command Code"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Sign up for ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),". Install it, run ",e.jsx(n.code,{children:"cmd"}),", write some code using the open models."]})]})}function Ee(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(O,{...s})}):O(s)}function We(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const De=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"}));function N(s){const n={a:"a",blockquote:"blockquote",code:"code",em:"em",h2:"h2",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s.components},{Cta:t}=n;return t||Be("Cta"),e.jsxs(e.Fragment,{children:[e.jsxs(n.p,{children:["Moonshot AI dropped ",e.jsx(n.strong,{children:"Kimi K2.5"})," on January 27, 2026, and it landed quietly until developers started running it and realized what they had. This isn't a ChatGPT wrapper or another fine-tune. It's a genuinely new architecture for a genuinely new kind of coding agent. Here's what you can actually ",e.jsx(n.em,{children:"do"})," with it."]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"1 trillion parameters. 32B active. Open weights. And it might be the most interesting coding model released in 2026."}),`
`]}),`
`,e.jsx(n.h2,{children:"Sketch → Working Frontend, No Spec Required"}),`
`,e.jsx(n.p,{children:"Take a screenshot of a UI you like. Drop it into K2.5. Get back production-ready HTML, CSS, and JavaScript that looks like the design."}),`
`,e.jsxs(n.p,{children:["Moonshot demoed it by feeding a screenshot of Matisse's ",e.jsx(n.em,{children:"La Danse"})," painting into Kimi Code and having the model produce a complete animated webpage inspired by it. Visual debugging included: the model ",e.jsx(n.em,{children:"looks"})," at its own output, spots what's off, and iterates autonomously."]}),`
`,e.jsx(n.p,{children:'This "visual coding" shortcut is particularly useful for:'}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Cloning a competitor's UI to prototype against"}),`
`,e.jsx(n.li,{children:"Turning Figma screenshots into starter components"}),`
`,e.jsx(n.li,{children:"Debugging layout bugs by showing the model what broke, not describing it"}),`
`]}),`
`,e.jsx(t,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Automate Document-Heavy Workflows Cheaply"}),`
`,e.jsx(n.p,{children:"K2.5 has a 256K token context window. That's roughly 384 pages of text in a single request. The model scores particularly well on OCR and document understanding benchmarks — 14.4% ahead of GPT-5.2 on OCR tasks — which translates to fewer corrections when you're processing contracts, research papers, or technical specs."}),`
`,e.jsx(n.p,{children:"At $0.60 per million input tokens, running K2.5 against hundreds of documents per day is actually affordable. Compare that to Claude Sonnet 4.6, which runs roughly 5x the price, and the math starts making sense for high-volume pipelines like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Legal document extraction"}),`
`,e.jsx(n.li,{children:"Codebase ingestion for large refactors"}),`
`,e.jsx(n.li,{children:"Long research report Q&A"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Build Agents That Get Way Better With Tools"}),`
`,e.jsxs(n.p,{children:["Most models improve modestly when you give them tools. K2.5 doesn't. On the Humanity's Last Exam benchmark, giving K2.5 access to web search and a code interpreter lifted its score by ",e.jsx(n.strong,{children:"+20.1 percentage points"})," — compared to +11.0 for GPT-5.2 and +12.4 for Claude. It was specifically trained to use tools aggressively, not as a fallback."]}),`
`,e.jsxs(n.p,{children:["This means if you're building an agent that can search the web, run code, or call APIs, you get substantially more out of K2.5 than benchmarks that measure raw model intelligence suggest. The model is optimized for ",e.jsx(n.em,{children:"augmented"})," intelligence."]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Self-Host It (Seriously)"}),`
`,e.jsx(n.p,{children:"K2.5 is open weights under a Modified MIT License. You can download it from Hugging Face, run it on your own infrastructure, and never send a token to a third-party API. For teams that handle sensitive codebases, HIPAA data, or just have strong opinions about data sovereignty — this matters."}),`
`,e.jsx(n.p,{children:"The recommended inference engines are vLLM and SGLang. For deployment, the minimum transformers version is 4.57.1. If you don't want to manage infrastructure, it's also available on 17 API providers including Cloudflare Workers AI, which already has custom kernels built for it."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"What It's Not Great At"}),`
`,e.jsxs(n.p,{children:["No point pretending otherwise. K2.5 is ",e.jsx(n.strong,{children:"slow"})," — 37.7 tokens/second puts it near the bottom of its peer group. The latency to first token is also on the higher end. If you need real-time responsiveness (like a co-pilot that autocompletes as you type), this isn't it. And for complex multi-step reasoning chains in English with lots of constraints, Claude Sonnet still handles edge cases more reliably."]}),`
`,e.jsx(n.p,{children:"The verbosity is also real — it generated 89M output tokens to complete the Intelligence Index evaluations, versus a peer average of 15M. You pay for that in time and cost."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:"If you're spending serious money on a proprietary model for document processing, frontend generation, or agentic code tasks, Kimi K2.5 is worth your time to benchmark against your actual workload. You might be surprised how much you can cut."}),`
`,e.jsx(n.h2,{children:"Try It in Command Code"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm i -g command-code
`})}),`
`,e.jsxs(n.p,{children:["Sign up for ",e.jsx(n.a,{href:"https://commandcode.ai/signup",children:"Command Code"}),". Install it, run ",e.jsx(n.code,{children:"cmd"}),", write some code using Kimi K2.5."]})]})}function qe(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(N,{...s})}):N(s)}function Be(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const Fe=Object.freeze(Object.defineProperty({__proto__:null,default:qe},Symbol.toStringTag,{value:"Module"}));function E(s){const n={a:"a",blockquote:"blockquote",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",ul:"ul",...s.components},{Cta:t}=n;return t||Ue("Cta"),e.jsxs(e.Fragment,{children:[e.jsx(n.p,{children:"For years, the SaaS business model looked untouchable. Build software once. Charge per seat forever. Lock customers into subscriptions. Scale to massive margins."}),`
`,e.jsx(n.p,{children:"That model created some of the largest software companies in history:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Adobe"}),`
`,e.jsx(n.li,{children:"Salesforce"}),`
`,e.jsx(n.li,{children:"ServiceNow"}),`
`,e.jsx(n.li,{children:"Shopify"}),`
`]}),`
`,e.jsx(n.p,{children:"But AI is starting to challenge the core assumption behind SaaS itself:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"What happens when software no longer needs a human seat?"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s the shift happening right now."}),`
`,e.jsx(n.p,{children:"And open models are accelerating it faster than most people expected."}),`
`,e.jsx(n.h1,{children:"The Real Threat to SaaS Isn’t AI Chat"}),`
`,e.jsx(n.h2,{children:"It’s Autonomous Software Execution"}),`
`,e.jsx(n.p,{children:"Most people still think AI is mainly about chat interfaces."}),`
`,e.jsx(n.p,{children:"But the real disruption comes from agents."}),`
`,e.jsx(n.p,{children:"AI systems are no longer just generating text. They’re increasingly capable of:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Writing code"}),`
`,e.jsx(n.li,{children:"Running workflows"}),`
`,e.jsx(n.li,{children:"Managing tasks"}),`
`,e.jsx(n.li,{children:"Reviewing systems"}),`
`,e.jsx(n.li,{children:"Coordinating tools"}),`
`,e.jsx(n.li,{children:"Automating operations"}),`
`]}),`
`,e.jsx(n.p,{children:"That changes the economics of software completely."}),`
`,e.jsx(n.p,{children:"Traditional SaaS pricing depends on human usage:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Per-seat pricing"}),`
`,e.jsx(n.li,{children:"Per-user subscriptions"}),`
`,e.jsx(n.li,{children:"Workflow ownership"}),`
`,e.jsx(n.li,{children:"Vendor lock-in"}),`
`]}),`
`,e.jsx(n.p,{children:"But autonomous agents reduce the need for humans interacting directly with software."}),`
`,e.jsx(n.p,{children:"And if AI agents replace the workflows humans used to perform manually, companies don’t need more software seats."}),`
`,e.jsx(n.p,{children:"They need fewer."}),`
`,e.jsx(n.p,{children:"Potentially far fewer."}),`
`,e.jsx(n.h2,{children:"Why Open Models Matter More Than Closed Models"}),`
`,e.jsx(n.p,{children:"Closed frontier models still dominate headlines."}),`
`,e.jsx(n.p,{children:"Models from:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"OpenAI"}),`
`,e.jsx(n.li,{children:"Anthropic"}),`
`,e.jsx(n.li,{children:"Google"}),`
`]}),`
`,e.jsx(n.p,{children:"continue pushing reasoning and coding capabilities forward rapidly."}),`
`,e.jsx(n.p,{children:"But the bigger long-term shift may actually come from open models."}),`
`,e.jsx(n.p,{children:"Because open models attack one of SaaS’ biggest advantages directly:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Vendor dependency."}),`
`]}),`
`,e.jsx(n.p,{children:"If companies can self-host highly capable AI systems internally, they no longer need dozens of specialized SaaS tools."}),`
`,e.jsx(n.p,{children:"Instead of renting software forever, they can increasingly generate, customize, and orchestrate workflows themselves."}),`
`,e.jsx(n.p,{children:"That changes the economics dramatically."}),`
`,e.jsx(n.h2,{children:"Open Models Are Catching Up Fast"}),`
`,e.jsx(n.p,{children:"One of the biggest assumptions in AI last year was:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Closed models would stay permanently ahead."}),`
`]}),`
`,e.jsx(n.p,{children:"That gap is shrinking quickly."}),`
`,e.jsx(n.p,{children:"Recent open-weight releases are becoming competitive with frontier closed systems in coding, reasoning, and agentic workflows."}),`
`,e.jsx(n.p,{children:e.jsx(n.img,{src:"/guides/open-models.jpeg",alt:"Open Models"})}),`
`,e.jsx(n.p,{children:"Models like:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Alibaba’s Qwen 3 Coder Next"}),`
`,e.jsx(n.li,{children:"Z.ai’s GLM-5"}),`
`,e.jsx(n.li,{children:"Minimax M2.5"}),`
`]}),`
`,e.jsx(n.p,{children:"are increasingly capable of handling:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Long-horizon reasoning"}),`
`,e.jsx(n.li,{children:"Systems engineering"}),`
`,e.jsx(n.li,{children:"Multi-step agentic tasks"}),`
`,e.jsx(n.li,{children:"Autonomous coding workflows"}),`
`]}),`
`,e.jsx(n.p,{children:"And importantly:"}),`
`,e.jsx(n.p,{children:"They can often run behind private infrastructure."}),`
`,e.jsx(n.p,{children:"That matters enormously for enterprises."}),`
`,e.jsx(n.p,{children:"Because it means companies can deploy their own “developer brain” internally instead of paying recurring SaaS costs across multiple vendors."}),`
`,e.jsx(n.h2,{children:"SaaS Depends on Seat-Based Pricing"}),`
`,e.jsx(n.h3,{children:"AI Agents Break That Model"}),`
`,e.jsx(n.p,{children:"Traditional SaaS economics are built around humans interacting with interfaces."}),`
`,e.jsx(n.p,{children:"The more employees using software, the more seats get sold."}),`
`,e.jsx(n.p,{children:"But AI agents change software consumption entirely."}),`
`,e.jsx(n.p,{children:"An autonomous coding agent doesn’t need:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"A dashboard"}),`
`,e.jsx(n.li,{children:"A CRM UI"}),`
`,e.jsx(n.li,{children:"A design interface"}),`
`,e.jsx(n.li,{children:"A ticketing workflow"}),`
`]}),`
`,e.jsx(n.p,{children:"It interacts directly with APIs, repositories, tools, and infrastructure."}),`
`,e.jsx(n.p,{children:"That means companies may no longer pay for:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"10 developers using tools manually"}),`
`,e.jsx(n.li,{children:"20 analysts updating dashboards"}),`
`,e.jsx(n.li,{children:"Large operational teams moving information between systems"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead, they may orchestrate workflows through a smaller number of intelligent agents."}),`
`,e.jsx(n.p,{children:"This is the part investors are starting to notice."}),`
`,e.jsx(n.p,{children:"When intelligence becomes abundant, software stops charging per human."}),`
`,e.jsx(n.p,{children:"And once seat-based pricing weakens, SaaS margins come under pressure."}),`
`,e.jsx(n.h2,{children:"Open Models Reduce Vendor Lock-In"}),`
`,e.jsx(n.p,{children:"This is where open models become especially disruptive."}),`
`,e.jsx(n.p,{children:"Historically, SaaS companies relied heavily on lock-in:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Proprietary workflows"}),`
`,e.jsx(n.li,{children:"Closed ecosystems"}),`
`,e.jsx(n.li,{children:"Expensive migrations"}),`
`,e.jsx(n.li,{children:"Specialized tooling"}),`
`]}),`
`,e.jsx(n.p,{children:"But open-weight AI models reduce switching costs significantly."}),`
`,e.jsx(n.p,{children:"Why rent multiple specialized AI-powered tools when one capable open model can increasingly replicate those workflows internally?"}),`
`,e.jsx(n.p,{children:"A self-hosted coding model can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Generate internal tools"}),`
`,e.jsx(n.li,{children:"Rebuild workflows"}),`
`,e.jsx(n.li,{children:"Automate repetitive operations"}),`
`,e.jsx(n.li,{children:"Customize systems dynamically"}),`
`]}),`
`,e.jsx(n.p,{children:"That makes the traditional SaaS moat much weaker."}),`
`,e.jsx(n.p,{children:"Especially when open models keep getting cheaper."}),`
`,e.jsx(n.h2,{children:"Cheap Intelligence Changes Everything"}),`
`,e.jsx(n.p,{children:"Another major shift is pricing."}),`
`,e.jsx(n.p,{children:"Top-tier reasoning used to require expensive enterprise subscriptions and large compute budgets."}),`
`,e.jsx(n.p,{children:"Now smaller open models are approaching frontier-level capabilities at dramatically lower cost."}),`
`,e.jsx(n.p,{children:"That changes accessibility completely."}),`
`,e.jsx(n.p,{children:"Instead of needing:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Large enterprise contracts"}),`
`,e.jsx(n.li,{children:"Premium AI subscriptions"}),`
`,e.jsx(n.li,{children:"Heavy SaaS stacks"}),`
`]}),`
`,e.jsx(n.p,{children:"developers and companies can increasingly run advanced AI locally or through inexpensive infrastructure."}),`
`,e.jsx(n.p,{children:"Intelligence becomes portable."}),`
`,e.jsx(n.p,{children:"And portable intelligence is dangerous for centralized SaaS platforms."}),`
`,e.jsx(n.h2,{children:"The Real Battle Isn’t Models"}),`
`,e.jsx(n.h3,{children:"It’s AI Orchestration and the Harness"}),`
`,e.jsx(n.p,{children:"This is the part many people still underestimate."}),`
`,e.jsx(n.p,{children:"The long-term competition in AI may not be:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Which company has the smartest model?"}),`
`]}),`
`,e.jsx(n.p,{children:"Instead, it’s increasingly becoming:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Which platform can orchestrate autonomous work best?"}),`
`]}),`
`,e.jsx(n.p,{children:"Because model capability alone is no longer enough."}),`
`,e.jsx(n.p,{children:"The orchestration layer, the harness, is becoming the differentiator."}),`
`,e.jsx(n.p,{children:"That’s especially visible in coding workflows."}),`
`,e.jsx(n.p,{children:"A common criticism of open models is:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Open models can’t tool-call.”"}),`
`]}),`
`,e.jsx(n.p,{children:"But that’s increasingly false."}),`
`,e.jsx(n.p,{children:"They can."}),`
`,e.jsx(n.p,{children:"Most coding agents simply weren’t built to orchestrate them properly."}),`
`,e.jsx(n.p,{children:"The real limitation is often the harness itself:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Poor context management"}),`
`,e.jsx(n.li,{children:"Weak tool orchestration"}),`
`,e.jsx(n.li,{children:"Bad parallel execution"}),`
`,e.jsx(n.li,{children:"Inefficient memory handling"}),`
`,e.jsx(n.li,{children:"Slow feedback loops"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s why open models frequently underperform inside generic coding agents while performing dramatically better inside systems designed specifically for agentic orchestration."}),`
`,e.jsxs(n.p,{children:["This is where platforms like ",e.jsx(n.a,{href:"https://commandcode.ai/",children:"Command Code"})," become important."]}),`
`,e.jsx(n.p,{children:"Inside Command Code’s coding harness, open models perform close to — and sometimes better than — frontier closed models for real-world development workflows."}),`
`,e.jsx(n.p,{children:"Because the system is optimized around:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Tool usage"}),`
`,e.jsx(n.li,{children:"Agent coordination"}),`
`,e.jsx(n.li,{children:"Context handling"}),`
`,e.jsx(n.li,{children:"Parallel execution"}),`
`,e.jsx(n.li,{children:"Autonomous workflows"}),`
`]}),`
`,e.jsx(n.p,{children:"That changes the equation completely."}),`
`,e.jsx(n.p,{children:"The battle stops being:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Open vs closed.”"}),`
`]}),`
`,e.jsx(n.p,{children:"And becomes:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Who built the best orchestration layer?”"}),`
`]}),`
`,e.jsx(t,{}),`
`,e.jsx(n.p,{children:"Similarly, world-model systems like those being explored by Waymo demonstrate how AI can simulate environments, predict outcomes, and make operational decisions autonomously."}),`
`,e.jsx(n.p,{children:"Once those capabilities extend into business operations, many traditional SaaS dashboards begin looking less valuable."}),`
`,e.jsx(n.p,{children:"Because instead of visualizing data for humans to interpret:"}),`
`,e.jsx(n.p,{children:"AI systems increasingly interpret and act on the data directly."}),`
`,e.jsx(n.p,{children:"And as orchestration or harness improves, the gap between open and closed models continues shrinking faster than most SaaS companies expected."}),`
`,e.jsx(n.h2,{children:"What This Means for Developers"}),`
`,e.jsx(n.p,{children:"This doesn’t mean software disappears."}),`
`,e.jsx(n.p,{children:"And it doesn’t mean developers become irrelevant."}),`
`,e.jsx(n.p,{children:"But it probably does mean the SaaS landscape changes dramatically."}),`
`,e.jsx(n.p,{children:"The future likely shifts from:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Static software products"}),`
`,e.jsx(n.li,{children:"Human-operated interfaces"}),`
`,e.jsx(n.li,{children:"Seat-based subscriptions"}),`
`]}),`
`,e.jsx(n.p,{children:"toward:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"AI-native workflows"}),`
`,e.jsx(n.li,{children:"Autonomous orchestration"}),`
`,e.jsx(n.li,{children:"Self-hosted intelligence"}),`
`,e.jsx(n.li,{children:"Agent-driven operations"}),`
`]}),`
`,e.jsx(n.p,{children:"The developers who adapt fastest will likely focus less on building isolated CRUD apps and more on:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"AI orchestration"}),`
`,e.jsx(n.li,{children:"Agent workflows"}),`
`,e.jsx(n.li,{children:"Tool integration"}),`
`,e.jsx(n.li,{children:"Infrastructure automation"}),`
`,e.jsx(n.li,{children:"Human-AI collaboration systems"}),`
`]}),`
`,e.jsx(n.p,{children:"Because the opportunity isn’t disappearing."}),`
`,e.jsx(n.p,{children:"It’s shifting layers."}),`
`,e.jsx(n.p,{children:"AI increasingly monetizes outcomes instead."}),`
`,e.jsx(n.p,{children:"That’s a very different business model."})]})}function ze(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(E,{...s})}):E(s)}function Ue(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const Ye=Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"}));function W(s){const n={blockquote:"blockquote",br:"br",em:"em",h2:"h2",h3:"h3",li:"li",p:"p",ul:"ul",...s.components},{Cta:t}=n;return t||He("Cta"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Open Weights vs Open Source Models"}),`
`,e.jsx(n.h3,{children:"Why the Difference Matters More Than Most People Think"}),`
`,e.jsx(n.p,{children:"The AI industry keeps calling models “open.”"}),`
`,e.jsx(n.p,{children:"But there’s a big difference between:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Open-source models"}),`
`,e.jsx(n.li,{children:"Open-weight models"}),`
`]}),`
`,e.jsx(n.p,{children:"And the two are not the same thing."}),`
`,e.jsx(n.p,{children:"If you’re building AI products, hosting models locally, or choosing infrastructure for your company, understanding the difference matters a lot."}),`
`,e.jsx(n.p,{children:"Because “downloadable” does not always mean “fully open.”"}),`
`,e.jsx(n.h2,{children:"What Is an Open-Source Model?"}),`
`,e.jsx(n.p,{children:"A true open-source AI model gives you:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"The model weights"}),`
`,e.jsx(n.li,{children:"The source code"}),`
`,e.jsx(n.li,{children:"Training pipelines"}),`
`,e.jsx(n.li,{children:"Configuration files"}),`
`,e.jsx(n.li,{children:"In many cases, datasets or reproducible data recipes"}),`
`,e.jsx(n.li,{children:"A permissive license like MIT or Apache 2.0"}),`
`]}),`
`,e.jsx(n.p,{children:"That means developers and researchers can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Inspect the full system"}),`
`,e.jsx(n.li,{children:"Modify it"}),`
`,e.jsx(n.li,{children:"Reproduce training"}),`
`,e.jsx(n.li,{children:"Fine-tune freely"}),`
`,e.jsx(n.li,{children:"Use it commercially without major restrictions"}),`
`]}),`
`,e.jsx(n.p,{children:"In simple terms:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Open source means the full recipe is available."}),`
`]}),`
`,e.jsx(n.h2,{children:"What Is an Open-Weight Model?"}),`
`,e.jsx(n.p,{children:"Open-weight models release the trained parameters (weights), but not necessarily everything else."}),`
`,e.jsx(n.p,{children:"Usually you get:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Downloadable model weights"}),`
`,e.jsx(n.li,{children:"Inference support"}),`
`,e.jsx(n.li,{children:"Fine-tuning capability"}),`
`]}),`
`,e.jsxs(n.p,{children:["But you often ",e.jsx(n.em,{children:"don’t"})," get:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Full training datasets"}),`
`,e.jsx(n.li,{children:"Data preprocessing pipelines"}),`
`,e.jsx(n.li,{children:"Training infrastructure"}),`
`,e.jsx(n.li,{children:"Complete reproducibility"}),`
`,e.jsx(n.li,{children:"Fully permissive licensing"}),`
`]}),`
`,e.jsx(n.p,{children:"That means you can run the model."}),`
`,e.jsx(n.p,{children:"But you may not fully understand or recreate how it was built."}),`
`,e.jsx(n.p,{children:"In simple terms:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Open weights means you can use the cake, but not always the recipe."}),`
`]}),`
`,e.jsx(n.h2,{children:"Why This Difference Matters"}),`
`,e.jsx(n.p,{children:"At first glance, both models feel “open.”"}),`
`,e.jsx(n.p,{children:"You can often download both locally."}),`
`,e.jsx(n.p,{children:"But the differences become important when you care about:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Commercial usage"}),`
`,e.jsx(n.li,{children:"Licensing restrictions"}),`
`,e.jsx(n.li,{children:"Fine-tuning freedom"}),`
`,e.jsx(n.li,{children:"Research reproducibility"}),`
`,e.jsx(n.li,{children:"Vendor lock-in"}),`
`,e.jsx(n.li,{children:"Distillation rights"}),`
`]}),`
`,e.jsx(n.p,{children:"This is where many companies get confused."}),`
`,e.jsx(n.p,{children:"A model may appear open while still limiting:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"commercial scale"}),`
`,e.jsx(n.li,{children:"redistribution"}),`
`,e.jsx(n.li,{children:"competitive training"}),`
`,e.jsx(n.li,{children:"enterprise deployment"}),`
`]}),`
`,e.jsx(n.h2,{children:"Recent Open-Source Models"}),`
`,e.jsx(n.p,{children:"These recent models are considered closer to true open source because they use permissive OSI-style licenses like MIT or Apache 2.0."}),`
`,e.jsx(n.h3,{children:"DeepSeek (V3, V4-Pro & R1)"}),`
`,e.jsx(n.p,{children:"DeepSeek models are released under the MIT license."}),`
`,e.jsx(n.p,{children:"That means developers can:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Modify them"}),`
`,e.jsx(n.li,{children:"Self-host them"}),`
`,e.jsx(n.li,{children:"Fine-tune them"}),`
`,e.jsx(n.li,{children:"Commercialize them freely"}),`
`]}),`
`,e.jsx(n.p,{children:"DeepSeek is one of the strongest examples of fully open AI infrastructure right now."}),`
`,e.jsx(n.h3,{children:"OpenAI GPT-OSS (120B / 20B)"}),`
`,e.jsx(n.p,{children:"OpenAI’s GPT-OSS models were released under Apache 2.0."}),`
`,e.jsx(n.p,{children:"That allows:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Commercial integration"}),`
`,e.jsx(n.li,{children:"Modification"}),`
`,e.jsx(n.li,{children:"Local deployment"}),`
`,e.jsx(n.li,{children:"Internal infrastructure usage"}),`
`]}),`
`,e.jsx(n.p,{children:"This marked a major shift because OpenAI historically focused on closed API models."}),`
`,e.jsx(n.h3,{children:"Alibaba Qwen (3.5 & 3.6-Max)"}),`
`,e.jsx(n.p,{children:"Qwen models use Apache 2.0 licensing for their core model releases."}),`
`,e.jsx(n.p,{children:"They’ve become increasingly popular for:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Coding workflows"}),`
`,e.jsx(n.li,{children:"Agentic systems"}),`
`,e.jsx(n.li,{children:"Local deployment"}),`
`,e.jsx(n.li,{children:"Enterprise AI infrastructure"}),`
`]}),`
`,e.jsx(n.h3,{children:"Z.ai GLM (5 & 5.1)"}),`
`,e.jsx(n.p,{children:"GLM models are released under the MIT license."}),`
`,e.jsx(n.p,{children:"These models focus heavily on:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Tool usage"}),`
`,e.jsx(n.li,{children:"Agent execution"}),`
`,e.jsx(n.li,{children:"Systems reasoning"}),`
`,e.jsx(n.li,{children:"Long-horizon workflows"}),`
`]}),`
`,e.jsx(n.h3,{children:"Mistral Devstral 2"}),`
`,e.jsx(n.p,{children:"Mistral’s Devstral 2 uses Apache 2.0 licensing."}),`
`,e.jsx(n.p,{children:"It’s designed for developers who want:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Local AI workflows"}),`
`,e.jsx(n.li,{children:"Coding assistance"}),`
`,e.jsx(n.li,{children:"Infrastructure control"}),`
`,e.jsx(n.li,{children:"Fewer platform restrictions"}),`
`]}),`
`,e.jsx(t,{}),`
`,e.jsx(n.h2,{children:"Recent Open-Weight Models"}),`
`,e.jsx(n.p,{children:"These models are downloadable and powerful, but use custom or restricted licenses."}),`
`,e.jsx(n.p,{children:"That means they are not fully open source in the traditional sense."}),`
`,e.jsx(n.h3,{children:"Meta Llama 4"}),`
`,e.jsx(n.p,{children:"Llama 4 uses the Llama Community License."}),`
`,e.jsx(n.p,{children:"While the weights are public, the license includes restrictions around:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Massive-scale commercial usage"}),`
`,e.jsx(n.li,{children:"Competitive model training"}),`
`,e.jsx(n.li,{children:"Certain redistribution patterns"}),`
`]}),`
`,e.jsx(n.p,{children:"So it’s open-weight, not fully open source."}),`
`,e.jsx(n.h3,{children:"Moonshot AI Kimi (K2.5 & K2.6)"}),`
`,e.jsx(n.p,{children:"Kimi models are released under modified licensing terms rather than standard open-source licenses."}),`
`,e.jsx(n.p,{children:"They support local usage and agentic workflows but still retain operational restrictions."}),`
`,e.jsx(n.h3,{children:"Google Gemma (3N & 4)"}),`
`,e.jsx(n.p,{children:"Gemma models are publicly available but governed by custom usage terms."}),`
`,e.jsx(n.p,{children:"Google restricts certain competitive and training-related use cases."}),`
`,e.jsx(n.h3,{children:"NVIDIA Nemotron-4"}),`
`,e.jsx(n.p,{children:"Nemotron models are available publicly but operate under NVIDIA’s enterprise-focused licensing structure."}),`
`,e.jsx(n.p,{children:"Commercial infrastructure usage can require additional agreements."}),`
`,e.jsx(n.h2,{children:"The Biggest Misconception in AI Right Now"}),`
`,e.jsx(n.p,{children:"A lot of people assume:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“If I can download it, it’s open source.”"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s not true."}),`
`,e.jsx(n.p,{children:"Many models today are:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"open-access"}),`
`,e.jsx(n.li,{children:"open-weight"}),`
`,e.jsx(n.li,{children:"source-available"}),`
`]}),`
`,e.jsx(n.p,{children:"but not fully open source."}),`
`,e.jsx(n.p,{children:"And that distinction matters more as AI becomes infrastructure."}),`
`,e.jsx(n.h2,{children:"Why Open Models Are Growing So Fast"}),`
`,e.jsx(n.p,{children:"The reason open models are accelerating is simple:"}),`
`,e.jsx(n.p,{children:"They reduce dependency."}),`
`,e.jsx(n.p,{children:"Companies increasingly want:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Local deployment"}),`
`,e.jsx(n.li,{children:"Lower inference costs"}),`
`,e.jsx(n.li,{children:"Infrastructure ownership"}),`
`,e.jsx(n.li,{children:"Privacy control"}),`
`,e.jsx(n.li,{children:"Custom workflows"}),`
`,e.jsx(n.li,{children:"Vendor independence"}),`
`]}),`
`,e.jsx(n.p,{children:"That’s why open ecosystems around:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"DeepSeek"}),`
`,e.jsx(n.li,{children:"Qwen"}),`
`,e.jsx(n.li,{children:"GLM"}),`
`,e.jsx(n.li,{children:"Mistral"}),`
`]}),`
`,e.jsx(n.p,{children:"have grown so quickly."}),`
`,e.jsx(n.p,{children:"And with better orchestration systems like Command Code, open models are becoming much more competitive in real-world coding workflows."}),`
`,e.jsx(n.p,{children:"A lot of people still say:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"“Open models can’t tool-call.”"}),`
`]}),`
`,e.jsx(n.p,{children:"But increasingly:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["The problem isn’t the model.",e.jsx(n.br,{}),`
`,"The problem is the harness."]}),`
`]}),`
`,e.jsx(n.p,{children:"Inside optimized orchestration systems, open models are performing closer and closer to frontier closed models."}),`
`,e.jsx(n.h2,{children:"Which One Should You Choose?"}),`
`,e.jsx(n.h3,{children:"Choose Open Source if:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"You need maximum transparency"}),`
`,e.jsx(n.li,{children:"You care about reproducibility"}),`
`,e.jsx(n.li,{children:"You want unrestricted commercial usage"}),`
`,e.jsx(n.li,{children:"You’re building long-term infrastructure"}),`
`]}),`
`,e.jsx(n.h3,{children:"Choose Open Weights if:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"You mainly want strong local inference"}),`
`,e.jsx(n.li,{children:"You don’t need full training reproducibility"}),`
`,e.jsx(n.li,{children:"You want quick deployment with fewer API dependencies"}),`
`]}),`
`,e.jsx(n.h3,{children:"Choose Closed Models if:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"You want managed infrastructure"}),`
`,e.jsx(n.li,{children:"You prefer API simplicity"}),`
`,e.jsx(n.li,{children:"You don’t want hosting complexity"}),`
`,e.jsx(n.li,{children:"You need instant scaling"}),`
`]}),`
`,e.jsx(n.h2,{children:"Final Thought"}),`
`,e.jsx(n.p,{children:"The future of AI is probably not fully closed."}),`
`,e.jsx(n.p,{children:"And it’s probably not fully open either."}),`
`,e.jsx(n.p,{children:"But the difference between:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"open source"}),`
`,e.jsx(n.li,{children:"open weights"}),`
`,e.jsx(n.li,{children:"closed models"}),`
`]}),`
`,e.jsx(n.p,{children:"is becoming increasingly important as companies build real infrastructure around AI systems."}),`
`,e.jsx(n.p,{children:"Because in AI:"}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:"Access to the model is not the same thing as ownership of the system."}),`
`]})]})}function Ge(s={}){const{wrapper:n}=s.components||{};return n?e.jsx(n,{...s,children:e.jsx(W,{...s})}):W(s)}function He(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}const $e=Object.freeze(Object.defineProperty({__proto__:null,default:Ge},Symbol.toStringTag,{value:"Module"})),D=Object.assign({"../../blog/10-design-taste-packages.mdx":Z,"../../blog/coding-agents-compaction-fails.mdx":ee,"../../blog/deterministic-hooks-for-non-deterministic-agents.mdx":se,"../../blog/gpt-models.mdx":ie,"../../blog/how-did-we-make-deepseek-outperform-claude-opus-4.7.mdx":oe,"../../blog/how-did-we-make-kimi-k2.6-beat-opus-4.7.mdx":le,"../../blog/my-agentic-pr-review-workflow.mdx":ce,"../../blog/replacing-influencer-tool-with-command-code-skill.mdx":pe,"../../blog/rules-rot-skills-decay.mdx":me,"../../blog/stop-using-claude-code-if-you-use-open-source-models.mdx":je,"../../blog/taste-driven-development.mdx":fe,"../../blog/taste-registry.mdx":we,"../../blog/taste-skills-rules.mdx":ve,"../../blog/teams-coding-taste.mdx":Te,"../../blog/the-full-stack-of-terminals-explained.mdx":Ie,"../../blog/two-coding-agents-same-prompt.mdx":Ae,"../../blog/why-every-coding-agent-is-bad-at-open-source-models.mdx":Pe});function en(s){const n=Object.keys(D).find(t=>t.endsWith(`${s}.mdx`));return n?D[n].default:null}const q=Object.assign({"../../guides/ai-reviews-my-pr.mdx":_e,"../../guides/ai-terms-developers-should-know.mdx":Ne,"../../guides/harness-engineering-in coding-agents.mdx":De,"../../guides/kimi-2.5-the-open-source-model-that-actually-get-stuff-done.mdx":Fe,"../../guides/open-models-and-saas-business.mdx":Ye,"../../guides/open-weight-and-open-source-models.mdx":$e});function nn(s){const n=Object.keys(q).find(t=>t.endsWith(`${s}.mdx`));return n?q[n].default:null}i.registerLanguage("tsx",G);i.registerLanguage("typescript",B);i.registerLanguage("ts",B);i.registerLanguage("javascript",F);i.registerLanguage("js",F);i.registerLanguage("jsx",H);i.registerLanguage("bash",h);i.registerLanguage("shell",h);i.registerLanguage("sh",h);i.registerLanguage("json",$);i.registerLanguage("css",X);i.registerLanguage("markdown",K);const Xe=V(),Ke={javascript:".js",python:".py",java:".java",c:".c",cpp:".cpp","c++":".cpp","c#":".cs",ruby:".rb",php:".php",swift:".swift","objective-c":".m",kotlin:".kt",typescript:".ts",go:".go",perl:".pl",rust:".rs",scala:".scala",haskell:".hs",lua:".lua",shell:".sh",sql:".sql",html:".html",css:".css",json:".json"};function sn({language:s,value:n}){const[t,r]=m.useState(!1),[o,a]=m.useState(!1),z=async()=>{try{await navigator.clipboard.writeText(n),r(!0),setTimeout(()=>r(!1),2e3)}catch(c){console.error("Failed to copy:",c)}},U=()=>{const c=Ke[s]||".txt",Y=new Blob([n],{type:"text/plain"}),u=URL.createObjectURL(Y),l=document.createElement("a");l.href=u,l.download=`code${c}`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(u),a(!0),setTimeout(()=>a(!1),2e3)},p=n.split(`
`).length===1;return e.jsx("div",{className:"not-prose relative w-full",children:e.jsxs("div",{className:"relative w-full font-mono border border-border overflow-hidden bg-black",children:[e.jsxs("div",{className:`absolute right-2 flex gap-1 z-10 ${p?"top-1/2 -translate-y-1/2":"top-2"}`,children:[e.jsx("button",{onClick:z,className:"p-1 rounded-lg transition-all cursor-pointer",title:t?"Copied!":"Copy code",children:t?e.jsx("svg",{className:"w-4 h-4 text-green-500 transition-all",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}):e.jsx("svg",{className:"w-4 h-4 text-muted-foreground hover:text-white transition-colors",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"})})}),!p&&e.jsx("button",{onClick:U,className:"p-1 rounded-lg transition-all cursor-pointer",title:o?"Downloaded!":"Download code",children:o?e.jsx("svg",{className:"w-4 h-4 text-green-500 transition-all",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}):e.jsx("svg",{className:"w-4 h-4 text-muted-foreground hover:text-white transition-colors",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"})})})]}),e.jsx(i,{language:s,style:Xe,lineNumberStyle:{opacity:.5,padding:"0 2rem 0 0",fontFamily:"var(--font-mono)",width:"2rem",color:"#666",userSelect:"none"},showLineNumbers:!0,PreTag:"div",customStyle:{margin:0,padding:"1rem",paddingTop:"1rem",width:"100%",overflow:"auto",background:"#000",lineHeight:"1.5rem"},codeTagProps:{style:{fontSize:"0.875rem",color:"#EBECED",fontFamily:"var(--font-mono)",lineHeight:"1.5rem",fontWeight:400}},children:n})]})})}export{sn as B,en as a,nn as g};
