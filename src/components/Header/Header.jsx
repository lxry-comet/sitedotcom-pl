import { Component } from 'react'
import css from './Header.module.css'

const NAV_LINKS = [
	{ label: 'Co mogę zrobić', href: '#services' },
	{ label: 'O mnie', href: '#about' },
	{ label: 'Portfolio', href: '#work' },
]

export class Header extends Component {
	render() {
		const isPrivacyPage = this.props.variant === 'privacy'
		return (
			<>
				<header>
					<div className={css.headerContainer}>
						<div className={css.headerLogo}>
							<img
								className={css.headerLogoItem}
								src={`${import.meta.env.BASE_URL}sdc-logo.png`}
								alt="SiteDotCom logo"
							/>
							<span className={css.headerLogoSDC}>SiteDotCom
								<span className={css.headerLogoDot}>.pl</span>
							</span>
						</div>
						<nav className={css.headerNavElements}>
							{isPrivacyPage ? (
								<a className={css.headerHomeButton} href="/">
									Strona główna
								</a>
							) : (
								<ul className={css.headerNavMenu}>
									{NAV_LINKS.map((link) => (
										<li key={link.href}>
											<a href={link.href}>{link.label}</a>
										</li>
									))}
								</ul>
							)}
						</nav>
						{!isPrivacyPage && (
							<div className={css.headerUserLog}>
								<a className={css.headerUserAcc} href="#contact">
									Napisz do mnie
								</a>
							</div>
						)}
					</div>
				</header>
			</>
		)
	}
}