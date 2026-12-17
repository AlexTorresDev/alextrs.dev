import type { Language } from '@/i18n/ui'

type TimelineEntry = {
	title: string
	date: string
	subtitle: string
	modality?: string
	side: 'left' | 'right'
	description?: string
	details?: string[]
}

type ResumeContent = {
	pageTitle: string
	profileLabel: string
	title: string
	summary: string
	experienceYears: string
	careerStarted: string
	careerLabel: string
	experienceTitle: string
	educationLabel: string
	educationTitle: string
	skillsLabel: string
	skillsTitle: string
	experience: TimelineEntry[]
	education: TimelineEntry[]
}

export const resumeContent: Record<Language, ResumeContent> = {
	es: {
		pageTitle: 'Hoja de vida',
		profileLabel: '> perfil profesional / cv',
		title: 'Hoja de vida',
		summary:
			'Desarrollador e ingeniero telemático con experiencia creando aplicaciones web y móviles para distintos sectores.',
		experienceYears: 'Años de experiencia',
		careerStarted: 'Inicio de trayectoria',
		careerLabel: '> 01 / trayectoria',
		experienceTitle: 'Experiencia',
		educationLabel: '> 02 / formación',
		educationTitle: 'Educación',
		skillsLabel: '> 03 / stack',
		skillsTitle: 'Conocimientos y aptitudes',
		experience: [
			{
				title: 'Consultor',
				date: 'Nov 2025 - actualmente',
				subtitle: 'TCM Partners, Bogotá, Colombia',
				modality: 'En remoto',
				side: 'left',
				description:
					'Desarrollo de nuevas funcionalidades para la tesorería de Banco ITAU:',
				details: ['SQL Server', 'Backend en C#']
			},
			{
				title: 'Desarrollador Full Stack',
				date: 'Feb 2023 - Oct 2025',
				subtitle: 'Tata Consultancy Services, Bogotá, Colombia',
				modality: 'En remoto',
				side: 'right',
				description: 'Desarrollo de aplicativos para Bancolombia:',
				details: [
					'Backend con Spring Boot y Java',
					'Frontend con Next.js y Angular',
					'Pruebas unitarias con Mockito y Jest',
					'Pruebas de aceptación con Cucumber'
				]
			},
			{
				title: 'Desarrollador Full Stack',
				date: 'Mar 2022 - Ene 2023',
				subtitle: 'Indra, Bogotá, Colombia',
				modality: 'En remoto',
				side: 'left',
				details: [
					'Desarrollo de aplicativo móvil Lending para Tigo Millicom con Flutter',
					'Desarrollo de pruebas usando Cucumber y Serenity'
				]
			},
			{
				title: 'Desarrollador Full Stack',
				date: 'Oct 2021 - Feb 2022',
				subtitle: 'DB System, Bogotá, Colombia',
				modality: 'En remoto',
				side: 'right',
				details: [
					'Desarrollo de aplicativo web en Angular para la Universidad de Cundinamarca.',
					'Manejo de servidor Tomcat para despliegue de aplicaciones.',
					'Manejo de bases de datos Oracle y PostgreSQL.'
				]
			},
			{
				title: 'Desarrollador Full Stack',
				date: 'Jul 2019 - Sep 2021',
				subtitle: 'Solredes, Bogotá, Colombia',
				modality: 'Híbrido',
				side: 'left',
				details: [
					'Desarrollo de aplicativos móviles con Flutter para el municipio de Sopó.',
					'Desarrollo de aplicativo móvil en Flutter para seguimiento de camiones y gestión de tickets para Transpremier LLC.',
					'Desarrollo de suite administrativa en Angular y Spring Boot para el municipio de Sopó.',
					'Manejo de servidores Wildfly para despliegue de aplicativos.',
					'Manejo de bases de datos MySQL, Oracle y PostgreSQL.',
					'Desarrollo de aplicativo web y móvil para manejo de reciclaje con React y Flutter.'
				]
			}
		],
		education: [
			{
				title: 'Ingeniero Telemático',
				date: '2022 - 2025',
				subtitle: 'Universidad Distrital, Bogotá, Colombia',
				side: 'left'
			},
			{
				title: 'Tecnólogo en Sistematización de Datos',
				date: '2015 - 2021',
				subtitle: 'Universidad Distrital, Bogotá, Colombia',
				side: 'right'
			}
		]
	},
	en: {
		pageTitle: 'Curriculum Vitae',
		profileLabel: '> professional profile / cv',
		title: 'Curriculum Vitae',
		summary:
			'Developer and telematics engineer with experience building web and mobile applications across different industries.',
		experienceYears: 'Years of experience',
		careerStarted: 'Career started',
		careerLabel: '> 01 / career',
		experienceTitle: 'Experience',
		educationLabel: '> 02 / education',
		educationTitle: 'Education',
		skillsLabel: '> 03 / stack',
		skillsTitle: 'Skills and abilities',
		experience: [
			{
				title: 'Consultant',
				date: 'Nov 2025 - present',
				subtitle: 'TCM Partners, Bogotá, Colombia',
				modality: 'Remote',
				side: 'left',
				description: 'Development of new features for Banco ITAU treasury:',
				details: ['SQL Server', 'C# backend']
			},
			{
				title: 'Full Stack Developer',
				date: 'Feb 2023 - Oct 2025',
				subtitle: 'Tata Consultancy Services, Bogotá, Colombia',
				modality: 'Remote',
				side: 'right',
				description: 'Development of applications for Bancolombia:',
				details: [
					'Backend with Spring Boot and Java',
					'Frontend with Next.js and Angular',
					'Unit tests with Mockito and Jest',
					'Acceptance tests with Cucumber'
				]
			},
			{
				title: 'Full Stack Developer',
				date: 'Mar 2022 - Jan 2023',
				subtitle: 'Indra, Bogotá, Colombia',
				modality: 'Remote',
				side: 'left',
				details: [
					'Development of a Flutter mobile app for Tigo Millicom Lending',
					'Test development using Cucumber and Serenity'
				]
			},
			{
				title: 'Full Stack Developer',
				date: 'Oct 2021 - Feb 2022',
				subtitle: 'DB System, Bogotá, Colombia',
				modality: 'Remote',
				side: 'right',
				details: [
					'Development of an Angular web application for Universidad de Cundinamarca.',
					'Deployment and administration of applications on Tomcat.',
					'Administration of Oracle and PostgreSQL databases.'
				]
			},
			{
				title: 'Full Stack Developer',
				date: 'Jul 2019 - Sep 2021',
				subtitle: 'Solredes, Bogotá, Colombia',
				modality: 'Hybrid',
				side: 'left',
				details: [
					'Development of Flutter mobile apps for the municipality of Sopó.',
					'Development of a Flutter mobile app for truck tracking and ticket management for Transpremier LLC.',
					'Development of an administrative suite in Angular and Spring Boot for the municipality of Sopó.',
					'Deployment and administration of applications on WildFly.',
					'Administration of MySQL, Oracle and PostgreSQL databases.',
					'Development of a web and mobile recycling-management application with React and Flutter.'
				]
			}
		],
		education: [
			{
				title: 'Telematics Engineer',
				date: '2022 - 2025',
				subtitle: 'Universidad Distrital, Bogotá, Colombia',
				side: 'left'
			},
			{
				title: 'Technologist in Data Systematization',
				date: '2015 - 2021',
				subtitle: 'Universidad Distrital, Bogotá, Colombia',
				side: 'right'
			}
		]
	}
}
