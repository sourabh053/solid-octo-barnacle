// Single source of truth for site content.
export const profile = {
	name: 'Sourabh Thakur',
	role: 'Software Engineer · AI Agents & Backend Systems',
	summary:
		'Software engineer with 2.5+ years of experience shipping production software for a loyalty and customer-engagement SaaS platform at Capillary Technologies. I work across the stack — Python/FastAPI and Node.js backends, React and TypeScript frontends, MongoDB and Redis — and specialise in LLM-powered automation: multi-agent workflows, RAG pipelines and tool-calling services built on OpenAI, Gemini and Claude.',
	location: 'Bengaluru, India',
	email: 'sourabhthakur48@gmail.com',
	links: [
		{ label: 'GitHub', href: 'https://github.com/sourabh053' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/sourabh-thakur1' },
	],
};

export type Job = {
	company: string;
	title: string;
	start: string;
	end: string;
	points: string[];
};

export const experience: Job[] = [
	{
		company: 'Capillary Technologies',
		title: 'Software Development Engineer',
		start: 'Jun 2024',
		end: 'Present',
		points: [
			'Architected a multi-agent documentation automation system that uses RAG and Redis vector search to find docs affected by GitHub PRs and Jira tickets, drafts Markdown updates and supports human-in-the-loop review — cutting manual documentation effort by ~70%.',
			'Built a Slack-to-Jira AI agent (FastAPI, Redis, OpenAI) that summarizes threads, detects duplicate tickets through semantic search and suggests structured tickets — cutting ticket-reporting effort by ~50%.',
			'Engineered an autonomous error-diagnosis agent (Claude, Python, FastAPI) that uses LLM tool calling over stack traces, code and metrics to deliver root-cause analysis and file-level fixes via Slack and email — reducing MTTR by ~25%.',
			'Designed and solely owned the usage-based billing platform for the company’s AI agent (React, TypeScript, FastAPI, MongoDB, Redis): an event ledger of every billable action, usage and billing APIs, and an admin dashboard across 10K+ daily events.',
			'Implemented Redis-based credits and rate limiting for Pilot, Team and Enterprise plans, enforcing session, weekly and monthly limits on every agent request.',
			'Automated marketing email creation with an AI generator that turns creatives into responsive HTML emails for Gmail and Outlook, built on a provider-agnostic LLM client over Gemini and OpenAI — from several days to 15–20 minutes.',
			'Spearheaded a bulk migration platform (React, FastAPI, MongoDB) that replaces one-by-one migration of loyalty configurations from UAT to production, with drafts, dependency checks, source-to-target comparison and reports; mentored a junior engineer.',
			'Delivered client-facing React/Redux apps with RBAC and SSO, improved performance with code splitting, lazy loading and list virtualization, and strengthened quality with tests, OpenAPI docs, CI/CD and observability.',
		],
	},
	{
		company: 'MountBlue Technologies',
		title: 'Software Development Trainee',
		start: 'Mar 2024',
		end: 'Jun 2024',
		points: [
			'Built full-stack React and Node.js/Express apps with authentication and REST APIs in a selective, interview-based training program with regular code reviews.',
		],
	},
];

export type Project = {
	name: string;
	description: string;
	tech: string[];
	href?: string;
};

export const projects: Project[] = [
	{
		name: 'Documentation Automation Agents',
		description:
			'Multi-agent system that listens to GitHub PR and Jira webhooks, finds affected docs with RAG over a Redis vector index, and drafts Markdown updates for human review. ~70% less manual documentation work.',
		tech: ['Python', 'RAG', 'Redis Vector Search', 'Webhooks'],
	},
	{
		name: 'Slack-to-Jira AI Agent',
		description:
			'Summarizes Slack threads, flags duplicate tickets with semantic search and proposes structured Jira tickets. ~50% less ticket-reporting effort.',
		tech: ['FastAPI', 'Redis', 'OpenAI', 'Slack API'],
	},
	{
		name: 'AI Error-Diagnosis Agent',
		description:
			'Autonomous agent that uses LLM tool calling to read stack traces, code and metrics, then sends root-cause analysis and file-level fixes to Slack and email. ~25% lower MTTR.',
		tech: ['Claude', 'Python', 'FastAPI', 'Tool Calling'],
	},
	{
		name: 'AI Agent Billing Platform',
		description:
			'Usage-based billing for an AI agent: event ledger of every billable action, plan-based credits and rate limits in Redis, and an admin dashboard over 10K+ daily events.',
		tech: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'Redis'],
	},
	{
		name: 'AI Email Generator',
		description:
			'Turns marketing creatives into responsive HTML emails that render in Gmail and Outlook, via a provider-agnostic LLM client. Days of work down to 15–20 minutes.',
		tech: ['React', 'TypeScript', 'Node.js', 'Hono', 'Gemini', 'OpenAI'],
	},
	{
		name: 'Bulk Migration Platform',
		description:
			'Moves loyalty configurations (coupons, promotions, rewards) from UAT to production in bulk, with drafts, dependency checks, source-to-target comparison and reports.',
		tech: ['React', 'FastAPI', 'MongoDB'],
	},
	{
		name: 'AI Fashion Recommender — Top 5, AWS × Capillary GenAI Hackathon',
		description:
			'Tags ~480 catalog products with GPT-4.1 vision, matches them to purchase history through an OpenSearch kNN index, and emails each customer GPT-4o-generated outfit images.',
		tech: ['Python', 'FastAPI', 'AWS OpenSearch', 'Lambda', 'S3', 'OpenAI'],
	},
];

export type SkillGroup = {
	group: string;
	items: string[];
};

export const skills: SkillGroup[] = [
	{
		group: 'AI & LLMs',
		items: [
			'AI Agents',
			'Multi-Agent Systems',
			'RAG',
			'Vector Search',
			'Embeddings',
			'Tool Calling',
			'MCP',
			'Prompt Engineering',
			'Human-in-the-Loop',
			'OpenAI',
			'Gemini',
			'Claude',
			'AWS Bedrock',
		],
	},
	{ group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
	{
		group: 'Backend',
		items: [
			'FastAPI',
			'Node.js',
			'Express.js',
			'Hono',
			'REST APIs',
			'OpenAPI',
			'Webhooks',
			'Microservices',
		],
	},
	{ group: 'Frontend', items: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Material UI'] },
	{ group: 'Data', items: ['MongoDB', 'Redis', 'MySQL', 'OpenSearch'] },
	{
		group: 'Cloud & DevOps',
		items: [
			'Docker',
			'AWS (Lambda, S3)',
			'Kubernetes (basic)',
			'CI/CD',
			'Testing',
			'Observability',
			'Git',
		],
	},
];

export type Education = {
	school: string;
	degree: string;
	start: string;
	end: string;
};

export const education: Education[] = [
	{
		school: 'Scaler Academy',
		degree: 'Software Engineering Program — Full-Stack Development, DSA, System Design (LLD/HLD)',
		start: 'Sep 2022',
		end: 'Jul 2024',
	},
	{
		school: 'Himachal Pradesh Technical University',
		degree: 'B.Tech in Civil Engineering',
		start: '2016',
		end: '2020',
	},
];
