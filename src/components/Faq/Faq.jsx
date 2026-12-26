import { Component } from 'react'
import css from './Faq.module.css'

const QUESTIONS = [
	{
		id: 'koszt',
		question: 'Ile kosztuje stworzenie strony internetowej i wycena projektu?',
		answer: 'Każdy projekt wyceniam indywidualnie i bezpłatnie. Tworzę strony taniej niż agencje marketingowe, ponieważ pracujesz ze mną bezpośrednio (kontakt P2P), bez opłacania pośredników. Wycena jest w 100% darmowa i niezobowiązująca.',
	},
	{
		id: 'czas',
		question: 'Jak długo trwa szybkie tworzenie strony internetowej?',
		answer: 'Czas realizacji prostych stron wizytówkowych oraz Landing Page wynosi od 3 do 7 dni. Większe strony firmowe tworzę w 5–10 dni. Dokładny harmonogram ustalamy przed rozpoczęciem prac.',
	},
	{
		id: 'wlasnosc',
		question: 'Czy po wdrożeniu otrzymuję pełną własność strony i brak abonamentów?',
		answer: 'Tak. Po zakończeniu prac otrzymujesz pokwitowanie oraz pełne autorskie prawa majątkowe do strony internetowej, kodu i domeny. Strona staje się w 100% Twoją własnością — nie płacisz żadnych ukrytych abonamentów.',
	},
	{
		id: 'poprawki',
		question: 'Czy poprawki oraz wsparcie po wdrożeniu są w cenie?',
		answer: 'Tak, oferuję darmowe poprawki po wdrożeniu, jeżeli dotyczą one błędów popełnionych przez sitedotcom. Koszt pozostałych zmian wynosi od 50 do 200 zł, w zależności od ich zakresu i stopnia skomplikowania.',
	},
	{
		id: 'edycja',
		question: 'Czy mogę później samodzielnie edytować treści na stronie?',
		answer: 'W zależności od wybranej technologii dostajesz intuicyjny panel zarządzania treścią (np. Shopify / CMS) lub wsparcie przy wprowadzaniu aktualizacji tekstu i zdjęć na stronie wykonanej w React.',
	},
]

export class Faq extends Component {
	state = {
		openId: null,
	}

	toggleQuestion = (id) => {
		this.setState((prevState) => ({
			openId: prevState.openId === id ? null : id,
		}))
	}

	render() {
		const { openId } = this.state

		// Generowanie strukturalnych danych Schema.org dla Google AI & Rich Snippets
		const faqSchema = {
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			'mainEntity': QUESTIONS.map((item) => ({
				'@type': 'Question',
				'name': item.question,
				'acceptedAnswer': {
					'@type': 'Answer',
					'text': item.answer,
				},
			})),
		}

		return (
			<>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
				/>
				<section id="faq">
					<div className={css.faqContainer}>
						<div className={css.faqTitle}>
							<span className={css.faqTag}>{'< faq />'}</span>
							<h2>Najczęściej zadawane pytania — Strony internetowe</h2>
						</div>

						<div className={css.faqList}>
							{QUESTIONS.map((item) => {
								const isOpen = openId === item.id
								return (
									<article
										className={isOpen ? `${css.question} ${css.questionOpen}` : css.question}
										key={item.id}
										onClick={() => this.toggleQuestion(item.id)}
									>
										<div className={css.questionHead}>
											<h3>{item.question}</h3>
											<span className={css.plus}>+</span>
										</div>
										{isOpen && <p>{item.answer}</p>}
									</article>
								)
							})}
						</div>
					</div>
				</section>
			</>
		)
	}
}