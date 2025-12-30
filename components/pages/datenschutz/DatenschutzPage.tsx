import Layout from 'components/shared/Layout'
import { BasicPagePayload, SettingsPayload } from 'types'

export function DatenschutzPage() {
  return (
    <Layout>
      <div className="space-y-4 mx-auto max-w-(--breakpoint-2xl) text-gray-600 mt-20">
        <h1 className="text-4xl">Datenschutz</h1>
        <h2 className="text-3xl">Grundlegendes</h2>
        <p>
          Diese Datenschutzerklärung soll die Nutzer dieser Website über die
          Art, den Umfang und den Zweck der Erhebung und Verwendung
          personenbezogener Daten durch den Websitebetreiber
        </p>
        <div className="flex flex-col gap-0">
          <span>Fahrschule Herbert Kreiner</span>
          <a
            className={'text-blue-500 underline w-fit'}
            href="https://maps.app.goo.gl/CxyzbziA7avbqcBL7"
            target="_blank"
          >
            Hilpertstraße 19 - 91052, Erlangen
          </a>
          <a
            className={'text-blue-500 underline w-fit'}
            href="tel:+4909131303506"
          >
            Telefon 09131-30 35 06
          </a>
          <a
            className="text-blue-500 underline w-fit"
            href="mailto:info@fahrschule-kreiner.de"
          >
            info@fahrschule-kreiner.de
          </a>
        </div>
        <p>
          informieren. Der Websitebetreiber nimmt Ihren Datenschutz sehr ernst
          und behandelt Ihre personenbezogenen Daten vertraulich und
          entsprechend der gesetzlichen Vorschriften. Da durch neue Technologien
          und die ständige Weiterentwicklung dieser Webseite Änderungen an
          dieser Datenschutzerklärung vorgenommen werden können, empfehlen wir
          Ihnen sich die Datenschutzerklärung in regelmäßigen Abständen wieder
          durchzulesen.
        </p>
        <p>
          Definitionen der verwendeten Begriffe (z.B. “personenbezogene Daten”
          oder “Verarbeitung”) finden Sie in Art. 4 DSGVO.
        </p>

        <h2 className="text-3xl">Zugriffsdaten</h2>
        <p>
          Wir, der Websitebetreiber bzw. Seitenprovider, erheben aufgrund
          unseres berechtigten Interesses (s. Art. 6 Abs. 1 lit. f. DSGVO) Daten
          über Zugriffe auf die Website und speichern diese als
          „Server-Logfiles“ auf dem Server der Website ab. Folgende Daten werden
          so protokolliert:
        </p>
        <div className="flex flex-col gap-0">
          <span>Besuchte Website</span>
          <span>Uhrzeit zum Zeitpunkt des Zugriffes</span>
          <span>Menge der gesendeten Daten in Byte</span>
          <span>Verwendeter Browser</span>
          <span>Verwendetes Betriebssystem</span>
        </div>
        <p>
          Logfiles werden für maximal 1 Stunde gespeichert und anschließend
          gelöscht. Die Speicherung der Daten erfolgt aus Sicherheitsgründen, um
          z. B. Missbrauchsfälle aufklären zu können. Müssen Daten aus
          Beweisgründen aufgehoben werden, sind sie solange von der Löschung
          ausgenommen bis der Vorfall endgültig geklärt ist.
        </p>

        <h2 className="text-3xl">
          Aktualität und Änderung dieser Datenschutzerklärung
        </h2>
        <p>
          Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Juli
          2025.Durch die Weiterentwicklung unserer Website und Angebote darüber
          oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher
          Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu
          ändern. Die jeweils aktuelle Datenschutzerklärung kann jederzeit auf
          der Website unter{' '}
          <a
            className="text-blue-500"
            href="https://fahrschule-kreiner.de/datenschutz.html"
            target="_blank"
          >
            https://fahrschule-kreiner.de/datenschutz.html
          </a>{' '}
          von Ihnen abgerufen und ausgedruckt werden.
        </p>
      </div>
    </Layout>
  )
}
