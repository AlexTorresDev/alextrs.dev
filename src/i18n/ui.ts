export const languages = {
	es: 'Español',
	en: 'English'
} as const

export type Language = keyof typeof languages

export const defaultLang: Language = 'es'

export const ui = {
	es: {
		'home.greeting': 'Soy Alex',
		'home.eyebrow': '> perfil / desarrollador',
		'home.role': 'Desarrollador e ingeniero telemático',
		'home.bio':
			'Más de siete años de experiencia en desarrollo de aplicaciones móviles y web. Me enfrenté a un reto de realizar un cambio de JSF a Angular, React y Spring Boot para proyectos nuevos. Además desarrollé una aplicación móvil para una empresa americana para el manejo de su flota y geolocalización. Hice una plataforma móvil y web para la alcaldía municipal de Sopó, y he aportado a proyectos de reconocidos bancos.',
		'home.summary': '> resumen',
		'home.experience': 'Años de experiencia',
		'home.mobile-web': 'y aplicaciones móviles',
		'home.technologies': '> tecnologías',
		'home.selected-work': '> trabajo seleccionado',
		'home.projects': 'Proyectos',
		'nav.home': 'Inicio',
		'nav.cv': 'Hoja de vida',
		'nav.blog': 'Blog',
		'nav.menu': 'Menú',
		'nav.open-menu': 'Abrir menú',
		'nav.close-menu': 'Cerrar menú',
		'nav.language': 'Cambiar idioma',
		'footer.copyright-1': 'Creado por',
		'footer.copyright-2': 'con mucho ☕',
		'footer.license-code': 'Código bajo licencia ISC',
		'footer.license-content': 'Contenido y diseño',
		'footer.license-rights': 'reservados todos los derechos',
		development: 'En desarrollo',
		paused: 'En pausa',
		cancelled: 'Cancelado',
		'coming-soon': 'Próximamente',
		'blog.eyebrow': '> notas / desarrollo',
		'blog.title': 'Blog',
		'blog.description':
			'Artículos sobre desarrollo de software, aplicaciones móviles y tecnología.',
		'blog.read': 'Leer artículo',
		'blog.back': 'Volver al blog',
		'blog.updated': 'Actualizado'
	},
	en: {
		'home.greeting': "I'm Alex",
		'home.eyebrow': '> profile / developer',
		'home.role': 'Developer and Telematics Engineer',
		'home.bio':
			'I have over seven years of experience in mobile and web application development. I took on the challenge of transitioning from JSF to Angular, React, and Spring Boot for new projects. I also developed a mobile app for an American company to manage its fleet and track its vehicles’ locations. I built a mobile and web platform for the Sopó City Hall, and I have contributed to projects for well-known banks.',
		'home.summary': '> overview',
		'home.experience': 'Years of experience',
		'home.mobile-web': 'and mobile apps',
		'home.technologies': '> technologies',
		'home.selected-work': '> selected work',
		'home.projects': 'Projects',
		'nav.home': 'Home',
		'nav.cv': 'CV',
		'nav.blog': 'Blog',
		'nav.menu': 'Menu',
		'nav.open-menu': 'Open menu',
		'nav.close-menu': 'Close menu',
		'nav.language': 'Change language',
		'footer.copyright-1': 'Created by',
		'footer.copyright-2': 'with a lot of ☕',
		'footer.license-code': 'Code licensed under ISC',
		'footer.license-content': 'Content and design',
		'footer.license-rights': 'all rights reserved',
		development: 'In development',
		paused: 'Paused',
		cancelled: 'Cancelled',
		'coming-soon': 'Coming soon',
		'blog.eyebrow': '> notes / development',
		'blog.title': 'Blog',
		'blog.description':
			'Articles about software development, mobile applications and technology.',
		'blog.read': 'Read article',
		'blog.back': 'Back to blog',
		'blog.updated': 'Updated'
	}
} as const
