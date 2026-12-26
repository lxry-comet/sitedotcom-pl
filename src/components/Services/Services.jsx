import { Component } from 'react'
import css from './Services.module.css'

const SERVICES = [
	{
		id: 'landing',
		title: 'Landing Page (Strona sprzedażowa)',
		description: 'Szybka i nowoczesna strona internetowa zaprojektowana pod wysokie konwersje i pozyskiwanie klientów.',
		bullets: [
			'Jedna sekcja = jeden cel: formularz kontaktowy, telefon lub szybki zapis.',
			'Copywriting z nasyceniem słów kluczowych i przejrzysty układ UI/UX.',
			'Integracja z formularzem e-mail, Google Analytics i WhatsApp/Telegram.',
			'Optymalizacja prędkości ładowania (Google PageSpeed) i pełny RWD w cenie.',
		],
		meta: [
			'3–7 dni', 
			'1 strona', 
			'Bezpośredni kontakt P2P'
		],
	},
	{
		id: 'strona-firmowa',
		title: 'Strona firmowa z SEO',
		description: 'Profesjonalna wizytówka www budująca zaufanie i wysoką pozycję marki w wyszukiwarkach.',
		bullets: [
			'Od 4 do 10 podstron: oferta, o firmie, cennik usługi, kontakt z mapą.',
			'Kompletna konfiguracja pod SEO, wizytówkę Google Profil Firmy i social media.',
			'Bezpłatna wycena, instalacja certyfikatu SSL, konfiguracja domeny i hostingu.',
			'Brak ukrytych kosztów oraz gwarancja własności (brak opłat abonamentowych).',
		],
		meta: [
			'5–10 dni', 
			'Pełne SEO', 
			'Certyfikat SSL'
		],
	},
	{
		id: 'sklep',
		title: 'Sklep internetowy (E-commerce)',
		description: 'Nowoczesny i szybki sklep online dopasowany do Twojego budżetu.',
		bullets: [
			'Przejrzysty katalog produktów, koszyk zamówień i warianty zakupowe.',
			'Integracja szybkich płatności online: BLIK, Przelewy24, Stripe.',
			'Wygodna obsługa na smartfonach oraz intuicyjny panel zarządzania.',
			'Przekazanie praw autorskich i przeszkolenie z obsługi sklepu.',
		],
		meta: ['2–4 tyg.', 'BLIK / Płatności', 'Sklep online'],
	},
	{
		id: 'modernizacja',
		title: 'Modernizacja i optymalizacja stron',
		description: 'Odświeżenie wyglądu, przyspieszenie kodu oraz optymalizacja SEO istniejącej witryny.',
		bullets: [
			'Bezpłatny audyt szybkości ładowania, responsywności i pozycji SEO.',
			'Nowy design UI/UX bez utraty wypracowanych pozycji w wyszukiwarce Google.',
			'Przyspieszenie działania strony: optymalizacja grafik, cache i kodu JS/CSS.',
			'Dodanie nowych modułów: blog firmowy, formularze, integracje API.',
		],
		meta: [
			'2–5 dni', 
			'Audyt SEO', 
			'Bez utraty pozycji'
		],
	},
]

export class Services extends Component {
	render() {
		return (
			<>
				<section id="services">
					<div className={css.servicesContainer}>
						<div className={css.servicesTitle}>
							<span className={css.servicesTag}>{'< services />'}</span>
							<h2>Kompletne usługi tworzenia i projektowania stron www</h2>
							<p>Niezależny wykonawca — zamów darmową wycenę bez pośredników agencji.</p>
						</div>

						<div className={css.servicesCard}>
							{SERVICES.map((service) => (
								<article className={css.servicesList} tabIndex={0} key={service.id}>
									<h3>{service.title}</h3>
									<p>{service.description}</p>
									<div className={css.servicesMore}>
										<div className={css.servicesMoreInner}>
											<div className={css.servicesMoreContent}>
												<ul className={css.servicesListDescription}>
													{service.bullets.map((bullet, index) => (
														<li key={index}>{bullet}</li>
													))}
												</ul>
												<div className={css.servicesMeta}>
													{service.meta.map((item, index) => (
														<span key={index}>{item}</span>
													))}
												</div>
											</div>
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>
			</>
		)
	}
}