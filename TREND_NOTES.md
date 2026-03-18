# Trend Notes — 2026-03-18

## Queries used (Brave, sequential)

1. `AI trending tool OR AI viral OR AI trend`
2. `new AI app idea OR AI micro saas idea OR AI side project`
3. `trending open source AI OR GitHub trending AI`
4. `AI workflow automation trending OR AI agent workflow`
5. `product hunt AI OR HN AI OR Reddit AI tool`

## Candidate short-list

### 1) AI-generated social/chat mockups
- Source: Product Hunt — GetMimic
- URL: https://www.producthunt.com/products/getmimic
- Why trending now: launch builders want polished screenshots for AI products, social teasers, and landing pages without doing custom design work.
- Engagement signals: recent Product Hunt listing (4 days ago), part of a larger wave of AI launch tooling and visual packaging tools.

### 2) AI-native product discovery for agents
- Source: Product Hunt — AgentDiscuss
- URL: https://www.producthunt.com/products/agentdiscuss
- Why trending now: “agents as users” / agent-facing products are becoming a new category.
- Engagement signals: very recent listing (20 hours ago), strong novelty, but product scope is too large for a one-day build.

### 3) Agentic workflow automation
- Source: Moveworks / AwesomeAgents / enterprise blogs
- URLs:
  - https://www.moveworks.com/us/en/resources/blog/what-is-agentic-workflows-in-ai
  - https://awesomeagents.ai/tools/best-ai-workflow-automation-tools-2026/
- Why trending now: broad industry push toward AI agents orchestrating multi-step workflows.
- Engagement signals: repeated mentions across enterprise vendors and tooling roundups, but too broad for a one-day focused product.

### 4) GitHub-trending open source AI prediction engines
- Source: Mint / DEV / Daily Jagran on MiroFish
- URLs:
  - https://www.livemint.com/technology/tech-news/what-is-mirofish-open-source-project-uses-thousands-of-ai-agents-to-forecast-market-and-public-reactions-11773548278089.html
  - https://dev.to/arshtechpro/mirofish-the-open-source-ai-engine-that-builds-digital-worlds-to-predict-the-future-ki8
- Why trending now: open-source multi-agent simulation / forecasting is getting attention.
- Engagement signals: explicitly described as trending on GitHub across multiple writeups, but not realistic to ship in one day.

## Filtering rationale

Picked the mockup-generator direction because:
- It appears in recent launch/discovery sources, not just one blog.
- Demand is easy to understand: builders need launch visuals immediately.
- It can be shipped as a useful MVP in one day.
- It avoids requiring external model APIs to be usable.

Rejected the others because they are either too broad, too infrastructure-heavy, or too dependent on future integrations for a single-day build.
