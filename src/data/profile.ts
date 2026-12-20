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

export const experience: Job[] = [];

export type Project = {
	name: string;
	description: string;
	tech: string[];
	href?: string;
};

export const projects: Project[] = [];

export type SkillGroup = {
	group: string;
	items: string[];
};

export const skills: SkillGroup[] = [];

export type Education = {
	school: string;
	degree: string;
	start: string;
	end: string;
};

export const education: Education[] = [];
