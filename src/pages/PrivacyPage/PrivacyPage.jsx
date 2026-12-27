import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './privacyPage.css';
import NavBar from '../../components/NavBar/NavBar';
import PageHeader from '../../components/PageHeader/PageHeader';
import Footer from '../../components/Footer/Footer';
import Button from '../../components/Button/Button';

// The privacy policy and cookie information (integritetspolicy och kakor).
// Fill in every [hakparentes] below before this page goes live, and change UPDATED
// whenever the text changes. If a new outside service is added to public/_headers,
// add it here too (who gets what, and any cookies or storage it sets).
const UPDATED = '27 december 2026';
const ORG_NR = '[XXXXXX-XXXX]';
const CONTACT_RETENTION = '[12 månader]';
const ATLAS_REGION = '[region]';

// Everything the site, or a service on it, saves in the visitor's browser
const STORAGE = [
	{
		name: 'harpaviljongen-site-config',
		from: 'Harpaviljongen (localStorage)',
		why: 'Sparar öppettider, startbild och andra inställningar för webbplatsen så att den visas direkt. Innehåller inga uppgifter om dig.',
		howLong: 'Tills du rensar webbläsaren',
		kind: 'Nödvändig',
	},
	{
		name: 'gan:webform:shown:…',
		from: 'Get a Newsletter (sessionStorage)',
		why: 'Kommer ihåg att rutan om nyhetsbrevet har visats, så att den inte dyker upp på varje sida.',
		howLong: 'Tills du stänger fliken',
		kind: 'Nödvändig',
	},
	{
		name: 'gan:webform:submited:…',
		from: 'Get a Newsletter (sessionStorage)',
		why: 'Kommer ihåg att du har anmält dig i rutan, så att den inte visas igen. Sparas bara om du anmäler dig.',
		howLong: 'Tills du stänger fliken',
		kind: 'Nödvändig',
	},
	{
		name: 'gan:webform:referrer:…',
		from: 'Get a Newsletter (sessionStorage)',
		why: 'Sparar adressen till webbplatsen du kom ifrån, till exempel google.com, och skickar den till Get a Newsletter när rutan visas, så att de kan se var de som anmäler sig kommer ifrån.',
		howLong: 'Tills du stänger fliken',
		kind: 'Statistik',
	},
	{
		name: 'ai_user',
		from: 'Caspeco, via Microsoft Application Insights (tredjepartskaka)',
		why: 'Statistik över hur bokningsfönstret används. Innehåller ett slumpat id.',
		howLong: '1 år',
		kind: 'Statistik',
	},
	{
		name: 'ai_session',
		from: 'Caspeco, via Microsoft Application Insights (tredjepartskaka)',
		why: 'Samma statistik, för ett besök i taget.',
		howLong: 'Tills du stänger webbläsaren',
		kind: 'Statistik',
	},
];

const STORAGE_COLUMNS = [
	['name', 'Namn'],
	['from', 'Från'],
	['why', 'Varför'],
	['howLong', 'Hur länge'],
	['kind', 'Sort'],
];

function PrivacyPage() {
	const location = useLocation();

	useEffect(() => {
		document.title = 'Integritetspolicy och kakor – Harpaviljongen';
	}, []);

	// /integritetspolicy#kakor goes straight to the cookie section
	useEffect(() => {
		if (location.hash) {
			document.getElementById(location.hash.slice(1))?.scrollIntoView();
		}
	}, [location]);

	return (
		<main className="page page-privacy">
			<NavBar />
			<PageHeader text="INTEGRITETSPOLICY" />

			<article className="privacy">
				<p className="privacy__updated">Senast uppdaterad: {UPDATED}</p>
				<p>
					Här berättar vi vilka personuppgifter vi hanterar när du
					besöker harpaviljongen.com, bokar bord eller prenumererar på
					vårt nyhetsbrev, varför vi gör det och vilka rättigheter du
					har.
				</p>

				<h2>Vem ansvarar för dina uppgifter?</h2>
				<p>
					Harpaviljongen AB, org.nr {ORG_NR}, är personuppgiftsansvarig.
				</p>
				<p>
					Södra Fiskartorpsvägen 29, 114 33 Stockholm
					<br />
					E-post:{' '}
					<a href="mailto:info@harpaviljongen.com">
						info@harpaviljongen.com
					</a>
					<br />
					Telefon: <a href="tel:0701551078">070-155 10 78</a>
				</p>
				<p>
					Har du frågor om hur vi hanterar dina uppgifter är du välkommen
					att mejla oss.
				</p>

				<h2>När du besöker webbplatsen</h2>
				<p>
					När du besöker webbplatsen skickar din webbläsare tekniska
					uppgifter, bland annat din IP-adress och vilken webbläsare du
					använder. Det behövs för att sidan ska kunna visas för dig.
				</p>
				<p>
					Vi räknar också hur många som besöker sidorna. Vi sparar bara
					antal per dag: vilken sida som visades, vilken webbplats
					besöket kom från och om det var en mobil, surfplatta eller
					dator. Vi sparar inte din IP-adress och inget som kan kopplas
					till dig, och vi använder inga kakor för detta. Siffrorna
					raderas efter 400 dagar. Vårt webbhotell Cloudflare mäter på
					samma sätt hur snabbt sidan laddar, också utan kakor.
				</p>
				<p>
					För att skydda inloggning och formulär mot spam håller vi
					IP-adresser i minnet i några minuter. De sparas aldrig.
				</p>
				<p>
					<strong>Rättslig grund:</strong> berättigat intresse. Vårt
					intresse är att kunna visa och skydda webbplatsen och förstå
					vilka sidor som används.
				</p>

				<h2>När du bokar bord</h2>
				<p>
					Bordsbokningen sköts av vårt bokningssystem Caspeco. När du
					klickar på <em>Boka bord</em> öppnas Caspecos bokningsfönster.
					Där lämnar du förnamn, efternamn, e-postadress och
					mobilnummer, och om du vill även företagsnamn. Kräver bokningen
					kortbetalning lämnar du också kortuppgifter. De sparas i en
					PCI-certifierad miljö (en säkerhetsstandard för kortbetalningar)
					och kan inte läsas i klartext.
				</p>
				<p>Vi använder uppgifterna för att:</p>
				<ul>
					<li>ta emot och hålla din bokning</li>
					<li>
						skicka bokningsbekräftelse och påminnelse, och låta dig
						ändra bokningen själv
					</li>
					<li>
						skicka menyval eller betalningskrav, om det är
						överenskommet
					</li>
				</ul>
				<p>
					Uppgifterna behövs för att vi ska kunna boka ett bord åt dig.
					Utan dem kan vi inte ta emot bokningen.
				</p>
				<p>
					<strong>Rättslig grund:</strong> avtal, för själva bokningen.
					Påminnelser bygger på berättigat intresse: att du ska få ett
					bra besök och att vi ska kunna bli bättre. Du kan alltid
					invända mot det.
				</p>
				<p>
					<strong>Hur länge:</strong> 12–24 månader efter besöket. Sedan
					avidentifieras uppgifterna i bokningssystemet, om du inte har
					en ny bokning. Har du valt att spara dina uppgifter till
					framtida bokningar finns de kvar tills du ändrar det.
				</p>
				<p>
					Caspecos egen integritetspolicy finns i bokningsfönstret. Där
					står också vilken statistik Caspeco samlar in om hur
					bokningstjänsten används.
				</p>

				<h2>När du prenumererar på nyhetsbrevet</h2>
				<p>
					När du anmäler dig till vårt nyhetsbrev, i rutan längst ner på
					sidan eller i rutan som dyker upp, sparar vi din e-postadress.
					Vi använder den bara för att skicka nyhetsbrevet: nya menyer,
					evenemang och erbjudanden från Harpaviljongen.
				</p>
				<p>
					Nyhetsbrevet skickas med tjänsten Get a Newsletter, som sparar
					adressen åt oss. Vi ser också statistik över hur många som
					öppnar utskicken.
				</p>
				<p>
					<strong>Rättslig grund:</strong> samtycke. Du kan avsluta
					prenumerationen när du vill via länken längst ner i varje
					nyhetsbrev, eller genom att mejla oss.
					<br />
					<strong>Hur länge:</strong> tills du avslutar prenumerationen.
				</p>

				<h2>När du kontaktar oss</h2>
				<p>
					Mejlar eller ringer du oss använder vi uppgifterna du lämnar för
					att svara dig.
				</p>
				<p>
					<strong>Rättslig grund:</strong> berättigat intresse (att kunna
					svara på frågor).
					<br />
					<strong>Hur länge:</strong> så länge ärendet pågår, och högst{' '}
					{CONTACT_RETENTION} efter.
				</p>

				<h2>Vilka får ta del av uppgifterna?</h2>
				<p>
					Vi säljer aldrig dina uppgifter. Vi använder följande
					leverantörer, som hanterar uppgifter för vår räkning
					(personuppgiftsbiträden):
				</p>
				<ul>
					<li>
						<strong>Caspeco</strong> (Sverige): bordsbokning.
					</li>
					<li>
						<strong>Get a Newsletter</strong> (Sverige): nyhetsbrev.
					</li>
					<li>
						<strong>Cloudflare</strong> (USA): driftar webbplatsen och
						mäter laddtider.
					</li>
					<li>
						<strong>Render</strong> (USA): driftar vår server.
					</li>
					<li>
						<strong>MongoDB Atlas</strong> (USA): databas för
						webbplatsens innehåll och statistik. Data lagras i{' '}
						{ATLAS_REGION}.
					</li>
					<li>
						<strong>Cloudinary</strong> (USA): visar bilderna på
						webbplatsen.
					</li>
				</ul>
				<p>
					Kartan på startsidan hämtas från <strong>Google</strong> först
					när du klickar på <em>Visa karta</em>. Rutan om nyhetsbrevet som
					dyker upp kommer från Get a Newsletter och hämtar sina typsnitt
					från Google. I båda fallen får Google din IP-adress och ansvarar
					själv för sin behandling, se{' '}
					<a
						href="https://policies.google.com/privacy?hl=sv"
						target="_blank"
						rel="noopener noreferrer">
						Googles integritetspolicy
					</a>
					.
				</p>
				<p>
					Vi lämnar ut uppgifter till myndigheter bara om lagen kräver
					det.
				</p>

				<h2>Överföring utanför EU/EES</h2>
				<p>
					Några av våra leverantörer är amerikanska företag, och uppgifter
					kan då hanteras i USA. Vi använder bara leverantörer som är
					anslutna till EU:s och USA:s ramverk för dataskydd (EU-U.S.
					Data Privacy Framework) eller som har skrivit under
					EU-kommissionens standardavtalsklausuler.
				</p>

				<h2>Dina rättigheter</h2>
				<p>Du har rätt att:</p>
				<ul>
					<li>få veta vilka uppgifter vi har om dig och få en kopia av dem</li>
					<li>få felaktiga uppgifter rättade</li>
					<li>
						få dina uppgifter raderade, eller begränsa hur vi använder
						dem
					</li>
					<li>invända mot behandling som bygger på berättigat intresse</li>
					<li>
						när som helst ta tillbaka ett samtycke, till exempel avsluta
						nyhetsbrevet
					</li>
					<li>
						få ut uppgifter du lämnat i ett format som kan flyttas till
						någon annan (dataportabilitet)
					</li>
				</ul>
				<p>
					Mejla{' '}
					<a href="mailto:info@harpaviljongen.com">
						info@harpaviljongen.com
					</a>{' '}
					så svarar vi inom en månad. Är du missnöjd med hur vi hanterar
					dina uppgifter kan du klaga hos Integritetsskyddsmyndigheten
					(IMY),{' '}
					<a
						href="https://www.imy.se"
						target="_blank"
						rel="noopener noreferrer">
						www.imy.se
					</a>
					.
				</p>
				<p>
					Vi fattar inga automatiska beslut om dig och använder inte
					profilering.
				</p>

				<h2 id="kakor">Kakor och lagring i webbläsaren</h2>
				<p>
					Kakor (cookies) är små textfiler som en webbplats sparar i din
					webbläsare. Samma regler gäller annan lagring i webbläsaren,
					till exempel <em>localStorage</em>. Enligt lagen om elektronisk
					kommunikation får vi bara spara sådant som behövs för att
					webbplatsen ska fungera, om du inte har sagt ja till något mer.
				</p>
				<p>
					<strong>harpaviljongen.com sätter inga egna kakor.</strong> Vår
					besöksstatistik fungerar helt utan kakor.
				</p>
				<p>Det här sparas i din webbläsare:</p>
				<table className="privacy__table">
					<thead>
						<tr>
							{STORAGE_COLUMNS.map(([key, label]) => (
								<th key={key} scope="col">
									{label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{STORAGE.map((row) => (
							<tr key={row.name}>
								{STORAGE_COLUMNS.map(([key, label]) => (
									<td key={key} data-label={label}>
										{key === 'name' ? <code>{row.name}</code> : row[key]}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
				<p>
					Kakorna från Caspeco sätts bara när du öppnar bordsbokningen.
					Enligt Caspecos integritetspolicy samlar de in uppgifter som
					webbläsare, operativsystem och skärmstorlek för att förbättra
					bokningstjänsten. De sparar inte IP-adresser, och uppgifterna
					kan inte kopplas till dig. Vill du inte att de sätts kan du boka
					bord genom att ringa eller mejla oss.
				</p>
				<p>
					<strong>Kartan från Google</strong> på startsidan visas först
					när du klickar på den. Då hämtas den från Google, som får din
					IP-adress.
				</p>
				<p>
					<strong>Vill du inte att något sparas?</strong> I din
					webbläsares inställningar kan du blockera eller radera kakor och
					annan lagring. Webbplatsen fungerar ändå, den kan bara ta någon
					sekund längre att visa öppettiderna.
				</p>

				<h2>Ändringar</h2>
				<p>
					Ändrar vi hur vi hanterar personuppgifter uppdaterar vi den här
					sidan och datumet högst upp.
				</p>
			</article>

			<Button text="TILL TOPPEN" link={'#top'} />
			<Footer />
		</main>
	);
}

export default PrivacyPage;
