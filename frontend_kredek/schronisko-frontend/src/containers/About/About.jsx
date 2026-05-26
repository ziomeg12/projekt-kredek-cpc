import './About.css'
import widoknatatry from '../../assets/widoknatatry.jpg'
function About() {
    return(
        <>
            <section className='about-section' id='about'>
                <h1>O schronisku</h1>
                <p>Góry potrafią zachwycić, ale i zmęczyć. Po wielogodzinnej wędrówce kamienistym szlakiem, gdy wiatr zaczyna przybierać na sile, a słońce powoli chowa się za skalistą granią, nie ma piękniejszego widoku niż majaczące w oddali, ciepłe światło w oknach górskiego schroniska. Schronisko „Fikuśna Chatka”, usytuowane na malowniczej polanie na wysokości 1250 m n.p.m., od pokoleń stanowi bezpieczną przystań dla każdego, kto kocha przestrzeń, wolność i surowe piękno natury.

Nasza chata to harmonijne połączenie regionalnej, drewnianej architektury z surowym, górskim kamieniem. To miejsce z duszą, w którym czas płynie zupełnie innym, spokojniejszym rytmem. Sercem schroniska jest przestronna jadalnia, w której unosi się zapach palonego w kominku drewna oraz tradycyjnej, domowej kuchni. Po dumnym zdobyciu szczytu nie ma nic lepszego niż regenerujący posiłek. Serwujemy tu kultową, kwaśnicę na wędzonym żebru, ręcznie lepione pierogi z jagodami zbieranymi na okolicznych halach oraz słynną szarlotkę na ciepło, której przepis od lat pozostaje naszą słodką tajemnicą.

Schronisko oferuje miejsca noclegowe zarówno w przytulnych, mniejszych pokojach dla rodzin i par, jak i w klasycznych salach wieloosobowych, które sprzyjają integracji oraz snuciu niesamowitych, turystycznych opowieści do późnej nocy. Choć standard pokoi jest prosty i skromny – zgodnie z prawdziwym, schroniskowym duchem – to widok z okna o poranku rekompensuje wszelkie wygody. Wschód słońca rozlewający się nad morzem mgieł w dolinach to spektakl, dla którego warto wstać o świcie.

„Fikuśna Chatka” to idealna baza wypadowa na najważniejsze szczyty pasma, a zimą – raj dla skiturowców i miłośników rakiet śnieżnych. Niezależnie od tego, czy jesteś doświadczonym taternikiem, czy dopiero zaczynasz swoją przygodę z górskimi wędrówkami, nasi pracownicy – rodowici przewodnicy – zawsze chętnie poczęstują Cię kubkiem gorącej herbaty, pomogą przeanalizować mapę i ostrzegą przed załamaniem pogody.

Schronisko to jednak przede wszystkim ludzie i niepowtarzalna atmosfera. Tutaj, przy wspólnym stole, znikają codzienne troski, a zacierają się różnice. Zastępuje je wzajemny szacunek i wspólna pasja do przemierzania świata z plecakiem.

Spakuj buty trekkingowe, zostaw zgiełk miasta na dole i daj się ugościć w miejscu, gdzie gwiazdy na nocnym niebie wydają się być na wyciągnięcie ręki. Czekamy na Ciebie na szlaku!</p>
            </section>
            <img src={widoknatatry} alt='widok na tatry' width="100%"></img>

        </>
    )
}
export default About;