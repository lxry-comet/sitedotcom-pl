import React from 'react'
import { Header } from '@/components/Header/Header.jsx'
import { Footer } from '@/components/Footer/Footer.jsx'
import styles from './PrivacyPolicy.module.css'

const LAST_UPDATED = '15 grudnia 2026'

const sections = [
  ['administrator', '1. Administrator danych'],
  ['scope', '2. Jakie dane przetwarzam'],
  ['purposes', '3. Cele i podstawy prawne'],
  ['contact-form', '4. Formularz kontaktowy'],
  ['recipients', '5. Odbiorcy danych'],
  ['cookies', '6. Pliki cookies i dane techniczne'],
  ['retention', '7. Okres przechowywania danych'],
  ['rights', '8. Twoje prawa'],
  ['security', '9. Bezpieczeństwo danych'],
  ['changes', '10. Zmiany polityki'],
  ['contact', '11. Kontakt'],
]

export default function PrivacyPolicy() {
  return (
    <main className={styles.page}>
      <Header variant="privacy" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.container}>
        <section className={styles.intro}>
          <div className={styles.eyebrow}><span /> INFORMACJE PRAWNE</div>
          <h1>Polityka <span>prywatności</span></h1>
          <p className={styles.lead}>
            Poniżej wyjaśniam, jakie dane mogą być przetwarzane podczas korzystania
            z serwisu SiteDotCom.pl, w jakim celu się to odbywa i jakie prawa Ci przysługują.
          </p>
          <div className={styles.updated}>
            <span className={styles.statusDot} />
            Ostatnia aktualizacja: {LAST_UPDATED}
          </div>
        </section>

        <div className={styles.layout}>
          <aside className={styles.toc}>
            <p className={styles.tocTitle}>SPIS TREŚCI</p>
            <nav aria-label="Spis treści">
              {sections.map(([id, label]) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
          </aside>

          <article className={styles.content}>
            <section id="administrator" className={styles.section}>
              <h2><span>01</span> Administrator danych</h2>
              <p>
                Administratorem danych osobowych jest podmiot prowadzący serwis
                SiteDotCom.pl. Administratorem jest:
              </p>
              <div className={styles.notice}>
                <strong>WYMAGA UZUPEŁNIENIA PRZED PUBLIKACJĄ</strong>
                <p>
                  [Wpisz pełne imię i nazwisko lub pełną nazwę firmy oraz adres
                  prowadzenia działalności / adres do korespondencji.]
                </p>
              </div>
              <p>
                W sprawach związanych z ochroną danych osobowych możesz skontaktować
                się pod adresem: <a href="mailto:sitedotcom.support@gmail.com">sitedotcom.support@gmail.com</a>.
              </p>
              <p>
                Jeżeli nie został wyznaczony Inspektor Ochrony Danych, kontakt w sprawach
                dotyczących danych osobowych odbywa się bezpośrednio z administratorem.
              </p>
            </section>

            <section id="scope" className={styles.section}>
              <h2><span>02</span> Jakie dane przetwarzam</h2>
              <p>W zależności od sposobu korzystania z serwisu mogą być przetwarzane:</p>
              <ul>
                <li>dane podane w formularzu kontaktowym: imię i nazwisko, adres e-mail, temat oraz treść wiadomości;</li>
                <li>dane zawarte w korespondencji e-mail lub wiadomościach przesłanych przez komunikatory;</li>
                <li>dane techniczne związane z korzystaniem z serwisu, np. adres IP, informacje o przeglądarce, urządzeniu, data i czas żądania oraz logi serwera — w zakresie, w jakim są rejestrowane przez dostawcę hostingu lub infrastrukturę serwisu.</li>
              </ul>
              <p>
                Proszę, aby nie przesyłać w formularzu danych szczególnych kategorii
                ani innych informacji, które nie są potrzebne do przedstawienia zapytania.
              </p>
            </section>

            <section id="purposes" className={styles.section}>
              <h2><span>03</span> Cele i podstawy prawne</h2>
              <p>Dane mogą być przetwarzane w następujących celach:</p>
              <ul>
                <li>
                  <strong>Obsługa zapytania i kontakt z Tobą</strong> — w celu udzielenia
                  odpowiedzi, omówienia projektu i przygotowania wyceny. Podstawą może
                  być art. 6 ust. 1 lit. b RODO, gdy kontakt dotyczy działań przed zawarciem
                  umowy podejmowanych na Twoje żądanie, albo art. 6 ust. 1 lit. f RODO
                  (uzasadniony interes administratora polegający na obsłudze korespondencji).
                </li>
                <li>
                  <strong>Ustalenie, dochodzenie lub obrona roszczeń</strong> — art. 6 ust. 1
                  lit. f RODO, czyli prawnie uzasadniony interes administratora.
                </li>
                <li>
                  <strong>Obowiązki prawne</strong> — jeżeli powstaną, dane mogą być
                  przetwarzane w celu wypełnienia obowiązków wynikających z przepisów,
                  na podstawie art. 6 ust. 1 lit. c RODO.
                </li>
              </ul>
              <p>
                Dane z formularza nie są wykorzystywane do wysyłania newslettera ani
                niezamówionych materiałów marketingowych.
              </p>
            </section>

            <section id="contact-form" className={styles.section}>
              <h2><span>04</span> Formularz kontaktowy</h2>
              <p>
                Formularz na stronie umożliwia przesłanie zapytania dotyczącego usług
                SiteDotCom. Wymaga podania imienia i nazwiska, adresu e-mail oraz treści
                wiadomości. Pole tematu jest dodatkowe.
              </p>
              <p>
                Po wysłaniu formularza dane są przekazywane do funkcji serwerowej
                <code> /.netlify/functions/sendEmail </code>, która obsługuje wysyłkę
                wiadomości. Formularz zawiera również techniczne, ukryte pole
                antyspamowe.
              </p>
              <p>
                Wysłanie formularza wymaga zaznaczenia pola dotyczącego zapoznania się
                z informacją o przetwarzaniu danych. Samo zaznaczenie pola nie powinno
                być traktowane jako zgoda na cele inne niż opisane przy formularzu.
              </p>
              <p>
                Jeżeli wysyłka przez formularz nie powiedzie się, strona może umożliwić
                wysłanie wiadomości bezpośrednio z Twojego programu pocztowego.
              </p>
            </section>

            <section id="recipients" className={styles.section}>
              <h2><span>05</span> Odbiorcy danych</h2>
              <p>
                Dostęp do danych mogą uzyskać wyłącznie podmioty, których usługi są
                niezbędne do utrzymania serwisu i obsługi zapytania, w szczególności:
              </p>
              <ul>
                <li>dostawca hostingu i infrastruktury serwerowej — w zakresie niezbędnym do działania strony i funkcji formularza;</li>
                <li>dostawca usługi poczty elektronicznej lub systemu wysyłki wiadomości — w zakresie niezbędnym do dostarczenia zapytania;</li>
                <li>podmioty świadczące wsparcie techniczne lub IT, jeżeli uzyskają dostęp do danych w ramach realizacji usług.</li>
              </ul>
              <div className={styles.notice}>
                <strong>DO WERYFIKACJI</strong>
                <p>
                  Przed publikacją potwierdź, z jakiego dostawcy poczty / API korzysta
                  funkcja <code>sendEmail</code> (np. SendGrid) oraz jakie podmioty
                  faktycznie obsługują hosting i logi. W polityce należy wymienić
                  rzeczywistych odbiorców lub ich kategorie.
                </p>
              </div>
              <p>
                Dane nie są sprzedawane. Nie są też udostępniane innym podmiotom do
                ich własnych celów marketingowych.
              </p>
            </section>

            <section id="cookies" className={styles.section}>
              <h2><span>06</span> Pliki cookies i dane techniczne</h2>
              <p>
                Serwis lub dostawca infrastruktury może wykorzystywać niezbędne
                technologie techniczne, w tym pliki cookies lub podobne rozwiązania,
                które wspierają bezpieczeństwo, prawidłowe działanie i obsługę żądań
                do strony.
              </p>
              <p>
                Nie potwierdzono na podstawie przekazanego kodu, czy serwis korzysta
                obecnie z narzędzi analitycznych, reklamowych, osadzonych materiałów
                zewnętrznych lub dodatkowych cookies. Jeżeli takie narzędzia są
                uruchomione, należy uzupełnić tę sekcję o ich nazwy, cele, okres
                działania oraz zasady uzyskiwania zgody, gdy jest wymagana.
              </p>
              <p>
                Możesz zarządzać cookies również z poziomu ustawień swojej przeglądarki.
                Ograniczenie niektórych technologii może jednak wpłynąć na działanie
                wybranych funkcji serwisu.
              </p>
            </section>

            <section id="retention" className={styles.section}>
              <h2><span>07</span> Okres przechowywania danych</h2>
              <p>
                Dane z korespondencji są przechowywane przez okres potrzebny do obsługi
                zapytania i zakończenia kontaktu. Następnie mogą być przechowywane przez
                okres niezbędny do ustalenia, dochodzenia lub obrony ewentualnych
                roszczeń, zgodnie z właściwymi terminami przedawnienia.
              </p>
              <p>
                Dane techniczne i logi są przechowywane przez okres wynikający z
                konfiguracji oraz zasad retencji dostawcy infrastruktury, o ile są
                rejestrowane.
              </p>
            </section>

            <section id="rights" className={styles.section}>
              <h2><span>08</span> Twoje prawa</h2>
              <p>Na zasadach określonych w RODO przysługuje Ci prawo do:</p>
              <ul>
                <li>dostępu do swoich danych oraz uzyskania ich kopii;</li>
                <li>sprostowania nieprawidłowych lub niekompletnych danych;</li>
                <li>usunięcia danych, w przypadkach przewidzianych prawem;</li>
                <li>ograniczenia przetwarzania;</li>
                <li>przenoszenia danych, jeżeli podstawą przetwarzania jest zgoda lub umowa, a przetwarzanie odbywa się w sposób zautomatyzowany;</li>
                <li>wniesienia sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie administratora;</li>
                <li>cofnięcia zgody, jeżeli przetwarzanie odbywa się na podstawie zgody — bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.</li>
              </ul>
              <p>
                Aby skorzystać ze swoich praw, napisz na
                <a href="mailto:sitedotcom.support@gmail.com"> sitedotcom.support@gmail.com</a>.
                Odpowiem na żądanie zgodnie z terminami wynikającymi z RODO.
              </p>
              <p>
                Jeżeli uznasz, że dane są przetwarzane niezgodnie z prawem, masz prawo
                złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych:
                <a href="https://uodo.gov.pl/" target="_blank" rel="noreferrer"> uodo.gov.pl</a>.
              </p>
            </section>

            <section id="security" className={styles.section}>
              <h2><span>09</span> Bezpieczeństwo danych</h2>
              <p>
                Stosowane są środki techniczne i organizacyjne odpowiednie do charakteru
                przetwarzanych danych i ryzyka, mające na celu ochronę danych przed
                nieuprawnionym dostępem, utratą, zmianą lub ujawnieniem. Dostęp do danych
                powinien być ograniczony do osób i usług, które potrzebują go do
                realizacji wskazanych celów.
              </p>
            </section>

            <section id="changes" className={styles.section}>
              <h2><span>10</span> Zmiany polityki</h2>
              <p>
                Polityka może być aktualizowana, jeżeli zmieni się sposób działania
                serwisu, wykorzystywane narzędzia lub obowiązujące przepisy. Aktualna
                wersja jest publikowana pod adresem
                <code> https://sitedotcom.pl/policy-privacy</code>.
              </p>
            </section>

            <section id="contact" className={styles.section}>
              <h2><span>11</span> Kontakt</h2>
              <p>
                W sprawach dotyczących tej polityki i przetwarzania danych osobowych
                skontaktuj się:
              </p>
              <div className={styles.contactCard}>
                <span className={styles.contactLabel}>E-MAIL</span>
                <a href="mailto:sitedotcom.support@gmail.com">sitedotcom.support@gmail.com</a>
                <span className={styles.contactLabel}>TELEGRAM</span>
                <a href="https://t.me/sitedotcom_dev" target="_blank" rel="noreferrer">@sitedotcom_dev</a>
              </div>
            </section>

            <div className={styles.footerNote}>
              <span className={styles.statusDot} />
              Dokument informacyjny — aktualna wersja: {LAST_UPDATED}
            </div>
          </article>
        </div>

        <Footer />
      </div>
    </main>
  )
}
