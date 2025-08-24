 // JavaScript-Code hier
 const bingoContainer = document.querySelector('.bingo-container');
 const newButton = document.getElementById('new-button');
 const bingoText = document.querySelector('.bingo-text');

 const stringList1 = 
 ['2.0, 3.0...',
'Als Führungskraft…..mit einem Bein im Gefängnis',
'einzahlen',
'wir haben ein Thema',
'<whatever> Blueprint',
'<whatever> by wire',
'<whatever> -learning',
'<whatever>-as-a-Service',
'<whatever>-wende',
'agil',
'Alliance',
'ambitioniert',
'Am Ende des Tages',
'Analytics',
'antizipieren',
'App',
'approach',
'aufgestellt',
'ausbalanciert',
'Automatisierung',
'autonom',
'Balance',
'Benchmark',
'Big data',
'Blockchain',
'Blog',
'car2x',
'cash flow',
'challenge',
'cloud',
'collaborate',
'commited',
'Compete',
'Connectivity',
'creative',
'customer focus',
'customized',
'cyber <whatever>',
'Data Analytics',
'Data Management',
'data science',
'digital<whatever>',
'diversity',
'durchstarten',
'dynamic',
'dynamisch',
'e-<whatever>',
'early bird',
'E-Cademy',
'Echtzeit',
'Ecosystem',
'effective',
'effizient',
'einbringen',
'Enabler',
'Ende des Tages',
'Engagement',
'Erfolgsfaktor',
'Excellence',
'Expertise',
'Finisher',
'fit for <whatever>',
'flexibel',
'Fokus',
'Footprint',
'game changer',
'ganzheitlich',
'Gemeinsam zum Erfolg',
'Gestensteuerung',
'global',
'Gravity',
'greenfield',
'hands on',
'Herausforderung',
'hochintegriert',
'holisitc',
'improve',
'Impuls',
'Initiative',
'Innovation',
'Intelligent',
'inter<whatever>',
'Internet of Things',
'JOKER!',
'just in time',
'justieren',
'Kapital',
'Karten legen',
'Kernkompetenz',
'Keynote',
'KI/AI',
'Know-how',
'Kollaboration',
'kompatibel',
'Kooperation',
'koordiniert',
'Kreativität',
'langfristig',
'Leadership',
'Lean',
'Leitplanken',
'Marktdurchdringung',
'Mega<whatever>',
'Migration',
'mind set',
'Mission',
'mitgestalten',
'Mitnehmen',
'mobile device',
'Mobilität',
'modular',
'Motivation',
'Multi<whatever>',
'nachhaltig',
'Nachschärfen',
'nachschärfen',
'neue Wege einschlagen',
'Next Generation <whatever>',
'North Star',
'Offenheit',
'OKIDOKI',
'Onboarding ',
'open door',
'over the air',
'Paradigmenwechsel',
'People Mover',
'Performance',
'personalisiert',
'Pionier',
'Pitch',
'Portfolio',
'Potential',
'<whoever> pusht das',
'Predictive <whatever>',
'Qualifikation',
'regenerativ',
'Roadshow',
'Robotics',
'Rollout',
'Schlüsseltechnologien',
'Sharing',
'shopfloor',
'Shopfloor',
'Sicherheit',
'skalierbar',
'Skip level',
'Smart<whatever>',
'social media',
'SPARK',
'speed',
'Spirit',
'Stabilität',
'Startup',
'Strategie',
'strategisch',
'success factors',
'SuperCharge',
'supported',
'Sustainability',
'Synergie',
'tailored',
'Talent Management',
'Teamorientierung',
'Telematik',
'time to market',
'Transaktion',
'Transformation',
'Transparenz',
'Treiber',
'urban',
'Venture',
'Verantwortung',
'vernetzt',
'Vision',
'volatil',
'Wildcard',
'winning team',
'win-win',
'xxx-Thematik',
'Zukunft'];
 
const stringListen = [stringList1];

var bingo_r = [0,0,0,0];
var bingo_s = [0,0,0,0];
var bingo_d = [0,0];

function createTile(value) {
	const tile = document.createElement('div');
	tile.classList.add('bingo-tile');
	tile.textContent = value;
	bingoContainer.appendChild(tile);
	return tile;
}

 function updateTiles() {

	var randomIndex = Math.floor(Math.random() * stringListen.length);
	console.log('Zufälliger Index:', randomIndex);

	const paragraph = document.getElementById('IndexListe');
    paragraph.innerText = randomIndex+1;



	let stringList = stringListen[randomIndex];

	 // Mischen der Stringliste
	 stringList.sort(() => Math.random() - 0.5);

	 // Entfernen aller vorhandenen Kacheln
	 while (bingoContainer.firstChild) {
		 bingoContainer.removeChild(bingoContainer.firstChild);
	 }

	 // Erstellen des 4x4-Arrays für die Kacheln
	 const tilesArray = [];
	 for (let i = 0; i < 4; i++) {
		 const row = [];
		 for (let j = 0; j < 4; j++) {
			 const index = i * 4 + j;
			 const value = stringList[index];
			 const tile = createTile(value);
			 tile.addEventListener('click', toggleTile);
			 row.push(tile);
		 }
		 tilesArray.push(row);
	 }

	 // BINGO-Text ausblenden
	 bingoText.style.display = 'none';

	 // Speichern des aktuellen Zustands im Local Storage
	 saveState();

 }

 function toggleTile() {
	 this.classList.toggle('clicked');
	 checkBingo();

	 // Speichern des aktuellen Zustands im Local Storage
	 saveState();
 }

// Funktion, um eine zufällige Farbe in Hexadezimalformat zu erzeugen
function getRandomColor() {
	const letters = '0123456789ABCDEF';
	let color = '#';
	for (let i = 0; i < 6; i++) {
		color += letters[Math.floor(Math.random() * 16)];
	}
	// console.log(color)
	return color;
}

// Funktion, um ein Array mit zufälligen Farben zu erzeugen
function generateRandomColors(count) {
	let colors = [];
	for (let i = 0; i < count; i++) {
		colors.push(getRandomColor());
	}
	return colors;
}

 function fnc_confetti() {
	const randomColors = generateRandomColors(5); // 5 zufällige Farben generieren

	 confetti({
		 particleCount: 150,
		 spread: 50,
		 colors: randomColors,
		 origin: {
			 y: 0.7
		 }
	 });

	 const audioPlayer1 = document.getElementById('audioPlayer1');
	 audioPlayer1.currentTime = 0;
	 audioPlayer1.play();


 }

 function checkBingo() {
	 const tiles = Array.from(document.querySelectorAll('.bingo-container > div'));
	 // Initialisierung der 4x4-Tabelle mit Nullen
	 let countTable = [
		 [0, 0, 0, 0],
		 [0, 0, 0, 0],
		 [0, 0, 0, 0],
		 [0, 0, 0, 0]
	 ];

	 document.querySelector('.bingo-text').style.display = 'none';

	 // Zählen der markierten Kacheln in den Zeilen und Spalten
	 for (let i = 0; i < tiles.length; i++) {
		 const row = Math.floor(i / 4); // Zeilenindex berechnen
		 const col = i % 4; // Spaltenindex berechnen

		 if (tiles[i].classList.contains('clicked')) {
			 countTable[row][col] = 1;
		 }
	 }

	 // Überprüfen, ob es ein Bingo gibt
	 for (let i = 0; i < 4; i++) {
		 // Überprüfen der Zeilen
		 if (countTable[i].every(count => count === 1)) {
			 console.log('BINGO in Zeile ' + (i + 1));
			 document.querySelector('.bingo-text').style.display = 'block'; // BINGO anzeigen
			if (bingo_r[i] == 0){
				fnc_confetti();
				bingo_r[i] = 1;
			}
		}
		else{
				bingo_r[i] = 0;
			}
		 

		 // Überprüfen der Spalten
		 if (countTable.every(row => row[i] === 1)) {
			 console.log('BINGO in Spalte ' + (i + 1));
			 document.querySelector('.bingo-text').style.display = 'block'; // BINGO anzeigen
			if (bingo_s[i] == 0){
				fnc_confetti();
				bingo_s[i] = 1;
			}
		}
		else{
				bingo_s[i] = 0;
			}
	 }

 
// Überprüfen der Diagonalen (von links oben nach rechts unten)
	 const diagonal1 = [];
	 for (let i = 0; i < 4; i++) {
		 diagonal1.push(countTable[i][i]);
	 }

	 if (diagonal1.every(count => count === 1)) {
		 console.log('BINGO auf der Hauptdiagonale');
		 document.querySelector('.bingo-text').style.display = 'block'; // BINGO anzeigen
		 if (bingo_d[0] == 0){
			 fnc_confetti();
			 bingo_d[0] = 1;
		 }
	 }
	 else{
			 bingo_d[0] = 0;
		 }
	 

	 // Überprüfen der Diagonalen (von rechts oben nach links unten)
	 const diagonal2 = [];
	 for (let i = 0; i < 4; i++) {
		 diagonal2.push(countTable[i][3 - i]);
	 }
	 if (diagonal2.every(count => count === 1)) {
		 console.log('BINGO auf der Nebendiagonale');
		 document.querySelector('.bingo-text').style.display = 'block'; // BINGO anzeigen
		 if (bingo_d[1] == 0){
			 fnc_confetti();
			 bingo_d[1] = 1;
		 }
	 }
	 else{
			 bingo_d[1] = 0;
		 }

 }

 function saveState() {
    const state = [];

    // Durchgehen aller Kacheln und Speichern des Zustands
    document.querySelectorAll('.bingo-tile').forEach(tile => {
        state.push({
            value: tile.textContent,
            clicked: tile.classList.contains('clicked')
        });
    });

    // Zustand der Anzeige speichern
    const bingoTextDisplay = document.querySelector('.bingo-text').style.display === 'block';

    // Inhalt des Paragraphen speichern
    const paragraphContent = document.getElementById('IndexListe').innerText;

    // Speichern des Zustands im Local Storage
    localStorage.setItem('bingoState', JSON.stringify({
        tiles: state,
        bingo_r: bingo_r,
        bingo_s: bingo_s,
        bingo_d: bingo_d,
        bingoTextDisplay: bingoTextDisplay, // Zustand der Anzeige speichern
        paragraphContent: paragraphContent // Paragrapheninhalt speichern
    }));
}

function restoreState() {
    // Überprüfen, ob ein gespeicherter Zustand vorhanden ist
    const stateString = localStorage.getItem('bingoState');
    if (stateString) {
        const state = JSON.parse(stateString);

        // Durchgehen aller gespeicherten Kacheln und Wiederherstellen des Zustands
        document.querySelectorAll('.bingo-tile').forEach((tile, index) => {
            tile.textContent = state.tiles[index].value;
            if (state.tiles[index].clicked) {
                tile.classList.add('clicked');
            } else {
                tile.classList.remove('clicked');
            }
            // Event-Listener erneut anhängen
            tile.addEventListener('click', toggleTile);
        });

        // Wiederherstellen der globalen Variablen
        bingo_r = state.bingo_r; // Verwende die globale Variable
        bingo_s = state.bingo_s; // Verwende die globale Variable
        bingo_d = state.bingo_d; // Verwende die globale Variable

        // Wiederherstellen des Anzeigezustands
        const bingoTextDisplay = state.bingoTextDisplay;
        document.querySelector('.bingo-text').style.display = bingoTextDisplay ? 'block' : 'none';

        // Wiederherstellen des Paragrapheninhalts
        const paragraph = document.getElementById('IndexListe');
        paragraph.innerText = state.paragraphContent;
    }
}





 // Klick-Ereignis für den NEW Button
 newButton.addEventListener('click', updateTiles);

 window.onload = function() {
    restoreState(); // Wiederherstellen des Zustands
};
