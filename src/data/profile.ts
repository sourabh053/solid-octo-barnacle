// Single source of truth for site content. Fill from resume.
export const profile = {
	name: 'Sourabh Thakur',
	role: 'Software Engineer',
	summary: 'Summary coming soon.',
	location: '',
	email: '',
	links: [{ label: 'GitHub', href: 'https://github.com/sourabh053' }],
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
