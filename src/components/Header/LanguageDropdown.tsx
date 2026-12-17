import { useEffect, useRef, useState } from 'preact/hooks'
import { languages, type Language } from '@/i18n/ui'
import { getLocalizedPath, useTranslations } from '@/i18n/utils'

type Props = {
	currentLang: Language
	route: string
	id: string
}

const languageCodes = Object.keys(languages) as Language[]

export default function LanguageDropdown({ currentLang, route, id }: Props) {
	const [open, setOpen] = useState(false)
	const menuRef = useRef<HTMLDivElement>(null)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const t = useTranslations(currentLang)

	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			if (
				!(event.target instanceof Node) ||
				menuRef.current?.contains(event.target)
			) {
				return
			}
			setOpen(false)
		}

		const onKey = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return
			setOpen(false)
			buttonRef.current?.focus()
		}

		document.addEventListener('click', onClick)
		document.addEventListener('keydown', onKey)
		return () => {
			document.removeEventListener('click', onClick)
			document.removeEventListener('keydown', onKey)
		}
	}, [])

	return (
		<nav aria-label={t('nav.language')}>
			<div class="relative" ref={menuRef}>
				<button
					ref={buttonRef}
					type="button"
					class="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700 shadow-sm transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800/90 dark:text-neutral-200 dark:hover:bg-neutral-700"
					aria-expanded={open}
					aria-controls={id}
					aria-label={`${t('nav.language')}: ${languages[currentLang]}`}
					onClick={() => setOpen((previous) => !previous)}
				>
					<span class="hidden sm:inline">{languages[currentLang]}</span>
					<span class="sm:hidden">{currentLang.toUpperCase()}</span>
					<svg
						aria-hidden="true"
						viewBox="0 0 20 20"
						class={`h-4 w-4 transition ${open ? 'rotate-180' : 'rotate-0'}`}
						fill="currentColor"
					>
						<path
							fillRule="evenodd"
							d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
							clipRule="evenodd"
						/>
					</svg>
				</button>

				<ul
					id={id}
					hidden={!open}
					class="absolute right-0 z-30 mt-2 min-w-45 rounded-2xl border border-neutral-200 bg-white/95 p-2 shadow-xl backdrop-blur dark:border-neutral-700 dark:bg-neutral-900/95 [&>*:nth-child(odd)]:mb-1.5"
				>
					{languageCodes.map((language) => {
						const isActive = language === currentLang
						return (
							<li key={language}>
								<a
									href={getLocalizedPath(language, route)}
									class={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition ${
										isActive
											? 'bg-primary text-white'
											: 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800'
									}`}
									aria-current={isActive ? 'page' : undefined}
								>
									<span>{languages[language]}</span>
									<span class="text-[11px] font-bold">
										{language.toUpperCase()}
									</span>
								</a>
							</li>
						)
					})}
				</ul>
			</div>
		</nav>
	)
}
