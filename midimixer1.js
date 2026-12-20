   /// JavaScript-Datei für die MIDI-Mixer-Webanwendung/////
   ReferencePfad: file:///c%3A/Users/vschw/source/repos/HTML/MidiMixer/midimixer1.js

console.log("MIDI-Mixer Webanwendung geladen");
const midiSpuren = [
    {
        name: "Midi Spur 1",
        midiDatei: null,
        istAufnahme: false, 
        istAbspielbar: false,
        istGestoppt: true,
        position: 0 
    },
    {
        name: "Midi Spur 2",
        midiDatei: null,
        istAufnahme: false,
        istAbspielbar: false,
        istGestoppt: true,  
        position: 0
    },
    {       
        name: "Midi Spur 3",
        midiDatei: null,
        istAufnahme: false,     
        istAbspielbar: false,
        istGestoppt: true,  
        position: 0
    },
    {
        name: "Midi Spur 4",
        midiDatei: null,
        istAufnahme: false,
        istAbspielbar: false,
        istGestoppt: true,  
        position: 0
    }
];
const audioSpuren = [
    {
        name: "Audio Spur 1",   
        audioDatei: null,
        istAufnahme: false,
        istAbspielbar: false,   
        istGestoppt: true,
        position: 0
    },
    {
        name: "Audio Spur 2",
        audioDatei: null,
        istAufnahme: false,
        istAbspielbar: false,
        istGestoppt: true,
        position: 0
    }
];

const midiPlayerIds = ["midiPlayer1", "midiPlayer2", "midiPlayer3", "midiPlayer4"];
const midiInputIds = ["midi-datei-input1", "midi-datei-input2", "midi-datei-input3", "midi-datei-input4"];
const midiAnzeigeIds = ["anzeigespur1", "anzeigespur2", "anzeigespur3", "anzeigespur4"];
const midiFensterIds = ["midifenster1", "midifenster2", "midifenster3", "midifenster4"];
const audioPlayerIds = ["audioPlayer1", "audioPlayer2"];
const audioInputIds = ["audio-datei-input1", "audio-datei-input2"];
const audioAnzeigeIds = ["anzeigeaudiospur1", "anzeigeaudiospur2"];
const audioWaveformIds = ["waveform1", "waveform2"];
const audioZeitIds = ["zeitaudiospur1", "zeitaudiospur2"];
const midiStatusIds = ["statusspur1", "statusspur2", "statusspur3", "statusspur4"];
const audioStatusIds = ["statusaudiospur1", "statusaudiospur2"];
const midiEingangsPegelIds = ["eingangsPegelMidi1", "eingangsPegelMidi2", "eingangsPegelMidi3", "eingangsPegelMidi4"];
const audioEingangsPegelIds = ["eingangsPegelAudio1", "eingangsPegelAudio2"];
const midiMuteButtonIds = ["mute-midi-1", "mute-midi-2", "mute-midi-3", "mute-midi-4"];
const audioMuteButtonIds = ["mute-audio-1", "mute-audio-2"];
const midiProgrammSelectIds = ["midiProgramm1", "midiProgramm2", "midiProgramm3", "midiProgramm4"];
const midiBankMsbSelectIds = ["midiBankMsb1", "midiBankMsb2", "midiBankMsb3", "midiBankMsb4"];
const midiKanalSelectIds = ["midiKanal1", "midiKanal2", "midiKanal3", "midiKanal4"];
const midiInAusOptionId = "__none__";
const midiInAlleOptionId = "__all__";
const internerSynthSpurVolumeIds = ["spurSynthVolume1", "spurSynthVolume2", "spurSynthVolume3", "spurSynthVolume4"];
const internerSynthSpurVolumeWertIds = ["spurSynthVolumeWert1", "spurSynthVolumeWert2", "spurSynthVolumeWert3", "spurSynthVolumeWert4"];
const internerSynthMuteButtonId = "internerSynthMuteButton";
const internerSynthSpurOktaveIds = ["spurSynthOktave1", "spurSynthOktave2", "spurSynthOktave3", "spurSynthOktave4"];
const internerSynthSpurWellenformIds = ["spurSynthWellenform1", "spurSynthWellenform2", "spurSynthWellenform3", "spurSynthWellenform4"];
const zeitrasterUnterteilungSelectId = "gridSubdivisionSelect";
const snapToGridToggleId = "snapToGridToggle";
const midiExportPpqSelectId = "midiExportPpqSelect";
const midiExportTempoBpmInputId = "midiExportTempoBpmInput";
const midiExportTempoMetaToggleId = "midiExportTempoMetaToggle";
const midiExportTrackNameMetaToggleId = "midiExportTrackNameMetaToggle";
const midiMehrspurSpeichernStatusId = "alle-spuren-status";
const projektManifestDateiName = "projekt.midimixer.json";
const projektManifestFormat = "midimixer-project";
const projektManifestVersion = 1;
const projektAutosaveDateiName = "projekt.autosave.midimixer.json";
const projektAutosaveIntervallMs = 30000;
const routingDebugToggleId = "routingDebugToggle";
const routingDebugStatusId = "routingDebugStatus";
const internerSynthStartVolume = 60;
const internerSynthStartOktave = 0;
const internerSynthStartWellenform = "sine";
const internerSynthStartHuellkurve = { attack: 0.015, decay: 0.12, sustain: 0.7, release: 0.12 };
const audioOutSelectId = "audioOutSelect";
const audioOutStatusId = "audioOutStatus";
const audioInSelectId = "audioInSelect";
const audioInStatusId = "audioInStatus";
const midiInSelectId = "midiInSelect";
const midiInStatusId = "midiInStatus";
const midiInDebugStatusId = "midiInDebugStatus";
const midiInDebugToggleButtonId = "midiInDebugToggleButton";
const klaviaturContainerId = "klaviatur-3oktaven";
const klaviaturOktaveInfoId = "klaviatur-oktave-info";
const klaviaturTastenbreiteId = "klaviatur-tastenbreite";
const klaviaturTastenbreiteWertId = "klaviatur-tastenbreite-wert";
const klaviaturFensterId = "klaviatur-fenster";
const klaviaturFensterKopfId = "klaviatur-fenster-kopf";
const generalMidiInstrumente = [
    "Acoustic Grand Piano", "Bright Acoustic Piano", "Electric Grand Piano", "Honky-tonk Piano",
    "Electric Piano 1", "Electric Piano 2", "Harpsichord", "Clavinet",
    "Celesta", "Glockenspiel", "Music Box", "Vibraphone",
    "Marimba", "Xylophone", "Tubular Bells", "Dulcimer",
    "Drawbar Organ", "Percussive Organ", "Rock Organ", "Church Organ",
    "Reed Organ", "Accordion", "Harmonica", "Tango Accordion",
    "Acoustic Guitar (nylon)", "Acoustic Guitar (steel)", "Electric Guitar (jazz)", "Electric Guitar (clean)",
    "Electric Guitar (muted)", "Overdriven Guitar", "Distortion Guitar", "Guitar Harmonics",
    "Acoustic Bass", "Electric Bass (finger)", "Electric Bass (pick)", "Fretless Bass",
    "Slap Bass 1", "Slap Bass 2", "Synth Bass 1", "Synth Bass 2",
    "Violin", "Viola", "Cello", "Contrabass",
    "Tremolo Strings", "Pizzicato Strings", "Orchestral Harp", "Timpani",
    "String Ensemble 1", "String Ensemble 2", "SynthStrings 1", "SynthStrings 2",
    "Choir Aahs", "Voice Oohs", "Synth Voice", "Orchestra Hit",
    "Trumpet", "Trombone", "Tuba", "Muted Trumpet",
    "French Horn", "Brass Section", "SynthBrass 1", "SynthBrass 2",
    "Soprano Sax", "Alto Sax", "Tenor Sax", "Baritone Sax",
    "Oboe", "English Horn", "Bassoon", "Clarinet",
    "Piccolo", "Flute", "Recorder", "Pan Flute",
    "Blown Bottle", "Shakuhachi", "Whistle", "Ocarina",
    "Lead 1 (square)", "Lead 2 (sawtooth)", "Lead 3 (calliope)", "Lead 4 (chiff)",
    "Lead 5 (charang)", "Lead 6 (voice)", "Lead 7 (fifths)", "Lead 8 (bass + lead)",
    "Pad 1 (new age)", "Pad 2 (warm)", "Pad 3 (polysynth)", "Pad 4 (choir)",
    "Pad 5 (bowed)", "Pad 6 (metallic)", "Pad 7 (halo)", "Pad 8 (sweep)",
    "FX 1 (rain)", "FX 2 (soundtrack)", "FX 3 (crystal)", "FX 4 (atmosphere)",
    "FX 5 (brightness)", "FX 6 (goblins)", "FX 7 (echoes)", "FX 8 (sci-fi)",
    "Sitar", "Banjo", "Shamisen", "Koto",
    "Kalimba", "Bag pipe", "Fiddle", "Shanai",
    "Tinkle Bell", "Agogo", "Steel Drums", "Woodblock",
    "Taiko Drum", "Melodic Tom", "Synth Drum", "Reverse Cymbal",
    "Guitar Fret Noise", "Breath Noise", "Seashore", "Bird Tweet",
    "Telephone Ring", "Helicopter", "Applause", "Gunshot"
];
const spurContainerIds = ["midispur1", "midispur2", "midispur3", "midispur4", "audiospur1", "audiospur2"];
const spurPlayerIds = ["midiPlayer1", "midiPlayer2", "midiPlayer3", "midiPlayer4", "audioPlayer1", "audioPlayer2"];
const audioGraphen = {};
let projektOrdnerHandle = null;
let androidProjektOrdnerUri = null;
let projektAutosaveTimerId = null;
let projektAutosaveDebounceTimerId = null;
let midiInDebugResetTimerId = null;
const anzeigeResetTimerIds = {};
const waveformBasisBilder = {};
const audioWaveformRafIds = {};
const audioLeerlaufPlayheadDauerMs = 4000;
const midiFensterBasisBilder = {};
const midiFensterRafIds = {};
const eingangsPegelResetTimerIds = {};
const midiLeerlaufPlayheadDauerMs = 4000;
const audioEingangsMonitor = {
    stream: null,
    geraetId: null,
    context: null,
    quelle: null,
    analyser: null,
    daten: null,
    rafId: null
};
let audioEingangsStreamAnfrage = null;
const buttonZustandsKlassen = ["button-klick-play", "button-klick-stop", "button-klick-vorwaerts", 
                                "button-klick-zurueck", "button-klick-aufnahme", 
                                "button-klick-loeschen", "button-klick-standard", 
                                "button-bestaetigt"];
const midiWiedergabeStatus = midiSpuren.map(() => ({
    events: [],
    dauerMs: 0,
    playheadLoopDauerMs: midiLeerlaufPlayheadDauerMs,
    positionMs: 0,
    isPlaying: false,
    startZeitstempel: 0,
    tempoFaktor: 1,
    timerIds: [],
    endTimerId: null,
    instrumentOverride: -1,
    instrumentBankMsb: -1,
    verwendeteKanaele: [0],
    controllerVolume: 100,
    controllerPan: 64
}));
const midiSpurStumm = midiSpuren.map(() => false);
const audioSpurStumm = audioSpuren.map(() => false);
let soloSpur = null;
// Spur-Index, der im MIDI-Bearbeitungsfenster solo gehoert wird (-1 = kein Solo aktiv).
let midiEditorSoloIndex = -1;
// Solo wirkt sich nur aus, solange das Bearbeitungsfenster tatsaechlich im Fokus ist.
let midiEditorSoloFensterFokussiert = false;
let midiAccessObj = null;
let aktiveMidiAusgabe = null;
let aktiveMidiEingaenge = [];
let internerMidiSynthDispatcher = null;
let internerMidiSynthZaehler = null;
let internerMidiSynthSpuren = midiSpuren.map(() => null);
let internerSynthGlobalMute = false;
let internerSynthGlobalVolume = internerSynthStartVolume;
let internerSynthGlobalOktave = internerSynthStartOktave;
let internerSynthGlobalWellenform = internerSynthStartWellenform;
const internerSynthSpurVolumes = midiSpuren.map(() => internerSynthStartVolume);
const internerSynthSpurOktaven = midiSpuren.map(() => internerSynthStartOktave);
const internerSynthSpurWellenformen = midiSpuren.map(() => internerSynthStartWellenform);
const internerSynthSpurHuellkurven = midiSpuren.map(() => ({ ...internerSynthStartHuellkurve }));
let wellenformKontextMenue = null;
let wellenformKontextAktivesSelect = null;
let wellenformKontextAktiverTrigger = null;
let globalAudioContext = null;
let transportAudioZeitOffsetMs = 0;
let transportPerformanceZeitOffsetMs = 0;
let transportZeitLetzterWertMs = 0;
let transportZeitAudioStatus = null;
let aktiverAudioOutputId = "default";
let audioAusgangRoutingVeraendert = false;
let aktiverAudioInputId = "default";
let midiOutLedTimerId = null;
let routingDebugAktiv = false;
let routingDebugTimerId = null;
let midiInDebugAktiv = true;

function holeOderErzeugeGemeinsamenAudioContext() {
    if (globalAudioContext) {
        return globalAudioContext;
    }

    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextKlasse) {
        return null;
    }

    globalAudioContext = new AudioContextKlasse();
    const performanceZeitMs = performance.now();
    transportAudioZeitOffsetMs = performanceZeitMs - (globalAudioContext.currentTime * 1000);
    transportPerformanceZeitOffsetMs = 0;
    transportZeitLetzterWertMs = performanceZeitMs;
    transportZeitAudioStatus = globalAudioContext.state;
    globalAudioContext.addEventListener("statechange", holeTransportZeitMs);
    void setzeSinkIdAufContext(globalAudioContext, aktiverAudioOutputId);
    return globalAudioContext;
}

function holeTransportZeitMs() {
    const performanceZeitMs = performance.now();
    if (!globalAudioContext) {
        return performanceZeitMs;
    }

    const audioZeitMs = globalAudioContext.currentTime * 1000;
    const audioLaeuft = globalAudioContext.state === "running";
    if ((audioLaeuft && transportZeitAudioStatus !== "running")
        || (!audioLaeuft && transportZeitAudioStatus === "running")) {
        const kontinuierlicheZeitMs = transportZeitAudioStatus === "running"
            ? audioZeitMs + transportAudioZeitOffsetMs
            : performanceZeitMs + transportPerformanceZeitOffsetMs;
        if (audioLaeuft) {
            transportAudioZeitOffsetMs = kontinuierlicheZeitMs - audioZeitMs;
        } else {
            transportPerformanceZeitOffsetMs = kontinuierlicheZeitMs - performanceZeitMs;
        }
    }

    transportZeitAudioStatus = globalAudioContext.state;
    transportZeitLetzterWertMs = audioLaeuft
        ? audioZeitMs + transportAudioZeitOffsetMs
        : performanceZeitMs + transportPerformanceZeitOffsetMs;
    return transportZeitLetzterWertMs;
}

function blinkesMidiOutLed() {
    const led = document.getElementById("midiOutSignalLed");
    if (!led) return;
    led.classList.add("aktiv");
    if (midiOutLedTimerId) {
        clearTimeout(midiOutLedTimerId);
    }
    midiOutLedTimerId = setTimeout(() => {
        led.classList.remove("aktiv");
        midiOutLedTimerId = null;
    }, 80);
}
const midiAufnahmeStatus = midiSpuren.map(() => ({
    startZeitstempel: 0,
    anzeigeStartZeitstempel: 0,
    events: [],
    verwendeteKanaele: new Set([0]),
    tempEvents: [],
    tempDauerMs: 0,
    tempDatei: null,
    baselineEvents: [],
    baselineDauerMs: 0,
    baselineDatei: null,
    baselineIstAbspielbar: false,
    baselineAnzeige: "",
    baselineVerwendeteKanaele: [],
    wiedergabeNachLoeschenFortsetzen: false
}));

// Audio-Aufnahme-Variablen
const audioAufnahmeStatus = audioSpuren.map(() => ({
    istAufnahmeLauf: false,
    finalisierungPromise: null,
    finalisierungAufloesen: null,
    mediaRecorder: null,
    audioChunks: [],
    audioStream: null,
    startZeitstempel: 0,
    trackingTimerId: null,
    pegelContext: null,
    pegelQuelle: null,
    pegelAnalyser: null,
    pegelDaten: null,
    pegelRafId: null
}));
const audioLeerlaufStatus = audioSpuren.map(() => ({
    isPlaying: false,
    startZeitstempel: 0,
    positionMs: 0,
    loopDauerMs: audioLeerlaufPlayheadDauerMs,
    tempoFaktor: 1
}));

// Metronom-Variablen
let metronomAktiv = false;
let metronomTempo = 120;
let metronomTimerId = null;
let metronomAudioContext = null;
let metronomGain = null;
let metronomLautstaerke = 0.3;
let metronomVorzaehlerPiepser = 4;
let metronomVorzaehlerAktiv = false;
const metronomVorzaehlerSelectId = "metronomeCountInSelect";
const metronomVolumeReglerId = "metronomeVolumeRegler";
const metronomVolumeWertId = "metronomeVolumeWert";
let zeitrasterUnterteilungenProSchlag = 4;
let snapToGridAktiv = false;
const midiExportOptionen = {
    ticksProViertel: 480,
    tempoBpm: 120,
    schreibeTempoMeta: true,
    schreibeSpurnameMeta: true
};
const midiAufnahmeStartet = midiSpuren.map(() => false);
const audioAufnahmeStartet = audioSpuren.map(() => false);
let metronomAutoDurchAufnahme = false;
let metronomAutoDurchLeerlauf = false;
let metronomAutoDurchAudioLeerlauf = false;
let alleSpurenSteuerungVersion = 0;
const midiAufnahmeMitMetronom = midiSpuren.map(() => false);
const audioAufnahmeMitMetronom = audioSpuren.map(() => false);
const midiLeerlaufMitMetronom = midiSpuren.map(() => false);
const audioLeerlaufMitMetronom = audioSpuren.map(() => false);
let metronomNahtlosStartAktiv = false;
let metronomNahtlosStartBeatCounter = 0;
const aktiveKlaviaturNoten = new Map();
const klaviaturStartNote = 21;
const klaviaturEndNote = 108;
let klaviaturWeissTasteBreitePx = 30;
const klaviaturWeissTasteMinBreitePx = 15;
const klaviaturWeissTasteMaxBreitePx = 60;
const canvasHintergrund = "#000000";
const canvasRaster = "#5f5f5f";
const canvasGelbAkzent = "#f8ff6a";
const canvasGelbPlayhead = "#fff16a";
const fensterRasterTakteFix = 8;
const fensterRasterSchlaegeProTakt = 4;
let aktuellesFensterRasterTakte = fensterRasterTakteFix;
const fensterGesamtTakteMax = 300;
let fensterSeiteStartMs = 0;
const dekodierteWellenformBuffer = new WeakMap();
let eventfensterResizeDebounceId = null;

const midiAufnahmeFensterName = "MidiMixerAufnahmeFenster";
const midiBearbeitungsFensterName = "MidiBearbeitungsFenster";
const midiAufnahmeFensterKanalName = "midimixer-aufnahme-fenster";//ÜbersichtsFenster
const huellkurvenFensterName = "HuellkurvenFenster";
const huellkurvenFensterKanalName = "midimixer-huellkurven-fenster";

const midiAufnahmeFensterSnapshotIntervallMs = 120;
const midiAufnahmeFensterTakte = 300;

let midiAufnahmeFensterRef = null;
let midiBearbeitungsFensterRef = null;
let huellkurvenFensterRef = null;
let huellkurvenFensterKanal = null;
let midiAufnahmeFensterKanal = null;
let midiAufnahmeFensterSnapshotTimerId = null;
let midiAufnahmeFensterZuletztGesendetMs = 0;
let midiAufnahmeFensterManuellerAktivIndex = -1;
const midiAufnahmeFensterLetzteEventAnzahl = midiSpuren.map(() => -1);
const midiAufnahmeFensterLetzteDauerMs = midiSpuren.map(() => -1);
const midiEditorHistorie = {
    undoStack: [],
    redoStack: [],
    maxEintraege: 120,
    replayAktiv: false
};
const alleSpurenSyncStatus = {
    aktiv: false,
    startZeitMs: 0,
    dauerMs: 0,
    cursorDauerMs: 0,
    geschwindigkeit: 1,
    startOffsetMs: 0,
    resumeMoeglich: false,
    resumeBeatCounter: 0,
    resumeStartOffsetMs: 0
};

function schliesseOffeneMidiZusatzfenster() {
    if (midiAufnahmeFensterRef && !midiAufnahmeFensterRef.closed) {
        try {
            midiAufnahmeFensterRef.close();
        } catch (_error) {
            // Ignorieren: Browser kann das Schliessen in Sonderfaellen blockieren.
        }
    }
    midiAufnahmeFensterRef = null;

    if (midiBearbeitungsFensterRef && !midiBearbeitungsFensterRef.closed) {
        try {
            midiBearbeitungsFensterRef.close();
        } catch (_error) {
            // Ignorieren: Browser kann das Schliessen in Sonderfaellen blockieren.
        }
    }
    midiBearbeitungsFensterRef = null;

    if (huellkurvenFensterRef && !huellkurvenFensterRef.closed) {
        try {
            huellkurvenFensterRef.close();
        } catch (_error) {
            // Ignorieren: Browser kann das Schliessen in Sonderfaellen blockieren.
        }
    }
    huellkurvenFensterRef = null;
}

window.addEventListener("beforeunload", schliesseOffeneMidiZusatzfenster);

///////////////////////////////////////////////////////////////////////////////////////
///////////////Generische Funktionen für MIDI-Spuren (Index-basiert)//////////////////////

function zurueckspulenMidiSpur(index) {
    console.log("Zuruckspulen Spur " + (index + 1));
    springeMidiRelativ(index, -5);
    aktualisiereStatus(midiStatusIds[index], "Zurueck gespult");
    aktualisiereMidiFensterPlayhead(index);
}

function stopMidiSpur(index) {
    console.log("Stop Spur " + (index + 1));
    midiAufnahmeStartet[index] = false;
    metronomVorzaehlerAktiv = false;
    metronomNahtlosStartAktiv = false;
    stoppeMetronomDurchStopAktion();
    stoppeMidiWiedergabe(index, false);
    if (stoppeMidiAufnahme(index)) {
        aktualisiereMidiFensterPlayhead(index);
        return;
    }
    aktualisiereStatus(midiStatusIds[index], "Gestoppt");
    aktualisiereMidiFensterPlayhead(index);
}

function holeVorwaertsSprungSekunden() {
    // Zwei Takte auf der festen 120-BPM-Fensterzeitbasis (wie bei den Cursor-Positionswerten ueblich),
    // damit der Sprung unabhaengig vom aktuellen Tempo immer exakt 2 Takte entspricht.
    const schlaegeProTakt = Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4);
    return (60 / 120) * schlaegeProTakt * 2;
}

function vorwartsMidiSpur(index) {
    console.log("Vorwarts Spur " + (index + 1));
    springeMidiRelativ(index, holeVorwaertsSprungSekunden());
    aktualisiereStatus(midiStatusIds[index], "Vorwaerts gespult (2 Takte)");
    aktualisiereMidiFensterPlayhead(index);
}

async function playMidiSpur(index) {
    console.log("Play Spur " + (index + 1));
    const status = midiWiedergabeStatus[index];
    if (status && status.isPlaying) {
        return;
    }

    const vorzaehlerOk = await warteAufVorzahlerFuerWiedergabe(midiStatusIds[index]);
    if (!vorzaehlerOk) {
        return;
    }

    starteMidiWiedergabe(index);
}

function aufnahmeMidiSpur(index) {
    console.log("Aufnahme Spur " + (index + 1));
    void toggleMidiAufnahme(index);
}

function loeschenMidiSpur(index) {
    console.log("Loeschen Spur " + (index + 1));
    midiSpuren[index].midiDatei = null;
    midiSpuren[index].istAbspielbar = false;
    stoppeMidiWiedergabe(index, true);
    midiWiedergabeStatus[index].events = [];
    midiWiedergabeStatus[index].dauerMs = 0;
    bereinigePlayer(midiPlayerIds[index]);
    document.getElementById('anzeigespur' + (index + 1)).textContent = 'Dateien anzeigen';
    aktualisiereStatus(midiStatusIds[index], "Leer");
    setzeEingangsPegel(midiEingangsPegelIds[index], 0);
    zeichneLeeresMidiFenster(midiFensterIds[index]);
}

///////////////Wrapper-Funktionen für MIDI-Spuren 1-4//////////////////////

function zuruckspulenspur1() { zurueckspulenMidiSpur(0); }
function stopspur1() { stopMidiSpur(0); }
function vorwartsspur1() { vorwartsMidiSpur(0); }
function playspur1() { void playMidiSpur(0); }
function aufnahmespur1() { void aufnahmeMidiSpur(0); }
function loeschenspur1() { loeschenMidiSpur(0); }

function zuruckspulenspur2() { zurueckspulenMidiSpur(1); }
function stopspur2() { stopMidiSpur(1); }
function vorwartsspur2() { vorwartsMidiSpur(1); }
function playspur2() { void playMidiSpur(1); }
function aufnahmespur2() { void aufnahmeMidiSpur(1); }
function loeschenspur2() { loeschenMidiSpur(1); }

function zuruckspulenspur3() { zurueckspulenMidiSpur(2); }
function stopspur3() { stopMidiSpur(2); }
function vorwartsspur3() { vorwartsMidiSpur(2); }
function playspur3() { void playMidiSpur(2); }
function aufnahmespur3() { void aufnahmeMidiSpur(2); }
function loeschenspur3() { loeschenMidiSpur(2); }

function zuruckspulenspur4() { zurueckspulenMidiSpur(3); }
function stopspur4() { stopMidiSpur(3); }
function vorwartsspur4() { vorwartsMidiSpur(3); }
function playspur4() { void playMidiSpur(3); }
function aufnahmespur4() { void aufnahmeMidiSpur(3); }
function loeschenspur4() { loeschenMidiSpur(3); }

///////////////Generische Funktionen für Audio-Spuren (Index-basiert)//////////////////////

function zurueckspulenAudioSpur(index) {
    console.log("Zuruckspulen Audio Spur " + (index + 1));
    const player = document.getElementById(audioPlayerIds[index]);
    springeRelativ(player, -5);
    synchronisiereAudioCursorMitPlayer(index, player, true);
    if (player && !player.paused) {
        starteAudioCursor(index, audioLeerlaufStatus[index] ? audioLeerlaufStatus[index].positionMs : 0);
    }
    aktualisiereStatus(audioStatusIds[index], "Zurueck gespult");
    aktualisiereWaveformPlayhead(index);
    aktualisiereZeitAnzeigeFuerIndex(index);
}

function stopAudioSpur(index) {
    console.log("Stop Audio Spur " + (index + 1));
    audioAufnahmeStartet[index] = false;
    metronomVorzaehlerAktiv = false;
    metronomNahtlosStartAktiv = false;
    stoppeMetronomDurchStopAktion();
    const player = document.getElementById(audioPlayerIds[index]);
    if (player) {
        player.pause();
    }
    stoppeAudioLeerlauf(index);
    if (stoppeAudioAufnahme(index)) {
        aktualisiereWaveformPlayhead(index);
        aktualisiereZeitAnzeigeFuerIndex(index);
        return;
    }
    aktualisiereStatus(audioStatusIds[index], "Gestoppt");
    aktualisiereWaveformPlayhead(index);
    aktualisiereZeitAnzeigeFuerIndex(index);
}

function vorwartsAudioSpur(index) {
    console.log("Vorwarts Audio Spur " + (index + 1));
    const player = document.getElementById(audioPlayerIds[index]);
    springeRelativ(player, 5);
    synchronisiereAudioCursorMitPlayer(index, player, true);
    if (player && !player.paused) {
        starteAudioCursor(index, audioLeerlaufStatus[index] ? audioLeerlaufStatus[index].positionMs : 0);
    }
    aktualisiereStatus(audioStatusIds[index], "Vorwaerts gespult");
    aktualisiereWaveformPlayhead(index);
    aktualisiereZeitAnzeigeFuerIndex(index);
}

async function playAudioSpur(index) {
    console.log("Play Audio Spur " + (index + 1));
    const vorzaehlerOk = await warteAufVorzahlerFuerWiedergabe(audioStatusIds[index]);
    if (!vorzaehlerOk) {
        return;
    }

    const player = document.getElementById(audioPlayerIds[index]);
    if (!player || !player.src) {
        starteAudioLeerlauf(index);
        aktualisiereWaveformPlayhead(index);
        return;
    }

    stoppeAudioLeerlauf(index);

    try {
        await bereiteWiedergabeVor(audioPlayerIds[index]);
        await player.play();
        starteAudioCursor(index, (Number.isFinite(player.currentTime) ? player.currentTime : 0) * 1000);
        aktualisiereStatus(audioStatusIds[index], "Spielt");
    } catch (_error) {
        try {
            player.load();
            await bereiteWiedergabeVor(audioPlayerIds[index]);
            await player.play();
            starteAudioCursor(index, (Number.isFinite(player.currentTime) ? player.currentTime : 0) * 1000);
            aktualisiereStatus(audioStatusIds[index], "Spielt");
        } catch (_errorZwei) {
            aktualisiereStatus(audioStatusIds[index], "Play Fehler");
        }
    }
}

async function aufnahmeAudioSpur(index) {
    console.log("Aufnahme Audio Spur " + (index + 1));

    if (!audioSpuren[index]) {
        return;
    }

    if (audioSpuren[index].istAufnahme) {
        audioAufnahmeStartet[index] = false;
        metronomVorzaehlerAktiv = false;
        metronomNahtlosStartAktiv = false;
        stoppeAudioAufnahme(index);
        return;
    }

    if (audioAufnahmeStartet[index]) {
        audioAufnahmeStartet[index] = false;
        metronomVorzaehlerAktiv = false;
        metronomNahtlosStartAktiv = false;
        stoppeMetronomFuerAudioAufnahme(index);
        aktualisiereStatus(audioStatusIds[index], "Aufnahme aus");
        return;
    }

    // Waehrend Vorzaehler darf der Cursor der Zielspur nicht laufen.
    stoppeAudioLeerlauf(index, true);
    const zielPlayer = document.getElementById(audioPlayerIds[index]);
    if (zielPlayer && !zielPlayer.paused) {
        zielPlayer.pause();
        zielPlayer.currentTime = 0;
    }
    stoppeWaveformAnimation(index);
    aktualisiereWaveformPlayhead(index);

    await bereiteSynthUndMetronomVor();
    audioAufnahmeStartet[index] = true;
    aktualisiereStatus(audioStatusIds[index], "Vorzahler...");
    const vorzaehlerOk = await spieleVorzahlerPiepser(true, (schlag, gesamt) => {
        if (audioAufnahmeStartet[index] && !audioSpuren[index].istAufnahme) {
            aktualisiereStatus(audioStatusIds[index], "Vorzahler " + String(schlag) + "/" + String(gesamt) + "...");
        }
    });

    if (!vorzaehlerOk || !audioAufnahmeStartet[index] || audioSpuren[index].istAufnahme) {
        audioAufnahmeStartet[index] = false;
        if (!audioSpuren[index].istAufnahme) {
            aktualisiereStatus(audioStatusIds[index], "Aufnahme aus");
        }
        return;
    }

    if (!audioAufnahmeStartet[index] || audioSpuren[index].istAufnahme) {
        audioAufnahmeStartet[index] = false;
        if (!audioSpuren[index].istAufnahme) {
            aktualisiereStatus(audioStatusIds[index], "Aufnahme aus");
        }
        return;
    }

    audioAufnahmeStartet[index] = false;
    audioSpuren[index].istAufnahme = true;
    aktualisiereAudioButtonStatus(index);
    await beginneAudioAufnahme(index);
}

function loeschenAudioSpur(index) {
    console.log("Loeschen Audio Spur " + (index + 1));
    stoppeAudioLeerlauf(index, true);
    audioSpuren[index].audioDatei = null;
    audioSpuren[index].istAbspielbar = false;
    audioEventLaengenMs[index] = null;
    stoppeWaveformAnimation(index);
    bereinigePlayer(audioPlayerIds[index]);
    aktualisiereAnzeige(audioAnzeigeIds[index], 'Dateien anzeigen');
    aktualisiereStatus(audioStatusIds[index], "Leer");
    setzeEingangsPegel(audioEingangsPegelIds[index], 0);
    zeichneLeereWellenform(audioWaveformIds[index]);
    zeichnePlayhead(audioWaveformIds[index], 0);
    aktualisiereZeitAnzeige(audioZeitIds[index], 0, 0);
    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
}

///////////////Wrapper-Funktionen für Audio-Spuren 1-2//////////////////////

function zuruckspulenaudiospur1() { zurueckspulenAudioSpur(0); }
function stopaudiospur1() { stopAudioSpur(0); }
function vorwartsaudiospur1() { vorwartsAudioSpur(0); }
function playaudiospur1() { void playAudioSpur(0); }
function aufnahmeaudiospur1() { void aufnahmeAudioSpur(0); }
function loeschenaudiospur1() { loeschenAudioSpur(0); }

function zuruckspulenaudiospur2() { zurueckspulenAudioSpur(1); }
function stopaudiospur2() { stopAudioSpur(1); }
function vorwartsaudiospur2() { vorwartsAudioSpur(1); }
function playaudiospur2() { void playAudioSpur(1); }
function aufnahmeaudiospur2() { void aufnahmeAudioSpur(1); }
function loeschenaudiospur2() { loeschenAudioSpur(1); }

function verbergeAlleLoeschabfragen() {
    const abfragen = document.querySelectorAll('.fenster-loeschabfrage');
    abfragen.forEach((abfrage) => {
        abfrage.classList.remove('sichtbar');
        abfrage.setAttribute('aria-hidden', 'true');
        delete abfrage.dataset.aktion;
    });
}

function zeigeLoeschabfrage(button, aktionsName) {
    if (!button) {
        return;
    }

    const wrapper = button.closest('.spur-fenster-wrapper, .audio-fenster-mit-zeit');
    if (!wrapper) {
        return;
    }

    const abfrage = wrapper.querySelector('.fenster-loeschabfrage');
    if (!abfrage) {
        return;
    }

    const canvas = wrapper.querySelector("canvas.midi-fenster");
    const index = canvas ? midiFensterIds.indexOf(canvas.id) : -1;
    const hatTemporarenTake = index >= 0
        && midiAufnahmeStatus[index]
        && midiAufnahmeStatus[index].tempEvents.length > 0;
    let tempAktionen = abfrage.querySelector('.temporare-midi-aktionen');
    const fragenText = abfrage.querySelector(':scope > span:not(.temporare-midi-aktionen)');
    const standardAktionen = abfrage.querySelectorAll(':scope > .fenster-loeschabfrage-button');

    if (hatTemporarenTake && !tempAktionen) {
        tempAktionen = document.createElement('span');
        tempAktionen.className = 'temporare-midi-aktionen';

        const tempLoeschen = document.createElement('button');
        tempLoeschen.type = 'button';
        tempLoeschen.className = 'fenster-loeschabfrage-button';
        tempLoeschen.textContent = 'Eingefügte löschen';
        tempLoeschen.addEventListener('click', () => {
            loescheTemporarenMidiTake(index);
            verbergeAlleLoeschabfragen();
        });
        tempAktionen.appendChild(tempLoeschen);

        const mischen = document.createElement('button');
        mischen.type = 'button';
        mischen.className = 'fenster-loeschabfrage-button';
        mischen.textContent = 'Mischen';
        mischen.addEventListener('click', () => {
            void fuehreMidiTakeMitSpurZusammen(index);
            verbergeAlleLoeschabfragen();
        });
        tempAktionen.appendChild(mischen);
        abfrage.appendChild(tempAktionen);
    } else if (!hatTemporarenTake && tempAktionen) {
        tempAktionen.remove();
        tempAktionen = null;
    }

    if (fragenText) {
        fragenText.textContent = hatTemporarenTake ? "Eingefügte Events:" : "Original löschen?";
    }
    standardAktionen.forEach((aktion) => {
        aktion.style.display = hatTemporarenTake ? "none" : "";
    });

    const warSichtbar = abfrage.classList.contains('sichtbar');
    verbergeAlleLoeschabfragen();

    if (warSichtbar) {
        return;
    }

    abfrage.dataset.aktion = aktionsName;
    abfrage.classList.add('sichtbar');
    abfrage.setAttribute('aria-hidden', 'false');
}

function bestaetigeLoeschabfrage(button) {
    if (!button) {
        return;
    }

    const abfrage = button.closest('.fenster-loeschabfrage');
    if (!abfrage) {
        return;
    }

    const aktionsName = abfrage.dataset.aktion;
    if (aktionsName && typeof window[aktionsName] === 'function') {
        window[aktionsName]();
    }

    verbergeAlleLoeschabfragen();
}

function verwerfeLoeschabfrage(button) {
    if (!button) {
        return;
    }

    const abfrage = button.closest('.fenster-loeschabfrage');
    if (!abfrage) {
        return;
    }

    abfrage.classList.remove('sichtbar');
    abfrage.setAttribute('aria-hidden', 'true');
    delete abfrage.dataset.aktion;
}

async function warteAufVorzahlerFuerWiedergabe(statusId) {
    if (!metronomAktiv) {
        return true;
    }

    await bereiteSynthUndMetronomVor();
    aktualisiereStatus(statusId, "Vorzahler...");
    const vorzaehlerOk = await spieleVorzahlerPiepser(false, (schlag, gesamt) => {
        aktualisiereStatus(statusId, "Vorzahler " + String(schlag) + "/" + String(gesamt) + "...");
    });

    if (!vorzaehlerOk) {
        aktualisiereStatus(statusId, "Start abgebrochen");
    }

    return vorzaehlerOk;
}

///////////////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", initialisiereDateiLaden);

function initialisiereDateiLaden() {
    initialisiereSpurRegler();
    initialisiereStatusAnzeigen();
    initialisiereSpurMuteButtons();
    initialisiereRangeReglerMausradUndSkala();
    initialisiereEingangsPegelanzeigen();
    initialisiereSpurButtonStatus();
    initialisiereSequenzerOptionen();
    initialisiereMidiFenster();
    initialisiereMidiPlayerEvents();
    initialisiereAudioAusgabe();
    initialisiereAudioEingabe();
    initialisiereInternerSynthRegler();
    initialisiereInternerSynthBedienfeld();
    initialisiereInternerSynthMuteButton();
    initialisiereInternerSynthMasterRegler();
    initialisiereMidiAusgabe();
    initialisiereMidiProgrammAuswahl();
    initialisiereMidiBankAuswahl();
    initialisiereMidiKanalAuswahl();
    initialisiereWellenformen();
    initialisiereAudioPlayerEvents();
    initialisiereZeitAnzeigen();
    initialisiereButtonKlickFeedback();
    initialisiereMetronom();
    initialisiereRoutingDebugAnzeige();
    initialisiereMidiInDiagnoseSteuerung();
    initialisiereKlaviatur();
    initialisiereKlaviaturFensterToggle();
    initialisiereKlaviaturFensterDrag();
    initialisiereMidiAufnahmeFensterSync();
    initialisiereHuellkurvenFensterSync();
    initialisiereResponsiveEventfenster();

    midiInputIds.forEach((inputId, index) => {
        registriereDateiInput(inputId, (event) => ladeMidiDatei(index, event));
    });

    audioInputIds.forEach((inputId, index) => {
        registriereDateiInput(inputId, (event) => ladeAudioDatei(index, event));
    });

    initialisiereTastatursteuerung();
    vorinitialisiereAudio();
}

// Erzeugt AudioContext, Synths und Metronom schon beim Start und weckt sie bei der ersten Nutzereingabe auf,
// damit die teure Erstinitialisierung nicht erst waehrend der ersten Aufnahme passiert.
function vorinitialisiereAudio() {
    try {
        createMetronomAudioContext();
        holeInterneSynthInstanzen(true);
        holeOderErzeugeInternenSynth();
    } catch (_error) {
        // Vorinitialisierung ist optional; der normale Pfad initialisiert bei Bedarf.
    }

    const aufwecken = () => {
        document.removeEventListener("pointerdown", aufwecken, true);
        document.removeEventListener("keydown", aufwecken, true);
        void bereiteSynthUndMetronomVor();
    };
    document.addEventListener("pointerdown", aufwecken, true);
    document.addEventListener("keydown", aufwecken, true);
}

function schreibeRoutingDebugStatus(text) {
    const ausgabe = document.getElementById(routingDebugStatusId);
    if (!ausgabe) {
        return;
    }

    ausgabe.textContent = text;
}

function meldeRoutingDebug(quelle, ziel, nachricht) {
    if (!routingDebugAktiv) {
        return;
    }

    const jetzt = new Date();
    const hh = String(jetzt.getHours()).padStart(2, "0");
    const mm = String(jetzt.getMinutes()).padStart(2, "0");
    const ss = String(jetzt.getSeconds()).padStart(2, "0");
    const midiText = Array.isArray(nachricht)
        ? nachricht.map((wert) => String(Number(wert) & 0xFF)).join(" ")
        : "-";

    schreibeRoutingDebugStatus("Routing " + hh + ":" + mm + ":" + ss + " | " + quelle + " -> " + ziel + " | " + midiText);

    if (routingDebugTimerId) {
        clearTimeout(routingDebugTimerId);
    }

    routingDebugTimerId = setTimeout(() => {
        routingDebugTimerId = null;
        if (routingDebugAktiv) {
            schreibeRoutingDebugStatus("Routing: warte auf Event");
        }
    }, 1500);
}

function initialisiereRoutingDebugAnzeige() {
    const toggle = document.getElementById(routingDebugToggleId);
    if (!toggle || toggle.dataset.debugBound) {
        return;
    }

    toggle.checked = false;
    routingDebugAktiv = false;
    schreibeRoutingDebugStatus("Routing");

    toggle.addEventListener("change", () => {
        routingDebugAktiv = Boolean(toggle.checked);
        if (routingDebugTimerId) {
            clearTimeout(routingDebugTimerId);
            routingDebugTimerId = null;
        }
        schreibeRoutingDebugStatus(routingDebugAktiv ? "Routing: warte auf Event" : "Routing");
    });

    toggle.dataset.debugBound = "true";
}

function baueMidiAufnahmeFensterHtml() {
    const basisUrl = String(window.location.href || "");
    return [
        "<!DOCTYPE html>",
        "<html lang=\"de\">",
        "<head>",
        "<meta charset=\"UTF-8\">",
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "<base href=\"" + basisUrl + "\">",
        "<title>Übersichtfenster</title>",
        "<link rel=\"stylesheet\" href=\"mixer-hauptfenster.css\">",
        "</head>",
        "<body>",
        "<main class=\"aufnahme-layout\">",
        "<header class=\"aufnahme-kopf\">",
        "<h1>Übersichtfenster</h1>",
        "<p>Live-Darstellung der MIDI-Spuren im Raster</p>",
        "<div class=\"aufnahme-steuerung\">",
        "<label for=\"aufnahmeSpurFokus\">Spurfokus</label>",
        "<select id=\"aufnahmeSpurFokus\" class=\"aufnahme-select\">",
        "<option value=\"-1\">Automatisch</option>",
        "<option value=\"0\">Midi Spur 1</option>",
        "<option value=\"1\">Midi Spur 2</option>",
        "<option value=\"2\">Midi Spur 3</option>",
        "<option value=\"3\">Midi Spur 4</option>",
        "</select>",
        "<label class=\"aufnahme-checkbox\" for=\"aufnahmePinToggle\">",
        "<input type=\"checkbox\" id=\"aufnahmePinToggle\"> Fenster anpinnen",
        "</label>",
        "<label for=\"aufnahmeGridSubdivision\">Quantisierung</label>",
        "<select id=\"aufnahmeGridSubdivision\" class=\"aufnahme-select\">",
        "<option value=\"1\">1/4</option>",
        "<option value=\"2\">1/8</option>",
        "<option value=\"4\" selected>1/16</option>",
        "<option value=\"8\">1/32</option>",
        "<option value=\"16\">1/64</option>",
        "</select>",
        "<output id=\"aufnahmeTakteStatus\" class=\"aufnahme-status\">Raster: 300 Takte</output>",
        "<button type=\"button\" id=\"aufnahmeMetronomToggle\" class=\"aufnahme-button\" aria-pressed=\"false\">Metronom: aus</button>",
        "<button type=\"button\" id=\"aufnahmeAnsichtToggle\" class=\"aufnahme-button\">Kompakt</button>",
        "<output id=\"aufnahmeAnsichtStatus\" class=\"aufnahme-status\">Ansicht: Normal</output>",
        "<output id=\"aufnahmePinStatus\" class=\"aufnahme-status\">Pin aus</output>",
        "</div>",
        "</header>",
        "<section id=\"aufnahmeRaster\" class=\"aufnahme-raster\">",
        "<article class=\"aufnahme-spur\" data-spur-index=\"0\">",
        "<div class=\"aufnahme-spur-kopf\">Midi Spur 1</div>",
        "<div class=\"aufnahme-spur-scroll\"><canvas id=\"aufnahme-midifenster1\" class=\"aufnahme-canvas\" width=\"640\" height=\"52\"></canvas></div>",
        "</article>",
        "<article class=\"aufnahme-spur\" data-spur-index=\"1\">",
        "<div class=\"aufnahme-spur-kopf\">Midi Spur 2</div>",
        "<div class=\"aufnahme-spur-scroll\"><canvas id=\"aufnahme-midifenster2\" class=\"aufnahme-canvas\" width=\"640\" height=\"52\"></canvas></div>",
        "</article>",
        "<article class=\"aufnahme-spur\" data-spur-index=\"2\">",
        "<div class=\"aufnahme-spur-kopf\">Midi Spur 3</div>",
        "<div class=\"aufnahme-spur-scroll\"><canvas id=\"aufnahme-midifenster3\" class=\"aufnahme-canvas\" width=\"640\" height=\"52\"></canvas></div>",
        "</article>",
        "<article class=\"aufnahme-spur\" data-spur-index=\"3\">",
        "<div class=\"aufnahme-spur-kopf\">Midi Spur 4</div>",
        "<div class=\"aufnahme-spur-scroll\"><canvas id=\"aufnahme-midifenster4\" class=\"aufnahme-canvas\" width=\"640\" height=\"52\"></canvas></div>",
        "</article>",
        "</section>",
        "</main>",
        "<script defer src=\"mixer-hauptfenster.js\"></script>",
        "</body>",
        "</html>"
    ].join("");
}

function erzeugeMidiEditorEventId() {
    return "evt-" + String(Date.now()) + "-" + String(Math.floor(Math.random() * 1e6));
}

function holeMidiEditorSpurIndex(vorgeschlagen) {
    const index = Number(vorgeschlagen);
    if (Number.isFinite(index) && index >= 0 && index < midiSpuren.length) {
        return index;
    }

    const fokus = holeFokussierteMidiSpurIndex();
    if (fokus >= 0 && fokus < midiSpuren.length) {
        return fokus;
    }

    return 0;
}

function kloneMidiEventsFuerHistorie(index) {
    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events)) {
        return [];
    }

    return status.events.map((eintrag) => {
        const message = Array.isArray(eintrag && eintrag.message) ? eintrag.message.slice(0, 3) : [0, 0, 0];
        while (message.length < 3) {
            message.push(0);
        }

        return {
            timeMs: Math.max(0, Number(eintrag && eintrag.timeMs) || 0),
            message: [
                (Number(message[0]) || 0) & 0xFF,
                (Number(message[1]) || 0) & 0x7F,
                (Number(message[2]) || 0) & 0x7F
            ],
            eventId: typeof (eintrag && eintrag.eventId) === "string" ? eintrag.eventId : undefined
        };
    });
}

function sindMidiEventListenGleich(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
        return false;
    }

    for (let i = 0; i < a.length; i += 1) {
        const links = a[i];
        const rechts = b[i];
        if (!links || !rechts) {
            return false;
        }

        if ((Number(links.timeMs) || 0) !== (Number(rechts.timeMs) || 0)) {
            return false;
        }

        const leftId = typeof links.eventId === "string" ? links.eventId : "";
        const rightId = typeof rechts.eventId === "string" ? rechts.eventId : "";
        if (leftId !== rightId) {
            return false;
        }

        const lm = Array.isArray(links.message) ? links.message : [];
        const rm = Array.isArray(rechts.message) ? rechts.message : [];
        if ((lm[0] || 0) !== (rm[0] || 0) || (lm[1] || 0) !== (rm[1] || 0) || (lm[2] || 0) !== (rm[2] || 0)) {
            return false;
        }
    }

    return true;
}

function sendeMidiEditorHistorieStatus() {
    if (!midiAufnahmeFensterKanal) {
        return;
    }

    midiAufnahmeFensterKanal.postMessage({
        type: "editorHistoryStatus",
        undoCount: midiEditorHistorie.undoStack.length,
        redoCount: midiEditorHistorie.redoStack.length
    });
}

function merkeMidiEditorHistorie(index, beforeEvents, afterEvents, aktion) {
    if (midiEditorHistorie.replayAktiv) {
        return;
    }

    if (sindMidiEventListenGleich(beforeEvents, afterEvents)) {
        return;
    }

    midiEditorHistorie.undoStack.push({
        trackIndex: index,
        action: aktion,
        beforeEvents,
        afterEvents
    });

    if (midiEditorHistorie.undoStack.length > midiEditorHistorie.maxEintraege) {
        midiEditorHistorie.undoStack.splice(0, midiEditorHistorie.undoStack.length - midiEditorHistorie.maxEintraege);
    }

    midiEditorHistorie.redoStack = [];
    sendeMidiEditorHistorieStatus();
}

function wendeMidiEditorOperationMitHistorie(index, aktion, operation) {
    const spurIndex = holeMidiEditorSpurIndex(index);
    const beforeEvents = kloneMidiEventsFuerHistorie(spurIndex);
    operation(spurIndex);
    const afterEvents = kloneMidiEventsFuerHistorie(spurIndex);
    merkeMidiEditorHistorie(spurIndex, beforeEvents, afterEvents, aktion);
}

function fuehreMidiEditorUndoAus() {
    if (midiEditorHistorie.undoStack.length === 0) {
        sendeMidiEditorHistorieStatus();
        return false;
    }

    const eintrag = midiEditorHistorie.undoStack.pop();
    if (!eintrag) {
        sendeMidiEditorHistorieStatus();
        return false;
    }

    midiEditorHistorie.replayAktiv = true;
    setzeMidiEditorSpurEvents(eintrag.trackIndex, eintrag.beforeEvents);
    midiEditorHistorie.replayAktiv = false;

    midiEditorHistorie.redoStack.push(eintrag);
    sendeMidiEditorHistorieStatus();
    return true;
}

function fuehreMidiEditorRedoAus() {
    if (midiEditorHistorie.redoStack.length === 0) {
        sendeMidiEditorHistorieStatus();
        return false;
    }

    const eintrag = midiEditorHistorie.redoStack.pop();
    if (!eintrag) {
        sendeMidiEditorHistorieStatus();
        return false;
    }

    midiEditorHistorie.replayAktiv = true;
    setzeMidiEditorSpurEvents(eintrag.trackIndex, eintrag.afterEvents);
    midiEditorHistorie.replayAktiv = false;

    midiEditorHistorie.undoStack.push(eintrag);
    sendeMidiEditorHistorieStatus();
    return true;
}

function erstelleProjektAutosaveSnapshot() {
    return {
        format: projektManifestFormat,
        version: projektManifestVersion,
        type: "autosave-snapshot",
        gespeichertAm: new Date().toISOString(),
        optionen: {
            metronomTempo: Number(metronomTempo) || 120,
            metronomVorzaehlerPiepser: Number(metronomVorzaehlerPiepser) || 4,
            zeitrasterUnterteilungenProSchlag: Number(zeitrasterUnterteilungenProSchlag) || 1,
            snapToGridAktiv: Boolean(snapToGridAktiv),
            wiederholung: {
                aktiv: Boolean(globaleWiederholungAktiv),
                startSchritt: globaleWiederholungStartSchritt,
                endeSchritt: globaleWiederholungEndeSchritt
            }
        },
        midiSpuren: midiSpuren.map((spur, index) => ({
            index,
            name: spur.name,
            lautstaerke: leseProjektReglerWert(index, "volumenregler"),
            panorama: leseProjektReglerWert(index, "panoramaregler"),
            midiKanalModus: holeMidiKanalModus(index),
            stumm: Boolean(midiSpurStumm[index]),
            synthVolume: internerSynthSpurVolumes[index],
            synthOktave: internerSynthSpurOktaven[index],
            synthWellenform: String(internerSynthSpurWellenformen[index] || internerSynthStartWellenform),
            synthHuellkurve: { ...internerSynthSpurHuellkurven[index] },
            events: kloneMidiEventsFuerHistorie(index)
        })),
        audioSpuren: audioSpuren.map((spur, index) => ({
            index,
            name: spur.name,
            lautstaerke: leseProjektReglerWert(midiSpuren.length + index, "volumenregler"),
            panorama: leseProjektReglerWert(midiSpuren.length + index, "panoramaregler"),
            stumm: Boolean(audioSpurStumm[index]),
            dateiName: spur.audioDatei && spur.audioDatei.name ? spur.audioDatei.name : null,
            bearbeitung: holeAktiveAudioBearbeitung(index)
                ? { ...holeAktiveAudioBearbeitung(index).params }
                : null
        }))
    };
}

async function schreibeProjektAutosaveSnapshot() {
    if (!projektOrdnerHandle && !androidProjektOrdnerUri) {
        return false;
    }

    try {
        const snapshotText = JSON.stringify(erstelleProjektAutosaveSnapshot(), null, 2);
        if (androidProjektOrdnerUri) {
            await schreibeAndroidDateiInOrdner(
                androidProjektOrdnerUri,
                new File([snapshotText], projektAutosaveDateiName, { type: "application/json" })
            );
            return true;
        }
        const fileHandle = await projektOrdnerHandle.getFileHandle(projektAutosaveDateiName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(snapshotText);
        await writable.close();
        return true;
    } catch (error) {
        console.error("Projekt-Autosave konnte nicht gespeichert werden:", error);
        return false;
    }
}

function planeProjektAutosaveSnapshot() {
    if (!projektOrdnerHandle && !androidProjektOrdnerUri) {
        return;
    }

    if (projektAutosaveDebounceTimerId) {
        clearTimeout(projektAutosaveDebounceTimerId);
    }

    projektAutosaveDebounceTimerId = setTimeout(() => {
        projektAutosaveDebounceTimerId = null;
        void schreibeProjektAutosaveSnapshot();
    }, 1600);
}

function starteProjektAutosave() {
    if (!projektOrdnerHandle && !androidProjektOrdnerUri) {
        return;
    }

    if (projektAutosaveTimerId) {
        return;
    }

    projektAutosaveTimerId = setInterval(() => {
        void schreibeProjektAutosaveSnapshot();
    }, projektAutosaveIntervallMs);

    void schreibeProjektAutosaveSnapshot();
}

function uebernehmeMidiEditorAenderungGlobal(index) {
    const status = midiWiedergabeStatus[index];
    if (!status) {
        return;
    }

    zeichneMidiFensterAusEvents(midiFensterIds[index], status.events, status.dauerMs);
    aktualisiereMidiFensterPlayhead(index);

    // Wenn die Spur bereits laeuft, Event-Planung ab aktueller Position neu aufbauen,
    // damit Aenderungen aus dem Editor sofort hoerbar werden.
    if (status.isPlaying) {
        const aktuellePositionMs = Math.max(0, holeMidiPositionsZeit(index));
        stoppeMidiWiedergabe(index, false, aktuellePositionMs);
        starteMidiWiedergabe(index);
    }

    // Snapshot wird als globale Projekt-Aenderung an alle Zusatzfenster verteilt.
    sendeMidiFensterSnapshotAnAufnahmeFenster(true, index);
    planeProjektAutosaveSnapshot();
}

function setzeMidiEditorSpurEvents(index, events) {
    const status = midiWiedergabeStatus[index];
    if (!status) {
        return;
    }

    const normalisiert = Array.isArray(events)
        ? events
            .filter((eintrag) => eintrag && Number.isFinite(Number(eintrag.timeMs)) && Array.isArray(eintrag.message))
            .map((eintrag) => {
                const message = eintrag.message.slice(0, 3);
                while (message.length < 3) {
                    message.push(0);
                }

                return {
                    timeMs: Math.max(0, Number(eintrag.timeMs) || 0),
                    message: [
                        (Number(message[0]) || 0) & 0xFF,
                        (Number(message[1]) || 0) & 0x7F,
                        (Number(message[2]) || 0) & 0x7F
                    ],
                    eventId: typeof eintrag.eventId === "string" ? eintrag.eventId : undefined
                };
            })
            .sort((a, b) => a.timeMs - b.timeMs)
        : [];

    status.events = normalisiert;
    status.dauerMs = normalisiert.length > 0
        ? Math.max(0, Number(normalisiert[normalisiert.length - 1].timeMs) || 0)
        : 0;
    status.positionMs = Math.max(0, Math.min(status.positionMs || 0, status.dauerMs > 0 ? status.dauerMs : holeFensterPlayheadDauerMs()));
    midiSpuren[index].istAbspielbar = normalisiert.length > 0;
    midiSpuren[index].midiDatei = null;

    uebernehmeMidiEditorAenderungGlobal(index);
}

function fuegeMidiEditorNoteEin(index, zeitMs, note, velocity, dauerMs, eventId) {
    const status = midiWiedergabeStatus[index];
    if (!status) {
        return;
    }

    const kanalModus = holeMidiKanalModus(index);
    const kanal = kanalModus >= 0 && kanalModus <= 15 ? kanalModus : 0;
    const noteNummer = Math.max(0, Math.min(127, Number(note) || 0));
    const velocityNummer = Math.max(1, Math.min(127, Number(velocity) || 96));
    const startMs = Math.max(0, Number(zeitMs) || 0);
    const laengeInput = Number(dauerMs);
    const laengeMs = Number.isFinite(laengeInput) && laengeInput > 0
        ? laengeInput
        : Math.max(1, holeRasterSchrittMs());
    const endeMs = startMs + laengeMs;
    const id = typeof eventId === "string" && eventId.length > 0 ? eventId : erzeugeMidiEditorEventId();

    const basisEvents = Array.isArray(status.events) ? status.events.slice() : [];
    const bereinigte = basisEvents.filter((eintrag) => eintrag && eintrag.eventId !== id);
    bereinigte.push(
        { timeMs: startMs, message: [0x90 | kanal, noteNummer, velocityNummer], eventId: id },
        { timeMs: endeMs, message: [0x80 | kanal, noteNummer, 0], eventId: id }
    );

    setzeMidiEditorSpurEvents(index, bereinigte);
}

function verschiebeMidiEditorNote(index, eventId, alteZeitMs, alteNote, neueZeitMs, neueNote, durationMs) {
    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events) || status.events.length === 0) {
        return;
    }

    const events = status.events.slice().sort((a, b) => a.timeMs - b.timeMs);
    let onIndex = -1;

    if (typeof eventId === "string" && eventId.length > 0) {
        onIndex = events.findIndex((eintrag) => {
            if (!eintrag || eintrag.eventId !== eventId || !Array.isArray(eintrag.message)) {
                return false;
            }

            const statusByte = eintrag.message[0] & 0xF0;
            return statusByte === 0x90 && (Number(eintrag.message[2]) || 0) > 0;
        });
    }

    if (onIndex < 0) {
        const zielZeit = Math.max(0, Number(alteZeitMs) || 0);
        const zielNote = Math.max(0, Math.min(127, Number(alteNote) || 0));
        const toleranzMs = Math.max(100, holeRasterSchrittMs() * 1.5);
        let besteDistanz = Number.POSITIVE_INFINITY;

        events.forEach((eintrag, idx) => {
            if (!eintrag || !Array.isArray(eintrag.message)) {
                return;
            }

            const statusByte = eintrag.message[0] & 0xF0;
            const velocity = Number(eintrag.message[2]) || 0;
            const note = Number(eintrag.message[1]) || 0;
            if (statusByte !== 0x90 || velocity <= 0 || note !== zielNote) {
                return;
            }

            const distanz = Math.abs((Number(eintrag.timeMs) || 0) - zielZeit);
            if (distanz <= toleranzMs && distanz < besteDistanz) {
                besteDistanz = distanz;
                onIndex = idx;
            }
        });
    }

    if (onIndex < 0) {
        return;
    }

    const onEvent = events[onIndex];
    const onMessage = Array.isArray(onEvent.message) ? onEvent.message.slice(0, 3) : [0x90, 60, 96];
    const kanal = onMessage[0] & 0x0F;
    const noteAlt = onMessage[1] & 0x7F;
    const alteStartZeit = Math.max(0, Number(onEvent.timeMs) || 0);

    let offIndex = -1;
    for (let i = onIndex + 1; i < events.length; i += 1) {
        const eintrag = events[i];
        if (!eintrag || !Array.isArray(eintrag.message)) {
            continue;
        }

        const statusByte = eintrag.message[0] & 0xF0;
        const kanalWert = eintrag.message[0] & 0x0F;
        const noteWert = eintrag.message[1] & 0x7F;
        const velocityWert = eintrag.message[2] & 0x7F;

        if (kanalWert !== kanal || noteWert !== noteAlt) {
            continue;
        }

        if (statusByte === 0x80 || (statusByte === 0x90 && velocityWert === 0)) {
            offIndex = i;
            break;
        }

        if (statusByte === 0x90 && velocityWert > 0) {
            break;
        }
    }

    const angeforderteLaenge = Number(durationMs);
    let laengeMs = Number.isFinite(angeforderteLaenge) && angeforderteLaenge > 0
        ? Math.max(1, angeforderteLaenge)
        : 0;

    if (laengeMs <= 0 && offIndex >= 0) {
        laengeMs = Math.max(1, (Number(events[offIndex].timeMs) || 0) - alteStartZeit);
    }

    if (laengeMs <= 0) {
        laengeMs = Math.max(1, holeRasterSchrittMs());
    }

    const neueStartZeit = Math.max(0, Number(neueZeitMs) || 0);
    const neueEndeZeit = neueStartZeit + laengeMs;
    const neueNoteNummer = Math.max(0, Math.min(127, Number(neueNote) || noteAlt));
    const id = typeof onEvent.eventId === "string" && onEvent.eventId.length > 0
        ? onEvent.eventId
        : erzeugeMidiEditorEventId();

    onEvent.timeMs = neueStartZeit;
    onEvent.message = [0x90 | kanal, neueNoteNummer, (onMessage[2] & 0x7F) || 96];
    onEvent.eventId = id;

    if (offIndex >= 0) {
        events[offIndex].timeMs = neueEndeZeit;
        events[offIndex].message = [0x80 | kanal, neueNoteNummer, 0];
        events[offIndex].eventId = id;
    } else {
        events.push({ timeMs: neueEndeZeit, message: [0x80 | kanal, neueNoteNummer, 0], eventId: id });
    }

    setzeMidiEditorSpurEvents(index, events);
}

// Setzt die Startzeiten mehrerer Noten in einem Schritt (ein Undo-Eintrag, ein Snapshot). Die Laenge bleibt erhalten.
function setzeMidiEditorNotenStartzeiten(index, zeiten) {
    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events) || !Array.isArray(zeiten)) {
        return;
    }

    const alleEvents = status.events.map((eintrag) => Object.assign({}, eintrag));
    const istOn = (eintrag) => Array.isArray(eintrag.message) && (eintrag.message[0] & 0xF0) === 0x90 && eintrag.message[2] > 0;
    const istOff = (eintrag) => Array.isArray(eintrag.message)
        && ((eintrag.message[0] & 0xF0) === 0x80 || ((eintrag.message[0] & 0xF0) === 0x90 && eintrag.message[2] === 0));
    const benutzt = new Set();

    // Zuerst alle Paare anhand der Originalzeiten zuordnen; aufgenommene Events haben oft keine eventId.
    const zuordnungen = [];
    zeiten.forEach((ziel) => {
        if (!ziel || !Number.isFinite(Number(ziel.timeMs))) {
            return;
        }

        let on = null;
        if (typeof ziel.eventId === "string" && ziel.eventId.length > 0) {
            on = alleEvents.find((eintrag) => !benutzt.has(eintrag) && eintrag.eventId === ziel.eventId && istOn(eintrag)) || null;
        }

        if (!on && Number.isFinite(Number(ziel.oldTimeMs))) {
            let beste = Number.POSITIVE_INFINITY;
            alleEvents.forEach((eintrag) => {
                if (benutzt.has(eintrag) || !istOn(eintrag) || (eintrag.message[1] & 0x7F) !== (Number(ziel.note) & 0x7F)) {
                    return;
                }

                const distanz = Math.abs(eintrag.timeMs - Number(ziel.oldTimeMs));
                if (distanz < 1 && distanz < beste) {
                    beste = distanz;
                    on = eintrag;
                }
            });
        }

        if (!on) {
            return;
        }

        const kanalWert = on.message[0] & 0x0F;
        const noteWert = on.message[1] & 0x7F;
        let off = null;
        alleEvents.slice().sort((a, b) => a.timeMs - b.timeMs).some((eintrag) => {
            if (benutzt.has(eintrag) || eintrag === on || eintrag.timeMs < on.timeMs
                || (eintrag.message[0] & 0x0F) !== kanalWert || (eintrag.message[1] & 0x7F) !== noteWert) {
                return false;
            }

            if (istOn(eintrag)) {
                return true;
            }

            if (istOff(eintrag)) {
                off = eintrag;
                return true;
            }

            return false;
        });

        benutzt.add(on);
        if (off) {
            benutzt.add(off);
        }
        zuordnungen.push({ on, off, ziel, alteLaenge: off ? Math.max(1, off.timeMs - on.timeMs) : 0 });
    });

    zuordnungen.forEach((eintrag) => {
        const startMs = Math.max(0, Number(eintrag.ziel.timeMs));
        const laengeMs = Number(eintrag.ziel.durationMs) > 0
            ? Number(eintrag.ziel.durationMs)
            : (eintrag.alteLaenge || Math.max(1, holeRasterSchrittMs()));
        eintrag.on.timeMs = startMs;
        if (eintrag.off) {
            eintrag.off.timeMs = startMs + laengeMs;
        }
    });

    setzeMidiEditorSpurEvents(index, alleEvents);
}

function setzeMidiEditorNoteVelocity(index, eventId, velocity, zeitMs, note) {
    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events) || status.events.length === 0) {
        return;
    }

    const velocityNummer = Math.max(1, Math.min(127, Math.round(Number(velocity)) || 96));
    const events = status.events.slice();
    let onIndex = -1;

    if (typeof eventId === "string" && eventId.length > 0) {
        onIndex = events.findIndex((eintrag) => {
            if (!eintrag || eintrag.eventId !== eventId || !Array.isArray(eintrag.message)) {
                return false;
            }

            const statusByte = eintrag.message[0] & 0xF0;
            return statusByte === 0x90 && (Number(eintrag.message[2]) || 0) > 0;
        });
    }

    // Fallback fuer Events ohne (oder mit abweichender) eventId: naechstgelegenes Note-On
    // mit gleicher Note innerhalb einer Zeit-Toleranz suchen (z. B. importierte MIDI-Spuren).
    if (onIndex < 0) {
        const zielZeit = Math.max(0, Number(zeitMs) || 0);
        const zielNote = Math.max(0, Math.min(127, Number(note) || 0));
        const toleranzMs = Math.max(100, holeRasterSchrittMs() * 1.5);
        let besteDistanz = Number.POSITIVE_INFINITY;

        events.forEach((eintrag, idx) => {
            if (!eintrag || !Array.isArray(eintrag.message)) {
                return;
            }

            const statusByte = eintrag.message[0] & 0xF0;
            const eintragVelocity = Number(eintrag.message[2]) || 0;
            const eintragNote = Number(eintrag.message[1]) || 0;
            if (statusByte !== 0x90 || eintragVelocity <= 0 || eintragNote !== zielNote) {
                return;
            }

            const distanz = Math.abs((Number(eintrag.timeMs) || 0) - zielZeit);
            if (distanz <= toleranzMs && distanz < besteDistanz) {
                besteDistanz = distanz;
                onIndex = idx;
            }
        });
    }

    if (onIndex < 0) {
        return;
    }

    const onEvent = events[onIndex];
    events[onIndex] = {
        timeMs: onEvent.timeMs,
        message: [onEvent.message[0], onEvent.message[1], velocityNummer],
        eventId: onEvent.eventId
    };

    setzeMidiEditorSpurEvents(index, events);
}

function loescheMidiEditorNote(index, eventId, zeitMs, note) {
    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events) || status.events.length === 0) {
        return;
    }

    const events = status.events.slice().sort((a, b) => a.timeMs - b.timeMs);

    if (typeof eventId === "string" && eventId.length > 0) {
        const gefiltert = events.filter((eintrag) => {
            return !(eintrag && typeof eintrag.eventId === "string" && eintrag.eventId === eventId);
        });

        if (gefiltert.length !== events.length) {
            setzeMidiEditorSpurEvents(index, gefiltert);
            return;
        }
    }

    const zielZeit = Math.max(0, Number(zeitMs) || 0);
    const zielNote = Math.max(0, Math.min(127, Number(note) || 0));
    const toleranzMs = Math.max(100, holeRasterSchrittMs() * 1.5);
    let onIndex = -1;
    let besteDistanz = Number.POSITIVE_INFINITY;

    events.forEach((eintrag, idx) => {
        if (!eintrag || !Array.isArray(eintrag.message) || eintrag.message.length < 3) {
            return;
        }

        const statusByte = eintrag.message[0] & 0xF0;
        const velocity = eintrag.message[2] & 0x7F;
        const noteWert = eintrag.message[1] & 0x7F;
        if (statusByte !== 0x90 || velocity <= 0 || noteWert !== zielNote) {
            return;
        }

        const distanz = Math.abs((Number(eintrag.timeMs) || 0) - zielZeit);
        if (distanz <= toleranzMs && distanz < besteDistanz) {
            besteDistanz = distanz;
            onIndex = idx;
        }
    });

    if (onIndex < 0) {
        return;
    }

    const onEvent = events[onIndex];
    const kanal = onEvent.message[0] & 0x0F;
    const noteWert = onEvent.message[1] & 0x7F;
    let offIndex = -1;

    for (let i = onIndex + 1; i < events.length; i += 1) {
        const eintrag = events[i];
        if (!eintrag || !Array.isArray(eintrag.message) || eintrag.message.length < 3) {
            continue;
        }

        const statusByte = eintrag.message[0] & 0xF0;
        const kanalWert = eintrag.message[0] & 0x0F;
        const noteEintrag = eintrag.message[1] & 0x7F;
        const velocityEintrag = eintrag.message[2] & 0x7F;

        if (kanalWert !== kanal || noteEintrag !== noteWert) {
            continue;
        }

        if (statusByte === 0x80 || (statusByte === 0x90 && velocityEintrag === 0)) {
            offIndex = i;
            break;
        }

        if (statusByte === 0x90 && velocityEintrag > 0) {
            break;
        }
    }

    const entfernt = events.filter((_eintrag, idx) => idx !== onIndex && idx !== offIndex);
    setzeMidiEditorSpurEvents(index, entfernt);
}

function initialisiereMidiAufnahmeFensterSync() {
    if (typeof BroadcastChannel === "undefined") {
        return;
    }

    if (!midiAufnahmeFensterKanal) {
        midiAufnahmeFensterKanal = new BroadcastChannel(midiAufnahmeFensterKanalName);
        midiAufnahmeFensterKanal.addEventListener("message", (event) => {
            const daten = event && event.data ? event.data : null;
            if (!daten || typeof daten.type !== "string") {
                return;
            }

            if (daten.type === "ready" || daten.type === "requestSnapshot") {
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, Number(daten.activeIndex));
                sendeMidiEditorHistorieStatus();
                return;
            }

            if (daten.type === "setActiveTrack") {
                const index = Number(daten.activeIndex);
                midiAufnahmeFensterManuellerAktivIndex = Number.isFinite(index) && index >= 0 && index < midiFensterIds.length
                    ? index
                    : -1;
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "setSoloTrack") {
                setzeMidiEditorSoloTrack(Number(daten.trackIndex));
                return;
            }

            if (daten.type === "setSoloWindowFocus") {
                setzeMidiEditorSoloFensterFokus(Boolean(daten.focused));
                return;
            }

            if (daten.type === "setSubdivision") {
                const neueTeilung = leseRasterUnterteilungen(daten.subdivision);
                zeitrasterUnterteilungenProSchlag = neueTeilung;
                const rasterSelect = document.getElementById(zeitrasterUnterteilungSelectId);
                if (rasterSelect) {
                    rasterSelect.value = String(neueTeilung);
                }
                void aktualisiereZeitrasterAlleSpuren();
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "setGlobalRepeat") {
                const aktivBox = document.getElementById("globaleWiederholungAktiv");
                const startRegler = document.getElementById("globaleWiederholungStart");
                const endeRegler = document.getElementById("globaleWiederholungEnde");
                if (aktivBox && startRegler && endeRegler) {
                    const maxSchritt = fensterGesamtTakteMax * holeWiederholungSchritteProTakt();
                    let start = Math.max(0, Math.min(maxSchritt, Number(daten.startStep) || 0));
                    let ende = Math.max(0, Math.min(maxSchritt, Number(daten.endStep) || 0));
                    if (ende <= start) {
                        if (start >= maxSchritt) {
                            start = maxSchritt - 1;
                        }
                        ende = start + 1;
                    }
                    aktivBox.checked = Boolean(daten.enabled);
                    startRegler.value = String(start);
                    endeRegler.value = String(ende);
                    endeRegler.dispatchEvent(new Event("input", { bubbles: true }));
                }
                return;
            }

            if (daten.type === "setCursorMs") {
                setzeMidiCursorPositionFuerEditor(Number(daten.timeMs));
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "alleStartStop") {
                void toggleAlleSpurenStartStop().then(() => {
                    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                });
                return;
            }

            if (daten.type === "editorAddNoteEvent") {
                wendeMidiEditorOperationMitHistorie(daten.trackIndex, "add", (spurIndex) => {
                    fuegeMidiEditorNoteEin(
                        spurIndex,
                        Number(daten.timeMs),
                        Number(daten.note),
                        Number(daten.velocity),
                        Number(daten.durationMs),
                        typeof daten.eventId === "string" ? daten.eventId : undefined
                    );
                });
                return;
            }

            if (daten.type === "editorMoveNoteEvent") {
                wendeMidiEditorOperationMitHistorie(daten.trackIndex, "move", (spurIndex) => {
                    verschiebeMidiEditorNote(
                        spurIndex,
                        typeof daten.eventId === "string" ? daten.eventId : undefined,
                        Number(daten.oldTimeMs),
                        Number(daten.oldNote),
                        Number(daten.timeMs),
                        Number(daten.note),
                        Number(daten.durationMs)
                    );
                });
                return;
            }

            if (daten.type === "editorQuantizeNoteEvents") {
                wendeMidiEditorOperationMitHistorie(daten.trackIndex, "quantize", (spurIndex) => {
                    setzeMidiEditorNotenStartzeiten(spurIndex, daten.events);
                });
                return;
            }

            if (daten.type === "editorDeleteNoteEvent") {
                wendeMidiEditorOperationMitHistorie(daten.trackIndex, "delete", (spurIndex) => {
                    loescheMidiEditorNote(
                        spurIndex,
                        typeof daten.eventId === "string" ? daten.eventId : undefined,
                        Number(daten.timeMs),
                        Number(daten.note)
                    );
                });
                return;
            }

            if (daten.type === "editorSetVelocity") {
                wendeMidiEditorOperationMitHistorie(daten.trackIndex, "velocity", (spurIndex) => {
                    setzeMidiEditorNoteVelocity(
                        spurIndex,
                        typeof daten.eventId === "string" ? daten.eventId : undefined,
                        Number(daten.velocity),
                        Number(daten.timeMs),
                        Number(daten.note)
                    );
                });
                return;
            }

            if (daten.type === "editorUndo") {
                fuehreMidiEditorUndoAus();
                return;
            }

            if (daten.type === "editorRedo") {
                fuehreMidiEditorRedoAus();
                return;
            }

            if (daten.type === "setMetronomeEnabled") {
                const aktiv = Boolean(daten.enabled);
                if (aktiv && !metronomAktiv) {
                    metronomNahtlosStartAktiv = false;
                    starteMetronom();
                } else if (!aktiv && metronomAktiv) {
                    stoppeMetronom();
                }
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "alleZurueck") {
                setzeAlleSpurenZurueck();
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "alleStop") {
                stoppeAlleSpuren(false);
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                return;
            }

            if (daten.type === "alleStart") {
                void starteAlleSpurenUeberButton().then(() => {
                    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                });
                return;
            }

            if (daten.type === "alleZweiTakteZurueck") {
                void zurueckSpringenAlleSpuren().then(() => {
                    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                });
                return;
            }

            if (daten.type === "alleVorwaerts") {
                void vorwartsAlleSpuren().then(() => {
                    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                });
                return;
            }

            if (daten.type === "alleZurueck") {
                setzeAlleSpurenZurueck();
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
            }
        });
    }
}

function setzeMidiCursorPositionFuerEditor(timeMs) {
    const spieltBereits = midiWiedergabeStatus.some((status) => Boolean(status && status.isPlaying));
    if (spieltBereits) {
        return;
    }

    const cursorDauerMs = Math.max(1, holeFensterPlayheadDauerMs());
    const quantisiertMs = quantisiereZeitMs(timeMs);
    const zielMs = Math.max(0, Math.min(cursorDauerMs, Number.isFinite(quantisiertMs) ? quantisiertMs : 0));

    midiWiedergabeStatus.forEach((status, index) => {
        if (!status) {
            return;
        }

        status.positionMs = zielMs;
        aktualisiereMidiFensterPlayhead(index);
    });
}

function ermittleMidiAufnahmeCursorMs(index) {
    const status = midiWiedergabeStatus[index];
    if (!status) {
        return 0;
    }

    if (midiSpuren[index] && midiSpuren[index].istAufnahme) {
        const aufnahme = midiAufnahmeStatus[index];
        const startZeit = aufnahme ? Number(aufnahme.anzeigeStartZeitstempel) : 0;
        if (!Number.isFinite(startZeit) || startZeit <= 0) {
            return 0;
        }

        return Math.max(0, holeTransportZeitMs() - startZeit);
    }

    if (alleSpurenSyncStatus.aktiv && alleSpurenSyncStatus.dauerMs > 0) {
        const verstrichenMs = Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs);
        return Math.max(0, alleSpurenSyncStatus.startOffsetMs + (verstrichenMs * alleSpurenSyncStatus.geschwindigkeit));
    }

    return Math.max(0, holeMidiPositionsZeit(index));
}

function sammleMidiFensterSnapshot(force = false) {
    const spuren = [];

    midiFensterIds.forEach((_canvasId, index) => {
        const status = midiWiedergabeStatus[index] || null;
        const events = holeMidiLiveEvents(index);
        const aufnahme = midiAufnahmeStatus[index];
        const basisDauerMs = status && Number.isFinite(status.dauerMs) ? Math.max(0, status.dauerMs) : 0;
        const tempDauerMs = aufnahme && Number.isFinite(aufnahme.tempDauerMs) ? Math.max(0, aufnahme.tempDauerMs) : 0;
        const dauerMs = Math.max(basisDauerMs, tempDauerMs);
        const eventAnzahl = events.length;
        const gerundeteDauerMs = Math.round(dauerMs);
        const eventsGeaendert = force
            || midiAufnahmeFensterLetzteEventAnzahl[index] !== eventAnzahl
            || midiAufnahmeFensterLetzteDauerMs[index] !== gerundeteDauerMs;

        let noteEvents = null;
        if (eventsGeaendert) {
            // Ein Durchlauf statt Suche pro Note: ordnet jedem Note-On sein naechstes Note-Off (gleicher Kanal/Ton) zu.
            const noteOffZeiten = new Map();
            const offeneNoten = new Map();
            for (let i = 0; i < events.length; i += 1) {
                const kandidat = events[i];
                if (!kandidat || !Array.isArray(kandidat.message) || kandidat.message.length < 3) {
                    continue;
                }

                const statusByte = kandidat.message[0] & 0xF0;
                const schluessel = ((kandidat.message[0] & 0x0F) * 128) + (kandidat.message[1] & 0x7F);
                const velocityWert = kandidat.message[2] & 0x7F;
                if (statusByte === 0x90 && velocityWert > 0) {
                    offeneNoten.set(schluessel, i);
                } else if (statusByte === 0x80 || statusByte === 0x90) {
                    const startIdx = offeneNoten.get(schluessel);
                    if (startIdx !== undefined) {
                        noteOffZeiten.set(startIdx, Math.max(0, Number(kandidat.timeMs) || 0));
                        offeneNoten.delete(schluessel);
                    }
                }
            }

            const findeNoteOffZeitMs = (startIndex) => {
                const zeit = noteOffZeiten.get(startIndex);
                return zeit === undefined ? null : zeit;
            };

            noteEvents = events
                .map((eventEintrag, eventIndex) => ({ eventEintrag, eventIndex }))
                .filter((eventEintrag) => {
                    if (!eventEintrag || !eventEintrag.eventEintrag || !Array.isArray(eventEintrag.eventEintrag.message) || eventEintrag.eventEintrag.message.length < 3) {
                        return false;
                    }

                    const statusByte = eventEintrag.eventEintrag.message[0] & 0xF0;
                    const velocity = Number(eventEintrag.eventEintrag.message[2]) || 0;
                    return statusByte === 0x90 && velocity > 0;
                })
                .map((eventEintrag) => ({
                    _eventIndex: eventEintrag.eventIndex,
                    eventId: typeof eventEintrag.eventEintrag.eventId === "string" && eventEintrag.eventEintrag.eventId.length > 0
                        ? eventEintrag.eventEintrag.eventId
                        : ("legacy-" + String(index) + "-" + String(eventEintrag.eventIndex) + "-" + String(Math.round(Number(eventEintrag.eventEintrag.timeMs) || 0))),
                    timeMs: Math.max(0, Number(eventEintrag.eventEintrag.timeMs) || 0),
                    note: Math.max(0, Math.min(127, Number(eventEintrag.eventEintrag.message[1]) || 0)),
                    velocity: Math.max(1, Math.min(127, Number(eventEintrag.eventEintrag.message[2]) || 1)),
                    kanal: eventEintrag.eventEintrag.message[0] & 0x0F
                }))
                .map((eventEintrag) => {
                    const offZeit = findeNoteOffZeitMs(eventEintrag._eventIndex, eventEintrag.eventId, eventEintrag.kanal, eventEintrag.note);
                    const fallbackDauer = Math.max(1, holeRasterSchrittMs());
                    const dauer = offZeit !== null
                        ? Math.max(1, offZeit - eventEintrag.timeMs)
                        : fallbackDauer;

                    return {
                        eventId: eventEintrag.eventId,
                        timeMs: eventEintrag.timeMs,
                        note: eventEintrag.note,
                        velocity: eventEintrag.velocity,
                        durationMs: dauer
                    };
                });
        }

        midiAufnahmeFensterLetzteEventAnzahl[index] = eventAnzahl;
        midiAufnahmeFensterLetzteDauerMs[index] = gerundeteDauerMs;

        spuren.push({
            index,
            titel: "Midi Spur " + String(index + 1),
            cursorMs: ermittleMidiAufnahmeCursorMs(index),
            tempoFaktor: status && status.tempoFaktor > 0 ? status.tempoFaktor : 1,
            sourceDauerMs: dauerMs,
            isPlaying: Boolean(status && status.isPlaying),
            isRecording: Boolean(midiSpuren[index] && midiSpuren[index].istAufnahme),
            noteEvents
        });
    });

    return spuren;
}

function sammleAudioFensterSnapshot() {
    return audioSpuren.map((spur, index) => {
        const player = document.getElementById(audioPlayerIds[index]);
        const dauerMs = holeAudioEventLaengeMs(index);

        return {
            index,
            titel: "Audio Spur " + String(index + 1),
            isLoaded: Boolean((spur && spur.audioDatei) || (player && player.src)),
            fileName: spur && spur.audioDatei ? spur.audioDatei.name : "",
            startMs: 0,
            durationMs: dauerMs
        };
    });
}

function sendeMidiFensterSnapshotAnAufnahmeFenster(force = false, activeIndex = -1) {
    if (!midiAufnahmeFensterKanal) {
        return;
    }

    if (midiAufnahmeFensterRef && midiAufnahmeFensterRef.closed) {
        midiAufnahmeFensterRef = null;
    }

    if (midiBearbeitungsFensterRef && midiBearbeitungsFensterRef.closed) {
        midiBearbeitungsFensterRef = null;
    }

    const jetzt = performance.now();
    const seitLetztemSenden = jetzt - midiAufnahmeFensterZuletztGesendetMs;
    if (!force && seitLetztemSenden < midiAufnahmeFensterSnapshotIntervallMs) {
        if (!midiAufnahmeFensterSnapshotTimerId) {
            const wartezeit = Math.max(0, Math.ceil(midiAufnahmeFensterSnapshotIntervallMs - seitLetztemSenden));
            midiAufnahmeFensterSnapshotTimerId = setTimeout(() => {
                midiAufnahmeFensterSnapshotTimerId = null;
                sendeMidiFensterSnapshotAnAufnahmeFenster(true, activeIndex);
            }, wartezeit);
        }
        return;
    }

    const effektiverAktivIndex = midiAufnahmeFensterManuellerAktivIndex >= 0
        ? midiAufnahmeFensterManuellerAktivIndex
        : activeIndex;

    midiAufnahmeFensterZuletztGesendetMs = jetzt;
    midiAufnahmeFensterKanal.postMessage({
        type: "snapshot",
        activeIndex: Number.isFinite(effektiverAktivIndex) ? effektiverAktivIndex : -1,
        focusedMidiIndex: holeFokussierteMidiSpurIndex(),
        manualActiveIndex: midiAufnahmeFensterManuellerAktivIndex,
        bars: midiAufnahmeFensterTakte,
        beatsPerBar: fensterRasterSchlaegeProTakt,
        gridCursorDurationMs: holeFensterPlayheadDauerMs(),
        subdivision: leseRasterUnterteilungen(zeitrasterUnterteilungenProSchlag),
        repeatEnabled: globaleWiederholungAktiv,
        repeatStartStep: globaleWiederholungStartSchritt,
        repeatEndStep: globaleWiederholungEndeSchritt,
        repeatMaxStep: fensterGesamtTakteMax * holeWiederholungSchritteProTakt(),
        repeatStepsPerBeat: holeWiederholungSchritteProSchlag(),
        repeatStartMs: wiederholungSchrittZuMs(globaleWiederholungStartSchritt),
        repeatEndMs: wiederholungSchrittZuMs(globaleWiederholungEndeSchritt),
        tempoBpm: Number(metronomTempo) || 120,
        metronomeEnabled: Boolean(metronomAktiv),
        soloIndex: midiEditorSoloIndex,
        soloFensterFokussiert: midiEditorSoloFensterFokussiert,
        transport: {
            positionMs: holeAlleSpurenAktuellePositionMs(),
            isRunning: Boolean(alleSpurenSyncStatus.aktiv),
            speed: alleSpurenSyncStatus.geschwindigkeit > 0 ? alleSpurenSyncStatus.geschwindigkeit : 1
        },
        tracks: sammleMidiFensterSnapshot(force),
        audioTracks: sammleAudioFensterSnapshot(),
        timestamp: Date.now()
    });
}

function oeffneMidiAufnahmeFenster(activeIndex = -1) {
    initialisiereMidiAufnahmeFensterSync();

    if (midiAufnahmeFensterRef && midiAufnahmeFensterRef.closed) {
        midiAufnahmeFensterRef = null;
    }

    if (Number.isFinite(activeIndex) && activeIndex >= 0 && activeIndex < midiFensterIds.length) {
        midiAufnahmeFensterManuellerAktivIndex = activeIndex;
    }

    const fensterFeatures = [
        "noopener=no",
        "resizable=yes",
        "scrollbars=yes",
        "width=980",
        "height=620"
    ].join(",");
    const fensterUrl = new URL("mixer-hauptfenster.html", window.location.href).href;

    if (!midiAufnahmeFensterRef) {
        midiAufnahmeFensterRef = window.open(fensterUrl, midiAufnahmeFensterName, fensterFeatures);
    }

    if (!midiAufnahmeFensterRef) {
        return;
    }

    try {
        if (midiAufnahmeFensterRef.location && midiAufnahmeFensterRef.location.href !== fensterUrl) {
            midiAufnahmeFensterRef.location.href = fensterUrl;
        }
    } catch (_error) {
        // Ignorieren: Popup kann in restriktiven Browsermodi blockiert sein.
    }

    sendeMidiFensterSnapshotAnAufnahmeFenster(true, activeIndex);
}

function oeffneMidiBearbeitungsFenster() {
    initialisiereMidiAufnahmeFensterSync();

    if (midiBearbeitungsFensterRef && midiBearbeitungsFensterRef.closed) {
        midiBearbeitungsFensterRef = null;
    }

    const fensterFeatures = [
        "noopener=no",
        "resizable=yes",
        "scrollbars=yes",
        "width=1240",
        "height=760"
    ].join(",");
    const fensterUrl = new URL("MidiBearbeitungsFenster.html", window.location.href).href;

    if (!midiBearbeitungsFensterRef) {
        midiBearbeitungsFensterRef = window.open(fensterUrl, midiBearbeitungsFensterName, fensterFeatures);
    }

    if (!midiBearbeitungsFensterRef) {
        return;
    }

    try {
        if (midiBearbeitungsFensterRef.location && midiBearbeitungsFensterRef.location.href !== fensterUrl) {
            midiBearbeitungsFensterRef.location.href = fensterUrl;
        }
    } catch (_error) {
        // Ignorieren: Popup kann in restriktiven Browsermodi blockiert sein.
    }

    sendeMidiFensterSnapshotAnAufnahmeFenster(true, holeFokussierteMidiSpurIndex());
}

function sammleHuellkurvenSnapshotSpuren() {
    return midiSpuren.map((spur, index) => ({
        index,
        name: spur.name,
        wellenform: holeInterneSynthSpurWellenform(index),
        oktave: Number(internerSynthSpurOktaven[index]) || 0,
        huellkurve: { ...internerSynthSpurHuellkurven[index] }
    }));
}

function sendeHuellkurvenFensterSnapshot() {
    if (!huellkurvenFensterKanal) {
        return;
    }

    if (huellkurvenFensterRef && huellkurvenFensterRef.closed) {
        huellkurvenFensterRef = null;
    }

    huellkurvenFensterKanal.postMessage({
        type: "snapshot",
        tracks: sammleHuellkurvenSnapshotSpuren()
    });
}

function initialisiereHuellkurvenFensterSync() {
    if (typeof BroadcastChannel === "undefined") {
        return;
    }

    if (!huellkurvenFensterKanal) {
        huellkurvenFensterKanal = new BroadcastChannel(huellkurvenFensterKanalName);
        huellkurvenFensterKanal.addEventListener("message", (event) => {
            const daten = event && event.data ? event.data : null;
            if (!daten || typeof daten.type !== "string") {
                return;
            }

            if (daten.type === "ready" || daten.type === "requestSnapshot") {
                sendeHuellkurvenFensterSnapshot();
                return;
            }

            if (daten.type === "setEnvelope") {
                setzeInterneSynthSpurHuellkurve(Number(daten.trackIndex), daten.envelope || {});
                return;
            }

            if (daten.type === "setOktave") {
                setzeInterneSynthSpurOktave(Number(daten.trackIndex), daten.oktave);
                return;
            }
        });
    }
}

function oeffneHuellkurvenFenster() {
    initialisiereHuellkurvenFensterSync();

    if (huellkurvenFensterRef && huellkurvenFensterRef.closed) {
        huellkurvenFensterRef = null;
    }

    const fensterFeatures = [
        "noopener=no",
        "resizable=yes",
        "scrollbars=yes",
        "width=1120",
        "height=760"
    ].join(",");
    const fensterUrl = new URL("HuellkurvenFenster.html", window.location.href).href;

    if (!huellkurvenFensterRef) {
        huellkurvenFensterRef = window.open(fensterUrl, huellkurvenFensterName, fensterFeatures);
    }

    if (!huellkurvenFensterRef) {
        return;
    }

    try {
        if (huellkurvenFensterRef.location && huellkurvenFensterRef.location.href !== fensterUrl) {
            huellkurvenFensterRef.location.href = fensterUrl;
        }
    } catch (_error) {
        // Ignorieren: Popup kann in restriktiven Browsermodi blockiert sein.
    }

    sendeHuellkurvenFensterSnapshot();
}

function ermittleResponsiveFensterRasterTakte() {
    return fensterRasterTakteFix;
}

function synchronisiereCanvasAnzeigegroesse(canvas) {
    if (!canvas) {
        return false;
    }

    const zielBreite = Math.max(1, Math.floor(canvas.clientWidth));
    const zielHoehe = Math.max(1, Math.floor(canvas.clientHeight));

    if (canvas.width === zielBreite && canvas.height === zielHoehe) {
        return false;
    }

    canvas.width = zielBreite;
    canvas.height = zielHoehe;
    return true;
}

function synchronisiereAlleEventfensterCanvasGroessen() {
    let geaendert = false;

    midiFensterIds.forEach((canvasId) => {
        const canvas = document.getElementById(canvasId);
        geaendert = synchronisiereCanvasAnzeigegroesse(canvas) || geaendert;
    });

    audioWaveformIds.forEach((canvasId) => {
        const canvas = document.getElementById(canvasId);
        geaendert = synchronisiereCanvasAnzeigegroesse(canvas) || geaendert;
    });

    return geaendert;
}

async function aktualisiereResponsiveEventfenster(force = false) {
    const neueTakte = ermittleResponsiveFensterRasterTakte();
    const takteGeaendert = neueTakte !== aktuellesFensterRasterTakte;
    if (takteGeaendert) {
        aktuellesFensterRasterTakte = neueTakte;
    }

    const canvasGroessenGeaendert = synchronisiereAlleEventfensterCanvasGroessen();

    if (!force && !takteGeaendert && !canvasGroessenGeaendert) {
        return;
    }

    await aktualisiereZeitrasterAlleSpuren();
}

function initialisiereResponsiveEventfenster() {
    void aktualisiereResponsiveEventfenster(true);

    window.addEventListener("resize", () => {
        if (eventfensterResizeDebounceId) {
            clearTimeout(eventfensterResizeDebounceId);
        }

        eventfensterResizeDebounceId = setTimeout(() => {
            eventfensterResizeDebounceId = null;
            void aktualisiereResponsiveEventfenster();
        }, 120);
    });
}

function leseRasterUnterteilungen(wert) {
    const zahl = Number(wert);
    if (zahl === 2 || zahl === 4 || zahl === 8 || zahl === 16) {
        return zahl;
    }

    return 1;
}

function leseMidiExportPpq(wert) {
    const erlaubte = [96, 128, 192, 240, 480, 960];
    const zahl = Math.round(Number(wert));
    return erlaubte.includes(zahl) ? zahl : 480;
}

function leseMidiExportTempoBpm(wert) {
    const zahl = Math.round(Number(wert));
    if (!Number.isFinite(zahl)) {
        return 120;
    }

    return Math.max(40, Math.min(240, zahl));
}

function initialisiereSequenzerOptionen() {
    const rasterSelect = document.getElementById(zeitrasterUnterteilungSelectId);
    const snapToggle = document.getElementById(snapToGridToggleId);
    const ppqSelect = document.getElementById(midiExportPpqSelectId);
    const tempoInput = document.getElementById(midiExportTempoBpmInputId);
    const tempoMetaToggle = document.getElementById(midiExportTempoMetaToggleId);
    const trackNameToggle = document.getElementById(midiExportTrackNameMetaToggleId);

    if (rasterSelect) {
        zeitrasterUnterteilungenProSchlag = leseRasterUnterteilungen(rasterSelect.value);
        rasterSelect.value = String(zeitrasterUnterteilungenProSchlag);
        rasterSelect.addEventListener("change", (event) => {
            zeitrasterUnterteilungenProSchlag = leseRasterUnterteilungen(event.target.value);
            event.target.value = String(zeitrasterUnterteilungenProSchlag);
            void aktualisiereZeitrasterAlleSpuren();
        });
    }

    if (snapToggle) {
        snapToGridAktiv = Boolean(snapToggle.checked);
        snapToggle.addEventListener("change", (event) => {
            snapToGridAktiv = Boolean(event.target.checked);
        });
    }

    if (ppqSelect) {
        midiExportOptionen.ticksProViertel = leseMidiExportPpq(ppqSelect.value);
        ppqSelect.value = String(midiExportOptionen.ticksProViertel);
        ppqSelect.addEventListener("change", (event) => {
            midiExportOptionen.ticksProViertel = leseMidiExportPpq(event.target.value);
            event.target.value = String(midiExportOptionen.ticksProViertel);
        });
    }

    if (tempoInput) {
        midiExportOptionen.tempoBpm = leseMidiExportTempoBpm(tempoInput.value);
        tempoInput.value = String(midiExportOptionen.tempoBpm);
        tempoInput.addEventListener("change", (event) => {
            midiExportOptionen.tempoBpm = leseMidiExportTempoBpm(event.target.value);
            event.target.value = String(midiExportOptionen.tempoBpm);
        });
    }

    if (tempoMetaToggle) {
        midiExportOptionen.schreibeTempoMeta = Boolean(tempoMetaToggle.checked);
        tempoMetaToggle.addEventListener("change", (event) => {
            midiExportOptionen.schreibeTempoMeta = Boolean(event.target.checked);
        });
    }

    if (trackNameToggle) {
        midiExportOptionen.schreibeSpurnameMeta = Boolean(trackNameToggle.checked);
        trackNameToggle.addEventListener("change", (event) => {
            midiExportOptionen.schreibeSpurnameMeta = Boolean(event.target.checked);
        });
    }
}

function setzeMuteButtonStatus(buttonId, istStumm) {
    const button = document.getElementById(buttonId);

    if (!button) {
        return;
    }

    button.dataset.muted = istStumm ? "true" : "false";
    button.setAttribute("aria-pressed", String(istStumm));
    button.textContent = "x";
}

function setzeAnAusButtonStatus(buttonOderId, istAn) {
    const button = typeof buttonOderId === "string"
        ? document.getElementById(buttonOderId)
        : buttonOderId;

    if (!button) {
        return;
    }

    button.dataset.toggleState = istAn ? "an" : "aus";
}

function initialisiereSpurMuteButtons() {
    midiMuteButtonIds.forEach((buttonId, index) => {
        setzeMuteButtonStatus(buttonId, Boolean(midiSpurStumm[index]));
    });

    audioMuteButtonIds.forEach((buttonId, index) => {
        setzeMuteButtonStatus(buttonId, Boolean(audioSpurStumm[index]));
    });
    aktualisiereSpurSoloButtons();
    aktualisiereSpurAusgabe();
}

function aktualisiereSpurSoloButtons() {
    ["midi", "audio"].forEach((typ) => {
        const anzahl = typ === "midi" ? midiSpuren.length : audioSpuren.length;
        for (let index = 0; index < anzahl; index += 1) {
            const button = document.getElementById("solo-" + typ + "-" + String(index + 1));
            if (button) {
                button.setAttribute("aria-pressed", String(Boolean(soloSpur && soloSpur.typ === typ && soloSpur.index === index)));
            }
        }
    });
}

function toggleSpurSolo(typ, index) {
    const spuren = typ === "midi" ? midiSpuren : typ === "audio" ? audioSpuren : null;
    if (!spuren || !Number.isInteger(index) || index < 0 || index >= spuren.length) {
        return;
    }

    soloSpur = soloSpur && soloSpur.typ === typ && soloSpur.index === index
        ? null
        : { typ, index };
    aktualisiereSpurSoloButtons();
    aktualisiereSpurAusgabe();
}

function aktualisiereSpurAusgabe() {
    audioPlayerIds.forEach((playerId, index) => {
        const player = document.getElementById(playerId);
        if (player) {
            player.muted = soloSpur
                ? soloSpur.typ !== "audio" || soloSpur.index !== index
                : Boolean(audioSpurStumm[index]);
        }
    });

    if (aktiveMidiAusgabe && !istInterneMidiAusgabe(aktiveMidiAusgabe)) {
        planeExterneMidiSpurenNeu();
    } else {
        midiSpuren.forEach((_spur, index) => sendeMidiMixController(index));
    }
}

function toggleMidiMuteSpur(index) {
    if (!Number.isInteger(index) || index < 0 || index >= midiSpurStumm.length) {
        return;
    }

    midiSpurStumm[index] = !midiSpurStumm[index];
    setzeMuteButtonStatus(midiMuteButtonIds[index], midiSpurStumm[index]);
    if (!soloSpur) {
        aktualisiereSpurAusgabe();
    }
}

function istMidiSpurEffektivGemutet(index) {
    if (soloSpur) {
        return soloSpur.typ !== "midi" || soloSpur.index !== index;
    }

    if (midiEditorSoloIndex >= 0 && midiEditorSoloFensterFokussiert && midiEditorSoloIndex !== index) {
        return true;
    }

    return Boolean(midiSpurStumm[index]);
}

function setzeMidiEditorSoloTrack(index) {
    const angefordert = Number.isInteger(index) && index >= 0 && index < midiSpuren.length ? index : -1;
    midiEditorSoloIndex = midiEditorSoloIndex === angefordert ? -1 : angefordert;

    aktualisiereSpurAusgabe();

    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
}

function setzeMidiEditorSoloFensterFokus(fokussiert) {
    const neu = Boolean(fokussiert);
    if (neu === midiEditorSoloFensterFokussiert) {
        return;
    }

    midiEditorSoloFensterFokussiert = neu;

    if (midiEditorSoloIndex >= 0) {
        aktualisiereSpurAusgabe();
    }

    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
}

function toggleAudioMuteSpur(index) {
    if (!Number.isInteger(index) || index < 0 || index >= audioSpurStumm.length) {
        return;
    }

    audioSpurStumm[index] = !audioSpurStumm[index];
    setzeMuteButtonStatus(audioMuteButtonIds[index], audioSpurStumm[index]);
    if (!soloSpur) {
        aktualisiereSpurAusgabe();
    }
}

function formatiereRangeWert(regler) {
    const wert = Number(regler.value);
    const stepWert = Number(regler.step);
    const hatGueltigenStep = Number.isFinite(stepWert) && stepWert > 0;
    const nachkommastellen = hatGueltigenStep && !Number.isInteger(stepWert)
        ? String(stepWert).split(".")[1].length
        : 0;

    if (!Number.isFinite(wert)) {
        return "0";
    }

    if (nachkommastellen > 0) {
        return wert.toFixed(Math.min(3, nachkommastellen));
    }

    return String(Math.round(wert));
}

function aktualisiereRangeSkala(regler) {
    const skalaId = regler.dataset.skalaId;
    const skala = skalaId ? document.getElementById(skalaId) : null;

    if (!skala) {
        return;
    }

    skala.textContent = formatiereRangeWert(regler);
}

function initialisiereRangeReglerMausradUndSkala() {
    const reglerListe = document.querySelectorAll('input[type="range"]');

    reglerListe.forEach((regler, index) => {
        const ohneSkala = regler.dataset.ohneSkala === "true";

        if (ohneSkala && regler.dataset.skalaId) {
            const vorhandeneSkala = document.getElementById(regler.dataset.skalaId);
            if (vorhandeneSkala) {
                vorhandeneSkala.remove();
            }
            delete regler.dataset.skalaId;
        }

        if (!ohneSkala && !regler.dataset.skalaId) {
            const skala = document.createElement("span");
            const skalaId = "rangeSkala" + String(index);
            skala.id = skalaId;
            skala.className = "range-wert-skala";
            skala.textContent = formatiereRangeWert(regler);
            regler.insertAdjacentElement("afterend", skala);
            regler.dataset.skalaId = skalaId;
        }

        if (!regler.dataset.skalaGebunden) {
            regler.addEventListener("input", () => {
                aktualisiereRangeSkala(regler);
            });
            regler.dataset.skalaGebunden = "true";
        }

        if (!regler.dataset.mausradGebunden) {
            regler.addEventListener("wheel", (event) => {
                event.preventDefault();

                const min = Number(regler.min);
                const max = Number(regler.max);
                const stepWert = Number(regler.step);
                const basisStep = Number.isFinite(stepWert) && stepWert > 0 ? stepWert : 1;
                const delta = event.deltaY < 0 ? basisStep : -basisStep;
                const aktuell = Number(regler.value);
                const startWert = Number.isFinite(aktuell) ? aktuell : (Number.isFinite(min) ? min : 0);
                let neu = startWert + delta;

                if (Number.isFinite(min)) {
                    neu = Math.max(min, neu);
                }

                if (Number.isFinite(max)) {
                    neu = Math.min(max, neu);
                }

                const nachkommastellen = !Number.isInteger(basisStep)
                    ? String(basisStep).split(".")[1].length
                    : 0;
                regler.value = nachkommastellen > 0
                    ? neu.toFixed(Math.min(3, nachkommastellen))
                    : String(Math.round(neu));

                regler.dispatchEvent(new Event("input", { bubbles: true }));
            }, { passive: false });
            regler.dataset.mausradGebunden = "true";
        }

        if (!ohneSkala) {
            aktualisiereRangeSkala(regler);
        }
    });
}

function setzeEingangsPegel(pegelId, wertNormalisiert) {
    const element = document.getElementById(pegelId);

    if (!element) {
        return;
    }

    const begrenzt = Math.max(0, Math.min(1, Number(wertNormalisiert) || 0));
    element.style.height = String(Math.round(begrenzt * 100)) + "%";
}

function holeFokussierteMidiSpurIndex() {
    if (typeof aktiverSpurIndex !== "number") {
        return -1;
    }

    if (aktiverSpurIndex >= 0 && aktiverSpurIndex < midiSpuren.length) {
        return aktiverSpurIndex;
    }

    return -1;
}

function holeFokussierteAudioSpurIndex() {
    if (typeof aktiverSpurIndex !== "number") {
        return -1;
    }

    if (aktiverSpurIndex >= midiSpuren.length && aktiverSpurIndex < spurContainerIds.length) {
        return aktiverSpurIndex - midiSpuren.length;
    }

    return -1;
}

function setzeAlleEingangsPegelAufNull() {
    [...midiEingangsPegelIds, ...audioEingangsPegelIds].forEach((id) => {
        setzeEingangsPegel(id, 0);
    });
}

function formatiereSpurIndexText(index) {
    return Number.isInteger(index) && index >= 0 ? "Spur " + String(index + 1) : "-";
}

function formatiereKanalText(kanal) {
    const kanalNummer = Number(kanal);
    return Number.isFinite(kanalNummer) ? String((kanalNummer & 0x0F) + 1) : "-";
}

function setzeMidiInDebugStatusText(text, erzwinge = false) {
    if (!midiInDebugAktiv && !erzwinge) {
        return;
    }

    const ausgabe = document.getElementById(midiInDebugStatusId);
    if (!ausgabe) {
        return;
    }

    ausgabe.textContent = text;
}

function aktualisiereMidiInDiagnoseButton() {
    const button = document.getElementById(midiInDebugToggleButtonId);
    if (!button) {
        return;
    }

    button.dataset.toggleState = midiInDebugAktiv ? "an" : "aus";
    button.textContent = midiInDebugAktiv ? "o" : "x";
    button.setAttribute("aria-pressed", midiInDebugAktiv ? "true" : "false");
}

function setzeMidiInDiagnoseAktiv(aktiv) {
    midiInDebugAktiv = Boolean(aktiv);

    if (midiInDebugResetTimerId) {
        clearTimeout(midiInDebugResetTimerId);
        midiInDebugResetTimerId = null;
    }

    aktualisiereMidiInDiagnoseButton();

    if (!midiInDebugAktiv) {
        setzeMidiInDebugStatusText("Midi Monitor: aus", true);
        return;
    }

    const hatMidiIn = Array.isArray(aktiveMidiEingaenge) && aktiveMidiEingaenge.length > 0;
    setzeMidiInDebugStatusText(hatMidiIn ? "Midi Monitor: bereit" : "Midi Monitor: aus", true);
}

function initialisiereMidiInDiagnoseSteuerung() {
    const button = document.getElementById(midiInDebugToggleButtonId);
    if (!button || button.dataset.debugBound === "true") {
        aktualisiereMidiInDiagnoseButton();
        return;
    }

    button.addEventListener("click", () => {
        setzeMidiInDiagnoseAktiv(!midiInDebugAktiv);
    });

    button.dataset.debugBound = "true";
    aktualisiereMidiInDiagnoseButton();
}

function planeMidiInDebugReset() {
    if (!midiInDebugAktiv) {
        return;
    }

    if (midiInDebugResetTimerId) {
        clearTimeout(midiInDebugResetTimerId);
    }

    midiInDebugResetTimerId = setTimeout(() => {
        midiInDebugResetTimerId = null;
        setzeMidiInDebugStatusText("Midi Monitor: bereit");
    }, 1300);
}

function aktualisiereMidiInDebugStatus(kanal, passendeSpuren, fokusSpurIndex, thruSpurIndex, aufnahmeSpuren = []) {
    if (!midiInDebugAktiv) {
        return;
    }

    const aufnahmeText = Array.isArray(aufnahmeSpuren) && aufnahmeSpuren.length > 0
        ? aufnahmeSpuren.map((index) => String(index + 1)).join(",")
        : "-";
    const spurenText = Array.isArray(passendeSpuren) && passendeSpuren.length > 0
        ? passendeSpuren.map((index) => String(index + 1)).join(",")
        : "-";
    const text = "Midi Monitor: K" + formatiereKanalText(kanal)
        + " | Aufnahme " + aufnahmeText
        + " | Match " + spurenText
        + " | Fokus " + formatiereSpurIndexText(fokusSpurIndex)
        + " | Thru " + formatiereSpurIndexText(thruSpurIndex);

    setzeMidiInDebugStatusText(text);
    planeMidiInDebugReset();
}

function impulseEingangsPegel(pegelId, wertNormalisiert) {
    setzeEingangsPegel(pegelId, wertNormalisiert);

    if (eingangsPegelResetTimerIds[pegelId]) {
        clearTimeout(eingangsPegelResetTimerIds[pegelId]);
    }

    eingangsPegelResetTimerIds[pegelId] = setTimeout(() => {
        setzeEingangsPegel(pegelId, 0);
    }, 140);
}

function initialisiereEingangsPegelanzeigen() {
    setzeAlleEingangsPegelAufNull();
}

function starteAudioEingangsPegel(index, stream) {
    const aufnahme = audioAufnahmeStatus[index];
    stoppeAudioEingangsPegel(index);

    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextKlasse) {
        return;
    }

    const context = new AudioContextKlasse();
    const quelle = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser();

    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.75;

    quelle.connect(analyser);

    const daten = new Uint8Array(analyser.fftSize);
    aufnahme.pegelContext = context;
    aufnahme.pegelQuelle = quelle;
    aufnahme.pegelAnalyser = analyser;
    aufnahme.pegelDaten = daten;

    const pegelId = audioEingangsPegelIds[index];

    const renderFrame = () => {
        if (!aufnahme.istAufnahmeLauf || !aufnahme.pegelAnalyser || !aufnahme.pegelDaten) {
            return;
        }

        aufnahme.pegelAnalyser.getByteTimeDomainData(aufnahme.pegelDaten);

        let summeQuadrate = 0;
        for (let i = 0; i < aufnahme.pegelDaten.length; i += 1) {
            const sample = (aufnahme.pegelDaten[i] - 128) / 128;
            summeQuadrate += sample * sample;
        }

        const rms = Math.sqrt(summeQuadrate / aufnahme.pegelDaten.length);
        const normalisiert = Math.min(1, rms * 2.8);
        setzeEingangsPegel(pegelId, normalisiert);

        aufnahme.pegelRafId = requestAnimationFrame(renderFrame);
    };

    if (context.state === "suspended") {
        void context.resume();
    }

    aufnahme.pegelRafId = requestAnimationFrame(renderFrame);
}

function stoppeAudioEingangsPegel(index) {
    const aufnahme = audioAufnahmeStatus[index];

    if (aufnahme.pegelRafId) {
        cancelAnimationFrame(aufnahme.pegelRafId);
        aufnahme.pegelRafId = null;
    }

    if (aufnahme.pegelQuelle && typeof aufnahme.pegelQuelle.disconnect === "function") {
        aufnahme.pegelQuelle.disconnect();
    }

    if (aufnahme.pegelAnalyser && typeof aufnahme.pegelAnalyser.disconnect === "function") {
        aufnahme.pegelAnalyser.disconnect();
    }

    if (aufnahme.pegelContext && aufnahme.pegelContext.state !== "closed") {
        void aufnahme.pegelContext.close();
    }

    aufnahme.pegelContext = null;
    aufnahme.pegelQuelle = null;
    aufnahme.pegelAnalyser = null;
    aufnahme.pegelDaten = null;
    setzeEingangsPegel(audioEingangsPegelIds[index], 0);
}

function stoppeGlobalenAudioEingangsMonitor(stoppeStream = true) {
    if (audioEingangsMonitor.rafId) {
        cancelAnimationFrame(audioEingangsMonitor.rafId);
        audioEingangsMonitor.rafId = null;
    }

    if (audioEingangsMonitor.quelle && typeof audioEingangsMonitor.quelle.disconnect === "function") {
        audioEingangsMonitor.quelle.disconnect();
    }

    if (audioEingangsMonitor.analyser && typeof audioEingangsMonitor.analyser.disconnect === "function") {
        audioEingangsMonitor.analyser.disconnect();
    }

    if (stoppeStream && audioEingangsMonitor.stream) {
        audioEingangsMonitor.stream.getTracks().forEach((track) => {
            track.stop();
        });
        audioEingangsMonitor.stream = null;
        audioEingangsMonitor.geraetId = null;
    }

    if (audioEingangsMonitor.context && audioEingangsMonitor.context.state !== "closed") {
        void audioEingangsMonitor.context.close();
    }

    audioEingangsMonitor.context = null;
    audioEingangsMonitor.quelle = null;
    audioEingangsMonitor.analyser = null;
    audioEingangsMonitor.daten = null;

    audioEingangsPegelIds.forEach((id) => {
        setzeEingangsPegel(id, 0);
    });
}

async function holeAudioEingangsStream(geraetId) {
    if (audioEingangsStreamAnfrage) {
        const laufendeAnfrage = audioEingangsStreamAnfrage;
        const stream = await laufendeAnfrage.promise;
        if (laufendeAnfrage.geraetId === geraetId) {
            return stream;
        }
        return holeAudioEingangsStream(geraetId);
    }

    const stream = audioEingangsMonitor.stream;
    if (stream && audioEingangsMonitor.geraetId === geraetId
            && stream.getAudioTracks().some((track) => track.readyState === "live")) {
        return stream;
    }

    stoppeGlobalenAudioEingangsMonitor();
    const audioConstraints = {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
    };
    if (geraetId !== "default") {
        audioConstraints.deviceId = { exact: geraetId };
    }

    const promise = navigator.mediaDevices.getUserMedia({ audio: audioConstraints });
    const anfrage = { geraetId, promise };
    audioEingangsStreamAnfrage = anfrage;
    try {
        const neuerStream = await promise;
        audioEingangsMonitor.stream = neuerStream;
        audioEingangsMonitor.geraetId = geraetId;
        return neuerStream;
    } finally {
        if (audioEingangsStreamAnfrage === anfrage) {
            audioEingangsStreamAnfrage = null;
        }
    }
}

async function starteGlobalenAudioEingangsMonitor() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
        return;
    }

    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextKlasse) {
        return;
    }

    const geraetId = aktiverAudioInputId || "default";

    try {
        const stream = await holeAudioEingangsStream(geraetId);
        if (geraetId !== (aktiverAudioInputId || "default")) {
            return;
        }
        stoppeGlobalenAudioEingangsMonitor(false);
        const context = new AudioContextKlasse();
        const quelle = context.createMediaStreamSource(stream);
        const analyser = context.createAnalyser();

        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.78;

        quelle.connect(analyser);

        const daten = new Uint8Array(analyser.fftSize);
        audioEingangsMonitor.stream = stream;
        audioEingangsMonitor.context = context;
        audioEingangsMonitor.quelle = quelle;
        audioEingangsMonitor.analyser = analyser;
        audioEingangsMonitor.daten = daten;

        const renderFrame = () => {
            if (!audioEingangsMonitor.analyser || !audioEingangsMonitor.daten) {
                return;
            }

            audioEingangsMonitor.analyser.getByteTimeDomainData(audioEingangsMonitor.daten);

            let summeQuadrate = 0;
            for (let i = 0; i < audioEingangsMonitor.daten.length; i += 1) {
                const sample = (audioEingangsMonitor.daten[i] - 128) / 128;
                summeQuadrate += sample * sample;
            }

            const rms = Math.sqrt(summeQuadrate / audioEingangsMonitor.daten.length);
            const normalisiert = Math.min(1, rms * 2.8);
            const pegel = normalisiert < 0.03 ? 0 : normalisiert;
            const fokussierteAudioSpur = holeFokussierteAudioSpurIndex();

            audioEingangsPegelIds.forEach((id, index) => {
                const player = document.getElementById(audioPlayerIds[index]);
                const spieltAudioAb = Boolean(player && !player.paused && !player.ended && player.src);
                const darfInputAnzeigen = index === fokussierteAudioSpur && !spieltAudioAb;
                setzeEingangsPegel(id, darfInputAnzeigen ? pegel : 0);
            });

            audioEingangsMonitor.rafId = requestAnimationFrame(renderFrame);
        };

        if (context.state === "suspended") {
            await context.resume();
        }

        audioEingangsMonitor.rafId = requestAnimationFrame(renderFrame);
    } catch (error) {
        console.error("Audio-Eingangsmonitor konnte nicht gestartet werden:", error);
        audioEingangsPegelIds.forEach((id) => {
            setzeEingangsPegel(id, 0);
        });
    }
}

async function initialisiereAudioAusgabe() {
    const select = document.getElementById(audioOutSelectId);
    const statusAnzeige = document.getElementById(audioOutStatusId);

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== "function") {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Audio-Geraetewahl nicht verfuegbar";
        }
        return;
    }

    if (typeof navigator.mediaDevices.addEventListener === "function") {
        navigator.mediaDevices.addEventListener("devicechange", aktualisiereAudioAusgabeListe);
    }

    if (select && !select.dataset.autoConnectGebunden) {
        select.addEventListener("change", () => {
            void verbindeAudioAusgang();
        });
        select.dataset.autoConnectGebunden = "true";
    }

    await aktualisiereAudioAusgabeListe();
    await verbindeAudioAusgang();
}

async function aktualisiereAudioAusgabeListe() {
    const select = document.getElementById(audioOutSelectId);
    const statusAnzeige = document.getElementById(audioOutStatusId);

    if (!select || !navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== "function") {
        return;
    }

    const vorherigeId = select.value || aktiverAudioOutputId;
    const geraete = await navigator.mediaDevices.enumerateDevices();
    const outputs = geraete.filter((geraet) => geraet.kind === "audiooutput");

    select.innerHTML = "";

    const standardOption = document.createElement("option");
    standardOption.value = "default";
    standardOption.textContent = "Systemausgang";
    select.appendChild(standardOption);

    outputs.forEach((geraet, index) => {
        const option = document.createElement("option");
        option.value = geraet.deviceId;
        option.textContent = geraet.label || "unbenannt";
        select.appendChild(option);
    });

    const bekannteIds = new Set(["default", ...outputs.map((geraet) => geraet.deviceId)]);
    select.value = bekannteIds.has(vorherigeId) ? vorherigeId : "default";

    if (statusAnzeige && outputs.length === 0) {
        statusAnzeige.textContent = "Nur Standardausgang verfuegbar";
    }
}

async function setzeSinkIdAufElement(player, sinkId) {
    if (!player || typeof player.setSinkId !== "function") {
        return false;
    }

    try {
        await player.setSinkId(sinkId);
        return true;
    } catch (_error) {
        return false;
    }
}

async function setzeSinkIdAufContext(context, sinkId) {
    if (!context || typeof context.setSinkId !== "function") {
        return false;
    }

    try {
        await context.setSinkId(sinkId);
        return true;
    } catch (_error) {
        return false;
    }
}

async function wendeAudioAusgangAn(sinkId) {
    const zielSinkId = sinkId || "default";
    let mindestensEinErfolg = false;

    for (const playerId of audioPlayerIds) {
        const player = document.getElementById(playerId);
        const erfolg = await setzeSinkIdAufElement(player, zielSinkId);
        mindestensEinErfolg = mindestensEinErfolg || erfolg;
    }

    for (const playerId of midiPlayerIds) {
        const player = document.getElementById(playerId);
        const erfolg = await setzeSinkIdAufElement(player, zielSinkId);
        mindestensEinErfolg = mindestensEinErfolg || erfolg;
    }

    if (globalAudioContext) {
        const erfolg = await setzeSinkIdAufContext(globalAudioContext, zielSinkId);
        mindestensEinErfolg = mindestensEinErfolg || erfolg;
    }

    if (internerMidiSynthDispatcher && typeof internerMidiSynthDispatcher.setSinkId === "function") {
        const erfolg = await internerMidiSynthDispatcher.setSinkId(zielSinkId);
        mindestensEinErfolg = mindestensEinErfolg || erfolg;
    }

    return mindestensEinErfolg;
}

async function verbindeAudioAusgang() {
    const select = document.getElementById(audioOutSelectId);
    const statusAnzeige = document.getElementById(audioOutStatusId);

    if (!select) {
        return;
    }

    const sinkId = select.value || "default";
    aktiverAudioOutputId = sinkId;
    if (sinkId === "default" && !audioAusgangRoutingVeraendert) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Systemausgang (Standard)";
        }
        return;
    }

    if (sinkId !== "default") {
        audioAusgangRoutingVeraendert = true;
    }
    const routingErfolg = await wendeAudioAusgangAn(sinkId);
    if (routingErfolg && sinkId === "default") {
        audioAusgangRoutingVeraendert = false;
    }

    if (statusAnzeige) {
        const ausgewaehlterText = select.options[select.selectedIndex]
            ? select.options[select.selectedIndex].textContent
            : "Systemausgang";
        statusAnzeige.textContent = routingErfolg
            ? "Audio: " + ausgewaehlterText
            : "Audio-Ausgangswahl fehlgeschlagen";
    }
}

async function initialisiereAudioEingabe() {
    const select = document.getElementById(audioInSelectId);
    const statusAnzeige = document.getElementById(audioInStatusId);

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== "function") {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Audio-Geraeteliste nicht verfuegbar";
        }
        return;
    }

    if (typeof navigator.mediaDevices.addEventListener === "function") {
        navigator.mediaDevices.addEventListener("devicechange", aktualisiereAudioEingabeListe);
    }

    if (select && !select.dataset.audioInputBound) {
        select.addEventListener("change", () => {
            void verbindeAudioEingabe();
        });
        select.dataset.audioInputBound = "true";
    }

    await aktualisiereAudioEingabeListe();
    await verbindeAudioEingabe();
}

async function aktualisiereAudioEingabeListe() {
    const select = document.getElementById(audioInSelectId);
    const statusAnzeige = document.getElementById(audioInStatusId);

    if (!select || !navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== "function") {
        return;
    }

    const vorherigeId = select.value || aktiverAudioInputId;
    const geraete = await navigator.mediaDevices.enumerateDevices();
    const inputs = geraete.filter((geraet) => geraet.kind === "audioinput");

    select.innerHTML = "";

    const standardOption = document.createElement("option");
    standardOption.value = "default";
    standardOption.textContent = "Standard Mikrofon";
    select.appendChild(standardOption);

    inputs.forEach((geraet, index) => {
        const option = document.createElement("option");
        option.value = geraet.deviceId;
        option.textContent = geraet.label || "Mikrofon " + (index + 1);
        select.appendChild(option);
    });

    const bekannteIds = new Set(["default", ...inputs.map((geraet) => geraet.deviceId)]);
    select.value = bekannteIds.has(vorherigeId) ? vorherigeId : "default";

    if (statusAnzeige && inputs.length === 0) {
        statusAnzeige.textContent = "Nur Standard Mikrofon verfuegbar";
    }
}

async function verbindeAudioEingabe() {
    const select = document.getElementById(audioInSelectId);
    const statusAnzeige = document.getElementById(audioInStatusId);

    if (!select) {
        return;
    }

    const deviceId = select.value || "default";
    aktiverAudioInputId = deviceId;

    if (statusAnzeige) {
        const ausgewaehlterText = select.options[select.selectedIndex]
            ? select.options[select.selectedIndex].textContent
            : "Standard Mikrofon";
        statusAnzeige.textContent = "Audio-Eingabe: " + ausgewaehlterText;
    }

    await starteGlobalenAudioEingangsMonitor();
}

function initialisiereInternerSynthMuteButton() {
    aktualisiereInternerSynthMuteAnzeige(false);
}

function holeKlaviaturAusgabe() {
    return aktiveMidiAusgabe || holeOderErzeugeInternenSynth();
}

function sendeKlaviaturNote(note, velocity) {
    const ausgabe = holeKlaviaturAusgabe();
    if (!ausgabe || typeof ausgabe.send !== "function") {
        return;
    }

    const midiNote = Math.max(0, Math.min(127, Number(note)));
    const midiVelocity = Math.max(0, Math.min(127, Number(velocity)));
    const nachricht = mappeMidiNachrichtAufSpurKanal(aktiverSpurIndex, [0x90, midiNote, midiVelocity]);
    sendeMidiNachrichtAnSpur(aktiverSpurIndex, nachricht);

    // In die fokussierte MIDI-Spur aufnehmen, falls Aufnahme aktiv
    const spurIndex = aktiverSpurIndex;
    if (spurIndex >= 0 && spurIndex < midiSpuren.length && midiSpuren[spurIndex].istAufnahme) {
        const aufnahme = midiAufnahmeStatus[spurIndex];
        const zeitJetzt = holeTransportZeitMs();
        if (!aufnahme.startZeitstempel) {
            aufnahme.startZeitstempel = zeitJetzt;
        }
        const timeMs = Math.max(0, zeitJetzt - aufnahme.startZeitstempel);
        aufnahme.events.push({ timeMs, message: nachricht });
        aufnahme.verwendeteKanaele.add(nachricht[0] & 0x0F);
    }
}

function klaviaturTasteElement(container, note) {
    return container.querySelector('.klavier-taste[data-note="' + String(note) + '"]');
}

function klaviaturNoteAn(container, note) {
    sendeKlaviaturNote(note, 108);
    const taste = klaviaturTasteElement(container, note);
    if (taste) taste.classList.add("aktiv");
}

function klaviaturNoteAus(container, note) {
    sendeKlaviaturNote(note, 0);
    const taste = klaviaturTasteElement(container, note);
    if (taste) taste.classList.remove("aktiv");
}

function midiNoteName(note) {
    const namen = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const midi = Math.max(0, Math.min(127, Number(note)));
    const oktave = Math.floor(midi / 12) - 1;
    return namen[midi % 12] + String(oktave);
}

function aktualisiereKlaviaturBereichAnzeige() {
    const info = document.getElementById(klaviaturOktaveInfoId);
    if (!info) {
        return;
    }

    info.textContent = "88 Tasten: " + midiNoteName(klaviaturStartNote) + " - " + midiNoteName(klaviaturEndNote);
}

function baueKlaviaturTasten(container) {
    container.innerHTML = "";

    const weisseHalbtoene = new Set([0, 2, 4, 5, 7, 9, 11]);
    const weisseNoten = [];
    for (let note = klaviaturStartNote; note <= klaviaturEndNote; note += 1) {
        if (weisseHalbtoene.has(note % 12)) {
            weisseNoten.push(note);
        }
    }

    const weissBreite = Math.max(klaviaturWeissTasteMinBreitePx, Number(klaviaturWeissTasteBreitePx) || 30);
    const schwarzBreite = weissBreite * 0.62;
    const gesamtBreite = Math.round(weisseNoten.length * weissBreite);
    container.style.width = String(gesamtBreite) + "px";

    weisseNoten.forEach((note, index) => {
        const taste = document.createElement("div");
        taste.className = "klavier-taste weiss";
        taste.dataset.note = String(note);
        taste.style.left = String(index * weissBreite) + "px";
        taste.style.width = String(weissBreite) + "px";

        const label = document.createElement("span");
        label.className = "klavier-label";
        label.textContent = midiNoteName(note);
        taste.appendChild(label);
        container.appendChild(taste);
    });

    for (let note = klaviaturStartNote; note <= klaviaturEndNote; note += 1) {
        if (weisseHalbtoene.has(note % 12)) {
            continue;
        }

        const naechsterWeisserIndex = weisseNoten.findIndex((weisseNote) => weisseNote > note);
        const taste = document.createElement("div");
        taste.className = "klavier-taste schwarz";
        taste.dataset.note = String(note);
        taste.style.left = String((naechsterWeisserIndex * weissBreite) - (schwarzBreite / 2)) + "px";
        taste.style.width = String(schwarzBreite) + "px";
        container.appendChild(taste);
    }
}

function initialisiereKlaviatur() {
    const container = document.getElementById(klaviaturContainerId);
    if (!container) {
        return;
    }

    const groesseRegler = document.getElementById(klaviaturTastenbreiteId);
    const groesseWert = document.getElementById(klaviaturTastenbreiteWertId);

    if (groesseRegler) {
        const start = window.matchMedia && window.matchMedia("(pointer: coarse)").matches
            ? 30
            : Number(groesseRegler.value);
        klaviaturWeissTasteBreitePx = Number.isFinite(start)
            ? Math.max(klaviaturWeissTasteMinBreitePx, Math.min(klaviaturWeissTasteMaxBreitePx, Math.round(start)))
            : 30;
        groesseRegler.value = String(klaviaturWeissTasteBreitePx);
    }

    if (groesseWert) {
        groesseWert.textContent = String(klaviaturWeissTasteBreitePx) + " px";
    }

    requestAnimationFrame(() => {
        baueKlaviaturTasten(container);
    });
    aktualisiereKlaviaturBereichAnzeige();

    if (!container.dataset.klaviaturBound) {
        if (groesseRegler) {
            groesseRegler.addEventListener("input", (event) => {
                const wert = Number(event.target.value);
                klaviaturWeissTasteBreitePx = Number.isFinite(wert)
                    ? Math.max(klaviaturWeissTasteMinBreitePx, Math.min(klaviaturWeissTasteMaxBreitePx, Math.round(wert)))
                    : 30;
                event.target.value = String(klaviaturWeissTasteBreitePx);

                if (groesseWert) {
                    groesseWert.textContent = String(klaviaturWeissTasteBreitePx) + " px";
                }

                baueKlaviaturTasten(container);
                aktualisiereKlaviaturBereichAnzeige();
            });
        }

        const pointerBeenden = (pointerId) => {
            if (!aktiveKlaviaturNoten.has(pointerId)) {
                return;
            }

            const alteNote = aktiveKlaviaturNoten.get(pointerId);
            aktiveKlaviaturNoten.delete(pointerId);
            klaviaturNoteAus(container, alteNote);
        };

        container.addEventListener("pointerdown", (event) => {
            const taste = event.target.closest(".klavier-taste");
            if (!taste) {
                return;
            }

            event.preventDefault();
            const note = Number(taste.dataset.note);
            if (!Number.isFinite(note)) {
                return;
            }

            container.setPointerCapture(event.pointerId);
            pointerBeenden(event.pointerId);
            aktiveKlaviaturNoten.set(event.pointerId, note);
            klaviaturNoteAn(container, note);
        });

        container.addEventListener("pointermove", (event) => {
            if (!aktiveKlaviaturNoten.has(event.pointerId)) {
                return;
            }

            const alteNote = aktiveKlaviaturNoten.get(event.pointerId);
            const elementUnterPointer = document.elementFromPoint(event.clientX, event.clientY);
            const neueTaste = elementUnterPointer ? elementUnterPointer.closest(".klavier-taste") : null;
            const neueNote = neueTaste ? Number(neueTaste.dataset.note) : NaN;

            if (!Number.isFinite(neueNote) || neueNote === alteNote) {
                return;
            }

            klaviaturNoteAus(container, alteNote);
            aktiveKlaviaturNoten.set(event.pointerId, neueNote);
            klaviaturNoteAn(container, neueNote);
        });

        container.addEventListener("pointerup", (event) => {
            pointerBeenden(event.pointerId);
        });

        container.addEventListener("pointercancel", (event) => {
            pointerBeenden(event.pointerId);
        });

        container.addEventListener("lostpointercapture", (event) => {
            pointerBeenden(event.pointerId);
        });

        window.addEventListener("resize", () => {
            baueKlaviaturTasten(container);
            aktualisiereKlaviaturBereichAnzeige();
        });

        container.dataset.klaviaturBound = "true";
    }
}

function initialisiereKlaviaturFensterDrag() {
    const fenster = document.getElementById(klaviaturFensterId);
    const kopf = document.getElementById(klaviaturFensterKopfId);

    if (!fenster || !kopf || kopf.dataset.dragBound) {
        return;
    }

    let dragPointerId = null;
    let offsetX = 0;
    let offsetY = 0;

    let zoomFaktor = 1;

    const beendeDrag = () => {
        dragPointerId = null;
    };

    kopf.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) {
            return;
        }

        const button = document.getElementById("klaviatur-toggle-button");
        if (button && (event.target === button || button.contains(event.target))) {
            return;
        }

        const fenster = document.getElementById(klaviaturFensterId);
        if (!fenster || fenster.classList.contains("minimiert")) {
            return;
        }

        const rect = fenster.getBoundingClientRect();
        fenster.style.zIndex = "5001";
        zoomFaktor = fenster.offsetWidth > 0 ? rect.width / fenster.offsetWidth : 1;
        fenster.style.left = String(Math.round(rect.left / zoomFaktor)) + "px";
        fenster.style.top = String(Math.round(rect.top / zoomFaktor)) + "px";
        fenster.style.right = "auto";
        fenster.style.bottom = "auto";

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
        dragPointerId = event.pointerId;

        kopf.setPointerCapture(event.pointerId);
        event.preventDefault();
    });

    kopf.addEventListener("pointermove", (event) => {
        if (dragPointerId !== event.pointerId) {
            return;
        }

        // Alle Berechnungen in sichtbaren Pixeln (html hat CSS-zoom), Umrechnung erst beim Setzen
        const rect = fenster.getBoundingClientRect();
        const randX = window.innerWidth - rect.width;
        const minX = Math.min(0, randX);
        const maxX = Math.max(0, randX);
        const maxY = Math.max(0, window.innerHeight - rect.height);

        const links = Math.max(minX, Math.min(maxX, event.clientX - offsetX));
        const oben = Math.max(0, Math.min(maxY, event.clientY - offsetY));

        fenster.style.left = String(Math.round(links / zoomFaktor)) + "px";
        fenster.style.top = String(Math.round(oben / zoomFaktor)) + "px";
    });

    kopf.addEventListener("pointerup", beendeDrag);
    kopf.addEventListener("pointercancel", beendeDrag);
    kopf.addEventListener("lostpointercapture", beendeDrag);

    kopf.dataset.dragBound = "true";
}

function initialisiereKlaviaturSchnellSchliessen() {
    // Schnellschliessen per Doppelklick ist bewusst deaktiviert.
    // Die Klaviatur wird nur noch ueber den Fenster-Button umgeschaltet.
}

function toggleKlaviaturFensterGroesse() {
    const fenster = document.getElementById(klaviaturFensterId);
    const button = document.getElementById("klaviatur-toggle-button");
    
    // Find both toggle buttons (original in container 3 and old one in storage field)
    const fensterButton = document.getElementById("klaviatur-fenster-toggle-button");
    const fensterButtonAlt = document.getElementById("klaviatur-fenster-toggle-button-speicher");

    if (!fenster) {
        return;
    }

    const istMinimiert = fenster.classList.contains("minimiert");

    if (istMinimiert) {
        fenster.classList.remove("minimiert");
        fenster.classList.add("maximiert");
        fenster.style.zIndex = "5001";
        fenster.style.right = "auto";
        if (!fenster.style.top) {
            fenster.style.left = "12px";
            fenster.style.bottom = "12px";
        }
        fenster.setAttribute("aria-hidden", "false");
        if (button) {
            button.textContent = "×";
            button.title = "Klaviatur schließen";
            button.setAttribute("aria-label", "Klaviatur schließen");
        }
        if (fensterButton) {
            fensterButton.textContent = "Klaviatur schließen";
            fensterButton.setAttribute("aria-expanded", "true");
        }
        if (fensterButtonAlt) {
            fensterButtonAlt.textContent = "Klaviatur schließen";
            fensterButtonAlt.setAttribute("aria-expanded", "true");
        }
    } else {
        fenster.classList.remove("maximiert");
        fenster.classList.add("minimiert");
        fenster.setAttribute("aria-hidden", "true");
        if (button) {
            button.textContent = "+";
            button.title = "Klaviatur öffnen";
            button.setAttribute("aria-label", "Klaviatur öffnen");
        }
        if (fensterButton) {
            fensterButton.textContent = "Klaviatur öffnen";
            fensterButton.setAttribute("aria-expanded", "false");
        }
        if (fensterButtonAlt) {
            fensterButtonAlt.textContent = "Klaviatur öffnen";
            fensterButtonAlt.setAttribute("aria-expanded", "false");
        }
    }
}

function initialisiereKlaviaturFensterToggle() {
    const fenster = document.getElementById(klaviaturFensterId);
    const button = document.getElementById("klaviatur-toggle-button");
    
    // Find both toggle buttons (original in container 3 and old one in storage field)
    const fensterButton = document.getElementById("klaviatur-fenster-toggle-button");
    const fensterButtonAlt = document.getElementById("klaviatur-fenster-toggle-button-speicher");

    if (!fenster || !button) {
        return;
    }

    fenster.classList.remove("maximiert");
    fenster.classList.add("minimiert");
    fenster.setAttribute("aria-hidden", "true");
    button.textContent = "+";

    button.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleKlaviaturFensterGroesse();
    });

    // Add event listener to both toggle buttons
    if (fensterButton && !fensterButton.dataset.toggleBound) {
        fensterButton.addEventListener("click", () => {
            toggleKlaviaturFensterGroesse();
        });
        fensterButton.dataset.toggleBound = "true";
    }

    if (fensterButtonAlt && !fensterButtonAlt.dataset.toggleBound) {
        fensterButtonAlt.addEventListener("click", () => {
            toggleKlaviaturFensterGroesse();
        });
        fensterButtonAlt.dataset.toggleBound = "true";
    }
}

function aktualisiereInternerSynthMuteAnzeige(isMuted) {
    const button = document.getElementById(internerSynthMuteButtonId);

    if (!button) {
        return;
    }

    button.dataset.muted = isMuted ? "true" : "false";
    setzeAnAusButtonStatus(button, !isMuted);
    button.textContent = isMuted ? "x" : "o";
    button.title = isMuted ? "Synth aus" : "Synth an";
    button.setAttribute("aria-label", isMuted ? "Synth aus" : "Synth an");
}
/////// Funktionen für die MIDI-Mixer-Webanwendung, insbesondere für die MIDI-Spuren und den internen Synthesizer //////////
function toggleInternerSynthMute() {
    const synth = holeOderErzeugeInternenSynth();

    if (!synth || typeof synth.setMuted !== "function" || typeof synth.getMuted !== "function") {
        return;
    }

    const neuerStatus = !synth.getMuted();
    synth.setMuted(neuerStatus);
    aktualisiereInternerSynthMuteAnzeige(neuerStatus);
}

function initialisiereInternerSynthMasterRegler() {
    const regler = document.getElementById("internerSynthMasterVolumeRegler");
    const anzeige = document.getElementById("internerSynthMasterVolumeWert");

    if (!regler) {
        return;
    }

    regler.value = String(internerSynthGlobalVolume);
    if (anzeige) {
        anzeige.textContent = String(internerSynthGlobalVolume) + "%";
    }

    regler.addEventListener("input", (event) => {
        const wert = Number(event.target.value);
        const prozent = Number.isFinite(wert) ? Math.max(0, Math.min(100, wert)) : internerSynthStartVolume;
        const synth = holeOderErzeugeInternenSynth();

        if (synth && typeof synth.setVolume === "function") {
            synth.setVolume(prozent);
        }

        if (anzeige) {
            anzeige.textContent = String(prozent) + "%";
        }
    });
}

function initialisiereInternerSynthRegler() {
    internerSynthSpurVolumeIds.forEach((reglerId, index) => {
        const regler = document.getElementById(reglerId);
        const anzeige = document.getElementById(internerSynthSpurVolumeWertIds[index]);

        if (!regler || !anzeige) {
            return;
        }

        regler.value = String(internerSynthStartVolume);

        const aktualisiere = () => {
            const wert = Number(regler.value);
            const prozent = Number.isFinite(wert) ? Math.max(0, Math.min(100, wert)) : internerSynthStartVolume;
            internerSynthSpurVolumes[index] = prozent;
            anzeige.textContent = String(prozent) + "%";
            aktualisiereInternenSynthSpurMix(index, true);
            planeProjektAutosaveSnapshot();
        };

        regler.addEventListener("input", aktualisiere);
        aktualisiere();
    });
}

function initialisiereInternerSynthBedienfeld() {
    const gemeinsameOktave = Math.max(-2, Math.min(2, Math.round(Number(internerSynthStartOktave) || 0)));

    internerSynthSpurOktaveIds.forEach((reglerId, index) => {
        const oktaveSelect = document.getElementById(reglerId);

        if (oktaveSelect) {
            const gespeicherteOktave = Number(internerSynthSpurOktaven[index]);
            const oktavOffset = Number.isFinite(gespeicherteOktave)
                ? Math.max(-2, Math.min(2, Math.round(gespeicherteOktave)))
                : gemeinsameOktave;
            internerSynthSpurOktaven[index] = oktavOffset;
            oktaveSelect.value = String(oktavOffset);

            const aktualisiereOktave = () => {
                const wert = Number(oktaveSelect.value);
                const oktavOffset = Number.isFinite(wert) ? Math.max(-2, Math.min(2, Math.round(wert))) : 0;
                internerSynthSpurOktaven[index] = oktavOffset;
                aktualisiereInternenSynthSpurMix(index, true);
                sendeHuellkurvenFensterSnapshot();
                planeProjektAutosaveSnapshot();
            };

            oktaveSelect.addEventListener("change", aktualisiereOktave);
            aktualisiereOktave();
        }
    });

    internerSynthSpurWellenformIds.forEach((selectId, index) => {
        const wellenformSelect = document.getElementById(selectId);

        if (!wellenformSelect) {
            return;
        }

        initialisiereSpurWellenformPopup(wellenformSelect);

        const aktualisiereWellenform = () => {
            internerSynthSpurWellenformen[index] = normalisiereInterneSynthWellenform(String(wellenformSelect.value));
            aktualisiereInternenSynthSpurMix(index, true);
            sendeHuellkurvenFensterSnapshot();
            planeProjektAutosaveSnapshot();
        };

        wellenformSelect.addEventListener("change", aktualisiereWellenform);

        const gespeicherteWellenform = normalisiereInterneSynthWellenform(String(internerSynthSpurWellenformen[index] || internerSynthStartWellenform));
        const spurWellenform = gespeicherteWellenform === "auto" ? "sine" : gespeicherteWellenform;
        internerSynthSpurWellenformen[index] = spurWellenform;
        wellenformSelect.value = spurWellenform;
        wellenformSelect.dispatchEvent(new Event("change", { bubbles: true }));
    });
}
////////////////////////////////////Midi Progamm Wahl////////
function initialisiereMidiProgrammAuswahl() {
    midiProgrammSelectIds.forEach((selectId, index) => {
        const select = document.getElementById(selectId);

        if (!select) {
            return;
        }

        select.innerHTML = "";

        const platzhalterOption = document.createElement("option");
        platzhalterOption.value = "-1";
        platzhalterOption.textContent = "Instr";
        select.appendChild(platzhalterOption);

        for (let programm = 0; programm < 128; programm += 1) {
            const option = document.createElement("option");
            option.value = String(programm);
            const instrumentName = generalMidiInstrumente[programm] || "Unbekannt";
            option.textContent = String(programm + 1).padStart(3, "0") + " " + instrumentName;
            select.appendChild(option);
        }

        select.value = "-1";
        select.addEventListener("change", (event) => {
            const wert = Number(event.target.value);
            midiWiedergabeStatus[index].instrumentOverride = Number.isFinite(wert) ? wert : -1;
            sendeMidiProgrammAnSpur(index);
        });
    });
}

function leseMidiBankWert(wert) {
    const zahl = Number(wert);
    return Number.isInteger(zahl) && zahl >= 0 && zahl <= 127 ? zahl : -1;
}

function initialisiereMidiBankAuswahl() {
    midiWiedergabeStatus.forEach((status, index) => {
        const select = document.getElementById(midiBankMsbSelectIds[index]);

        if (!select) {
            return;
        }

        select.innerHTML = "";

        const platzhalter = document.createElement("option");
        platzhalter.value = "-1";
        platzhalter.textContent = "Bank";
        select.appendChild(platzhalter);

        for (let bankWert = 0; bankWert < 128; bankWert += 1) {
            const option = document.createElement("option");
            option.value = String(bankWert);
            option.textContent = String(bankWert);
            select.appendChild(option);
        }

        select.value = String(leseMidiBankWert(status.instrumentBankMsb));
        select.addEventListener("change", (event) => {
            status.instrumentBankMsb = leseMidiBankWert(event.target.value);
            sendeMidiProgrammAnSpur(index);
        });
    });
}

function sendeMidiProgrammAnSpur(index) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    if (!aktiveMidiAusgabe) {
        aktiveMidiAusgabe = holeOderErzeugeInternenSynth();
    }

    if (!aktiveMidiAusgabe || typeof aktiveMidiAusgabe.send !== "function") {
        return;
    }

    const bankMsb = leseMidiBankWert(status.instrumentBankMsb);
    const programmIstGueltig = Number.isInteger(status.instrumentOverride)
        && status.instrumentOverride >= 0
        && status.instrumentOverride <= 127;
    const zielKanaele = holeMidiSpurKanaele(index);

    zielKanaele.forEach((kanal) => {
        if (bankMsb >= 0) {
            sendeMidiNachrichtAnSpur(index, [0xB0 + kanal, 0, bankMsb]);
            sendeMidiNachrichtAnSpur(index, [0xB0 + kanal, 32, 0]);
        }
        if (programmIstGueltig) {
            sendeMidiNachrichtAnSpur(index, [0xC0 + kanal, status.instrumentOverride]);
        }
    });

    if (bankMsb >= 0 || programmIstGueltig) {
        blinkesMidiOutLed();
    }
}

function synchronisiereMidiProgrammeMitAusgabe() {
    midiWiedergabeStatus.forEach((_status, index) => {
        sendeMidiProgrammAnSpur(index);
    });
}

function holeMidiKanalModus(index) {
    const spur = midiSpuren[index];
    const wert = spur ? Number(spur.midiKanalModus) : -1;
    return Number.isInteger(wert) && wert >= 0 && wert <= 15 ? wert : -1;
}

function setzeMidiKanalModus(index, wert) {
    if (!midiSpuren[index]) {
        return;
    }

    const norm = Number(wert);
    midiSpuren[index].midiKanalModus = Number.isInteger(norm) && norm >= 0 && norm <= 15 ? norm : -1;
}

function holeMidiSpurKanaele(index) {
    const modus = holeMidiKanalModus(index);

    if (modus >= 0) {
        return [modus];
    }

    return Array.from({ length: 16 }, (_wert, kanal) => kanal);
}

function istInterneMidiAusgabe(ausgabe) {
    return Boolean(ausgabe && ausgabe.id === "__internal__");
}

function sendeMidiNachrichtAnSpur(index, nachricht, zielZeitMs) {
    if (!Array.isArray(nachricht) || nachricht.length === 0) {
        return;
    }

    if (!aktiveMidiAusgabe) {
        aktiveMidiAusgabe = holeOderErzeugeInternenSynth();
    }

    if (!aktiveMidiAusgabe || typeof aktiveMidiAusgabe.send !== "function") {
        return;
    }

    if (istInterneMidiAusgabe(aktiveMidiAusgabe)) {
        const synth = holeOderErzeugeInternenSynthFuerSpur(index);
        if (synth && typeof synth.send === "function") {
            synth.send(nachricht, zielZeitMs);
            meldeRoutingDebug("MIDI Spur " + String(index + 1), "Interner Spur-Synth", nachricht);
        } else {
            const zaehlerSynth = holeOderErzeugeInternenSynthZaehler();
            if (zaehlerSynth && typeof zaehlerSynth.send === "function") {
                zaehlerSynth.send(nachricht, zielZeitMs);
                meldeRoutingDebug("MIDI Spur " + String(index + 1), "Interner Zaehler-Synth (Fallback)", nachricht);
            }
        }
        return;
    }

    if (istMidiSpurEffektivGemutet(index)) {
        return;
    }

    if (Number.isFinite(zielZeitMs)) {
        const restZeitMs = Math.max(0, zielZeitMs - holeTransportZeitMs());
        aktiveMidiAusgabe.send(nachricht, performance.now() + restZeitMs);
    } else {
        aktiveMidiAusgabe.send(nachricht);
    }
    meldeRoutingDebug("MIDI Spur " + String(index + 1), "Externer MIDI-Out", nachricht);
}

function aktualisiereInternenSynthZaehlerMix(erstelleFehlend = false) {
    const synth = erstelleFehlend ? holeOderErzeugeInternenSynthZaehler() : internerMidiSynthZaehler;
    if (!synth) {
        return;
    }

    if (typeof synth.setVolume === "function") {
        synth.setVolume(internerSynthGlobalVolume);
    }
    if (typeof synth.setMuted === "function") {
        synth.setMuted(Boolean(internerSynthGlobalMute));
    }
}

function aktualisiereInternenSynthSpurMix(index, erstelleFehlend = false) {
    if (!Number.isInteger(index) || index < 0 || index >= midiSpuren.length) {
        return;
    }

    if (!erstelleFehlend && !istInterneMidiAusgabe(aktiveMidiAusgabe)) {
        return;
    }

    const synth = erstelleFehlend
        ? holeOderErzeugeInternenSynthFuerSpur(index)
        : internerMidiSynthSpuren[index];
    const status = midiWiedergabeStatus[index];

    if (!synth || !status) {
        return;
    }

    const spurVolNorm = Math.max(0, Math.min(127, Number(status.controllerVolume) || 0)) / 127;
    const basisVolumen = Number.isFinite(internerSynthSpurVolumes[index])
        ? internerSynthSpurVolumes[index]
        : internerSynthStartVolume;
    const gesamtVolumen = Math.round(basisVolumen * spurVolNorm);
    const spurIstGemutet = istMidiSpurEffektivGemutet(index);
    const globalIstGemutet = Boolean(internerSynthGlobalMute);

    if (typeof synth.setVolume === "function") {
        synth.setVolume(gesamtVolumen);
    }
    if (typeof synth.setOctaveOffset === "function") {
        synth.setOctaveOffset(internerSynthSpurOktaven[index]);
    }
    if (typeof synth.setWaveform === "function") {
        synth.setWaveform(holeInterneSynthSpurWellenform(index));
    }
    if (typeof synth.setEnvelope === "function") {
        synth.setEnvelope(internerSynthSpurHuellkurven[index]);
    }
    if (typeof synth.setMuted === "function") {
        synth.setMuted(globalIstGemutet || spurIstGemutet);
    }
}

function synchronisiereInterneSynthSpurMixe(erstelleFehlend = false) {
    aktualisiereInternenSynthZaehlerMix(erstelleFehlend);
    midiSpuren.forEach((_spur, index) => {
        aktualisiereInternenSynthSpurMix(index, erstelleFehlend);
    });
}

function setzeInterneSynthSpurHuellkurve(index, config) {
    if (!Number.isInteger(index) || index < 0 || index >= midiSpuren.length || !config || typeof config !== "object") {
        return;
    }

    const aktuelle = internerSynthSpurHuellkurven[index];
    const norm = (wert, minimum, maximum, standard) => {
        const zahl = Number(wert);
        return Number.isFinite(zahl) ? Math.max(minimum, Math.min(maximum, zahl)) : standard;
    };

    internerSynthSpurHuellkurven[index] = {
        attack: norm(config.attack, 0.001, 3, aktuelle.attack),
        decay: norm(config.decay, 0, 3, aktuelle.decay),
        sustain: norm(config.sustain, 0, 1, aktuelle.sustain),
        release: norm(config.release, 0.001, 5, aktuelle.release)
    };

    aktualisiereInternenSynthSpurMix(index, true);
    sendeHuellkurvenFensterSnapshot();
    planeProjektAutosaveSnapshot();
}

function setzeInterneSynthSpurOktave(index, wert) {
    if (!Number.isInteger(index) || index < 0 || index >= midiSpuren.length) {
        return;
    }

    const zahl = Number(wert);
    const oktavOffset = Number.isFinite(zahl) ? Math.max(-2, Math.min(2, Math.round(zahl))) : 0;
    internerSynthSpurOktaven[index] = oktavOffset;

    const oktaveSelect = document.getElementById(internerSynthSpurOktaveIds[index]);
    if (oktaveSelect) {
        oktaveSelect.value = String(oktavOffset);
    }

    aktualisiereInternenSynthSpurMix(index, true);
    sendeHuellkurvenFensterSnapshot();
    planeProjektAutosaveSnapshot();
}

function istMidiKanalFuerSpurGueltig(index, kanal) {
    const modus = holeMidiKanalModus(index);
    return modus < 0 || modus === kanal;
}

function uebernehmeMidiControllerFuerSpur(index, controllerNummer, controllerWert) {
    const status = midiWiedergabeStatus[index];
    const normWert = Math.max(0, Math.min(127, Number(controllerWert) || 0));

    if (!status) {
        return;
    }

    if (controllerNummer === 7) {
        status.controllerVolume = normWert;

        const regler = document.querySelector("#midispur" + String(index + 1) + " input[type='range'][name*='volumenregler']");
        if (regler) {
            regler.value = String(Math.round((normWert / 127) * 100));
            aktualisiereRangeSkala(regler);
        }
        return;
    }

    if (controllerNummer === 10) {
        status.controllerPan = normWert;

        const regler = document.querySelector("#midispur" + String(index + 1) + " input[type='range'][name*='panoramaregler']");
        if (regler) {
            regler.value = String(Math.round((normWert / 127) * 100));
            aktualisiereRangeSkala(regler);
        }
    }
}

function zeigeMidiControllerDebugStatus(index, controllerNummer, controllerWert, kanal) {
    if (!Number.isInteger(index) || index < 0 || index >= midiStatusIds.length) {
        return;
    }

    const ccNummer = Math.max(0, Math.min(127, Number(controllerNummer) || 0));
    const ccWert = Math.max(0, Math.min(127, Number(controllerWert) || 0));
    const kanalAnzeige = Math.max(1, Math.min(16, (Number(kanal) || 0) + 1));
    const grundtext = midiSpuren[index] && midiSpuren[index].istAufnahme
        ? "Aufnahme laeuft (MIDI-In)"
        : "MIDI-In";

    aktualisiereStatus(
        midiStatusIds[index],
        grundtext + " | CC " + String(ccNummer) + " = " + String(ccWert) + " | Kanal " + String(kanalAnzeige)
    );
}

function mappeMidiNachrichtAufSpurKanal(index, nachricht) {
    if (!Array.isArray(nachricht) || nachricht.length === 0) {
        return nachricht;
    }

    const modus = holeMidiKanalModus(index);
    if (modus < 0) {
        return nachricht.slice();
    }

    const status = Number(nachricht[0]);
    if (!Number.isFinite(status) || status < 0x80 || status >= 0xF0) {
        return nachricht.slice();
    }

    const kopie = nachricht.slice();
    kopie[0] = (status & 0xF0) | modus;
    return kopie;
}

function holeMidiAufnahmeKanal(index, eingangsKanal) {
    const modus = holeMidiKanalModus(index);
    if (modus >= 0) {
        return modus;
    }

    return Math.max(0, Math.min(15, Number(eingangsKanal) || 0));
}

function aktualisiereMidiKanalAuswahl(index, wert) {
    setzeMidiKanalModus(index, wert);
    sendeMidiProgrammAnSpur(index);

    const status = midiWiedergabeStatus[index];
    if (status && status.isPlaying) {
        sendeMidiMixController(index);
    }
}

function initialisiereMidiKanalAuswahl() {
    midiKanalSelectIds.forEach((selectId, index) => {
        const select = document.getElementById(selectId);

        if (!select) {
            return;
        }

        select.innerHTML = "";

        const alleOption = document.createElement("option");
        alleOption.value = "-1";
        alleOption.textContent = "Alle";
        select.appendChild(alleOption);

        for (let kanal = 0; kanal < 16; kanal += 1) {
            const option = document.createElement("option");
            option.value = String(kanal);
            option.textContent = String(kanal + 1);
            select.appendChild(option);
        }

        const aktuellerKanalModus = holeMidiKanalModus(index);
        select.value = aktuellerKanalModus >= 0 ? String(aktuellerKanalModus) : "-1";
        select.addEventListener("change", (event) => {
            aktualisiereMidiKanalAuswahl(index, event.target.value);
        });
    });
}

async function initialisiereMidiAusgabe() {
    const midiInSelect = document.getElementById(midiInSelectId);
    const midiOutSelect = document.getElementById("midiOutSelect");
    const statusAnzeige = document.getElementById("midiOutStatus");

    if (midiInSelect && !midiInSelect.dataset.autoConnectGebunden) {
        midiInSelect.addEventListener("change", verbindeMidiEingang);
        midiInSelect.dataset.autoConnectGebunden = "true";
    }

    if (midiOutSelect && !midiOutSelect.dataset.autoConnectGebunden) {
        midiOutSelect.addEventListener("change", verbindeWindowsSynth);
        midiOutSelect.dataset.autoConnectGebunden = "true";
    }

    if (!navigator.requestMIDIAccess) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "WebMIDI nicht verfuegbar, interner Synth aktiv";
        }
        midiAccessObj = null;
        aktualisiereMidiAusgabeListe();
        aktualisiereMidiEingangListe();
        verbindeMidiEingang();
        waehleBevorzugteMidiAusgabe();
        return;
    }

    try {
        midiAccessObj = await navigator.requestMIDIAccess();
        if (typeof midiAccessObj.addEventListener === "function") {
            midiAccessObj.addEventListener("statechange", () => {
                aktualisiereMidiAusgabeListe();
                aktualisiereMidiEingangListe();
                verbindeMidiEingang();
                verbindeWindowsSynth();
            });
        }
        aktualisiereMidiAusgabeListe();
        aktualisiereMidiEingangListe();
        verbindeMidiEingang();
        waehleBevorzugteMidiAusgabe();
    } catch (_error) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "MIDI Zugriff verweigert, interner Synth aktiv";
        }
        midiAccessObj = null;
        aktualisiereMidiAusgabeListe();
        aktualisiereMidiEingangListe();
        verbindeMidiEingang();
        waehleBevorzugteMidiAusgabe();
    }
}

function aktualisiereMidiEingangListe() {
    const select = document.getElementById(midiInSelectId);

    if (!select) {
        return;
    }

    const vorherigeId = select.value;
    select.innerHTML = "";

    const deaktiviertOption = document.createElement("option");
    deaktiviertOption.value = midiInAusOptionId;
    deaktiviertOption.textContent = "Kein Midi";
    select.appendChild(deaktiviertOption);

    const alleOption = document.createElement("option");
    alleOption.value = midiInAlleOptionId;
    alleOption.textContent = "Midi True";
    select.appendChild(alleOption);

    if (!midiAccessObj || !midiAccessObj.inputs || midiAccessObj.inputs.size === 0) {
        select.value = midiInAusOptionId;
        return;
    }

    midiAccessObj.inputs.forEach((input) => {
        const option = document.createElement("option");
        option.value = input.id;
        option.textContent = input.name || "Unbekannter Eingang";
        select.appendChild(option);
    });

    if (vorherigeId === midiInAusOptionId) {
        select.value = midiInAusOptionId;
    } else if (vorherigeId === midiInAlleOptionId) {
        select.value = midiInAlleOptionId;
    } else if (vorherigeId && midiAccessObj.inputs.has(vorherigeId)) {
        select.value = vorherigeId;
    } else {
        select.value = midiInAlleOptionId;
    }
}

function pruefeAktiveMidiEingabe() {
    if (!Array.isArray(aktiveMidiEingaenge) || aktiveMidiEingaenge.length === 0) {
        return;
    }

    const inputExistiert = Boolean(
        midiAccessObj
        && midiAccessObj.inputs
        && aktiveMidiEingaenge.every((input) => input && midiAccessObj.inputs.has(input.id))
    );

    if (!inputExistiert) {
        verbindeMidiEingang();
    }
}

let midiTransportEingangZuletztMs = 0;

function behandleMidiTransportStartEingang() {
    // Doppelte Start-Botschaften (z. B. Start+Continue kurz hintereinander) nicht doppelt verarbeiten.
    const jetzt = performance.now();
    if (jetzt - midiTransportEingangZuletztMs < 150) {
        return;
    }
    midiTransportEingangZuletztMs = jetzt;

    if (metronomVorzaehlerAktiv || istIrgendeineSpurAktiv()) {
        return;
    }

    aktualisiereStatus("alle-spuren-status", "MIDI-Start empfangen: Sequenzer startet");
    void starteAlleSpuren(false);
}

function behandleMidiTransportStopEingang() {
    const jetzt = performance.now();
    if (jetzt - midiTransportEingangZuletztMs < 150) {
        return;
    }
    midiTransportEingangZuletztMs = jetzt;

    if (!metronomVorzaehlerAktiv && !istIrgendeineSpurAktiv()) {
        return;
    }

    metronomVorzaehlerAktiv = false;
    aktualisiereStatus("alle-spuren-status", "MIDI-Stop empfangen: Sequenzer gestoppt");
    stoppeAlleSpuren(false);
}

function verarbeiteMidiEingangNachricht(event) {
    const daten = Array.from(event.data || []);

    if (!daten.length) {
        return;
    }

    const statusByte = Number(daten[0]);

    // Transport-Echtzeitnachrichten (Start/Continue/Stop) eines externen MIDI-Geraets
    // steuern Metronom-Start bzw. Aufnahme/Wiedergabe des Sequenzers, unabhaengig vom
    // regulaeren Channel-Voice-Handling weiter unten.
    if (statusByte === 0xFA || statusByte === 0xFB) {
        behandleMidiTransportStartEingang();
        return;
    }

    if (statusByte === 0xFC) {
        behandleMidiTransportStopEingang();
        return;
    }

    const istChannelVoice = Number.isFinite(statusByte) && statusByte >= 0x80 && statusByte < 0xF0;

    if (!Number.isFinite(statusByte) || statusByte < 0x80 || statusByte >= 0xF0) {
        return;
    }

    const kanal = statusByte & 0x0F;
    const spurenMitPassendemKanal = [];
    const aufnahmeSpuren = [];
    midiSpuren.forEach((spur, index) => {
        if (!spur || !spur.istAufnahme) {
            return;
        }

        aufnahmeSpuren.push(index);

        if (istMidiKanalFuerSpurGueltig(index, kanal)) {
            spurenMitPassendemKanal.push(index);
        }
    });

    if (spurenMitPassendemKanal.length === 1 && spurenMitPassendemKanal[0] !== holeFokussierteMidiSpurIndex()) {
        setzeTastaturFokus(spurenMitPassendemKanal[0], { scroll: false });
    }

    const befehl = statusByte & 0xF0;
    const controllerNummer = Number(daten[1]) || 0;
    const controllerWert = Number(daten[2]) || 0;
    const velocity = Number(daten[2]) || 0;
    let midiPegel = 0;

    if (befehl === 0x90 && velocity > 0) {
        midiPegel = Math.max(0.08, Math.min(1, velocity / 127));
    } else if (befehl === 0xB0) {
        midiPegel = Math.max(0.06, Math.min(1, controllerWert / 127));
    } else if (befehl === 0xA0 || befehl === 0xD0) {
        midiPegel = Math.max(0.06, Math.min(1, (Number(daten[1]) || 0) / 127));
    } else if (befehl === 0xC0) {
        midiPegel = 0.14;
    } else if (befehl === 0xE0) {
        const lsb = Number(daten[1]) || 0;
        const msb = Number(daten[2]) || 0;
        const pitchBend14 = ((msb & 0x7F) << 7) | (lsb & 0x7F);
        const abstandMitte = Math.abs(pitchBend14 - 8192) / 8192;
        midiPegel = Math.max(0.06, Math.min(1, abstandMitte));
    }

    if (midiPegel > 0) {
        const fokussierteMidiSpur = holeFokussierteMidiSpurIndex();
        const pegelSpuren = aufnahmeSpuren.length > 0
            ? aufnahmeSpuren
            : (spurenMitPassendemKanal.length > 0
                ? spurenMitPassendemKanal
                : (fokussierteMidiSpur >= 0 ? [fokussierteMidiSpur] : []));

        midiEingangsPegelIds.forEach((pegelId, index) => {
            if (pegelSpuren.includes(index)) {
                impulseEingangsPegel(pegelId, midiPegel);
            } else {
                setzeEingangsPegel(pegelId, 0);
            }
        });
    }

    const zeitJetzt = holeTransportZeitMs();
    const istControllerNachricht = befehl === 0xB0;
    const istVolumeOderPanController = istControllerNachricht && (controllerNummer === 7 || controllerNummer === 10);
    const fokussierteMidiSpur = holeFokussierteMidiSpurIndex();

    if (istControllerNachricht && fokussierteMidiSpur >= 0) {
        zeigeMidiControllerDebugStatus(fokussierteMidiSpur, controllerNummer, controllerWert, kanal);
    }

    midiSpuren.forEach((spur, index) => {
        if (!spur.istAufnahme) {
            return;
        }

        const aufnahme = midiAufnahmeStatus[index];
        const aufnahmeKanal = holeMidiAufnahmeKanal(index, kanal);
        const nachrichtFuerSpur = mappeMidiNachrichtAufSpurKanal(index, daten);

        if (!aufnahme.startZeitstempel) {
            aufnahme.startZeitstempel = zeitJetzt;
        }

        const timeMs = Math.max(0, zeitJetzt - aufnahme.startZeitstempel);
        aufnahme.events.push({ timeMs, message: nachrichtFuerSpur.slice(0, 3) });
        aufnahme.verwendeteKanaele.add(aufnahmeKanal);

        if (istVolumeOderPanController) {
            uebernehmeMidiControllerFuerSpur(index, controllerNummer, nachrichtFuerSpur[2]);
        }

        if (istControllerNachricht) {
            zeigeMidiControllerDebugStatus(index, controllerNummer, nachrichtFuerSpur[2], nachrichtFuerSpur[0] & 0x0F);
        } else {
            aktualisiereStatus(midiStatusIds[index], "Aufnahme laeuft (MIDI-In)");
        }
    });

    // Thru-Ausgabe erst nach Aufnahmeverarbeitung ausfuehren, damit Sende-Fehler die Aufnahme nicht blockieren.
    const thruAusgabe = aktiveMidiAusgabe || holeOderErzeugeInternenSynth();
    let thruSpurIndex = -1;
    if (thruAusgabe && typeof thruAusgabe.send === "function") {
        try {
            const fokusSpurIndex = holeFokussierteMidiSpurIndex();
            const zielSpurIndex = fokusSpurIndex >= 0
                ? fokusSpurIndex
                : (spurenMitPassendemKanal.length === 1 ? spurenMitPassendemKanal[0] : -1);
            thruSpurIndex = zielSpurIndex;

            if (zielSpurIndex >= 0 && istChannelVoice) {
                const zielNachricht = mappeMidiNachrichtAufSpurKanal(zielSpurIndex, daten);
                sendeMidiNachrichtAnSpur(zielSpurIndex, zielNachricht);
            } else {
                thruAusgabe.send(daten.slice());
            }

            if (istChannelVoice) {
                blinkesMidiOutLed();
            }
        } catch (_error) {
            // Ignorieren: MIDI-In Aufnahme soll auch bei temporaeren Thru-Problemen weiterlaufen.
        }
    }

    aktualisiereMidiInDebugStatus(
        kanal,
        aufnahmeSpuren.length > 0 ? aufnahmeSpuren : spurenMitPassendemKanal,
        holeFokussierteMidiSpurIndex(),
        thruSpurIndex,
        aufnahmeSpuren
    );
}

function nehmeMidiControllerVonReglerAuf(index, controllerNummer, controllerWert) {
    if (!midiSpuren[index] || !midiSpuren[index].istAufnahme) {
        return;
    }

    const aufnahme = midiAufnahmeStatus[index];
    if (!aufnahme) {
        return;
    }

    const zeitJetzt = holeTransportZeitMs();
    if (!aufnahme.startZeitstempel) {
        aufnahme.startZeitstempel = zeitJetzt;
    }

    const timeMs = Math.max(0, zeitJetzt - aufnahme.startZeitstempel);
    const controller = Math.max(0, Math.min(127, Number(controllerNummer) || 0));
    const wert = Math.max(0, Math.min(127, Number(controllerWert) || 0));
    const kanal = Math.max(0, Math.min(15, holeMidiKanalModus(index) >= 0 ? holeMidiKanalModus(index) : 0));
    const message = [0xB0 | kanal, controller, wert];

    aufnahme.events.push({ timeMs, message });
    aufnahme.verwendeteKanaele.add(kanal);
}

function verbindeMidiEingang() {
    const select = document.getElementById(midiInSelectId);
    const statusAnzeige = document.getElementById(midiInStatusId);

    aktiveMidiEingaenge.forEach((input) => {
        if (input) {
            input.onmidimessage = null;
        }
    });
    aktiveMidiEingaenge = [];

    if (!select || !midiAccessObj || !midiAccessObj.inputs) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Kein Midi";
        }
        setzeMidiInDebugStatusText("Midi Monitor: aus");
        return;
    }

    const gewaehlt = select.value;

    if (!gewaehlt || gewaehlt === midiInAusOptionId) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Kein Midi";
        }
        setzeMidiInDebugStatusText("Midi Monitor: aus");
        return;
    }

    if (gewaehlt === midiInAlleOptionId) {
        midiAccessObj.inputs.forEach((input) => {
            if (!input) {
                return;
            }

            input.onmidimessage = verarbeiteMidiEingangNachricht;
            aktiveMidiEingaenge.push(input);
        });

        if (statusAnzeige) {
            statusAnzeige.textContent = aktiveMidiEingaenge.length > 0
                ? "Midi True"
                : "Kein Midi";
        }
        setzeMidiInDebugStatusText(aktiveMidiEingaenge.length > 0 ? "Midi Monitor: bereit" : "Midi Monitor: aus");
        return;
    }

    const input = midiAccessObj.inputs.get(gewaehlt) || null;

    if (!input) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "Kein Midi";
        }
        setzeMidiInDebugStatusText("Midi Monitor: aus");
        return;
    }

    input.onmidimessage = verarbeiteMidiEingangNachricht;
    aktiveMidiEingaenge = [input];

    if (statusAnzeige) {
        statusAnzeige.textContent = "Midi True";
    }
    setzeMidiInDebugStatusText("Midi Monitor: bereit");
}

async function starteAndereSpurenBeiAufnahme(aufnahmeTyp, aufnahmeIndex) {
    midiSpuren.forEach((_spur, index) => {
        if (aufnahmeTyp === "midi" && index === aufnahmeIndex) {
            return;
        }

        if (midiSpuren[index].istAufnahme) {
            return;
        }

        const status = midiWiedergabeStatus[index];
        if (!status || !Array.isArray(status.events) || status.events.length === 0 || status.isPlaying) {
            return;
        }

        starteMidiWiedergabe(index);
    });

    for (let index = 0; index < audioSpuren.length; index += 1) {
        if (aufnahmeTyp === "audio" && index === aufnahmeIndex) {
            continue;
        }

        if (audioSpuren[index].istAufnahme) {
            continue;
        }

        const player = document.getElementById(audioPlayerIds[index]);
        if (!player || !player.src || !player.paused) {
            continue;
        }

        try {
            await bereiteWiedergabeVor(audioPlayerIds[index]);
            await player.play();
            aktualisiereStatus(audioStatusIds[index], "Spielt");
        } catch (_error) {
            // Wiedergabeblockaden (Autoplay/Codec) sollen die Aufnahme nicht unterbrechen.
        }
    }
}

function entferneTemporarenMidiTake(index) {
    const canvas = document.getElementById(midiFensterIds[index]);
    const wrapper = canvas ? canvas.closest(".midi-fenster-wrapper") : null;
    if (!wrapper) {
        return;
    }

    const take = wrapper.querySelector(".midi-aufnahme-take");
    if (take) {
        take.remove();
    }
    wrapper.classList.remove("midi-fenster-wrapper-mit-take");
    const originalLabel = wrapper.querySelector(".midi-original-label");
    if (originalLabel) {
        originalLabel.remove();
    }

    const stack = wrapper.parentElement && wrapper.parentElement.classList.contains("midi-fenster-stack")
        ? wrapper.parentElement
        : null;
    if (stack) {
        stack.classList.remove("midi-fenster-stack-mit-take");
        stack.parentElement.insertBefore(wrapper, stack);
        stack.remove();
    }
}

function loescheTemporarenMidiTake(index) {
    const aufnahme = midiAufnahmeStatus[index];
    if (!aufnahme) {
        return;
    }

    const status = midiWiedergabeStatus[index];
    if (status) {
        const warLaufend = Boolean(status.isPlaying);
        if (warLaufend) {
            stoppeMidiWiedergabe(index, false);
        }

        status.events = Array.isArray(aufnahme.baselineEvents)
            ? aufnahme.baselineEvents.map((eintrag) => ({
                timeMs: Number(eintrag.timeMs) || 0,
                message: Array.isArray(eintrag.message) ? eintrag.message.slice() : [],
                eventId: eintrag.eventId
            }))
            : [];
        status.dauerMs = Math.max(0, Number(aufnahme.baselineDauerMs) || 0);
        status.positionMs = Math.max(0, Math.min(status.positionMs || 0, status.dauerMs));
        status.verwendeteKanaele = Array.isArray(aufnahme.baselineVerwendeteKanaele)
            ? aufnahme.baselineVerwendeteKanaele.slice()
            : [];

        midiSpuren[index].midiDatei = aufnahme.baselineDatei;
        midiSpuren[index].istAbspielbar = Boolean(aufnahme.baselineIstAbspielbar);
        const anzeige = document.getElementById(midiAnzeigeIds[index]);
        if (anzeige) {
            anzeige.textContent = typeof aufnahme.baselineAnzeige === "string"
                ? aufnahme.baselineAnzeige
                : (aufnahme.baselineDatei ? aufnahme.baselineDatei.name : "Dateien anzeigen");
        }
        if (aufnahme.baselineDatei) {
            setzeDateiAlsQuelle(midiPlayerIds[index], aufnahme.baselineDatei);
        } else {
            bereinigePlayer(midiPlayerIds[index]);
        }

        zeichneMidiFensterAusEvents(midiFensterIds[index], status.events, status.dauerMs);
        sendeMidiFensterSnapshotAnAufnahmeFenster(true, index);
        aufnahme.wiedergabeNachLoeschenFortsetzen = warLaufend;
    }

    aufnahme.tempEvents = [];
    aufnahme.tempDauerMs = 0;
    aufnahme.tempDatei = null;
    aufnahme.baselineEvents = [];
    aufnahme.baselineDauerMs = 0;
    aufnahme.baselineDatei = null;
    aufnahme.baselineIstAbspielbar = false;
    aufnahme.baselineAnzeige = "";
    aufnahme.baselineVerwendeteKanaele = [];
    entferneTemporarenMidiTake(index);
    if (aufnahme.wiedergabeNachLoeschenFortsetzen) {
        aufnahme.wiedergabeNachLoeschenFortsetzen = false;
        starteMidiWiedergabe(index);
    }
    aktualisiereStatus(midiStatusIds[index], "Eingefügte MIDI-Events gelöscht");
    aktualisiereMidiFensterPlayhead(index);
}

function aktualisiereTemporarenMidiTakeBreite(index) {
    const aufnahme = midiAufnahmeStatus[index];
    const canvas = document.getElementById(midiFensterIds[index]);
    const wrapper = canvas ? canvas.closest(".midi-fenster-wrapper") : null;
    const take = wrapper ? wrapper.querySelector(".midi-aufnahme-take") : null;
    if (!aufnahme || !wrapper || !take || !aufnahme.tempEvents.length) {
        return;
    }

    const fensterDauerMs = Math.max(1, holeFensterPlayheadDauerMs());
    const breite = Math.max(1, wrapper.getBoundingClientRect().width);
    const dauerAnteil = Math.max(0.01, Math.min(1, aufnahme.tempDauerMs / fensterDauerMs));
    take.style.width = String(Math.max(1, Math.round(breite * dauerAnteil))) + "px";
}

function zeigeTemporarenMidiTake(index) {
    const aufnahme = midiAufnahmeStatus[index];
    const canvas = document.getElementById(midiFensterIds[index]);
    const wrapper = canvas ? canvas.closest(".midi-fenster-wrapper") : null;
    if (!wrapper || !aufnahme || !aufnahme.tempEvents.length) {
        return;
    }

    entferneTemporarenMidiTake(index);
    wrapper.classList.add("midi-fenster-wrapper-mit-take");
    const originalLabel = document.createElement("span");
    originalLabel.className = "midi-original-label";
    originalLabel.textContent = "Original";
    wrapper.appendChild(originalLabel);

    const take = document.createElement("div");
    take.className = "midi-aufnahme-take";
    const takeLabel = document.createElement("span");
    takeLabel.className = "midi-take-label";
    takeLabel.textContent = "Eingefügt";
    take.appendChild(takeLabel);
    take.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const loeschButton = wrapper.querySelector('.fenster-loeschen-button');
        if (loeschButton) {
            zeigeLoeschabfrage(loeschButton, 'loeschenspur' + String(index + 1));
        }
    });

    const takeCanvas = document.createElement("canvas");
    takeCanvas.id = "midi-aufnahme-take-" + String(index + 1);
    takeCanvas.className = "midi-fenster midi-aufnahme-take-canvas";
    takeCanvas.width = 220;
    takeCanvas.height = 26;
    take.appendChild(takeCanvas);

    const stack = document.createElement("div");
    stack.className = "midi-fenster-stack midi-fenster-stack-mit-take";
    wrapper.parentElement.insertBefore(stack, wrapper);
    stack.appendChild(take);
    stack.appendChild(wrapper);
    aktualisiereTemporarenMidiTakeBreite(index);
    zeichneMidiFensterAusEvents(takeCanvas.id, aufnahme.tempEvents, aufnahme.tempDauerMs);
}

async function fuehreMidiTakeMitSpurZusammen(index) {
    const aufnahme = midiAufnahmeStatus[index];
    const status = midiWiedergabeStatus[index];
    if (!aufnahme || !status || !aufnahme.tempEvents.length) {
        return;
    }

    const zusammengefuehrteEvents = Array.isArray(status.events)
        ? status.events.concat(aufnahme.tempEvents)
            .slice()
            .sort((a, b) => (Number(a.timeMs) || 0) - (Number(b.timeMs) || 0))
        : aufnahme.tempEvents.slice();
    const dateiname = "midi-spur-" + String(index + 1) + "-zusammengefuehrt.mid";
    const neueDatei = erstelleMidiDateiAusEvents(zusammengefuehrteEvents, dateiname, {
        ticksProViertel: midiExportOptionen.ticksProViertel,
        tempoBpm: midiExportOptionen.tempoBpm,
        schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta,
        schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta,
        spurName: midiSpuren[index].name || ("Midi Spur " + String(index + 1))
    });

    aufnahme.tempEvents = [];
    aufnahme.tempDauerMs = 0;
    aufnahme.tempDatei = null;
    aufnahme.baselineEvents = [];
    aufnahme.baselineDauerMs = 0;
    aufnahme.baselineDatei = neueDatei;
    aufnahme.baselineIstAbspielbar = true;
    aufnahme.baselineAnzeige = neueDatei.name;
    aufnahme.baselineVerwendeteKanaele = Array.isArray(status.verwendeteKanaele)
        ? status.verwendeteKanaele.slice()
        : [];

    status.events = zusammengefuehrteEvents;
    status.dauerMs = zusammengefuehrteEvents.reduce((maxZeit, eintrag) => {
        return Math.max(maxZeit, Math.max(0, Number(eintrag && eintrag.timeMs) || 0));
    }, 0);
    status.positionMs = 0;
    midiSpuren[index].midiDatei = neueDatei;
    midiSpuren[index].istAbspielbar = true;
    setzeDateiAlsQuelle(midiPlayerIds[index], neueDatei);
    uebernehmeMidiEditorAenderungGlobal(index);
    aktualisiereAnzeige(midiAnzeigeIds[index], neueDatei.name);
    aktualisiereStatus(midiStatusIds[index], "Neue zusammengeführte MIDI-Datei erstellt");
    zeichneMidiFensterAusEvents(midiFensterIds[index], status.events, status.dauerMs);
    entferneTemporarenMidiTake(index);
    aktualisiereMidiFensterPlayhead(index);
    await speichereDatei(neueDatei, midiAnzeigeIds[index], midiStatusIds[index]);
}

function beginneMidiAufnahme(index) {
    const aufnahme = midiAufnahmeStatus[index];
    const modus = holeMidiKanalModus(index);

    aufnahme.startZeitstempel = 0;
    aufnahme.anzeigeStartZeitstempel = holeTransportZeitMs();
    aufnahme.events = [];
    aufnahme.verwendeteKanaele = new Set([modus >= 0 ? modus : 0]);
    starteMidiFensterAnimation(index);
    void starteAndereSpurenBeiAufnahme("midi", index);
}

function beendeMidiAufnahme(index) {
    const aufnahme = midiAufnahmeStatus[index];
    const status = midiWiedergabeStatus[index];

    stoppeMidiFensterAnimation(index);

    if (!aufnahme.events.length) {
        aufnahme.anzeigeStartZeitstempel = 0;
        aktualisiereMidiFensterPlayhead(index);
        return;
    }

    const aufbereiteteEvents = normalisiereAufgenommeneMidiEvents(aufnahme.events);
    const hatAlteEvents = status && Array.isArray(status.events) && status.events.length > 0;

    if (!hatAlteEvents) {
        status.events = aufbereiteteEvents;
        status.dauerMs = aufbereiteteEvents[aufbereiteteEvents.length - 1].timeMs;
        status.positionMs = 0;
        status.verwendeteKanaele = Array.from(aufnahme.verwendeteKanaele.values());
        midiSpuren[index].istAbspielbar = true;
        midiSpuren[index].midiDatei = null;
        aufnahme.tempEvents = [];
        aufnahme.tempDauerMs = 0;
        aufnahme.tempDatei = null;
        entferneTemporarenMidiTake(index);
        aufnahme.anzeigeStartZeitstempel = 0;
        aktualisiereAnzeige(midiAnzeigeIds[index], "MIDI-In Aufnahme Spur " + String(index + 1));
        aktualisiereStatus(midiStatusIds[index], "Aufnahme gespeichert");
        zeichneMidiFensterAusEvents(midiFensterIds[index], aufbereiteteEvents, status.dauerMs);
        aktualisiereMidiFensterPlayhead(index);
        return;
    }

    aufnahme.tempEvents = aufbereiteteEvents;
    aufnahme.tempDauerMs = aufbereiteteEvents[aufbereiteteEvents.length - 1].timeMs;
    aufnahme.baselineEvents = Array.isArray(status.events)
        ? status.events.map((eintrag) => ({
            timeMs: eintrag.timeMs,
            message: Array.isArray(eintrag.message) ? eintrag.message.slice() : [],
            eventId: eintrag.eventId
        }))
        : [];
    aufnahme.baselineDauerMs = Math.max(0, Number(status.dauerMs) || 0);
    aufnahme.baselineDatei = midiSpuren[index].midiDatei;
    aufnahme.baselineIstAbspielbar = Boolean(midiSpuren[index].istAbspielbar);
    const baselineAnzeige = document.getElementById(midiAnzeigeIds[index]);
    aufnahme.baselineAnzeige = baselineAnzeige ? baselineAnzeige.textContent : "";
    aufnahme.baselineVerwendeteKanaele = Array.isArray(status.verwendeteKanaele)
        ? status.verwendeteKanaele.slice()
        : [];
    status.dauerMs = aufnahme.baselineDauerMs;
    status.positionMs = Math.max(0, Math.min(status.positionMs || 0, status.dauerMs));
    midiSpuren[index].istAbspielbar = true;
    aufnahme.tempDatei = erstelleMidiDateiAusEvents(
        aufbereiteteEvents,
        "midi-spur-" + String(index + 1) + "-aufnahme-temporaer.mid",
        {
            ticksProViertel: midiExportOptionen.ticksProViertel,
            tempoBpm: midiExportOptionen.tempoBpm,
            schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta,
            schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta,
            spurName: midiSpuren[index].name || ("Midi Spur " + String(index + 1))
        }
    );
    aufnahme.anzeigeStartZeitstempel = 0;
    aktualisiereStatus(midiStatusIds[index], "Neue MIDI-Events sind sofort hörbar");
    zeigeTemporarenMidiTake(index);
    uebernehmeMidiEditorAenderungGlobal(index);
}

function normalisiereAufgenommeneMidiEvents(events) {
    if (!Array.isArray(events) || events.length === 0) {
        return [];
    }

    const normalisiert = events
        .filter((eintrag) => eintrag && Array.isArray(eintrag.message) && eintrag.message.length > 0)
        .map((eintrag) => {
            const timeMs = Math.max(0, Number(eintrag.timeMs) || 0);
            const message = eintrag.message.slice(0, 3);
            while (message.length < 3) {
                message.push(0);
            }

            const status = Number(message[0]) || 0;
            const daten1 = Number(message[1]) || 0;
            const daten2 = Number(message[2]) || 0;
            return { timeMs, message: [status, daten1, daten2] };
        })
        .sort((a, b) => a.timeMs - b.timeMs);

    if (!normalisiert.length) {
        return [];
    }

    const aktiveNoten = new Map();
    let letzteZeitMs = normalisiert[normalisiert.length - 1].timeMs;

    normalisiert.forEach((eintrag) => {
        const status = eintrag.message[0];
        if (status < 0x80 || status >= 0xF0) {
            return;
        }

        const typ = status & 0xF0;
        const kanal = status & 0x0F;
        const note = eintrag.message[1] & 0x7F;
        const velocity = eintrag.message[2] & 0x7F;
        const noteKey = String(kanal) + ":" + String(note);

        if (typ === 0x90 && velocity > 0) {
            aktiveNoten.set(noteKey, kanal);
            letzteZeitMs = Math.max(letzteZeitMs, eintrag.timeMs);
            return;
        }

        if (typ === 0x80 || (typ === 0x90 && velocity === 0)) {
            aktiveNoten.delete(noteKey);
            letzteZeitMs = Math.max(letzteZeitMs, eintrag.timeMs);
        }
    });

    if (aktiveNoten.size > 0) {
        const offsZeitMs = letzteZeitMs + 240;
        aktiveNoten.forEach((kanal, noteKey) => {
            const teile = noteKey.split(":");
            const note = Number(teile[1]) || 0;
            normalisiert.push({
                timeMs: offsZeitMs,
                message: [0x80 | (kanal & 0x0F), note & 0x7F, 0]
            });
        });
        letzteZeitMs = offsZeitMs;
    }

    if (letzteZeitMs <= 0) {
        letzteZeitMs = 240;
        normalisiert.push({ timeMs: letzteZeitMs, message: [0xB0, 123, 0] });
    }

    normalisiert.sort((a, b) => a.timeMs - b.timeMs);
    return normalisiert;
}

async function toggleMidiAufnahme(index) {
    if (!midiSpuren[index]) {
        return;
    }

    if (midiSpuren[index].istAufnahme) {
        midiAufnahmeStartet[index] = false;
        metronomVorzaehlerAktiv = false;
        metronomNahtlosStartAktiv = false;
        midiSpuren[index].istAufnahme = false;
        aktualisiereMidiButtonStatus(index);
        beendeMidiAufnahme(index);
        stoppeMetronomFuerMidiAufnahme(index);

        if (!midiWiedergabeStatus[index].events.length) {
            aktualisiereStatus(midiStatusIds[index], "Aufnahme aus");
        }
        return;
    }

    if (midiAufnahmeStartet[index]) {
        midiAufnahmeStartet[index] = false;
        metronomVorzaehlerAktiv = false;
        metronomNahtlosStartAktiv = false;
        stoppeMetronomFuerMidiAufnahme(index);
        aktualisiereStatus(midiStatusIds[index], "Aufnahme aus");
        return;
    }

    // Waehren Vorzaehler darf der Cursor der Zielspur nicht laufen.
    stoppeMidiWiedergabe(index, true);
    stoppeMidiFensterAnimation(index);
    aktualisiereMidiFensterPlayhead(index);

    await bereiteSynthUndMetronomVor();
    midiAufnahmeStartet[index] = true;
    aktualisiereStatus(midiStatusIds[index], "Vorzahler...");
    const vorzaehlerOk = await spieleVorzahlerPiepser(true, (schlag, gesamt) => {
        if (midiAufnahmeStartet[index] && !midiSpuren[index].istAufnahme) {
            aktualisiereStatus(midiStatusIds[index], "Vorzahler " + String(schlag) + "/" + String(gesamt) + "...");
        }
    });

    if (!vorzaehlerOk || !midiAufnahmeStartet[index] || midiSpuren[index].istAufnahme) {
        midiAufnahmeStartet[index] = false;
        if (!midiSpuren[index].istAufnahme) {
            aktualisiereStatus(midiStatusIds[index], "Aufnahme aus");
        }
        return;
    }

    if (!midiAufnahmeStartet[index] || midiSpuren[index].istAufnahme) {
        midiAufnahmeStartet[index] = false;
        if (!midiSpuren[index].istAufnahme) {
            aktualisiereStatus(midiStatusIds[index], "Aufnahme aus");
        }
        return;
    }

    midiAufnahmeStartet[index] = false;
    midiSpuren[index].istAufnahme = true;
    aktualisiereMidiButtonStatus(index);
    beginneMidiAufnahme(index);
    starteMetronomFuerMidiAufnahme(index);
    aktualisiereStatus(midiStatusIds[index], "Aufnahme an");
}

function stoppeMidiAufnahme(index) {
    if (!midiSpuren[index] || !midiSpuren[index].istAufnahme) {
        return false;
    }

    midiSpuren[index].istAufnahme = false;
    beendeMidiAufnahme(index);
    aktualisiereMidiButtonStatus(index);

    if (!midiWiedergabeStatus[index].events.length) {
        aktualisiereStatus(midiStatusIds[index], "Aufnahme aus");
    }

    stoppeMetronomFuerMidiAufnahme(index);
    setzeEingangsPegel(midiEingangsPegelIds[index], 0);
    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);

    return true;
}

function stoppeAudioAufnahme(index) {
    if (!audioSpuren[index] || !audioAufnahmeStatus[index].istAufnahmeLauf) {
        return false;
    }

    const aufnahme = audioAufnahmeStatus[index];
    stoppeAudioEingangsPegel(index);
    
    // Tracking-Timer stoppen
    if (aufnahme.trackingTimerId) {
        clearInterval(aufnahme.trackingTimerId);
        aufnahme.trackingTimerId = null;
    }
    
    // MediaRecorder stoppen
    if (aufnahme.mediaRecorder && aufnahme.mediaRecorder.state !== "inactive") {
        aufnahme.mediaRecorder.stop();
    }

    // Audio-Stream stoppen
    if (aufnahme.audioStream && aufnahme.audioStream !== audioEingangsMonitor.stream) {
        aufnahme.audioStream.getTracks().forEach((track) => {
            track.stop();
        });
    }
    aufnahme.audioStream = null;

    audioSpuren[index].istAufnahme = false;
    aufnahme.istAufnahmeLauf = false;
    aktualisiereAudioButtonStatus(index);
    aktualisiereStatus(audioStatusIds[index], "Aufnahme gestoppt");
    stoppeMetronomFuerAudioAufnahme(index);
    
    return true;
}

function aktualisierAufnahmeProgress(index) {
    if (!audioAufnahmeStatus[index].istAufnahmeLauf) {
        return;
    }

    const aufnahme = audioAufnahmeStatus[index];
    const verstrichen = holeTransportZeitMs() - aufnahme.startZeitstempel;
    const verstrichenSekunden = verstrichen / 1000;

    // Audiofenster zeigt immer genau die feste Takt-Sichtdauer und blaettert gemeinsam mit den anderen Fenstern.
    const progress = absMsZuFensterProgress(verstrichenSekunden * 1000);
    zeichnePlayhead(audioWaveformIds[index], progress);

    // Zeit aktualisieren
    const minuten = Math.floor(verstrichenSekunden / 60);
    const sekunden = Math.floor(verstrichenSekunden % 60);
    const zeitString = `${String(minuten).padStart(2, "0")}:${String(sekunden).padStart(2, "0")} / --:--`;
    
    const zeitAnzeige = document.getElementById(audioZeitIds[index]);
    if (zeitAnzeige) {
        zeitAnzeige.textContent = zeitString;
    }
}


function kodiereAudioBufferAlsWavBlob(audioBuffer) {
    const anzahlKanaele = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const anzahlSamples = audioBuffer.length;
    const bytesProSample = 2; // 16-bit PCM
    const blockAlign = anzahlKanaele * bytesProSample;
    const datenGroesse = anzahlSamples * blockAlign;
    const puffer = new ArrayBuffer(44 + datenGroesse);
    const view = new DataView(puffer);

    const schreibeString = (offset, text) => {
        for (let i = 0; i < text.length; i += 1) {
            view.setUint8(offset + i, text.charCodeAt(i));
        }
    };

    schreibeString(0, "RIFF");
    view.setUint32(4, 36 + datenGroesse, true);
    schreibeString(8, "WAVE");
    schreibeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, anzahlKanaele, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bytesProSample * 8, true);
    schreibeString(36, "data");
    view.setUint32(40, datenGroesse, true);

    const kanalDaten = [];
    for (let kanal = 0; kanal < anzahlKanaele; kanal += 1) {
        kanalDaten.push(audioBuffer.getChannelData(kanal));
    }

    let offset = 44;
    for (let i = 0; i < anzahlSamples; i += 1) {
        for (let kanal = 0; kanal < anzahlKanaele; kanal += 1) {
            const sample = Math.max(-1, Math.min(1, kanalDaten[kanal][i]));
            const wert = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
            view.setInt16(offset, wert, true);
            offset += 2;
        }
    }

    return new Blob([puffer], { type: "audio/wav" });
}

function holeAufnahmeFallbackDatei(blob, dateiname) {
    const mimeType = blob.type || "application/octet-stream";
    const mimeTypeKlein = mimeType.toLowerCase();
    let endung = ".bin";

    if (mimeTypeKlein.includes("webm")) {
        endung = ".webm";
    } else if (mimeTypeKlein.includes("ogg")) {
        endung = ".ogg";
    } else if (mimeTypeKlein.includes("mp4")) {
        endung = ".m4a";
    } else if (mimeTypeKlein.includes("wav")) {
        endung = ".wav";
    }

    return new File([blob], dateiname.replace(/\.wav$/i, endung), { type: mimeType });
}

// Wandelt die Aufnahme in eine PCM-WAV-Datei um, damit sie direkt in einer DAW ladbar ist.
async function konvertiereAufnahmeBlobZuWavDatei(blob, dateiname) {
    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextKlasse) {
        return holeAufnahmeFallbackDatei(blob, dateiname);
    }

    const decodeContext = new AudioContextKlasse();
    try {
        const arrayBuffer = await blob.arrayBuffer();
        const audioBuffer = await decodeContext.decodeAudioData(arrayBuffer);
        const wavBlob = kodiereAudioBufferAlsWavBlob(audioBuffer);
        return new File([wavBlob], dateiname, { type: "audio/wav" });
    } catch (_error) {
        return holeAufnahmeFallbackDatei(blob, dateiname);
    } finally {
        await decodeContext.close();
    }
}

function holeUnterstuetztesAufnahmeformat() {
    if (typeof MediaRecorder.isTypeSupported !== "function") {
        return "";
    }

    const moeglicheFormate = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4;codecs=mp4a.40.2",
        "audio/mp4",
        "audio/ogg;codecs=opus",
        "audio/ogg"
    ];

    return moeglicheFormate.find((mimeType) => MediaRecorder.isTypeSupported(mimeType)) || "";
}

function zeigeAudioAufnahmefehler(phase, error) {
    const root = document.createElement("div");
    root.className = "audio-edit-overlay";
    root.innerHTML = "<div class='audio-edit-popup' role='dialog' aria-label='Audioaufnahmefehler'>"
        + "<h3>Audioaufnahme fehlgeschlagen</h3>"
        + "<p data-fehlerdetails></p>"
        + "<div class='audio-edit-zeile audio-edit-aktionen'>"
        + "<button type='button' class='audio-edit-ok'>OK</button></div></div>";
    const name = error && error.name ? error.name : "Unbekannter Fehler";
    const meldung = error && error.message ? ": " + error.message : "";
    root.querySelector("[data-fehlerdetails]").textContent = phase + " - " + name + meldung;
    root.querySelector("button").addEventListener("click", () => root.remove());
    document.body.appendChild(root);
}

async function beginneAudioAufnahme(index) {
    if (!audioSpuren[index]) {
        return;
    }

    const aufnahme = audioAufnahmeStatus[index];
    let phase = "Mikrofonzugriff";

    try {
        const stream = await holeAudioEingangsStream(aktiverAudioInputId || "default");
        aufnahme.audioStream = stream;
        aufnahme.audioChunks = [];
        aufnahme.startZeitstempel = holeTransportZeitMs();
        aufnahme.istAufnahmeLauf = true;
        aufnahme.finalisierungPromise = new Promise((resolve) => {
            aufnahme.finalisierungAufloesen = resolve;
        });
        phase = "Eingangspegel";
        starteAudioEingangsPegel(index, stream);

        // Ein auf dem Gerät unterstütztes Format wählen; ohne Treffer entscheidet der Browser.
        phase = "Aufnahmeformat";
        const aufnahmeformat = holeUnterstuetztesAufnahmeformat();
        phase = "Recorder erstellen";
        const mediaRecorder = aufnahmeformat
            ? new MediaRecorder(stream, { mimeType: aufnahmeformat })
            : new MediaRecorder(stream);

        aufnahme.mediaRecorder = mediaRecorder;

        // Aufnahmedaten sammeln
        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                aufnahme.audioChunks.push(event.data);
            }
        };

        // Aufnahme abgeschlossen
        mediaRecorder.onstop = () => {
            void (async () => {
                let finalisiert = false;
                try {
                    const aufnahmeMimeType = mediaRecorder.mimeType
                        || (aufnahme.audioChunks[0] && aufnahme.audioChunks[0].type)
                        || "application/octet-stream";
                    const audioBlob = new Blob(aufnahme.audioChunks, { type: aufnahmeMimeType });
                    stoppeAudioEingangsPegel(index);

                    aktualisiereStatus(audioStatusIds[index], "Aufnahme wird als WAV gespeichert");

                    const dateiname = `audio-aufnahme-${index + 1}-${Date.now()}.wav`;
                    const datei = await konvertiereAufnahmeBlobZuWavDatei(audioBlob, dateiname);

                    audioSpuren[index].audioDatei = datei;
                    audioSpuren[index].istAbspielbar = true;
                    audioSpuren[index].position = 0;

                    setzeDateiAlsQuelle(audioPlayerIds[index], datei);
                    aktualisiereAnzeige(audioAnzeigeIds[index], datei.name);
                    zeichneWellenform(datei, audioWaveformIds[index]);
                    aktualisiereZeitAnzeige(audioZeitIds[index], 0, 0);
                    audioEventLaengenMs[index] = null;
                    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
                    void ermittleAudioEventLaengeMs(index);

                    aktualisiereStatus(audioStatusIds[index], "Aufnahme gespeichert");
                    finalisiert = true;
                } catch (error) {
                    console.error("Audioaufnahme konnte nicht abgeschlossen werden:", error);
                    aktualisiereStatus(audioStatusIds[index], "Aufnahme konnte nicht gespeichert werden");
                } finally {
                    if (aufnahme.finalisierungAufloesen) {
                        aufnahme.finalisierungAufloesen(finalisiert);
                    }
                    aufnahme.finalisierungPromise = null;
                    aufnahme.finalisierungAufloesen = null;
                }
            })();
        };

        mediaRecorder.onerror = (event) => {
            console.error("Aufnahmefehler:", event.error);
            aktualisiereStatus(audioStatusIds[index], "Aufnahmefehler: " + event.error);
            zeigeAudioAufnahmefehler("Recorder", event.error);
            aufnahme.istAufnahmeLauf = false;
            stoppeAudioEingangsPegel(index);
            if (aufnahme.finalisierungAufloesen) {
                aufnahme.finalisierungAufloesen(false);
            }
        };

        phase = "Recorder starten";
        mediaRecorder.start();
        aktualisiereStatus(audioStatusIds[index], "Aufnahme laeuft");

        // Progress-Tracking starten (alle 100ms aktualisieren)
        if (aufnahme.trackingTimerId) {
            clearInterval(aufnahme.trackingTimerId);
        }
        aufnahme.trackingTimerId = setInterval(() => {
            aktualisierAufnahmeProgress(index);
        }, 100);

        // Andere Spuren parallel starten, ohne den Cursorstart der Aufnahme zu verzoegern.
        void starteAndereSpurenBeiAufnahme("audio", index);

    } catch (error) {
        console.error("Fehler beim Starten der Audioaufnahme:", error);
        let errorMsg = "Aufnahmefehler";
        
        if (error.name === "NotAllowedError") {
            errorMsg = "Mikrofonzugriff verweigert";
        } else if (error.name === "NotFoundError") {
            errorMsg = "Kein Mikrofon gefunden";
        } else if (error.name === "OverconstrainedError") {
            errorMsg = "Ausgew. Mikrofon nicht verfuegbar";
        }
        
        aktualisiereStatus(audioStatusIds[index], errorMsg);
        zeigeAudioAufnahmefehler(phase, error);
        audioSpuren[index].istAufnahme = false;
        aufnahme.istAufnahmeLauf = false;
        if (aufnahme.finalisierungAufloesen) {
            aufnahme.finalisierungAufloesen(false);
        }
        aufnahme.finalisierungPromise = null;
        aufnahme.finalisierungAufloesen = null;
        stoppeAudioEingangsPegel(index);
        aktualisiereAudioButtonStatus(index);
    }
}

function normalisiereInterneSynthWellenform(wert) {
    const erlaubteWellenformen = ["auto", "sine", "square", "triangle", "sawtooth"];
    return erlaubteWellenformen.includes(wert) ? wert : "auto";
}

function holeWellenformPopupName(wellenform) {
    if (wellenform === "sine") return "Sinus";
    if (wellenform === "square") return "Rechteck";
    if (wellenform === "triangle") return "Dreieck";
    if (wellenform === "sawtooth") return "Saegezahn";
    return "Auto";
}

function holeWellenformPopupPfad(wellenform) {
    if (wellenform === "sine") {
        return "M1 5 C2.5 1, 4.5 1, 6 5 C7.5 9, 9.5 9, 11 5 C12.5 1, 14.5 1, 15 5";
    }
    if (wellenform === "square") {
        return "M1 8 L1 2 L5 2 L5 8 L9 8 L9 2 L13 2 L13 8 L15 8";
    }
    if (wellenform === "triangle") {
        return "M1 8 L4 2 L7 8 L10 2 L13 8 L15 4";
    }
    if (wellenform === "sawtooth") {
        return "M1 8 L4 2 L4 8 L7 2 L7 8 L10 2 L10 8 L13 2 L13 8 L15 4";
    }

    return "M1 8 L4 2 L7 8 L10 2 L13 8 L15 2";
}

function holeWellenformPopupBild(wellenform) {
    const norm = normalisiereInterneSynthWellenform(String(wellenform || "auto"));
    const pfad = holeWellenformPopupPfad(norm);
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='10' viewBox='0 0 16 10'>"
        + "<path d='" + pfad + "' fill='none' stroke='#2b1111' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/>"
        + "</svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function schliesseAlleSpurWellenformPopups() {
    if (wellenformKontextMenue) {
        wellenformKontextMenue.style.display = "none";
    }
    if (wellenformKontextAktiverTrigger) {
        wellenformKontextAktiverTrigger.dataset.offen = "false";
    }
    wellenformKontextAktivesSelect = null;
    wellenformKontextAktiverTrigger = null;
}

function markiereAktiveWellenformOption(wellenform) {
    if (!wellenformKontextMenue) {
        return;
    }

    const norm = normalisiereInterneSynthWellenform(String(wellenform || "auto"));
    wellenformKontextMenue.querySelectorAll(".spur-synth-wellenform-option").forEach((button) => {
        button.classList.toggle("aktiv", button.dataset.wellenform === norm);
    });
}

function positioniereWellenformKontextMenue(triggerElement) {
    if (!wellenformKontextMenue || !triggerElement) {
        return;
    }

    const rect = triggerElement.getBoundingClientRect();
    const abstand = 2;
    const menueBreite = wellenformKontextMenue.offsetWidth;

    let links = rect.left + (rect.width - menueBreite) / 2;
    const oben = rect.bottom + abstand;

    if (links + menueBreite > window.innerWidth - 4) {
        links = Math.max(4, window.innerWidth - menueBreite - 4);
    }
    if (links < 4) {
        links = 4;
    }

    wellenformKontextMenue.style.left = String(Math.round(links)) + "px";
    wellenformKontextMenue.style.top = String(Math.round(oben)) + "px";
}

function zeigeWellenformKontextMenue(selectElement, triggerElement) {
    if (!selectElement || !triggerElement) {
        return;
    }

    if (!wellenformKontextMenue) {
        wellenformKontextMenue = document.createElement("div");
        wellenformKontextMenue.className = "spur-synth-wellenform-kontext";

        const wellenformen = ["auto", "sine", "square", "triangle", "sawtooth"];
        wellenformen.forEach((wert) => {
            const optionButton = document.createElement("button");
            optionButton.type = "button";
            optionButton.className = "spur-synth-wellenform-option";
            optionButton.dataset.wellenform = wert;
            optionButton.title = holeWellenformPopupName(wert);
            optionButton.setAttribute("aria-label", holeWellenformPopupName(wert));

            const optionBild = document.createElement("img");
            optionBild.alt = "";
            optionBild.src = holeWellenformPopupBild(wert);
            optionButton.appendChild(optionBild);

            optionButton.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();
                if (wellenformKontextAktivesSelect) {
                    wellenformKontextAktivesSelect.value = wert;
                    wellenformKontextAktivesSelect.dispatchEvent(new Event("change", { bubbles: true }));
                }
                schliesseAlleSpurWellenformPopups();
            });

            wellenformKontextMenue.appendChild(optionButton);
        });

        document.body.appendChild(wellenformKontextMenue);
    }

    wellenformKontextAktivesSelect = selectElement;
    if (wellenformKontextAktiverTrigger) {
        wellenformKontextAktiverTrigger.dataset.offen = "false";
    }
    wellenformKontextAktiverTrigger = triggerElement;
    wellenformKontextAktiverTrigger.dataset.offen = "true";

    markiereAktiveWellenformOption(selectElement.value);
    wellenformKontextMenue.style.display = "flex";
    positioniereWellenformKontextMenue(triggerElement);
}

function initialisiereSpurWellenformPopup(select) {
    if (!select || select.dataset.wavePopupInit === "true") {
        return;
    }

    const popup = document.createElement("div");
    popup.className = "spur-synth-wellenform-popup";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "spur-synth-wellenform-trigger";
    trigger.setAttribute("aria-label", "Wellenform waehlen");

    const triggerBild = document.createElement("img");
    triggerBild.alt = "";
    trigger.appendChild(triggerBild);

    const synchronisiereAnzeige = () => {
        const aktuellerWert = normalisiereInterneSynthWellenform(String(select.value || "auto"));
        triggerBild.src = holeWellenformPopupBild(aktuellerWert);
        trigger.title = "Wellenform: " + holeWellenformPopupName(aktuellerWert);
    };

    trigger.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const istGleiches = wellenformKontextAktiverTrigger === trigger && wellenformKontextMenue && wellenformKontextMenue.style.display === "flex";
        if (istGleiches) {
            schliesseAlleSpurWellenformPopups();
        } else {
            zeigeWellenformKontextMenue(select, trigger);
        }
    });

    popup.appendChild(trigger);
    select.insertAdjacentElement("afterend", popup);
    select.classList.add("spur-synth-select-versteckt");

    select.addEventListener("change", synchronisiereAnzeige);
    if (!document.body.dataset.wavePopupCloseBound) {
        document.addEventListener("click", (event) => {
            if (wellenformKontextMenue && event.target && wellenformKontextMenue.contains(event.target)) {
                return;
            }
            schliesseAlleSpurWellenformPopups();
        });
        window.addEventListener("resize", schliesseAlleSpurWellenformPopups);
        window.addEventListener("scroll", schliesseAlleSpurWellenformPopups, true);
        document.body.dataset.wavePopupCloseBound = "true";
    }

    synchronisiereAnzeige();
    select.dataset.wavePopupInit = "true";
}

function holeInterneSynthSpurWellenform(index) {
    const spurWellenform = normalisiereInterneSynthWellenform(String(internerSynthSpurWellenformen[index] || "auto"));
    if (spurWellenform !== "auto") {
        return spurWellenform;
    }

    return "sine";
}

function erstelleInternenSynthInstanz(id, name) {
    const context = holeOderErzeugeGemeinsamenAudioContext();
    if (!context) {
        return null;
    }
    const masterGain = context.createGain();
    const muteGain = context.createGain();
    masterGain.gain.value = 0.2;
    masterGain.connect(muteGain);
    muteGain.connect(context.destination);

    function setzeMasterVolume(prozent) {
        const volumen = Math.max(0, Math.min(100, Number(prozent)));
        masterGain.gain.setTargetAtTime((volumen / 100) * 0.9, context.currentTime, 0.015);
    }

    const kanalProgramme = new Array(16).fill(0);
    const kanalVolumes = new Array(16).fill(100);
    const kanalPans = new Array(16).fill(64);
    const aktiveNoten = new Map();
    const alleStimmen = new Set();
    let isMuted = Boolean(internerSynthGlobalMute);
    let oktavOffset = Number(internerSynthGlobalOktave) || 0;
    let festeWellenform = normalisiereInterneSynthWellenform(String(internerSynthGlobalWellenform || "auto"));
    const huellkurve = {
        attack: internerSynthStartHuellkurve.attack,
        decay: internerSynthStartHuellkurve.decay,
        sustain: internerSynthStartHuellkurve.sustain,
        release: internerSynthStartHuellkurve.release
    };

    function normalisiereHuellkurveWert(wert, minimum, maximum, standard) {
        const norm = Number(wert);
        return Number.isFinite(norm) ? Math.max(minimum, Math.min(maximum, norm)) : standard;
    }

    function setzeHuellkurve(config) {
        if (!config || typeof config !== "object") {
            return;
        }
        if (Object.prototype.hasOwnProperty.call(config, "attack")) {
            huellkurve.attack = normalisiereHuellkurveWert(config.attack, 0.001, 3, huellkurve.attack);
        }
        if (Object.prototype.hasOwnProperty.call(config, "decay")) {
            huellkurve.decay = normalisiereHuellkurveWert(config.decay, 0, 3, huellkurve.decay);
        }
        if (Object.prototype.hasOwnProperty.call(config, "sustain")) {
            huellkurve.sustain = normalisiereHuellkurveWert(config.sustain, 0, 1, huellkurve.sustain);
        }
        if (Object.prototype.hasOwnProperty.call(config, "release")) {
            huellkurve.release = normalisiereHuellkurveWert(config.release, 0.001, 5, huellkurve.release);
        }
    }

    function noteKey(kanal, note) {
        return String(kanal) + ":" + String(note);
    }

    function frequenzAusNote(note) {
        return 440 * Math.pow(2, (note - 69) / 12);
    }

    function oscillatorTypFuerProgramm(programm) {
        if (programm >= 24 && programm <= 31) return "square";
        if (programm >= 80 && programm <= 95) return "sawtooth";
        if (programm >= 40 && programm <= 55) return "triangle";
        return "sine";
    }

    function lautstaerkeFaktorFuerWellenform(wellenform) {
        if (wellenform === "sawtooth") return 0.62;
        if (wellenform === "square") return 0.7;
        if (wellenform === "triangle") return 0.85;
        return 1;
    }

    // Gehoerausgleich nur fuer Sinus/Dreieck (Rechteck/Saegezahn haben Obertoene und sind ok):
    // Pegel steigt stetig ab 1 kHz zu tieferen Noten, die Wellenform bleibt unveraendert.
    function tiefenPegelFaktor(wellenform, frequenz) {
        if ((wellenform !== "sine" && wellenform !== "triangle") || !(frequenz > 0)) {
            return 1;
        }
        // 0.6-Skalierung: ab ca. 500 Hz Faktor 1 (wie bisher), nach unten bis 5 - bleibt unter der Limiter-Schwelle
        return Math.min(5, Math.max(1, 0.6 * Math.pow(1000 / frequenz, 0.75)));
    }

    function berechneKanalLautstaerke(kanal, velocity, wellenform, frequenz) {
        const faktor = lautstaerkeFaktorFuerWellenform(wellenform);
        return Math.max(0.0001, (velocity / 127) * 0.22 * (kanalVolumes[kanal] / 127) * faktor * tiefenPegelFaktor(wellenform, frequenz));
    }

    function berechnePanWert(kanal) {
        return (kanalPans[kanal] / 63.5) - 1;
    }

    function halteGainKontinuierlich(audioParam, zeit) {
        if (!audioParam) {
            return;
        }

        if (typeof audioParam.cancelAndHoldAtTime === "function") {
            audioParam.cancelAndHoldAtTime(zeit);
        } else {
            audioParam.cancelScheduledValues(zeit);
        }
    }

    function aktualisiereKanalVolume(kanal) {
        const now = context.currentTime;

        aktiveNoten.forEach((stimme) => {
            if (stimme.kanal !== kanal) {
                return;
            }

            const peakGain = berechneKanalLautstaerke(kanal, stimme.velocity, stimme.wellenform, stimme.frequenz);
            const inSustainPhase = now >= stimme.sustainStartZeit;
            const zielGain = inSustainPhase ? peakGain * huellkurve.sustain : peakGain;
            stimme.peakGain = peakGain;
            halteGainKontinuierlich(stimme.gain.gain, now);
            stimme.gain.gain.setTargetAtTime(zielGain, now, 0.01);
        });
    }

    function aktualisiereKanalPan(kanal) {
        aktiveNoten.forEach((stimme) => {
            if (stimme.kanal !== kanal || !stimme.panner) {
                return;
            }

            stimme.panner.pan.value = berechnePanWert(kanal);
        });
    }

    function noteOn(kanal, note, velocity, startZeit) {
        const key = noteKey(kanal, note);
        if (aktiveNoten.has(key)) {
            noteOff(kanal, note, startZeit);
        }

        const osc = context.createOscillator();
        const gain = context.createGain();
        const panner = typeof context.createStereoPanner === "function"
            ? context.createStereoPanner()
            : null;

        const programmWellenform = oscillatorTypFuerProgramm(kanalProgramme[kanal] || 0);
        const verwendeteWellenform = festeWellenform === "auto" ? programmWellenform : festeWellenform;
        osc.type = verwendeteWellenform;

        const transponierteNote = Math.max(0, Math.min(127, note + (oktavOffset * 12)));
        const frequenz = frequenzAusNote(transponierteNote);
        osc.frequency.value = frequenz;

        const peakGain = berechneKanalLautstaerke(kanal, velocity, verwendeteWellenform, frequenz);
        const sustainGain = peakGain * huellkurve.sustain;
        // Feste Zeitmarke statt "currentTime": Notenstart bleibt praezise, auch wenn der Haupt-Thread (z. B. bei Fenster-Maximieren) kurz blockiert ist.
        const now = Number.isFinite(startZeit) ? Math.max(context.currentTime, startZeit) : context.currentTime;
        const attackZeit = Math.max(
            0.001,
            huellkurve.attack,
            Math.min(0.04, 2 / frequenz)
        );
        const decayZeit = Math.max(0, huellkurve.decay);
        const sustainStartZeit = now + attackZeit + decayZeit;

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(peakGain, now + attackZeit);
        gain.gain.linearRampToValueAtTime(sustainGain, sustainStartZeit);

        osc.connect(gain);
        if (panner) {
            panner.pan.value = berechnePanWert(kanal);
            gain.connect(panner);
            panner.connect(masterGain);
        } else {
            gain.connect(masterGain);
        }
        osc.start(now);

        aktiveNoten.set(key, { osc, gain, panner, kanal, velocity, wellenform: verwendeteWellenform, frequenz, peakGain, sustainStartZeit });

        const stimmeEintrag = { osc, gain, startZeit: now };
        alleStimmen.add(stimmeEintrag);
        osc.onended = () => alleStimmen.delete(stimmeEintrag);
    }

    function noteOff(kanal, note, stopZeit) {
        const key = noteKey(kanal, note);
        const stimme = aktiveNoten.get(key);

        if (!stimme) {
            return;
        }

        const now = Number.isFinite(stopZeit) ? Math.max(context.currentTime, stopZeit) : context.currentTime;
        const releaseZeit = Math.max(0.001, huellkurve.release);
        halteGainKontinuierlich(stimme.gain.gain, now);
        stimme.gain.gain.linearRampToValueAtTime(0, now + releaseZeit);
        stimme.osc.stop(now + releaseZeit + 0.03);

        aktiveNoten.delete(key);
    }

    function allNotesOff() {
        aktiveNoten.clear();
        const jetzt = context.currentTime;
        const release = Math.max(0.001, Math.min(0.05, huellkurve.release));

        // Auch bereits vorgeplante, noch nicht gestartete Stimmen verwerfen.
        Array.from(alleStimmen).forEach((stimme) => {
            alleStimmen.delete(stimme);
            try {
                if (stimme.startZeit > jetzt) {
                    stimme.osc.stop(jetzt);
                    stimme.gain.gain.cancelScheduledValues(0);
                    stimme.gain.gain.setValueAtTime(0, jetzt);
                } else {
                    halteGainKontinuierlich(stimme.gain.gain, jetzt);
                    stimme.gain.gain.linearRampToValueAtTime(0, jetzt + release);
                    stimme.osc.stop(jetzt + release + 0.02);
                }
            } catch (_error) {
                // Stimme war bereits beendet.
            }
        });
    }

    const synth = {
        id,
        name,
        async ensureReady() {
            if (context.state === "suspended") {
                try {
                    await context.resume();
                } catch (_error) {
                    // Ignorieren: Browser kann Resume ausserhalb von User-Gesten blocken.
                }
            }
        },
        async setSinkId(sinkId) {
            return setzeSinkIdAufContext(context, sinkId);
        },
        setVolume(prozent) {
            setzeMasterVolume(prozent);
        },
        setMuted(neuerStatus) {
            isMuted = Boolean(neuerStatus);
            muteGain.gain.setTargetAtTime(isMuted ? 0 : 1, context.currentTime, 0.005);
        },
        getMuted() {
            return isMuted;
        },
        setOctaveOffset(neuerOffset) {
            const norm = Number(neuerOffset);
            oktavOffset = Number.isFinite(norm) ? Math.max(-2, Math.min(2, Math.round(norm))) : 0;
        },
        getOctaveOffset() {
            return oktavOffset;
        },
        setWaveform(neueWellenform) {
            festeWellenform = normalisiereInterneSynthWellenform(String(neueWellenform || "auto"));
        },
        getWaveform() {
            return festeWellenform;
        },
        setEnvelope(config) {
            setzeHuellkurve(config);
        },
        getEnvelope() {
            return { attack: huellkurve.attack, decay: huellkurve.decay, sustain: huellkurve.sustain, release: huellkurve.release };
        },
        send(message, zielZeitMs) {
            if (!Array.isArray(message) || message.length === 0) {
                return;
            }

            if (context.state === "suspended") {
                context.resume();
            }

            // zielZeitMs liegt in der gemeinsamen Transport-Zeitbasis; hier auf die AudioContext-Uhr uebertragen,
            // damit geplante Noten unabhaengig vom Haupt-Thread (z. B. Resize-Jank) exakt zur Zeit ausgeloest werden.
            const audioZeit = Number.isFinite(zielZeitMs)
                ? context.currentTime + Math.max(0, (zielZeitMs - holeTransportZeitMs()) / 1000)
                : undefined;

            const status = message[0];
            const typ = status & 0xF0;
            const kanal = status & 0x0F;
            const daten1 = message[1] || 0;
            const daten2 = message[2] || 0;

            if (typ === 0x90) {
                if (daten2 === 0) {
                    noteOff(kanal, daten1, audioZeit);
                } else {
                    noteOn(kanal, daten1, daten2, audioZeit);
                }
                return;
            }

            if (typ === 0x80) {
                noteOff(kanal, daten1, audioZeit);
                return;
            }

            if (typ === 0xC0) {
                kanalProgramme[kanal] = daten1;
                return;
            }

            if (typ === 0xB0 && daten1 === 7) {
                kanalVolumes[kanal] = daten2;
                aktualisiereKanalVolume(kanal);
                return;
            }

            if (typ === 0xB0 && daten1 === 10) {
                kanalPans[kanal] = daten2;
                aktualisiereKanalPan(kanal);
                return;
            }

            if (typ === 0xB0 && (daten1 === 123 || daten1 === 120)) {
                allNotesOff();
            }
        }
    };

    synth.setVolume(internerSynthGlobalVolume);
    synth.setOctaveOffset(internerSynthGlobalOktave);
    synth.setWaveform(internerSynthGlobalWellenform);
    synth.setEnvelope(internerSynthStartHuellkurve);
    synth.setMuted(internerSynthGlobalMute);
    void synth.setSinkId(aktiverAudioOutputId);

    return synth;
}

function holeOderErzeugeInternenSynthZaehler() {
    if (internerMidiSynthZaehler) {
        return internerMidiSynthZaehler;
    }

    internerMidiSynthZaehler = erstelleInternenSynthInstanz(
        "__internal_counter__",
        "Interner Web-Synth Zaehler"
    );

    return internerMidiSynthZaehler;
}

function holeOderErzeugeInternenSynthFuerSpur(index) {
    if (!Number.isInteger(index) || index < 0 || index >= midiSpuren.length) {
        return null;
    }

    if (internerMidiSynthSpuren[index]) {
        return internerMidiSynthSpuren[index];
    }

    internerMidiSynthSpuren[index] = erstelleInternenSynthInstanz(
        "__internal_track_" + String(index + 1) + "__",
        "Interner Web-Synth Spur " + String(index + 1)
    );

    if (internerMidiSynthSpuren[index] && typeof internerMidiSynthSpuren[index].setWaveform === "function") {
        internerMidiSynthSpuren[index].setWaveform(holeInterneSynthSpurWellenform(index));
    }

    if (internerMidiSynthSpuren[index] && typeof internerMidiSynthSpuren[index].setEnvelope === "function") {
        internerMidiSynthSpuren[index].setEnvelope(internerSynthSpurHuellkurven[index]);
    }

    return internerMidiSynthSpuren[index];
}

function holeInterneSynthInstanzen(erstelleFehlende = false) {
    const synths = [];

    if (erstelleFehlende) {
        synths.push(holeOderErzeugeInternenSynthZaehler());
        midiSpuren.forEach((_spur, index) => {
            synths.push(holeOderErzeugeInternenSynthFuerSpur(index));
        });
    } else {
        synths.push(internerMidiSynthZaehler);
        internerMidiSynthSpuren.forEach((synth) => synths.push(synth));
    }

    return synths.filter((synth) => Boolean(synth));
}

function holeOderErzeugeInternenSynth() {
    if (internerMidiSynthDispatcher) {
        return internerMidiSynthDispatcher;
    }

    internerMidiSynthDispatcher = {
        id: "__internal__",
        name: "Interner Web-Synth (5 Instanzen)",
        async ensureReady() {
            const synths = holeInterneSynthInstanzen(true);
            for (const synth of synths) {
                if (typeof synth.ensureReady === "function") {
                    await synth.ensureReady();
                }
            }
        },
        async setSinkId(sinkId) {
            let mindestensEinErfolg = false;
            const synths = holeInterneSynthInstanzen(true);

            for (const synth of synths) {
                if (typeof synth.setSinkId !== "function") {
                    continue;
                }

                const erfolg = await synth.setSinkId(sinkId);
                mindestensEinErfolg = mindestensEinErfolg || Boolean(erfolg);
            }

            return mindestensEinErfolg;
        },
        setVolume(prozent) {
            const norm = Number(prozent);
            internerSynthGlobalVolume = Number.isFinite(norm) ? Math.max(0, Math.min(100, norm)) : internerSynthStartVolume;
            internerSynthSpurVolumes.forEach((_wert, index) => {
                internerSynthSpurVolumes[index] = internerSynthGlobalVolume;
                const regler = document.getElementById(internerSynthSpurVolumeIds[index]);
                const anzeige = document.getElementById(internerSynthSpurVolumeWertIds[index]);
                if (regler) {
                    regler.value = String(internerSynthGlobalVolume);
                }
                if (anzeige) {
                    anzeige.textContent = String(internerSynthGlobalVolume) + "%";
                }
            });
            synchronisiereInterneSynthSpurMixe(true);
        },
        setMuted(neuerStatus) {
            internerSynthGlobalMute = Boolean(neuerStatus);
            synchronisiereInterneSynthSpurMixe(true);
        },
        getMuted() {
            return Boolean(internerSynthGlobalMute);
        },
        setOctaveOffset(neuerOffset) {
            const norm = Number(neuerOffset);
            internerSynthGlobalOktave = Number.isFinite(norm)
                ? Math.max(-2, Math.min(2, Math.round(norm)))
                : internerSynthStartOktave;
            internerSynthSpurOktaven.forEach((_wert, index) => {
                internerSynthSpurOktaven[index] = internerSynthGlobalOktave;
                const select = document.getElementById(internerSynthSpurOktaveIds[index]);
                if (select) {
                    select.value = String(internerSynthGlobalOktave);
                }
            });
            synchronisiereInterneSynthSpurMixe(true);
        },
        getOctaveOffset() {
            return internerSynthGlobalOktave;
        },
        setWaveform(neueWellenform) {
            internerSynthGlobalWellenform = normalisiereInterneSynthWellenform(String(neueWellenform || "auto"));
            internerSynthSpurWellenformen.forEach((_wert, index) => {
                internerSynthSpurWellenformen[index] = internerSynthGlobalWellenform;
                const select = document.getElementById(internerSynthSpurWellenformIds[index]);
                if (select) {
                    select.value = internerSynthGlobalWellenform;
                }
            });
            synchronisiereInterneSynthSpurMixe(true);
        },
        getWaveform() {
            return internerSynthGlobalWellenform;
        },
        send(message) {
            const zaehlerSynth = holeOderErzeugeInternenSynthZaehler();
            if (zaehlerSynth && typeof zaehlerSynth.send === "function") {
                zaehlerSynth.send(message);
            }
        }
    };

    synchronisiereInterneSynthSpurMixe(true);

    void internerMidiSynthDispatcher.setSinkId(aktiverAudioOutputId);

    aktualisiereInternerSynthMuteAnzeige(internerMidiSynthDispatcher.getMuted());

    return internerMidiSynthDispatcher;
}

function aktualisiereMidiAusgabeListe() {
    const select = document.getElementById("midiOutSelect");

    if (!select) {
        return;
    }

    const vorherigeId = select.value;
    select.innerHTML = "";

    const interneOption = document.createElement("option");
    interneOption.value = "__internal__";
    interneOption.textContent = "Interner Web-Synth (5x)";
    select.appendChild(interneOption);

    if (!midiAccessObj || !midiAccessObj.outputs || midiAccessObj.outputs.size === 0) {
        const statusAnzeige = document.getElementById("midiOutStatus");
        if (statusAnzeige && !aktiveMidiAusgabe) {
            statusAnzeige.textContent = "Kein MIDI-Out gefunden, interner Synth nutzbar";
        }

        select.value = "__internal__";
        aktiveMidiAusgabe = holeOderErzeugeInternenSynth();

        return;
    }

    midiAccessObj.outputs.forEach((output) => {
        const option = document.createElement("option");
        option.value = output.id;
        option.textContent = output.name || "Unbekannter Ausgang";
        select.appendChild(option);
    });

    if (vorherigeId === "__internal__") {
        select.value = "__internal__";
    } else if (vorherigeId && midiAccessObj.outputs.has(vorherigeId)) {
        select.value = vorherigeId;
    }
}

function waehleBevorzugteMidiAusgabe() {
    const select = document.getElementById("midiOutSelect");

    if (!select) {
        return;
    }

    if (!midiAccessObj || !midiAccessObj.outputs || midiAccessObj.outputs.size === 0) {
        select.value = "__internal__";
        verbindeWindowsSynth();
        return;
    }

    const outputs = Array.from(midiAccessObj.outputs.values());
    const bevorzugt = outputs.find((output) => {
        const name = String(output.name || "").toLowerCase();
        return name.includes("microsoft gs wavetable") || name.includes("windows synth");
    }) || outputs[0] || holeOderErzeugeInternenSynth();

    if (!bevorzugt) {
        return;
    }

    select.value = bevorzugt.id;
    verbindeWindowsSynth();
}

function setzeMidiVerbindenButtonStatus(istVerbunden) {
    const verbindenButton = document.getElementById("midiVerbindenButton");

    if (!verbindenButton) {
        return;
    }

    verbindenButton.classList.toggle("button-verbunden", Boolean(istVerbunden));
    verbindenButton.classList.toggle("button-unverbunden", !istVerbunden);
    setzeAnAusButtonStatus(verbindenButton, Boolean(istVerbunden));
    verbindenButton.textContent = istVerbunden ? "Verbunden" : "Verbinden";
}

function verbindeWindowsSynth() {
    const select = document.getElementById("midiOutSelect");
    const statusAnzeige = document.getElementById("midiOutStatus");

    if (!select) {
        if (statusAnzeige) {
            statusAnzeige.textContent = "MIDI nicht bereit";
        }
        setzeMidiVerbindenButtonStatus(false);
        return;
    }

    let output = null;

    if (select.value === "__internal__") {
        output = holeOderErzeugeInternenSynth();
    } else {
        output = midiAccessObj && midiAccessObj.outputs
            ? midiAccessObj.outputs.get(select.value) || null
            : null;
    }

    aktiveMidiAusgabe = output;

    if (statusAnzeige) {
        statusAnzeige.textContent = output ? (output.name || "MIDI-Out") : "Nicht verbunden";
    }

    setzeMidiVerbindenButtonStatus(Boolean(output));
    synchronisiereMidiProgrammeMitAusgabe();
    synchronisiereInterneSynthSpurMixe(true);
    if (soloSpur && output && !istInterneMidiAusgabe(output)) {
        planeExterneMidiSpurenNeu();
    }

    const verbindenButton = document.getElementById("midiVerbindenButton");
    if (verbindenButton) {
        verbindenButton.classList.add("button-klick-flash");
        setTimeout(() => verbindenButton.classList.remove("button-klick-flash"), 220);
    }
}

window.verbindeWindowsSynth = verbindeWindowsSynth;
window.verbindeMidiEingang = verbindeMidiEingang;
window.verbindeAudioAusgang = verbindeAudioAusgang;
window.toggleInternerSynthMute = toggleInternerSynthMute;
window.oeffneMidiAufnahmeFenster = oeffneMidiAufnahmeFenster;
window.oeffneMidiBearbeitungsFenster = oeffneMidiBearbeitungsFenster;
window.oeffneHuellkurvenFenster = oeffneHuellkurvenFenster;

function initialisiereMidiFenster() {
    midiFensterIds.forEach((canvasId) => {
        zeichneLeeresMidiFenster(canvasId);
    });
}

function initialisiereMidiPlayerEvents() {
    midiPlayerIds.forEach((_playerId, index) => {
        aktualisiereMidiFensterPlayhead(index);
    });
}

function starteMidiFensterAnimation(index) {
    stoppeMidiFensterAnimation(index);

    const renderFrame = () => {
        const status = midiWiedergabeStatus[index];

        if (!status) {
            return;
        }

        aktualisiereMidiFensterPlayhead(index);

        if (status.isPlaying || (midiSpuren[index] && midiSpuren[index].istAufnahme)) {
            midiFensterRafIds[index] = requestAnimationFrame(renderFrame);
        }
    };

    midiFensterRafIds[index] = requestAnimationFrame(renderFrame);
}

function stoppeMidiFensterAnimation(index) {
    const rafId = midiFensterRafIds[index];

    if (rafId) {
        cancelAnimationFrame(rafId);
        delete midiFensterRafIds[index];
    }
}

function aktualisiereMidiFensterPlayhead(index) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    if (midiSpuren[index] && midiSpuren[index].istAufnahme) {
        const aufnahme = midiAufnahmeStatus[index];
        const startZeit = aufnahme ? aufnahme.anzeigeStartZeitstempel : 0;

        if (!startZeit) {
            zeichneMidiPlayhead(midiFensterIds[index], 0);
            return;
        }

        const aufnahmeZeitMs = Math.max(0, holeTransportZeitMs() - startZeit);
        const vorschauDauerMs = Math.max(4000, aufnahmeZeitMs + 4000);
        const progress = Math.max(0, Math.min(1, aufnahmeZeitMs / vorschauDauerMs));
        zeichneMidiPlayhead(midiFensterIds[index], progress);
        return;
    }

    if (alleSpurenSyncStatus.aktiv && alleSpurenSyncStatus.dauerMs > 0) {
        const verstrichenMs = Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs);
        const syncZeitMs = alleSpurenSyncStatus.startOffsetMs + (verstrichenMs * alleSpurenSyncStatus.geschwindigkeit);
        zeichneMidiPlayhead(midiFensterIds[index], absMsZuFensterProgress(syncZeitMs));
        sendeMidiFensterSnapshotAnAufnahmeFenster(false, index);
        return;
    }

    const positionMs = holeMidiPositionsZeit(index);
    const playheadDauerMs = holeMidiPlayheadDauerMs(status);
    let progress = 0;

    if (playheadDauerMs > 0) {
        if (status.dauerMs > 0) {
            progress = absMsZuFensterProgress(positionMs);
        } else {
            progress = absMsZuFensterProgress(positionMs);
        }
    }

    zeichneMidiPlayhead(midiFensterIds[index], progress);
    sendeMidiFensterSnapshotAnAufnahmeFenster(false, index);
}

function holeMidiPlayheadDauerMs(status) {
    if (!status) {
        return 0;
    }

    // Die Position darf ueber das Eventende hinaus im ganzen 300-Takte-Bereich liegen.
    return Math.max(Number(status.dauerMs) || 0, holeFensterGesamtDauerMs());
}

function holeMidiLiveEvents(index) {
    const status = midiWiedergabeStatus[index];
    if (!status) {
        return [];
    }

    const basisEvents = Array.isArray(status.events) ? status.events : [];
    const aufnahme = midiAufnahmeStatus[index];
    const tempEvents = aufnahme && Array.isArray(aufnahme.tempEvents) ? aufnahme.tempEvents : [];
    return basisEvents.concat(tempEvents).sort((a, b) => {
        return (Number(a.timeMs) || 0) - (Number(b.timeMs) || 0);
    });
}

function holeMidiPositionsZeit(index) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return 0;
    }

    if (!status.isPlaying) {
        return status.positionMs;
    }

    const verstrichen = Math.max(0, holeTransportZeitMs() - status.startZeitstempel);
    const tempoFaktor = status.tempoFaktor > 0 ? status.tempoFaktor : 1;
    const zielPosition = status.positionMs + (verstrichen / tempoFaktor);

    if (Number.isFinite(status.dauerMs) && status.dauerMs > 0) {
        return Math.min(status.dauerMs, zielPosition);
    }

    return zielPosition;
}

function holeMidiTempoFaktor() {
    const tempo = Number(metronomTempo);

    if (!Number.isFinite(tempo) || tempo <= 0) {
        return 1;
    }

    return 120 / tempo;
}

function holeFensterPlayheadDauerMs() {
    const takte = Math.max(1, Number(aktuellesFensterRasterTakte) || fensterRasterTakteFix);
    const schlaegeProTakt = Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4);
    const beatsGesamt = takte * schlaegeProTakt;

    // Feste Fenster-Zeitbasis (120 BPM). Das Tempo steuert nur die Laufgeschwindigkeit des Cursors.
    return (60000 / 120) * beatsGesamt;
}

function holeFensterGesamtDauerMs() {
    const schlaegeProTakt = Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4);
    return (60000 / 120) * schlaegeProTakt * fensterGesamtTakteMax;
}

function holeCanvasSeitenStartMs(canvas) {
    return canvas && canvas.classList.contains("midi-aufnahme-take-canvas") ? 0 : fensterSeiteStartMs;
}

// Alle Eventfenster zeigen gemeinsam jeweils einen Ausschnitt von 8 Takten und blaettern bis maximal Takt 300 weiter.
function setzeFensterSeiteFuerZeit(absMs) {
    const fensterMs = holeFensterPlayheadDauerMs();
    const maxStartMs = Math.max(0, holeFensterGesamtDauerMs() - fensterMs);
    const seite = Math.floor(Math.max(0, Number(absMs) || 0) / fensterMs);
    const neuerStartMs = Math.min(maxStartMs, seite * fensterMs);

    if (neuerStartMs === fensterSeiteStartMs) {
        return;
    }

    fensterSeiteStartMs = neuerStartMs;
    aktualisiereWiederholungOverlays(globaleWiederholungAktiv);
    void aktualisiereZeitrasterAlleSpuren();
}

function absMsZuFensterProgress(absMs) {
    const zeitMs = Math.max(0, Math.min(holeFensterGesamtDauerMs(), Number(absMs) || 0));
    setzeFensterSeiteFuerZeit(zeitMs);
    const fensterMs = holeFensterPlayheadDauerMs();
    return Math.max(0, Math.min(1, (zeitMs - fensterSeiteStartMs) / fensterMs));
}

function holeRasterSchrittMs() {
    // Feste Fenster-Zeitbasis (120 BPM), identisch zum MIDI-Bearbeitungsfenster.
    const beatDauerMs = 60000 / 120;
    const teilungen = Math.max(1, leseRasterUnterteilungen(zeitrasterUnterteilungenProSchlag));

    return beatDauerMs / teilungen;
}

function quantisiereZeitMs(zeitMs) {
    const normZeitMs = Math.max(0, Number(zeitMs) || 0);

    if (!snapToGridAktiv) {
        return normZeitMs;
    }

    const schrittMs = holeRasterSchrittMs();
    if (!Number.isFinite(schrittMs) || schrittMs <= 0) {
        return normZeitMs;
    }

    return Math.round(normZeitMs / schrittMs) * schrittMs;
}

function aktualisiereLeerlaufPlayheadTempo() {
    const neueDauerMs = holeFensterPlayheadDauerMs();
    const tempoFaktor = holeMidiTempoFaktor();

    midiWiedergabeStatus.forEach((status, index) => {
        if (!status || (Array.isArray(status.events) && status.events.length > 0)) {
            return;
        }

        const aktuellePositionMs = status.isPlaying
            ? holeMidiPositionsZeit(index)
            : Math.max(0, Number(status.positionMs) || 0);

        status.playheadLoopDauerMs = neueDauerMs;
        status.positionMs = aktuellePositionMs;

        if (status.isPlaying) {
            status.startZeitstempel = holeTransportZeitMs();
            status.tempoFaktor = tempoFaktor;
        }
    });

    audioLeerlaufStatus.forEach((status, index) => {
        const player = document.getElementById(audioPlayerIds[index]);
        if (!status) {
            return;
        }

        const alteDauerMs = holeAudioPlayheadDauerMs(index, player);
        const aktuellePositionMs = status.isPlaying
            ? holeAudioLeerlaufPositionsZeit(index)
            : Math.max(0, Number(status.positionMs) || 0);
        const hatAudioDatei = Boolean(player && player.src && Number.isFinite(player.duration) && player.duration > 0);
        status.loopDauerMs = neueDauerMs;
        status.positionMs = Math.max(0, aktuellePositionMs);

        if (status.isPlaying) {
            status.startZeitstempel = holeTransportZeitMs();
            status.tempoFaktor = tempoFaktor;
        }
    });
}

function aktualisiereMidiWiedergabeTempo() {
    midiWiedergabeStatus.forEach((_status, index) => {
        if (!midiWiedergabeStatus[index].isPlaying) {
            return;
        }

        stoppeMidiWiedergabe(index, false);
        starteMidiWiedergabe(index);
    });
}

function beendeMidiWiedergabe(index, textStatus) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    status.isPlaying = false;
    status.positionMs = Math.max(0, Math.min(holeMidiPlayheadDauerMs(status), status.positionMs));
    if (status.endTimerId) {
        clearTimeout(status.endTimerId);
        status.endTimerId = null;
    }
    status.timerIds.forEach((timerId) => clearTimeout(timerId));
    status.timerIds = [];
    stoppeMidiFensterAnimation(index);
    setzeEingangsPegel(midiEingangsPegelIds[index], 0);
    sendeNotenAusFuerMidiSpur(index);
    stoppeMetronomFuerMidiLeerlauf(index);

    if (textStatus) {
        aktualisiereStatus(midiStatusIds[index], textStatus);
    }

    aktualisiereMidiFensterPlayhead(index);
}

function starteMidiWiedergabe(index) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    const liveEvents = holeMidiLiveEvents(index);

    if (!liveEvents.length) {
        if (status.isPlaying) {
            return;
        }

        status.isPlaying = true;
        status.startZeitstempel = alleSpurenSyncStatus.aktiv
            ? alleSpurenSyncStatus.startZeitMs
            : holeTransportZeitMs();
        status.tempoFaktor = holeMidiTempoFaktor();
        status.positionMs = Math.max(0, Number.isFinite(status.positionMs) ? status.positionMs : 0);
        status.playheadLoopDauerMs = holeFensterPlayheadDauerMs();
        status.timerIds = [];
        status.endTimerId = null;

        starteMidiFensterAnimation(index);
        starteMetronomFuerMidiLeerlauf(index);
        aktualisiereStatus(midiStatusIds[index], "Takt laeuft (ohne Events)");
        return;
    }

    if (!aktiveMidiAusgabe) {
        aktiveMidiAusgabe = holeOderErzeugeInternenSynth();
    }

    if (!aktiveMidiAusgabe) {
        aktualisiereStatus(midiStatusIds[index], "Kein MIDI-Out");
        return;
    }

    if (status.isPlaying) {
        return;
    }

    status.isPlaying = true;
    status.startZeitstempel = alleSpurenSyncStatus.aktiv
        ? alleSpurenSyncStatus.startZeitMs
        : holeTransportZeitMs();
    status.tempoFaktor = holeMidiTempoFaktor();
    sendeMidiProgrammAnSpur(index);

    sendeMidiMixController(index);

    const startMs = status.positionMs;
    status.timerIds = [];

    liveEvents.forEach((eventEintrag) => {
        if (eventEintrag.timeMs < startMs) {
            return;
        }

        const delay = Math.max(0, (eventEintrag.timeMs - startMs) * status.tempoFaktor);
        // Zielzeit in der gemeinsamen Transport-Zeitbasis: Ton wird sofort an die Audio-/MIDI-Uhr uebergeben,
        // damit Haupt-Thread-Blockaden (z. B. beim Maximieren des Fensters) die Notenausgabe nicht
        // verzoegern und dadurch mehrere Noten gebuendelt/gleichzeitig klingen.
        const zielZeitMs = status.startZeitstempel + delay;

        if (aktiveMidiAusgabe) {
            sendeMidiNachrichtAnSpur(index, mappeMidiNachrichtAufSpurKanal(index, eventEintrag.message), zielZeitMs);
        }

        const timerId = window.setTimeout(() => {
            if (!status.isPlaying) {
                return;
            }

            blinkesMidiOutLed();

            if (Array.isArray(eventEintrag.message) && eventEintrag.message.length >= 3) {
                const statusNibble = eventEintrag.message[0] & 0xF0;
                const controller = Number(eventEintrag.message[1]) || 0;
                const controllerValue = Number(eventEintrag.message[2]) || 0;

                if (statusNibble === 0xB0 && (controller === 7 || controller === 10)) {
                    uebernehmeMidiControllerFuerSpur(index, controller, controllerValue);
                }
            }

            if (Array.isArray(eventEintrag.message) && eventEintrag.message.length >= 3) {
                const statusNibble = eventEintrag.message[0] & 0xF0;
                const velocity = Number(eventEintrag.message[2]) || 0;
                if (statusNibble === 0x90 && velocity > 0) {
                    const pegel = Math.max(0.08, Math.min(1, velocity / 127));
                    impulseEingangsPegel(midiEingangsPegelIds[index], pegel);
                }
            }
        }, delay);

        status.timerIds.push(timerId);
    });

    const endDauerMs = alleSpurenSyncStatus.aktiv && alleSpurenSyncStatus.dauerMs > 0
        ? alleSpurenSyncStatus.dauerMs
        : liveEvents.reduce((maxZeit, eintrag) => {
            return Math.max(maxZeit, Math.max(0, Number(eintrag && eintrag.timeMs) || 0));
        }, Math.max(0, Number(status.dauerMs) || 0));
    const restdauer = Math.max(0, (endDauerMs - startMs) * status.tempoFaktor);
    status.endTimerId = window.setTimeout(() => {
        status.positionMs = endDauerMs;
        beendeMidiWiedergabe(index, "Gestoppt");
    }, restdauer + 15);

    starteMidiFensterAnimation(index);
    aktualisiereStatus(midiStatusIds[index], "Spielt");
}

function sendeMidiMixController(index) {
    const status = midiWiedergabeStatus[index];

    if (!status || !aktiveMidiAusgabe) {
        return;
    }

    const volumeWert = status.controllerVolume;
    const zielKanaele = holeMidiSpurKanaele(index);

    zielKanaele.forEach((kanal) => {
        sendeMidiNachrichtAnSpur(index, [0xB0 + kanal, 7, volumeWert]);
        sendeMidiNachrichtAnSpur(index, [0xB0 + kanal, 10, status.controllerPan]);
    });

    aktualisiereInternenSynthSpurMix(index);
}

function planeExterneMidiSpurenNeu() {
    aktiveMidiAusgabe.clear();
    for (let kanal = 0; kanal < 16; kanal += 1) {
        aktiveMidiAusgabe.send([0xB0 + kanal, 123, 0]);
        aktiveMidiAusgabe.send([0xB0 + kanal, 120, 0]);
    }

    midiSpuren.forEach((_spur, index) => {
        if (!istMidiSpurEffektivGemutet(index)) {
            sendeMidiProgrammAnSpur(index);
            sendeMidiMixController(index);
        }
    });

    const jetzt = holeTransportZeitMs();
    midiWiedergabeStatus.forEach((status, index) => {
        if (!status.isPlaying || istMidiSpurEffektivGemutet(index)) {
            return;
        }

        holeMidiLiveEvents(index).forEach((eventEintrag) => {
            const zielZeitMs = status.startZeitstempel
                + ((eventEintrag.timeMs - status.positionMs) * status.tempoFaktor);
            if (eventEintrag.timeMs >= status.positionMs && zielZeitMs > jetzt) {
                sendeMidiNachrichtAnSpur(index, mappeMidiNachrichtAufSpurKanal(index, eventEintrag.message), zielZeitMs);
            }
        });
    });
}

function setzeMidiSpurVolume(index, wert) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    const norm = Math.max(0, Math.min(100, Number(wert)));
    status.controllerVolume = Math.round((norm / 100) * 127);
    nehmeMidiControllerVonReglerAuf(index, 7, status.controllerVolume);
    sendeMidiMixController(index);
}

function setzeMidiSpurPan(index, wert) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    const norm = Math.max(0, Math.min(100, Number(wert)));
    status.controllerPan = Math.round((norm / 100) * 127);
    nehmeMidiControllerVonReglerAuf(index, 10, status.controllerPan);
    sendeMidiMixController(index);
}

function stoppeMidiWiedergabe(index, resetPosition, festePositionMs) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    const hatFestePosition = Number.isFinite(festePositionMs);
    const playheadDauerMs = holeMidiPlayheadDauerMs(status);

    if (hatFestePosition) {
        status.positionMs = Math.max(0, Math.min(Math.max(playheadDauerMs, holeFensterGesamtDauerMs()), Number(festePositionMs)));
        status.isPlaying = false;
    }

    if (!hatFestePosition && status.isPlaying) {
        status.positionMs = holeMidiPositionsZeit(index);
    }

    if (resetPosition) {
        status.positionMs = 0;
    }

    beendeMidiWiedergabe(index, "Gestoppt");
}

function holeMidiSpurZielKanaele(index) {
    const modus = holeMidiKanalModus(index);
    if (modus >= 0) {
        return [modus];
    }

    const status = midiWiedergabeStatus[index];
    if (status && Array.isArray(status.verwendeteKanaele) && status.verwendeteKanaele.length) {
        return Array.from(new Set(status.verwendeteKanaele
            .map((kanal) => Number(kanal))
            .filter((kanal) => Number.isInteger(kanal) && kanal >= 0 && kanal <= 15)));
    }

    return Array.from({ length: 16 }, (_wert, kanal) => kanal);
}

function sendeNotenAusFuerMidiSpur(index) {
    if (!aktiveMidiAusgabe) {
        return;
    }

    if (istInterneMidiAusgabe(aktiveMidiAusgabe)) {
        const synth = holeOderErzeugeInternenSynthFuerSpur(index);
        if (!synth || typeof synth.send !== "function") {
            return;
        }

        for (let kanal = 0; kanal < 16; kanal += 1) {
            synth.send([0xB0 + kanal, 123, 0]);
            synth.send([0xB0 + kanal, 120, 0]);
        }
        return;
    }

    // Verwirft alle bereits mit Zielzeit vorgeplanten, aber noch nicht ausgegebenen MIDI-Nachrichten.
    if (typeof aktiveMidiAusgabe.clear === "function") {
        aktiveMidiAusgabe.clear();
    }

    const zielKanaele = holeMidiSpurZielKanaele(index);
    zielKanaele.forEach((kanal) => {
        aktiveMidiAusgabe.send([0xB0 + kanal, 123, 0]);
        aktiveMidiAusgabe.send([0xB0 + kanal, 120, 0]);
    });
}

function springeMidiRelativ(index, sekunden) {
    const status = midiWiedergabeStatus[index];

    if (!status) {
        return;
    }

    const laeuft = status.isPlaying;

    if (laeuft) {
        stoppeMidiWiedergabe(index, false);
    }

    const deltaMs = sekunden * 1000;
    const playheadDauerMs = holeMidiPlayheadDauerMs(status);
    const ziel = quantisiereZeitMs(status.positionMs + deltaMs);
    status.positionMs = Math.max(0, Math.min(playheadDauerMs, ziel));
    aktualisiereMidiFensterPlayhead(index);

    if (laeuft) {
        starteMidiWiedergabe(index);
    }
}

function sendeAlleNotenAus() {
    if (!aktiveMidiAusgabe) {
        return;
    }

    if (istInterneMidiAusgabe(aktiveMidiAusgabe)) {
        const synths = [holeOderErzeugeInternenSynthZaehler()]
            .concat(midiSpuren.map((_spur, index) => holeOderErzeugeInternenSynthFuerSpur(index)))
            .filter((synth) => Boolean(synth) && typeof synth.send === "function");

        synths.forEach((synth) => {
            for (let kanal = 0; kanal < 16; kanal += 1) {
                synth.send([0xB0 + kanal, 123, 0]);
                synth.send([0xB0 + kanal, 120, 0]);
            }
        });
        return;
    }

    // Verwirft alle bereits mit Zielzeit vorgeplanten, aber noch nicht ausgegebenen MIDI-Nachrichten.
    if (typeof aktiveMidiAusgabe.clear === "function") {
        aktiveMidiAusgabe.clear();
    }

    for (let kanal = 0; kanal < 16; kanal += 1) {
        aktiveMidiAusgabe.send([0xB0 + kanal, 123, 0]);
        aktiveMidiAusgabe.send([0xB0 + kanal, 120, 0]);
    }
}

function fuehreMidiNotausschaltungAus() {
    sendeAlleNotenAus();
    aktualisiereStatus("alle-spuren-status", "All Notes Off auf Kanaelen 1-16 gesendet");
}

function leseVariableLengthWert(bytes, startIndex) {
    let wert = 0;
    let index = startIndex;

    while (index < bytes.length) {
        const byte = bytes[index];
        wert = (wert << 7) | (byte & 0x7F);
        index += 1;
        if ((byte & 0x80) === 0) {
            break;
        }
    }

    return { wert, nextIndex: index };
}

function leseMidiDaten(dateiBytes) {
    let index = 0;

    function leseText(laenge) {
        let text = "";
        for (let i = 0; i < laenge; i += 1) {
            text += String.fromCharCode(dateiBytes[index + i]);
        }
        index += laenge;
        return text;
    }

    function leseUint32() {
        const wert = (dateiBytes[index] << 24)
            | (dateiBytes[index + 1] << 16)
            | (dateiBytes[index + 2] << 8)
            | dateiBytes[index + 3];
        index += 4;
        return wert >>> 0;
    }

    function leseUint16() {
        const wert = (dateiBytes[index] << 8) | dateiBytes[index + 1];
        index += 2;
        return wert;
    }

    if (leseText(4) !== "MThd") {
        throw new Error("Keine gueltige MIDI-Datei");
    }

    const headerLaenge = leseUint32();
    const _format = leseUint16();
    const anzahlTracks = leseUint16();
    const ticksProViertel = leseUint16();

    if (headerLaenge > 6) {
        index += headerLaenge - 6;
    }

    const tempoEvents = [{ tick: 0, tempo: 500000 }];
    const midiEvents = [];
    const trackNames = [];
    const verwendeteKanaeleSet = new Set();

    for (let track = 0; track < anzahlTracks; track += 1) {
        if (leseText(4) !== "MTrk") {
            throw new Error("Ungueltiger MIDI-Track");
        }

        const trackLaenge = leseUint32();
        const trackEnde = index + trackLaenge;
        let tick = 0;
        let runningStatus = null;

        while (index < trackEnde) {
            const delta = leseVariableLengthWert(dateiBytes, index);
            tick += delta.wert;
            index = delta.nextIndex;

            let status = dateiBytes[index];
            if (status >= 0x80) {
                index += 1;
                runningStatus = status;
            } else if (runningStatus !== null) {
                status = runningStatus;
            } else {
                throw new Error("Running status ohne gueltigen Status");
            }

            if (status === 0xFF) {
                const metaType = dateiBytes[index];
                index += 1;
                const metaLen = leseVariableLengthWert(dateiBytes, index);
                index = metaLen.nextIndex;

                if (metaType === 0x51 && metaLen.wert === 3) {
                    const tempo = (dateiBytes[index] << 16) | (dateiBytes[index + 1] << 8) | dateiBytes[index + 2];
                    tempoEvents.push({ tick, tempo });
                } else if (metaType === 0x03 && metaLen.wert > 0) {
                    let trackName = "";
                    for (let i = 0; i < metaLen.wert; i += 1) {
                        trackName += String.fromCharCode(dateiBytes[index + i]);
                    }
                    if (trackName.trim()) {
                        trackNames.push(trackName.trim());
                    }
                }

                index += metaLen.wert;
                continue;
            }

            if (status === 0xF0 || status === 0xF7) {
                const sysexLen = leseVariableLengthWert(dateiBytes, index);
                index = sysexLen.nextIndex + sysexLen.wert;
                continue;
            }

            const statusTyp = status & 0xF0;
            let datenLaenge = 2;
            if (statusTyp === 0xC0 || statusTyp === 0xD0) {
                datenLaenge = 1;
            }

            const nachricht = [status];
            for (let i = 0; i < datenLaenge; i += 1) {
                nachricht.push(dateiBytes[index]);
                index += 1;
            }

            const eventKanal = status & 0x0F;
            verwendeteKanaeleSet.add(eventKanal);

            midiEvents.push({ tick, message: nachricht });
        }

        index = trackEnde;
    }

    tempoEvents.sort((a, b) => a.tick - b.tick);
    midiEvents.sort((a, b) => a.tick - b.tick);

    const tempoSegmente = [];
    let letzteTick = 0;
    let letzteZeitMs = 0;
    let letztesTempo = 500000;

    tempoEvents.forEach((event) => {
        const tickDelta = event.tick - letzteTick;
        const msProTick = letztesTempo / ticksProViertel / 1000;
        letzteZeitMs += tickDelta * msProTick;
        tempoSegmente.push({ tick: event.tick, zeitMs: letzteZeitMs, tempo: event.tempo });
        letzteTick = event.tick;
        letztesTempo = event.tempo;
    });

    function ticksZuMs(tick) {
        let segment = tempoSegmente[0];

        for (let i = 1; i < tempoSegmente.length; i += 1) {
            if (tempoSegmente[i].tick > tick) {
                break;
            }
            segment = tempoSegmente[i];
        }

        const msProTick = segment.tempo / ticksProViertel / 1000;
        return segment.zeitMs + (tick - segment.tick) * msProTick;
    }

    const eventsMitZeit = midiEvents.map((event) => ({
        timeMs: ticksZuMs(event.tick),
        message: event.message
    }));

    const dauerMs = eventsMitZeit.length > 0
        ? eventsMitZeit[eventsMitZeit.length - 1].timeMs
        : 0;

    return {
        events: eventsMitZeit,
        dauerMs,
        trackNames,
        verwendeteKanaele: verwendeteKanaeleSet.size > 0 ? Array.from(verwendeteKanaeleSet.values()) : [0]
    };
}

async function parseMidiDatei(datei) {
    const arrayBuffer = await datei.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    return leseMidiDaten(bytes);
}

function holeZeitRasterKonfiguration(breite) {
    const taktAnzahl = Math.max(1, Number(aktuellesFensterRasterTakte) || fensterRasterTakteFix);
    const schlaegeProTakt = Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4);
    const teilungenProSchlag = Math.max(1, leseRasterUnterteilungen(zeitrasterUnterteilungenProSchlag));
    const majorStep = Math.max(1, breite / taktAnzahl);
    const beatStep = Math.max(1, majorStep / schlaegeProTakt);
    const minorStep = Math.max(1, beatStep / teilungenProSchlag);

    const beatDauerMs = 60000 / 120;
    const taktDauerMs = beatDauerMs * schlaegeProTakt;

    return {
        taktAnzahl,
        schlaegeProTakt,
        teilungenProSchlag,
        beatStep,
        minorStep,
        majorStep,
        taktDauerMs
    };
}

function zeichneEventGitter(ctx, breite, hoehe, startZeitMs = 0, optionen = {}) {
    if (!ctx || breite <= 0 || hoehe <= 0) {
        return;
    }

    const raster = holeZeitRasterKonfiguration(breite);
    const canvas = optionen && optionen.canvas ? optionen.canvas : null;
    const istMidiSpurFenster = Boolean(canvas && canvas.classList.contains("midi-fenster"));
    const _rect = canvas ? canvas.getBoundingClientRect() : null;
    const minorStep = raster.minorStep;
    const beatStep = raster.beatStep;
    const majorStep = raster.majorStep;
    const startTaktoffset = raster.taktDauerMs > 0 ? (Math.max(0, startZeitMs) / raster.taktDauerMs) : 0;
    const rundeVersatz = (versatz, schritt) => (schritt - versatz < 1e-6 || versatz < 1e-6 ? 0 : versatz);
    const majorVersatz = rundeVersatz(((startTaktoffset * majorStep) % majorStep + majorStep) % majorStep, majorStep);
    const beatVersatz = rundeVersatz(((startTaktoffset * beatStep) % beatStep + beatStep) % beatStep, beatStep);
    const minorVersatz = rundeVersatz(((startTaktoffset * minorStep) % minorStep + minorStep) % minorStep, minorStep);

    ctx.save();
    ctx.lineWidth = 1;

    // Feines Raster als kontinuierliche Orientierung.
    ctx.strokeStyle = "#5c5c5c";
    for (let x = -minorVersatz; x <= breite; x += minorStep) {
        ctx.beginPath();
        const rasterX = Math.round(x) + 0.5;
        ctx.moveTo(rasterX, 0);
        ctx.lineTo(rasterX, hoehe);
        ctx.stroke();
    }

    // Beat-Linien pro Viertel.
    ctx.strokeStyle = "#8a8a8a";
    ctx.lineWidth = 1.1;
    for (let x = -beatVersatz; x <= breite; x += beatStep) {
        ctx.beginPath();
        const rasterX = Math.round(x) + 0.5;
        ctx.moveTo(rasterX, 0);
        ctx.lineTo(rasterX, hoehe);
        ctx.stroke();
    }

    // Hauptlinien fuer Taktanfang.
    ctx.strokeStyle = istMidiSpurFenster ? canvasGelbAkzent : "#b2b2b2";
    ctx.lineWidth = 1.8;
    for (let x = -majorVersatz; x <= breite; x += majorStep) {
        ctx.beginPath();
        const rasterX = Math.round(x) + 0.5;
        ctx.moveTo(rasterX, 0);
        ctx.lineTo(rasterX, hoehe);
        ctx.stroke();
    }

    // Taktnummern oben links am jeweiligen Taktanfang anzeigen.
    let taktNummer = Math.floor(startTaktoffset) + 1;
    let taktX = -majorVersatz;

    while (taktX < 0) {
        taktX += majorStep;
        taktNummer += 1;
    }

    ctx.font = "bold 10px Arial, sans-serif";
    ctx.fillStyle = "#f0f0f0";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    for (let x = taktX; x <= breite; x += majorStep) {
        const labelX = Math.min(Math.max(2, Math.round(x) + 2), Math.max(2, breite - 16));
        ctx.fillText(String(taktNummer), labelX, 2);
        taktNummer += 1;
    }

    ctx.restore();
}

function zeichneLeeresMidiFenster(canvasId) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    ctx.fillStyle = canvasHintergrund;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    zeichneEventGitter(ctx, canvas.width, canvas.height, holeCanvasSeitenStartMs(canvas), { canvas });

    ctx.strokeStyle = canvasRaster;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    midiFensterBasisBilder[canvasId] = ctx.getImageData(0, 0, canvas.width, canvas.height);
    zeichneMidiPlayhead(canvasId, 0);
    sendeMidiFensterSnapshotAnAufnahmeFenster(false, -1);
}

function zeichneMidiFensterAusEvents(canvasId, events, dauerMs) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    zeichneLeeresMidiFenster(canvasId);

    if (!Array.isArray(events) || events.length === 0) {
        return;
    }

    // Im MIDI-Fenster immer auf die feste Fensterzeit (Zaehlraster) beziehen,
    // damit gesetzte Viertelnoten exakt auf den Beat-Linien liegen.
    const fensterDauerMs = canvas.classList.contains("midi-aufnahme-take-canvas")
        ? Math.max(1, Number(dauerMs) || 1)
        : Math.max(1, holeFensterPlayheadDauerMs());
    const seitenStartMs = holeCanvasSeitenStartMs(canvas);

    const noteEvents = events.filter((eventEintrag) => {
        if (!eventEintrag || !Array.isArray(eventEintrag.message) || eventEintrag.message.length < 3) {
            return false;
        }

        const status = eventEintrag.message[0] & 0xF0;
        const velocity = eventEintrag.message[2];
        return status === 0x90 && velocity > 0;
    });

    if (!noteEvents.length) {
        return;
    }

    const innenOben = 5;
    const innenHoehe = Math.max(1, canvas.height - 10);
    const minNote = 24;
    const maxNote = 108;

    ctx.strokeStyle = canvasGelbAkzent;
    ctx.lineWidth = 1;

    noteEvents.forEach((eventEintrag) => {
        const note = Number(eventEintrag.message[1]);
        const velocity = Number(eventEintrag.message[2]);
        const zeitMs = Math.max(0, Number(eventEintrag.timeMs) || 0) - seitenStartMs;
        if (zeitMs < 0 || zeitMs > fensterDauerMs) {
            return;
        }

        const normZeit = Math.max(0, Math.min(1, zeitMs / fensterDauerMs));
        const x = Math.round(normZeit * (canvas.width - 1));
        const begrenzteNote = Math.max(minNote, Math.min(maxNote, note));
        const noteNorm = (begrenzteNote - minNote) / (maxNote - minNote || 1);
        const yMitte = innenOben + (1 - noteNorm) * innenHoehe;
        const strichLaenge = 3 + Math.round((Math.max(1, Math.min(127, velocity)) / 127) * 7);

        ctx.globalAlpha = 0.55 + (Math.max(1, Math.min(127, velocity)) / 127) * 0.45;
        ctx.beginPath();
        ctx.moveTo(x, yMitte - strichLaenge);
        ctx.lineTo(x, yMitte + strichLaenge);
        ctx.stroke();
    });

    ctx.globalAlpha = 1;
    midiFensterBasisBilder[canvasId] = ctx.getImageData(0, 0, canvas.width, canvas.height);
    zeichneMidiPlayhead(canvasId, 0);
    sendeMidiFensterSnapshotAnAufnahmeFenster(false, -1);
}

async function zeichneMidiFensterAusDatei(datei, canvasId) {
    if (!datei) {
        zeichneLeeresMidiFenster(canvasId);
        return;
    }

    try {
        const parsed = await parseMidiDatei(datei);
        zeichneMidiFensterAusEvents(canvasId, parsed.events, parsed.dauerMs);
    } catch (_error) {
        zeichneLeeresMidiFenster(canvasId);
    }
}

const playheadLetzteStreifen = {};
const playheadStreifenRand = 16;

// Stellt nur den Streifen um die alte und neue Cursor-Position aus dem Basisbild wieder her.
// Das ganze Bild bei jedem Frame zu kopieren ist bei breiten Spuren sehr teuer und blockiert den Hauptthread.
function stelleBasisBildStreifenWiederHer(ctx, basisBild, canvasId, x) {
    const letzte = playheadLetzteStreifen[canvasId];
    const gleicheBasis = letzte
        && letzte.basis === basisBild
        && letzte.breite === basisBild.width
        && letzte.hoehe === basisBild.height;

    if (!gleicheBasis) {
        ctx.putImageData(basisBild, 0, 0);
    } else {
        [letzte.x, x].forEach((position) => {
            const links = Math.max(0, position - playheadStreifenRand);
            const rechts = Math.min(basisBild.width, position + playheadStreifenRand + 1);
            if (rechts > links) {
                ctx.putImageData(basisBild, 0, 0, links, 0, rechts - links, basisBild.height);
            }
        });
    }

    playheadLetzteStreifen[canvasId] = { basis: basisBild, x: x, breite: basisBild.width, hoehe: basisBild.height };
}

function zeichneMidiPlayhead(canvasId, progress) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    const basisBild = midiFensterBasisBilder[canvasId];
    const x = Math.round(Math.max(0, Math.min(1, progress)) * (canvas.width - 1));
    if (basisBild) {
        stelleBasisBildStreifenWiederHer(ctx, basisBild, canvasId, x);
    }

    ctx.save();
    ctx.shadowColor = "#fff59a";
    ctx.shadowBlur = 8;
    ctx.strokeStyle = canvasGelbPlayhead;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
    ctx.restore();

    if (canvasId === midiFensterIds[0]) {
        haltePlayheadImSichtbarenBereich(canvas, progress);
    }
}

let letzterSichtbarkeitsProgress = -1;

// Das Browserfenster ist schmaler als die Spuren: Seite mitscrollen, damit der Cursor sichtbar bleibt.
function haltePlayheadImSichtbarenBereich(canvas, progress) {
    if (Math.abs(progress - letzterSichtbarkeitsProgress) < 0.0005) {
        return;
    }
    letzterSichtbarkeitsProgress = progress;

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) {
        return;
    }

    const viewportBreite = document.documentElement.clientWidth;
    const x = rect.left + (Math.max(0, Math.min(1, progress)) * rect.width);
    const rand = 40;
    if (x > viewportBreite - rand || x < rand) {
        window.scrollBy({ left: x - (viewportBreite * 0.15), behavior: "instant" });
    }
}

function initialisiereButtonKlickFeedback() {
    const spurElemente = document.querySelectorAll(".midispur, .audiospur");

    spurElemente.forEach((spurElement) => {
        spurElement.addEventListener("click", (event) => {
            const button = event.target.closest("button.buttons");

            if (!button || !spurElement.contains(button)) {
                return;
            }

            setzeButtonKlickFarbe(button);
        });
    });
}

function ermittleButtonRollenKlasse(buttonId) {
    const id = String(buttonId || "").toLowerCase();

    if (id.includes("play")) return "button-klick-play";
    if (id.includes("stop")) return "button-klick-stop";
    if (id.includes("vorwarts")) return "button-klick-vorwaerts";
    if (id.includes("zuruck")) return "button-klick-zurueck";
    if (id.includes("aufnahme")) return "button-klick-aufnahme";
    if (id.includes("loeschen")) return "button-klick-loeschen";

    return "button-klick-standard";
}

function setzeButtonKlickFarbe(button) {
    const rollenKlasse = ermittleButtonRollenKlasse(button.id);

    if (button.dataset.klickTimerId) {
        clearTimeout(Number(button.dataset.klickTimerId));
        button.classList.remove("button-klick-flash", ...buttonZustandsKlassen);
    }

    button.classList.add(rollenKlasse);
    button.classList.add("button-klick-flash");

    const timerId = window.setTimeout(() => {
        button.classList.remove("button-klick-flash", rollenKlasse);
        delete button.dataset.klickTimerId;
        aktualisiereSpurButtonStatus(button);
    }, 220);

    button.dataset.klickTimerId = String(timerId);
}

function setzePersistenteButtonKlasse(buttonId, cssKlasse) {
    const button = document.getElementById(buttonId);

    if (!button) {
        return;
    }

    button.classList.remove(...buttonZustandsKlassen);

    if (cssKlasse) {
        button.classList.add(cssKlasse);
    }
}

function aktualisiereMidiButtonStatus(index) {
    const spur = midiSpuren[index];

    if (!spur) {
        return;
    }

    const playButtonId = "play-button" + String(index + 1);
    const aufnahmeButtonId = "aufnahme" + String(index + 1);
    const playButton = document.getElementById(playButtonId);
    const aufnahmeButton = document.getElementById(aufnahmeButtonId);

    setzeAnAusButtonStatus(playButton, Boolean(midiWiedergabeStatus[index] && midiWiedergabeStatus[index].isPlaying));
    setzeAnAusButtonStatus(aufnahmeButton, Boolean(spur.istAufnahme));

    if (spur.istAufnahme) {
        setzePersistenteButtonKlasse(playButtonId, "button-klick-play");
        setzePersistenteButtonKlasse(aufnahmeButtonId, "button-klick-aufnahme");
        return;
    }

    setzePersistenteButtonKlasse(playButtonId, null);
    setzePersistenteButtonKlasse(aufnahmeButtonId, null);
}

function aktualisiereAudioButtonStatus(index) {
    const spur = audioSpuren[index];

    if (!spur) {
        return;
    }

    const playButtonId = "audio-play-button" + String(index + 1);
    const aufnahmeButtonId = "audio-aufnahme" + String(index + 1);
    const playButton = document.getElementById(playButtonId);
    const aufnahmeButton = document.getElementById(aufnahmeButtonId);

    setzeAnAusButtonStatus(playButton, Boolean(audioSpuren[index] && audioSpuren[index].istAbspielbar && !audioSpuren[index].istGestoppt));
    setzeAnAusButtonStatus(aufnahmeButton, Boolean(spur.istAufnahme));

    if (spur.istAufnahme) {
        setzePersistenteButtonKlasse(playButtonId, "button-klick-play");
        setzePersistenteButtonKlasse(aufnahmeButtonId, "button-klick-aufnahme");
        return;
    }

    setzePersistenteButtonKlasse(playButtonId, null);
    setzePersistenteButtonKlasse(aufnahmeButtonId, null);
}

function aktualisiereSpurButtonStatus(button) {
    if (!button || !button.id) {
        return;
    }

    const midiTreffer = /^play-button(\d+)$|^aufnahme(\d+)$/i.exec(button.id);

    if (midiTreffer) {
        const index = Number(midiTreffer[1] || midiTreffer[2]) - 1;
        aktualisiereMidiButtonStatus(index);
        return;
    }

    const audioTreffer = /^audio-play-button(\d+)$|^audio-aufnahme(\d+)$/i.exec(button.id);

    if (audioTreffer) {
        const index = Number(audioTreffer[1] || audioTreffer[2]) - 1;
        aktualisiereAudioButtonStatus(index);
    }
}

function initialisiereSpurButtonStatus() {
    midiSpuren.forEach((_spur, index) => {
        aktualisiereMidiButtonStatus(index);
    });

    audioSpuren.forEach((_spur, index) => {
        aktualisiereAudioButtonStatus(index);
    });
}

function initialisiereZeitAnzeigen() {
    audioZeitIds.forEach((zeitId) => {
        aktualisiereZeitAnzeige(zeitId, 0, 0);
    });
}

function formatiereAudioEventLaenge(laengeMs) {
    const gesamtMs = Math.max(0, Math.round(Number(laengeMs) || 0));
    const minuten = Math.floor(gesamtMs / 60000);
    const sekunden = Math.floor((gesamtMs % 60000) / 1000);
    const millisekunden = gesamtMs % 1000;
    const takte = gesamtMs / ((60000 / Math.max(1, Number(metronomTempo) || 120)) * Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4));

    return String(minuten).padStart(2, "0") + ":" + String(sekunden).padStart(2, "0") + "."
        + String(millisekunden).padStart(3, "0") + " (" + takte.toFixed(2) + " Takte)";
}

// Zeigt beim Anklicken des Audioevents dessen Laenge im Status der Audiospur an.
async function zeigeAudioEventLaenge(index) {
    const laengeMs = await ermittleAudioEventLaengeMs(index);
    if (laengeMs === null) {
        return;
    }

    const text = "Laenge: " + formatiereAudioEventLaenge(laengeMs);
    aktualisiereStatus(audioStatusIds[index], text);
    const canvas = document.getElementById(audioWaveformIds[index]);
    if (canvas) {
        canvas.title = (audioSpuren[index].audioDatei ? audioSpuren[index].audioDatei.name + " - " : "") + text;
    }
}

// ---- Audio-Event-Bearbeitung (Popup): Verschieben im Taktraster, Trimmen, Wiederholen ----
// Das Ergebnis wird als neue WAV gerendert und in den Player geladen; das Original bleibt fuer erneutes Bearbeiten erhalten.
const audioBearbeitungen = audioSpuren.map(() => null);
let audioBearbeitungPopup = null;

function holeAudioBeatMs() {
    return 60000 / Math.max(1, Number(metronomTempo) || 120);
}

function formatiereBearbeitungSekunden(ms) {
    return (Math.max(0, ms) / 1000).toFixed(2) + " s";
}

async function dekodiereAudioDatei(datei) {
    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextKlasse();
    try {
        return await ctx.decodeAudioData(await datei.arrayBuffer());
    } finally {
        await ctx.close();
    }
}

function berechneAudioBearbeitungDauerMs(p) {
    return Math.max(0, p.trimEndeMs - p.trimStartMs);
}

function erzeugeBearbeitetenAudioBuffer(original, p) {
    const rate = original.sampleRate;
    const offsetSamples = Math.round(p.versatzBeats * holeAudioBeatMs() / 1000 * rate);
    const startSample = Math.max(0, Math.round(p.trimStartMs / 1000 * rate));
    const endSample = Math.round(p.trimEndeMs / 1000 * rate);
    const segLaenge = Math.max(1, endSample - startSample);
    const gesamt = offsetSamples + segLaenge * p.wiederholungen;
    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextKlasse();
    const ziel = ctx.createBuffer(original.numberOfChannels, gesamt, rate);
    void ctx.close();
    for (let kanal = 0; kanal < original.numberOfChannels; kanal += 1) {
        const quelle = original.getChannelData(kanal).subarray(startSample, Math.min(original.length, startSample + segLaenge));
        const daten = ziel.getChannelData(kanal);
        for (let w = 0; w < p.wiederholungen; w += 1) {
            daten.set(quelle, offsetSamples + w * segLaenge);
        }
    }
    return ziel;
}

function zeichneAudioBearbeitungVorschau(popup) {
    const canvas = popup.canvas;
    const g = canvas.getContext("2d");
    const p = popup.params;
    const beatMs = holeAudioBeatMs();
    const takMs = beatMs * Math.max(1, fensterRasterSchlaegeProTakt);
    const segMs = berechneAudioBearbeitungDauerMs(p);
    const gesamtMs = Math.max(takMs, p.versatzBeats * beatMs + segMs * p.wiederholungen);
    const w = canvas.width;
    const h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#1c1c1c";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#444";
    g.lineWidth = 1;
    for (let t = 0; t <= gesamtMs + 1; t += takMs) {
        const x = Math.round(t / gesamtMs * (w - 1)) + 0.5;
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
    }
    const daten = popup.original.getChannelData(0);
    const rate = popup.original.sampleRate;
    g.fillStyle = "#6fd36f";
    for (let wdh = 0; wdh < p.wiederholungen; wdh += 1) {
        const x0 = (p.versatzBeats * beatMs + wdh * segMs) / gesamtMs * w;
        const breite = Math.max(1, segMs / gesamtMs * w);
        const s0 = Math.round(p.trimStartMs / 1000 * rate);
        const sLen = Math.max(1, Math.round(segMs / 1000 * rate));
        for (let px = 0; px < breite; px += 1) {
            const a = s0 + Math.floor(px / breite * sLen);
            const b = Math.min(daten.length, a + Math.max(1, Math.ceil(sLen / breite)));
            let max = 0;
            for (let i = a; i < b; i += 1) {
                max = Math.max(max, Math.abs(daten[i]));
            }
            const hh = Math.max(1, max * h * 0.9);
            g.fillRect(Math.floor(x0 + px), (h - hh) / 2, 1, hh);
        }
        g.fillStyle = wdh % 2 ? "#6fd36f" : "#8fe08f";
    }
}

function aktualisiereAudioBearbeitungPopup() {
    const popup = audioBearbeitungPopup;
    if (!popup) {
        return;
    }
    const p = popup.params;
    const beatMs = holeAudioBeatMs();
    const proTakt = Math.max(1, fensterRasterSchlaegeProTakt);
    popup.felder.versatz.textContent = "Takt " + (Math.floor(p.versatzBeats / proTakt) + 1) + ", Schlag " + (p.versatzBeats % proTakt + 1);
    popup.felder.start.textContent = formatiereBearbeitungSekunden(p.trimStartMs);
    popup.felder.ende.textContent = formatiereBearbeitungSekunden(p.trimEndeMs);
    popup.felder.wdh.textContent = p.wiederholungen + "x";
    const laengeBeats = berechneAudioBearbeitungDauerMs(p) / beatMs;
    const exakt = Math.abs(laengeBeats - Math.round(laengeBeats)) < 0.002;
    popup.felder.laenge.textContent = (laengeBeats / proTakt).toFixed(2) + " Takte" + (exakt ? " \u2713" : "");
    popup.felder.startRegler.value = String(p.trimStartMs);
    popup.felder.endeRegler.value = String(p.trimEndeMs);
    const gesamtMs = p.versatzBeats * beatMs + berechneAudioBearbeitungDauerMs(p) * p.wiederholungen;
    popup.felder.gesamt.textContent = "Gesamt: " + formatiereAudioEventLaenge(gesamtMs);
    zeichneAudioBearbeitungVorschau(popup);
}

function schliesseAudioBearbeitungPopup() {
    if (audioBearbeitungPopup) {
        audioBearbeitungPopup.root.remove();
        audioBearbeitungPopup = null;
    }
}

async function wendeAudioBearbeitungAn() {
    const popup = audioBearbeitungPopup;
    if (!popup) {
        return;
    }
    const index = popup.index;
    popup.felder.anwenden.disabled = true;
    try {
        const buffer = erzeugeBearbeitetenAudioBuffer(popup.original, popup.params);
        const basis = popup.originalDatei.name.replace(/\.[^.]+$/, "");
        const datei = new File([kodiereAudioBufferAlsWavBlob(buffer)], basis + ".wav", { type: "audio/wav" });
        stoppeAudioWiedergabeFuerBearbeitung(index);
        audioSpuren[index].audioDatei = datei;
        audioSpuren[index].istAbspielbar = true;
        audioSpuren[index].position = 0;
        audioBearbeitungen[index] = { originalDatei: popup.originalDatei, ergebnis: datei, params: { ...popup.params } };
        setzeDateiAlsQuelle(audioPlayerIds[index], datei);
        aktualisiereAnzeige(audioAnzeigeIds[index], datei.name);
        aktualisiereStatus(audioStatusIds[index], "Bearbeitet");
        zeichneWellenform(datei, audioWaveformIds[index]);
        aktualisiereZeitAnzeige(audioZeitIds[index], 0, 0);
        audioEventLaengenMs[index] = Math.round(buffer.duration * 1000);
        sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
        planeProjektAutosaveSnapshot();
        schliesseAudioBearbeitungPopup();
    } catch (_error) {
        popup.felder.gesamt.textContent = "Fehler beim Bearbeiten";
        popup.felder.anwenden.disabled = false;
    }
}

function stoppeAudioWiedergabeFuerBearbeitung(index) {
    const player = document.getElementById(audioPlayerIds[index]);
    if (player && !player.paused) {
        player.pause();
    }
}

async function oeffneAudioBearbeitungPopup(index) {
    const spur = audioSpuren[index];
    if (!spur || !spur.audioDatei || audioBearbeitungPopup) {
        return;
    }

    const ladeOverlay = document.createElement("div");
    ladeOverlay.className = "audio-edit-overlay";
    ladeOverlay.innerHTML = ""
        + "<div class='audio-edit-popup' role='status' aria-live='polite'>"
        + "<p>Audio wird geladen...</p>"
        + "<button type='button' data-aktion='laden-abbrechen'>Abbrechen</button></div>";
    ladeOverlay.addEventListener("click", (event) => {
        if (event.target === ladeOverlay || event.target.closest("[data-aktion='laden-abbrechen']")) {
            schliesseAudioBearbeitungPopup();
        }
    });
    document.body.appendChild(ladeOverlay);
    audioBearbeitungPopup = { index, root: ladeOverlay };

    const alt = audioBearbeitungen[index];
    const originalDatei = alt && alt.ergebnis === spur.audioDatei ? alt.originalDatei : spur.audioDatei;
    let original;
    try {
        original = await dekodiereAudioDatei(originalDatei);
    } catch (_error) {
        if (!audioBearbeitungPopup || audioBearbeitungPopup.root !== ladeOverlay) {
            return;
        }
        aktualisiereStatus(audioStatusIds[index], "Bearbeiten nicht moeglich");
        ladeOverlay.innerHTML = ""
            + "<div class='audio-edit-popup' role='alert'>"
            + "<p>Audio konnte nicht geladen werden.</p>"
            + "<button type='button' data-aktion='laden-abbrechen'>Schliessen</button></div>";
        return;
    }
    if (!audioBearbeitungPopup || audioBearbeitungPopup.root !== ladeOverlay) {
        return;
    }
    ladeOverlay.remove();
    audioBearbeitungPopup = null;

    const dauerMs = Math.round(original.duration * 1000);
    const params = alt && alt.ergebnis === spur.audioDatei
        ? { ...alt.params }
        : { versatzBeats: 0, trimStartMs: 0, trimEndeMs: dauerMs, wiederholungen: 1 };
    const proTakt = Math.max(1, fensterRasterSchlaegeProTakt);

    const root = document.createElement("div");
    root.className = "audio-edit-overlay";
    root.innerHTML = ""
        + "<div class='audio-edit-popup' role='dialog' aria-label='Audio-Event bearbeiten'>"
        + "<h3>Audio-Event " + (index + 1) + " bearbeiten</h3>"
        + "<canvas class='audio-edit-vorschau' width='600' height='90'></canvas>"
        + "<div class='audio-edit-gesamt'></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'>Position</span>"
        + "<button type='button' data-aktion='versatz' data-wert='" + (-proTakt) + "'>&laquo; Takt</button>"
        + "<button type='button' data-aktion='versatz' data-wert='-1'>&lsaquo; Schlag</button>"
        + "<output class='audio-edit-wert' data-feld='versatz'></output>"
        + "<button type='button' data-aktion='versatz' data-wert='1'>Schlag &rsaquo;</button>"
        + "<button type='button' data-aktion='versatz' data-wert='" + proTakt + "'>Takt &raquo;</button></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'>Start</span>"
        + "<button type='button' data-aktion='start' data-wert='-1'>&minus;</button>"
        + "<input type='range' data-feld='startRegler' min='0' max='" + dauerMs + "' step='1'>"
        + "<button type='button' data-aktion='start' data-wert='1'>+</button>"
        + "<output class='audio-edit-wert' data-feld='start'></output></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'>Ende</span>"
        + "<button type='button' data-aktion='ende' data-wert='-1'>&minus;</button>"
        + "<input type='range' data-feld='endeRegler' min='0' max='" + dauerMs + "' step='1'>"
        + "<button type='button' data-aktion='ende' data-wert='1'>+</button>"
        + "<output class='audio-edit-wert' data-feld='ende'></output></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'>Laenge</span>"
        + "<button type='button' data-aktion='laenge' data-wert='" + (-proTakt) + "'>&laquo; Takt</button>"
        + "<button type='button' data-aktion='laenge' data-wert='-1'>&lsaquo; Schlag</button>"
        + "<output class='audio-edit-wert' data-feld='laenge'></output>"
        + "<button type='button' data-aktion='laenge' data-wert='1'>Schlag &rsaquo;</button>"
        + "<button type='button' data-aktion='laenge' data-wert='" + proTakt + "'>Takt &raquo;</button></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'></span>"
        + "<button type='button' data-aktion='laengeFix' data-wert='" + proTakt + "'>1 Takt</button>"
        + "<button type='button' data-aktion='laengeFix' data-wert='" + (proTakt * 2) + "'>2 Takte</button>"
        + "<button type='button' data-aktion='laengeFix' data-wert='" + (proTakt * 4) + "'>4 Takte</button>"
        + "<button type='button' data-aktion='laengeRund'>Auf Raster runden</button></div>"
        + "<div class='audio-edit-zeile'><span class='audio-edit-label'>Wiederholen</span>"
        + "<button type='button' data-aktion='wdh' data-wert='-1'>&minus;</button>"
        + "<output class='audio-edit-wert' data-feld='wdh'></output>"
        + "<button type='button' data-aktion='wdh' data-wert='1'>+</button></div>"
        + "<div class='audio-edit-zeile audio-edit-aktionen'>"
        + "<button type='button' data-aktion='rueckgaengig'>&#8630; Rueckgaengig</button>"
        + "<button type='button' data-aktion='reset'>Zuruecksetzen</button>"
        + "<button type='button' data-aktion='abbrechen'>Abbrechen</button>"
        + "<button type='button' data-aktion='anwenden' class='audio-edit-ok'>Anwenden</button></div>"
        + "</div>";
    document.body.appendChild(root);

    const felder = {};
    root.querySelectorAll("[data-feld]").forEach((el) => {
        felder[el.dataset.feld] = el;
    });
    felder.gesamt = root.querySelector(".audio-edit-gesamt");
    felder.anwenden = root.querySelector("[data-aktion='anwenden']");
    audioBearbeitungPopup = { index, root, original, originalDatei, params, felder, canvas: root.querySelector("canvas") };

    const mindestMs = 10;
    const schrittMs = () => Math.max(1, Math.round(holeRasterSchrittMs()) || 100);
    const begrenze = () => {
        params.trimStartMs = Math.max(0, Math.min(params.trimStartMs, dauerMs - mindestMs));
        params.trimEndeMs = Math.max(params.trimStartMs + mindestMs, Math.min(params.trimEndeMs, dauerMs + holeAudioBeatMs() * proTakt * 4));
        params.versatzBeats = Math.max(0, params.versatzBeats);
        params.wiederholungen = Math.max(1, Math.min(64, params.wiederholungen));
    };

    const undoStapel = [];
    const merkeZustand = () => {
        undoStapel.push({ ...params });
        if (undoStapel.length > 50) {
            undoStapel.shift();
        }
    };
    root.addEventListener("pointerdown", (event) => {
        if (event.target.matches("input[type=range]")) {
            merkeZustand();
        }
    });

    root.addEventListener("click", (event) => {
        const knopf = event.target.closest("button");
        if (event.target === root) {
            schliesseAudioBearbeitungPopup();
            return;
        }
        if (!knopf) {
            return;
        }
        const wert = Number(knopf.dataset.wert);
        if (knopf.dataset.aktion === "rueckgaengig") {
            const letzter = undoStapel.pop();
            if (letzter) {
                Object.assign(params, letzter);
                begrenze();
                aktualisiereAudioBearbeitungPopup();
            }
            return;
        }
        if (knopf.dataset.aktion !== "abbrechen" && knopf.dataset.aktion !== "anwenden") {
            merkeZustand();
        }
        switch (knopf.dataset.aktion) {
            case "versatz": params.versatzBeats += wert; break;
            case "start": params.trimStartMs += wert * schrittMs(); break;
            case "ende": params.trimEndeMs += wert * schrittMs(); break;
            case "wdh": params.wiederholungen += wert; break;
            case "laenge":
            case "laengeFix":
            case "laengeRund": {
                const beatMs = holeAudioBeatMs();
                const aktuell = Math.round(berechneAudioBearbeitungDauerMs(params) / beatMs);
                const beats = knopf.dataset.aktion === "laenge" ? aktuell + wert
                    : knopf.dataset.aktion === "laengeFix" ? wert : aktuell;
                params.trimEndeMs = params.trimStartMs + Math.max(1, beats) * beatMs;
                break;
            }
            case "reset":
                Object.assign(params, { versatzBeats: 0, trimStartMs: 0, trimEndeMs: dauerMs, wiederholungen: 1 });
                break;
            case "abbrechen": schliesseAudioBearbeitungPopup(); return;
            case "anwenden": void wendeAudioBearbeitungAn(); return;
            default: return;
        }
        begrenze();
        aktualisiereAudioBearbeitungPopup();
    });
    felder.startRegler.addEventListener("input", () => {
        params.trimStartMs = Number(felder.startRegler.value);
        begrenze();
        aktualisiereAudioBearbeitungPopup();
    });
    felder.endeRegler.addEventListener("input", () => {
        params.trimEndeMs = Number(felder.endeRegler.value);
        begrenze();
        aktualisiereAudioBearbeitungPopup();
    });
    begrenze();
    aktualisiereAudioBearbeitungPopup();
}

function initialisiereAudioPlayerEvents() {
    audioWaveformIds.forEach((canvasId, index) => {
        const canvas = document.getElementById(canvasId);
        if (canvas) {
            canvas.addEventListener("click", () => {
                void zeigeAudioEventLaenge(index);
                void oeffneAudioBearbeitungPopup(index);
            });
        }
    });

    audioPlayerIds.forEach((playerId, index) => {
        const player = document.getElementById(playerId);

        if (!player) {
            return;
        }

        player.addEventListener("play", () => {
            starteAudioCursor(index, (Number.isFinite(player.currentTime) ? player.currentTime : 0) * 1000);
            starteWaveformAnimation(index);
            aktualisiereZeitAnzeigeFuerIndex(index);
        });

        player.addEventListener("pause", () => {
            synchronisiereAudioCursorMitPlayer(index, player);
            const status = audioLeerlaufStatus[index];
            if (status) {
                status.isPlaying = false;
                status.startZeitstempel = 0;
            }
            stoppeWaveformAnimation(index);
            aktualisiereWaveformPlayhead(index);
            aktualisiereZeitAnzeigeFuerIndex(index);
            setzeEingangsPegel(audioEingangsPegelIds[index], 0);
        });

        player.addEventListener("ended", () => {
            synchronisiereAudioCursorMitPlayer(index, player);
            const status = audioLeerlaufStatus[index];
            if (status) {
                status.isPlaying = false;
                status.startZeitstempel = 0;
            }
            stoppeWaveformAnimation(index);
            zeichnePlayhead(audioWaveformIds[index], 1);
            aktualisiereStatus(audioStatusIds[index], "Gestoppt");
            aktualisiereZeitAnzeigeFuerIndex(index);
            setzeEingangsPegel(audioEingangsPegelIds[index], 0);
        });

        player.addEventListener("timeupdate", () => {
            aktualisiereZeitAnzeigeFuerIndex(index);
            if (player.paused) {
                synchronisiereAudioCursorMitPlayer(index, player);
                aktualisiereWaveformPlayhead(index);
            }
        });

        player.addEventListener("seeked", () => {
            synchronisiereAudioCursorMitPlayer(index, player, true);
            if (!player.paused) {
                starteAudioCursor(index, audioLeerlaufStatus[index] ? audioLeerlaufStatus[index].positionMs : 0);
            }
            aktualisiereWaveformPlayhead(index);
            aktualisiereZeitAnzeigeFuerIndex(index);
        });

        player.addEventListener("loadedmetadata", () => {
            aktualisiereZeitAnzeigeFuerIndex(index);
            sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
        });
    });
}

function formatiereSekunden(sekunden) {
    if (!Number.isFinite(sekunden) || sekunden < 0) {
        return "00:00";
    }

    const gesamt = Math.floor(sekunden);
    const minuten = Math.floor(gesamt / 60);
    const restSekunden = gesamt % 60;
    const m = String(minuten).padStart(2, "0");
    const s = String(restSekunden).padStart(2, "0");

    return m + ":" + s;
}

function aktualisiereZeitAnzeige(zeitId, currentTime, duration) {
    const anzeige = document.getElementById(zeitId);

    if (!anzeige) {
        return;
    }

    const aktuelleZeit = formatiereSekunden(currentTime);
    const gesamtZeit = formatiereSekunden(duration);
    anzeige.textContent = aktuelleZeit + " / " + gesamtZeit;
}

function aktualisiereZeitAnzeigeFuerIndex(index) {
    const player = document.getElementById(audioPlayerIds[index]);

    if (!player) {
        return;
    }

    const currentTime = Number.isFinite(player.currentTime) ? player.currentTime : 0;
    const duration = Number.isFinite(player.duration) ? player.duration : 0;
    aktualisiereZeitAnzeige(audioZeitIds[index], currentTime, duration);
}

function initialisiereWellenformen() {
    audioWaveformIds.forEach((canvasId) => {
        zeichneLeereWellenform(canvasId);
    });
}

function starteWaveformAnimation(index) {
    stoppeWaveformAnimation(index);

    const renderFrame = () => {
        const player = document.getElementById(audioPlayerIds[index]);

        if (!player) {
            return;
        }

        aktualisiereWaveformPlayhead(index);
        aktualisiereAudioWiedergabePegel(index);

        const leerlauf = audioLeerlaufStatus[index];

        if ((!player.paused && !player.ended) || (leerlauf && leerlauf.isPlaying)) {
            audioWaveformRafIds[index] = requestAnimationFrame(renderFrame);
        }
    };

    audioWaveformRafIds[index] = requestAnimationFrame(renderFrame);
}

function stoppeWaveformAnimation(index) {
    const rafId = audioWaveformRafIds[index];

    if (rafId) {
        cancelAnimationFrame(rafId);
        delete audioWaveformRafIds[index];
    }

    setzeEingangsPegel(audioEingangsPegelIds[index], 0);
}

function leseAudioPegelAusAnalyser(analyser) {
    if (!analyser) {
        return 0;
    }

    const daten = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(daten);

    let summeQuadrate = 0;
    for (let i = 0; i < daten.length; i += 1) {
        const sample = (daten[i] - 128) / 128;
        summeQuadrate += sample * sample;
    }

    const rms = Math.sqrt(summeQuadrate / daten.length);
    const normalisiert = Math.min(1, rms * 2.8);
    return normalisiert < 0.02 ? 0 : normalisiert;
}

function aktualisiereAudioWiedergabePegel(index) {
    const player = document.getElementById(audioPlayerIds[index]);

    if (!player || player.paused || player.ended || !player.src) {
        setzeEingangsPegel(audioEingangsPegelIds[index], 0);
        return;
    }

    const graph = holeOderErzeugeAudioGraph(audioPlayerIds[index]);
    const pegel = leseAudioPegelAusAnalyser(graph ? graph.analyser : null);
    setzeEingangsPegel(audioEingangsPegelIds[index], pegel);
}

function aktualisiereWaveformPlayhead(index) {
    const player = document.getElementById(audioPlayerIds[index]);

    if (!player) {
        return;
    }

    const playheadDauerMs = holeAudioPlayheadDauerMs(index, player);
    const duration = Number.isFinite(player.duration) && player.duration > 0 ? player.duration : 0;
    const leerlauf = audioLeerlaufStatus[index];
    let progress = 0;

    if (alleSpurenSyncStatus.aktiv && alleSpurenSyncStatus.dauerMs > 0) {
        const verstrichenMs = Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs);
        const syncZeitMs = alleSpurenSyncStatus.startOffsetMs + (verstrichenMs * alleSpurenSyncStatus.geschwindigkeit);
        progress = absMsZuFensterProgress(syncZeitMs);
        zeichnePlayhead(audioWaveformIds[index], progress);
        return;
    }

    if (duration > 0) {
        const positionMs = leerlauf && leerlauf.isPlaying
            ? holeAudioLeerlaufPositionsZeit(index)
            : (leerlauf ? Math.max(0, Number(leerlauf.positionMs) || 0) : ((Number(player.currentTime) || 0) * 1000));
        progress = absMsZuFensterProgress(positionMs);
    } else if (playheadDauerMs > 0) {
        const positionMs = leerlauf && leerlauf.isPlaying
            ? holeAudioLeerlaufPositionsZeit(index)
            : (leerlauf ? Math.max(0, Number(leerlauf.positionMs) || 0) : 0);
        const loopPosition = ((positionMs % playheadDauerMs) + playheadDauerMs) % playheadDauerMs;
        progress = leerlauf && leerlauf.isPlaying ? absMsZuFensterProgress(loopPosition) : absMsZuFensterProgress(positionMs);
    }

    zeichnePlayhead(audioWaveformIds[index], progress);
}

function holeAudioPlayheadDauerMs(index, player = null) {
    const aktiverPlayer = player || document.getElementById(audioPlayerIds[index]);

    if (aktiverPlayer && Number.isFinite(aktiverPlayer.duration) && aktiverPlayer.duration > 0) {
        return aktiverPlayer.duration * 1000;
    }

    const status = audioLeerlaufStatus[index];
    if (status && Number.isFinite(status.loopDauerMs) && status.loopDauerMs > 0) {
        return status.loopDauerMs;
    }

    return holeFensterPlayheadDauerMs();
}

const audioEventLaengenMs = audioSpuren.map(() => null);

// Laenge des geladenen Audioevents in ms (null, wenn keine Datei geladen oder Laenge unbekannt).
function holeAudioEventLaengeMs(index) {
    const spur = audioSpuren[index];
    const player = document.getElementById(audioPlayerIds[index]);
    if (!spur || !spur.audioDatei || !player || !player.src) {
        return null;
    }

    if (Number.isFinite(player.duration) && player.duration > 0) {
        audioEventLaengenMs[index] = Math.round(player.duration * 1000);
    }

    return audioEventLaengenMs[index];
}

// Ermittelt die Laenge auch dann, wenn der Player sie nicht liefert (z.B. WebM ohne Dauer), durch Dekodieren der Datei.
async function ermittleAudioEventLaengeMs(index) {
    const direkt = holeAudioEventLaengeMs(index);
    if (direkt !== null) {
        return direkt;
    }

    const datei = audioSpuren[index] ? audioSpuren[index].audioDatei : null;
    const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
    if (!datei || !AudioContextKlasse) {
        return null;
    }

    const decodeContext = new AudioContextKlasse();
    try {
        const audioBuffer = await decodeContext.decodeAudioData(await datei.arrayBuffer());
        if (audioSpuren[index].audioDatei !== datei) {
            return null;
        }
        audioEventLaengenMs[index] = Math.round(audioBuffer.duration * 1000);
        sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
        return audioEventLaengenMs[index];
    } catch (_error) {
        return null;
    } finally {
        await decodeContext.close();
    }
}

function holeAudioLeerlaufPositionsZeit(index) {
    const status = audioLeerlaufStatus[index];

    if (!status) {
        return 0;
    }

    if (!status.isPlaying) {
        return Math.max(0, Number(status.positionMs) || 0);
    }

    const verstrichen = Math.max(0, holeTransportZeitMs() - status.startZeitstempel);
    const tempoFaktor = status.tempoFaktor > 0 ? status.tempoFaktor : 1;
    return Math.max(0, status.positionMs + (verstrichen / tempoFaktor));
}

function starteAudioCursor(index, basisPositionMs = 0) {
    const status = audioLeerlaufStatus[index];

    if (!status) {
        return;
    }

    status.positionMs = Math.max(0, Number.isFinite(basisPositionMs) ? Number(basisPositionMs) : (Number(status.positionMs) || 0));
    status.startZeitstempel = holeTransportZeitMs();
    status.tempoFaktor = holeMidiTempoFaktor();
    status.loopDauerMs = holeFensterPlayheadDauerMs();
    status.isPlaying = true;
}

function synchronisiereAudioCursorMitPlayer(index, player = null, erzwingen = false) {
    const status = audioLeerlaufStatus[index];

    if (!status) {
        return;
    }

    // Bei gemeinsamer Wiedergabe gilt die Positionszeit aller Spuren; Player-Ereignisse duerfen sie nicht verschieben.
    if (!erzwingen && (alleSpurenSyncStatus.aktiv || alleSpurenSyncStatus.resumeMoeglich)) {
        status.loopDauerMs = holeFensterPlayheadDauerMs();
        return;
    }

    const aktiverPlayer = player || document.getElementById(audioPlayerIds[index]);
    const aktuelleZeitMs = aktiverPlayer && Number.isFinite(aktiverPlayer.currentTime)
        ? Math.max(0, aktiverPlayer.currentTime * 1000)
        : Math.max(0, Number(status.positionMs) || 0);

    status.positionMs = aktuelleZeitMs;
    status.loopDauerMs = holeFensterPlayheadDauerMs();
}

function starteAudioLeerlauf(index) {
    const status = audioLeerlaufStatus[index];

    if (!status || status.isPlaying) {
        return;
    }

    status.isPlaying = true;
    status.startZeitstempel = holeTransportZeitMs();
    status.tempoFaktor = holeMidiTempoFaktor();
    status.loopDauerMs = holeFensterPlayheadDauerMs();
    status.positionMs = Math.max(0, Number(status.positionMs) || 0);
    starteWaveformAnimation(index);
    starteMetronomFuerAudioLeerlauf(index);
    aktualisiereStatus(audioStatusIds[index], "Takt laeuft (ohne Audio)");
}

function stoppeAudioLeerlauf(index, resetPosition = false, festePositionMs) {
    const status = audioLeerlaufStatus[index];

    if (!status) {
        return;
    }

    const hatFestePosition = Number.isFinite(festePositionMs);
    const playheadDauerMs = holeAudioPlayheadDauerMs(index);

    if (hatFestePosition) {
        status.positionMs = Math.max(0, Math.min(Math.max(playheadDauerMs, holeFensterGesamtDauerMs()), Number(festePositionMs)));
    } else if (status.isPlaying) {
        status.positionMs = holeAudioLeerlaufPositionsZeit(index);
    }

    if (resetPosition) {
        status.positionMs = 0;
    }

    status.isPlaying = false;
    status.startZeitstempel = 0;

    const player = document.getElementById(audioPlayerIds[index]);
    if (!player || player.paused || !player.src) {
        stoppeWaveformAnimation(index);
    }

    stoppeMetronomFuerAudioLeerlauf(index);
}

function initialisiereStatusAnzeigen() {
    [...midiStatusIds, ...audioStatusIds].forEach((statusId) => {
        const statusAnzeige = document.getElementById(statusId);

        if (statusAnzeige) {
            aktualisiereStatus(statusId, statusAnzeige.textContent || "Leer");
        }
    });
}

function initialisiereSpurRegler() {
    spurContainerIds.forEach((containerId, index) => {
        verbindeReglerMitPlayer(containerId, spurPlayerIds[index]);
    });
}

function verbindeReglerMitPlayer(containerId, playerId) {
    const container = document.getElementById(containerId);
    const player = document.getElementById(playerId);

    if (!container || !player) {
        return;
    }

    const volumenRegler = container.querySelector('input[type="range"][name*="volumenregler"]');
    const panoramaRegler = container.querySelector('input[type="range"][name*="panoramaregler"]');
    const midiSpurIndex = midiPlayerIds.indexOf(playerId);

    if (volumenRegler) {
        setzePlayerLautstaerke(player, volumenRegler.value);
        if (midiSpurIndex >= 0) {
            setzeMidiSpurVolume(midiSpurIndex, volumenRegler.value);
        }
        volumenRegler.addEventListener("input", (event) => {
            setzePlayerLautstaerke(player, event.target.value);
            if (midiSpurIndex >= 0) {
                setzeMidiSpurVolume(midiSpurIndex, event.target.value);
            }
            planeProjektAutosaveSnapshot();
        });
    }

    if (panoramaRegler) {
        setzePlayerPanorama(player, panoramaRegler.value);
        if (midiSpurIndex >= 0) {
            setzeMidiSpurPan(midiSpurIndex, panoramaRegler.value);
        }
        panoramaRegler.addEventListener("input", (event) => {
            setzePlayerPanorama(player, event.target.value);
            if (midiSpurIndex >= 0) {
                setzeMidiSpurPan(midiSpurIndex, event.target.value);
            }
            planeProjektAutosaveSnapshot();
        });
    }
}

function setzePlayerLautstaerke(player, wert) {
    player.volume = Number(wert) / 100;
}

function setzePlayerPanorama(player, wert) {
    const normalisierterWert = Number(wert) / 50 - 1;
    player.dataset.panValue = String(normalisierterWert);

    const audioGraph = holeOderErzeugeAudioGraph(player.id);

    if (audioGraph && audioGraph.panner) {
        audioGraph.panner.pan.value = normalisierterWert;
    }
}

function holeOderErzeugeAudioGraph(playerId) {
    if (audioGraphen[playerId]) {
        return audioGraphen[playerId];
    }

    const player = document.getElementById(playerId);

    if (!player) {
        return null;
    }

    const context = holeOderErzeugeGemeinsamenAudioContext();
    if (!context) {
        return null;
    }

    const source = context.createMediaElementSource(player);
    const analyser = context.createAnalyser();
    const panner = typeof context.createStereoPanner === "function"
        ? context.createStereoPanner()
        : null;

    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.78;

    if (panner) {
        panner.pan.value = Number(player.dataset.panValue || 0);
        source.connect(analyser);
        analyser.connect(panner);
        panner.connect(context.destination);
    } else {
        source.connect(analyser);
        analyser.connect(context.destination);
    }

    audioGraphen[playerId] = {
        context,
        panner,
        source,
        analyser
    };

    return audioGraphen[playerId];
}

async function bereiteWiedergabeVor(playerId) {
    const audioGraph = holeOderErzeugeAudioGraph(playerId);

    if (audioGraph && audioGraph.context.state === "suspended") {
        await audioGraph.context.resume();
    }
}

function registriereDateiInput(inputId, handler) {
    const input = document.getElementById(inputId);

    if (input) {
        input.addEventListener("change", handler);
    }
}

function oeffneDateiauswahl(inputId) {
    const input = document.getElementById(inputId);

    if (!input) {
        return;
    }

    input.value = "";
    input.click();
}

function aktualisiereAnzeige(anzeigeId, text) {
    const anzeige = document.getElementById(anzeigeId);

    if (anzeige) {
        anzeige.textContent = text;
    }
}

function aktualisiereStatus(statusId, text) {
    const statusAnzeige = document.getElementById(statusId);

    if (statusAnzeige) {
        statusAnzeige.textContent = text;
        statusAnzeige.dataset.status = ermittleStatusSchluessel(text);
    }
}

function zeichneLeereWellenform(canvasId) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    ctx.fillStyle = canvasHintergrund;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    zeichneEventGitter(ctx, canvas.width, canvas.height, holeCanvasSeitenStartMs(canvas), { canvas });
    ctx.strokeStyle = canvasRaster;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    waveformBasisBilder[canvasId] = ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function zeichnePlayhead(canvasId, progress) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    const basisBild = waveformBasisBilder[canvasId];

    const x = Math.round(Math.max(0, Math.min(1, progress)) * (canvas.width - 1));
    if (basisBild) {
        stelleBasisBildStreifenWiederHer(ctx, basisBild, canvasId, x);
    }

    ctx.save();
    ctx.shadowColor = "#fff59a";
    ctx.shadowBlur = 10;
    ctx.strokeStyle = canvasGelbPlayhead;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();

    // Bright core line above glow for sharp visibility.
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#fffbe0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
    ctx.restore();
}

async function zeichneWellenform(datei, canvasId) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    try {
        let audioBuffer = dekodierteWellenformBuffer.get(datei);

        if (!audioBuffer) {
            const arrayBuffer = await datei.arrayBuffer();
            const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;

            if (!AudioContextKlasse) {
                zeichneLeereWellenform(canvasId);
                return;
            }

            const decodeContext = new AudioContextKlasse();
            audioBuffer = await decodeContext.decodeAudioData(arrayBuffer.slice(0));
            await decodeContext.close();
            dekodierteWellenformBuffer.set(datei, audioBuffer);
        }

        const kanalDaten = audioBuffer.getChannelData(0);
        const sichtDauerSek = Math.max(0.001, holeFensterPlayheadDauerMs() / 1000);
        const kurzesAudio = audioBuffer.duration <= sichtDauerSek;
        // Kurzes Audio fuellt das Fenster komplett, laengeres Audio wird seitenweise (8 Takte) angezeigt.
        const seitenStartMs = kurzesAudio ? 0 : holeCanvasSeitenStartMs(canvas);
        const startSample = Math.floor((seitenStartMs / 1000) * audioBuffer.sampleRate);
        // Das Fenster entspricht immer der vollen Sichtdauer (wie Gitter und Playhead), auch bei kurzem Audio.
        const sichtbareSamples = Math.max(1, sichtDauerSek * audioBuffer.sampleRate);
        const endeSample = kanalDaten.length;
        const schrittweite = sichtbareSamples / canvas.width;
        const mitteY = canvas.height / 2;

        ctx.fillStyle = canvasHintergrund;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        zeichneEventGitter(ctx, canvas.width, canvas.height, seitenStartMs, { canvas });
        ctx.shadowColor = "#fff59a";
        ctx.shadowBlur = 3;
        ctx.strokeStyle = "#fff200";
        ctx.lineWidth = 2;

        for (let x = 0; x < canvas.width; x += 1) {
            const start = Math.floor(startSample + (x * schrittweite));
            const ende = Math.min(Math.max(start + 1, Math.floor(startSample + ((x + 1) * schrittweite))), endeSample);
            if (start >= ende) {
                continue;
            }

            let min = 1;
            let max = -1;

            for (let i = start; i < ende; i += 1) {
                const sample = kanalDaten[i];
                if (sample < min) min = sample;
                if (sample > max) max = sample;
            }

            ctx.beginPath();
            ctx.moveTo(x, mitteY + min * mitteY * 0.9);
            ctx.lineTo(x, mitteY + max * mitteY * 0.9);
            ctx.stroke();
        }

        ctx.shadowBlur = 0;
        waveformBasisBilder[canvasId] = ctx.getImageData(0, 0, canvas.width, canvas.height);
        zeichnePlayhead(canvasId, 0);
    } catch (_error) {
        zeichneLeereWellenform(canvasId);
        zeichnePlayhead(canvasId, 0);
    }
}
async function aktualisiereZeitrasterAlleSpuren() {
    midiSpuren.forEach((_spur, index) => {
        const status = midiWiedergabeStatus[index];
        if (status && Array.isArray(status.events) && status.events.length > 0 && Number.isFinite(status.dauerMs) && status.dauerMs > 0) {
            zeichneMidiFensterAusEvents(midiFensterIds[index], status.events, status.dauerMs);
        } else {
            zeichneLeeresMidiFenster(midiFensterIds[index]);
        }
        aktualisiereTemporarenMidiTakeBreite(index);
        aktualisiereMidiFensterPlayhead(index);
    });

    for (let index = 0; index < audioSpuren.length; index += 1) {
        const spur = audioSpuren[index];
        if (spur && spur.audioDatei) {
            await zeichneWellenform(spur.audioDatei, audioWaveformIds[index]);
        } else {
            zeichneLeereWellenform(audioWaveformIds[index]);
        }
        aktualisiereWaveformPlayhead(index);
    }
}

function ermittleStatusSchluessel(text) {
    const statusText = String(text).toLowerCase();

    if (statusText.includes("aufnahme an")) {
        return "aufnahme-an";
    }

    if (statusText.includes("aufnahme aus")) {
        return "aufnahme-aus";
    }

    if (statusText.includes("spielt")) {
        return "spielt";
    }

    if (statusText.includes("geladen")) {
        return "geladen";
    }

    if (statusText.includes("gespeichert")) {
        return "gespeichert";
    }

    if (statusText.includes("gestoppt")) {
        return "gestoppt";
    }

    if (statusText.includes("vor")) {
        return "vorwaerts";
    }

    if (statusText.includes("zur") || statusText.includes("rueck")) {
        return "zurueck";
    }

    return "leer";
}

function setzeDateiAlsQuelle(playerId, datei) {
    const player = document.getElementById(playerId);

    if (!player) {
        return;
    }

    const alteQuelle = player.dataset.objectUrl;

    if (alteQuelle) {
        URL.revokeObjectURL(alteQuelle);
    }

    const objectUrl = URL.createObjectURL(datei);
    player.src = objectUrl;
    player.dataset.objectUrl = objectUrl;
    player.load();
}

function bereinigePlayer(playerId) {
    const player = document.getElementById(playerId);

    if (!player) {
        return;
    }

    const alteQuelle = player.dataset.objectUrl;

    if (alteQuelle) {
        URL.revokeObjectURL(alteQuelle);
        delete player.dataset.objectUrl;
    }

    player.pause();
    player.removeAttribute("src");
    player.load();
}

// ===================== METRONOM-FUNKTIONEN =====================

function setzeMetronomLautstaerke(prozentWert) {
    const normalisiert = Math.max(0, Math.min(100, Math.round(Number(prozentWert) || 0)));
    metronomLautstaerke = normalisiert / 100;

    if (metronomGain) {
        metronomGain.gain.value = metronomLautstaerke;
    }

    const lautstaerkeWertAnzeige = document.getElementById(metronomVolumeWertId);
    if (lautstaerkeWertAnzeige) {
        lautstaerkeWertAnzeige.textContent = normalisiert + "%";
    }
}

function initialisiereMetronom() {
    const tempoRegler = document.getElementById("metronomeTempoRegler");
    const toggleButton = document.getElementById("metronomeToggleButton");
    const vorzaehlerSelect = document.getElementById(metronomVorzaehlerSelectId);
    const lautstaerkeRegler = document.getElementById(metronomVolumeReglerId);
    if (tempoRegler) {
        const tempoStart = Number(tempoRegler.value);
        metronomTempo = Number.isFinite(tempoStart) ? tempoStart : 120;
    }

    if (lautstaerkeRegler) {
        const startWert = Number(lautstaerkeRegler.value);
        const prozent = Number.isFinite(startWert)
            ? Math.max(0, Math.min(100, Math.round(startWert)))
            : Math.round(metronomLautstaerke * 100);
        lautstaerkeRegler.value = String(prozent);
        setzeMetronomLautstaerke(prozent);
        lautstaerkeRegler.addEventListener("input", (event) => {
            setzeMetronomLautstaerke(event.target.value);
        });
    }

    aktualisiereLeerlaufPlayheadTempo();
    void aktualisiereZeitrasterAlleSpuren();
    const tempoWert = document.getElementById("metronomeTempoWert");
    if (tempoWert) {
        tempoWert.textContent = metronomTempo + " BPM";
    }
    
    // Tempo-Regler Event-Listener
    if (tempoRegler) {
        tempoRegler.addEventListener("input", (event) => {
            const synchronzeitBeimTempowechsel = alleSpurenSyncStatus.aktiv
                ? holeAlleSpurenAktuellePositionMs()
                : null;
            metronomTempo = Number(event.target.value);
            const tempoWertAnzeige = document.getElementById("metronomeTempoWert");
            if (tempoWertAnzeige) {
                tempoWertAnzeige.textContent = metronomTempo + " BPM";
            }

            aktualisiereLeerlaufPlayheadTempo();
            aktualisiereMidiWiedergabeTempo();
            void aktualisiereZeitrasterAlleSpuren();
            if (synchronzeitBeimTempowechsel !== null) {
                alleSpurenSyncStatus.startOffsetMs = synchronzeitBeimTempowechsel;
                alleSpurenSyncStatus.startZeitMs = holeTransportZeitMs();
                alleSpurenSyncStatus.geschwindigkeit = metronomTempo / 120;
                planeGlobaleWiederholung();
            }
            
            // Wenn Metronom aktiv ist, neu starten
            if (metronomAktiv) {
                stoppeMetronom();
                starteMetronom();
            }
        });
    }
    
    // Toggle-Button Event-Listener
    if (toggleButton) {
        updateMetronomToggleButton();
    }

    if (vorzaehlerSelect) {
        vorzaehlerSelect.value = "4";
        metronomVorzaehlerPiepser = 4;
        vorzaehlerSelect.addEventListener("change", (event) => {
            const wert = Number(event.target.value);
            metronomVorzaehlerPiepser = Number.isFinite(wert)
                ? Math.max(1, Math.min(16, Math.round(wert)))
                : 4;
            event.target.value = String(metronomVorzaehlerPiepser);
        });
    }
}

function createMetronomAudioContext() {
    if (metronomAudioContext) {
        return metronomAudioContext;
    }

    metronomAudioContext = holeOderErzeugeGemeinsamenAudioContext();
    if (!metronomAudioContext) {
        return null;
    }

    metronomGain = metronomAudioContext.createGain();
    metronomGain.gain.value = metronomLautstaerke;
    metronomGain.connect(metronomAudioContext.destination);

    return metronomAudioContext;
}

async function bereiteSynthUndMetronomVor() {
    if (!metronomAudioContext) {
        createMetronomAudioContext();
    }

    if (metronomAudioContext && metronomAudioContext.state === "suspended") {
        try {
            await metronomAudioContext.resume();
        } catch (_error) {
            // Ignorieren: Falls Resume blockiert wird, versucht der Vorzaehler es spaeter erneut.
        }
    }

    const ausgabe = aktiveMidiAusgabe || holeOderErzeugeInternenSynth();
    if (!ausgabe) {
        return;
    }

    if (typeof ausgabe.ensureReady === "function") {
        try {
            await ausgabe.ensureReady();
        } catch (_error) {
            // Ignorieren: Ein externer Port muss nicht zwingend ein Ready-API haben.
        }
    }
}

function spieleMetronomKlick(istBeat, startZeitSek = null) {
    const context = metronomAudioContext;
    if (!context || !metronomGain) return;
    
    if (context.state === "suspended") {
        void context.resume().then(() => {
            spieleMetronomKlick(istBeat, startZeitSek);
        });
        return;
    }
    
    const now = context.currentTime;
    const klickStart = Number.isFinite(startZeitSek)
        ? Math.max(now, Number(startZeitSek))
        : now + 0.005;
    
    // Hauptton fuer Beat, leiser Ton fuer Zwischenschlag
    const frequenz = istBeat ? 880 : 440;
    const dauer = istBeat ? 0.11 : 0.08;
    
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.type = "sine";
    osc.frequency.value = frequenz;
    
    gain.gain.setValueAtTime(0.65, klickStart);
    gain.gain.exponentialRampToValueAtTime(0.01, klickStart + dauer);
    
    osc.connect(gain);
    gain.connect(metronomGain);
    
    osc.start(klickStart);
    osc.stop(klickStart + dauer);

    meldeRoutingDebug(
        istBeat ? "Metronom Beat" : "Metronom Zwischen",
        "Metronom AudioContext",
        [istBeat ? 0xF9 : 0xF8, Math.round(frequenz), Math.round(dauer * 1000)]
    );
}

function sendeMidiMetronomSignal(nachricht, bezeichnung) {
    const ausgabe = aktiveMidiAusgabe;

    if (!ausgabe || istInterneMidiAusgabe(ausgabe) || typeof ausgabe.send !== "function") {
        return false;
    }

    try {
        ausgabe.send(nachricht);
        meldeRoutingDebug("Metronom MIDI " + bezeichnung, ausgabe.name || "Aktiver MIDI-Out", nachricht);
        return true;
    } catch (_error) {
        return false;
    }
}

function starteMetronom(optionen = {}) {
    if (metronomAktiv) return;
    
    metronomAktiv = true;
    updateMetronomToggleButton();
    sendeMidiMetronomSignal([0xFA], "Start");
    
    if (!metronomAudioContext) {
        createMetronomAudioContext();
    }
    
    const beatIntervalMs = (60000 / metronomTempo);
    const sofortKlick = optionen.sofortKlick !== false;
    const startBeatCounter = Number.isFinite(optionen.startBeatCounter)
        ? Math.max(0, Math.floor(optionen.startBeatCounter))
        : 0;
    const ersteVerzoegerungMs = Number.isFinite(optionen.ersteVerzoegerungMs)
        ? Math.max(0, Number(optionen.ersteVerzoegerungMs))
        : beatIntervalMs;
    let beatCounter = startBeatCounter;
    
    function metronomeLoop() {
        spieleMetronomKlick(beatCounter % 4 === 0);
        beatCounter++;
        
        if (metronomAktiv) {
            metronomTimerId = setTimeout(metronomeLoop, beatIntervalMs);
        }
    }
    
    if (sofortKlick) {
        metronomeLoop();
    } else {
        metronomTimerId = setTimeout(metronomeLoop, ersteVerzoegerungMs);
    }
}

function stoppeMetronom() {
    if (!metronomAktiv) return;
    
    metronomAktiv = false;
    sendeMidiMetronomSignal([0xFC], "Stop");
    
    if (metronomTimerId) {
        clearTimeout(metronomTimerId);
        metronomTimerId = null;
    }
    
    updateMetronomToggleButton();
}

function stoppeMetronomDurchStopAktion() {
    metronomVorzaehlerAktiv = false;
    metronomNahtlosStartAktiv = false;
    metronomAutoDurchAufnahme = false;
    metronomAutoDurchLeerlauf = false;
    metronomAutoDurchAudioLeerlauf = false;
    midiAufnahmeMitMetronom.fill(false);
    audioAufnahmeMitMetronom.fill(false);
    midiLeerlaufMitMetronom.fill(false);
    audioLeerlaufMitMetronom.fill(false);
    stoppeMetronom();
}

function toggleMetronom() {
    if (metronomAktiv) {
        stoppeMetronom();
    } else {
        metronomNahtlosStartAktiv = false;
        starteMetronom();
    }
}

function updateMetronomToggleButton() {
    const button = document.getElementById("metronomeToggleButton");

    if (button) {
        button.dataset.active = metronomAktiv ? "true" : "false";
        setzeAnAusButtonStatus(button, metronomAktiv);
        button.textContent = metronomAktiv ? "o" : "x";
        button.title = metronomAktiv ? "Metronom an" : "Metronom aus";
        button.setAttribute("aria-label", metronomAktiv ? "Metronom an" : "Metronom aus");
    }

    sendeMidiFensterSnapshotAnAufnahmeFenster(false, midiAufnahmeFensterManuellerAktivIndex);
}

function hatAktiveAufnahmeMitMetronom() {
    return midiAufnahmeMitMetronom.some(Boolean) || audioAufnahmeMitMetronom.some(Boolean);
}

function starteMetronomFuerMidiLeerlauf(index) {
    if (midiLeerlaufMitMetronom[index]) {
        return;
    }

    if (!metronomAktiv) {
        return;
    }

    midiLeerlaufMitMetronom[index] = true;
}

function stoppeMetronomFuerMidiLeerlauf(index) {
    if (!midiLeerlaufMitMetronom[index]) {
        return;
    }

    midiLeerlaufMitMetronom[index] = false;

    if (!midiLeerlaufMitMetronom.some(Boolean)) {
        if (metronomAutoDurchLeerlauf && !hatAktiveAufnahmeMitMetronom()) {
            if (audioLeerlaufMitMetronom.some(Boolean)) {
                return;
            }
            metronomAutoDurchLeerlauf = false;
            stoppeMetronom();
        }
    }
}

function starteMetronomFuerAudioLeerlauf(index) {
    if (audioLeerlaufMitMetronom[index]) {
        return;
    }

    if (!metronomAktiv) {
        return;
    }

    audioLeerlaufMitMetronom[index] = true;
}

function stoppeMetronomFuerAudioLeerlauf(index) {
    if (!audioLeerlaufMitMetronom[index]) {
        return;
    }

    audioLeerlaufMitMetronom[index] = false;

    if (!audioLeerlaufMitMetronom.some(Boolean)) {
        if (metronomAutoDurchAudioLeerlauf && !hatAktiveAufnahmeMitMetronom()) {
            if (midiLeerlaufMitMetronom.some(Boolean)) {
                return;
            }
            metronomAutoDurchAudioLeerlauf = false;
            stoppeMetronom();
        }
    }
}

function starteMetronomFuerMidiAufnahme(index) {
    if (midiAufnahmeMitMetronom[index]) {
        return;
    }

    if (!metronomAktiv) {
        metronomAutoDurchAufnahme = true;
        if (metronomNahtlosStartAktiv) {
            starteMetronom({
                sofortKlick: true,
                startBeatCounter: metronomNahtlosStartBeatCounter
            });
            metronomNahtlosStartAktiv = false;
        } else {
            starteMetronom();
        }
    }

    midiAufnahmeMitMetronom[index] = true;
}

function stoppeMetronomFuerMidiAufnahme(index) {
    if (!midiAufnahmeMitMetronom[index]) {
        return;
    }

    midiAufnahmeMitMetronom[index] = false;

    if (!hatAktiveAufnahmeMitMetronom()) {
        metronomAutoDurchAufnahme = false;
    }
}

function starteMetronomFuerAudioAufnahme(index) {
    if (audioAufnahmeMitMetronom[index]) {
        return;
    }

    if (!metronomAktiv) {
        metronomAutoDurchAufnahme = true;
        if (metronomNahtlosStartAktiv) {
            starteMetronom({
                sofortKlick: true,
                startBeatCounter: metronomNahtlosStartBeatCounter
            });
            metronomNahtlosStartAktiv = false;
        } else {
            starteMetronom();
        }
    }

    audioAufnahmeMitMetronom[index] = true;
}

function stoppeMetronomFuerAudioAufnahme(index) {
    if (!audioAufnahmeMitMetronom[index]) {
        return;
    }

    audioAufnahmeMitMetronom[index] = false;

    if (!hatAktiveAufnahmeMitMetronom()) {
        metronomAutoDurchAufnahme = false;
    }
}

function warteMetronomMillis(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, Math.max(0, Number(ms) || 0));
    });
}

function holeMetronomIntervallMs() {
    return 60000 / Math.max(1, Number(metronomTempo) || 120);
}

async function spieleVorzahlerPiepser(nahtlosWeiter = false, onBeat = null) {
    const anzahl = Math.max(1, Math.min(16, Number(metronomVorzaehlerPiepser) || 4));
    metronomNahtlosStartAktiv = false;

    if (!metronomAudioContext) {
        createMetronomAudioContext();
    }

    if (!metronomAudioContext) {
        return true;
    }

    if (metronomAudioContext.state === "suspended") {
        await metronomAudioContext.resume();
    }

    const intervallMs = 60000 / Math.max(1, metronomTempo);
    const intervallSek = intervallMs / 1000;
    const startVorlaufMs = 50;
    const startAudioZeitSek = metronomAudioContext.currentTime + (startVorlaufMs / 1000);
    const startZeitMs = holeTransportZeitMs() + startVorlaufMs;
    metronomVorzaehlerAktiv = true;

    for (let i = 0; i < anzahl; i += 1) {
        if (!metronomVorzaehlerAktiv) {
            metronomNahtlosStartAktiv = false;
            return false;
        }

        if (typeof onBeat === "function") {
            onBeat(i + 1, anzahl);
        }

        const klickZeitSek = startAudioZeitSek + (i * intervallSek);
        spieleMetronomKlick(i === 0, klickZeitSek);

        const zielZeitMs = startZeitMs + ((i + 1) * intervallMs);
        const restMs = Math.max(0, zielZeitMs - holeTransportZeitMs());
        await warteMetronomMillis(restMs);
    }

    metronomVorzaehlerAktiv = false;

    if (nahtlosWeiter) {
        metronomNahtlosStartAktiv = true;
        metronomNahtlosStartBeatCounter = anzahl;
    }

    return true;
}

// Globale Funktionen registrieren fuer onclick-Handler
window.toggleMetronom = toggleMetronom;
window.toggleMidiMuteSpur = toggleMidiMuteSpur;
window.toggleAudioMuteSpur = toggleAudioMuteSpur;
window.fuehreMidiNotausschaltungAus = fuehreMidiNotausschaltungAus;

function springeRelativ(player, sekunden) {
    if (!player || typeof player.currentTime !== "number") {
        return false;
    }

    const aktuelleZeit = Number.isFinite(player.currentTime) ? player.currentTime : 0;
    const zielOhneBegrenzung = quantisiereZeitMs((aktuelleZeit + sekunden) * 1000) / 1000;
    const hatGueltigeDauer = Number.isFinite(player.duration) && player.duration > 0;
    const begrenzteZeit = hatGueltigeDauer
        ? Math.min(Math.max(0, zielOhneBegrenzung), player.duration)
        : Math.max(0, zielOhneBegrenzung);

    try {
        player.currentTime = begrenzteZeit;
        return true;
    } catch (_error) {
        return false;
    }
}

async function ladeMidiDateiDirekt(index, datei, vorgeleseneDaten = null, vorgelesenerFehler = null) {
    midiSpuren[index].midiDatei = datei;
    midiSpuren[index].istAbspielbar = true;
    midiSpuren[index].position = 0;
    stoppeMidiWiedergabe(index, true);
    midiWiedergabeStatus[index].events = [];
    midiWiedergabeStatus[index].dauerMs = 0;
    midiWiedergabeStatus[index].positionMs = 0;
    setzeDateiAlsQuelle(midiPlayerIds[index], datei);
    aktualisiereAnzeige(midiAnzeigeIds[index], datei.name);
    aktualisiereStatus(midiStatusIds[index], "Geladen");
    zeichneMidiFensterAusDatei(datei, midiFensterIds[index]);

    try {
        if (vorgelesenerFehler) {
            throw vorgelesenerFehler;
        }
        const parsed = vorgeleseneDaten || await parseMidiDatei(datei);
        midiWiedergabeStatus[index].events = parsed.events;
        midiWiedergabeStatus[index].dauerMs = parsed.dauerMs;
        midiWiedergabeStatus[index].positionMs = 0;
        midiWiedergabeStatus[index].verwendeteKanaele = parsed.verwendeteKanaele;
    } catch (_error) {
        midiSpuren[index].istAbspielbar = false;
        aktualisiereStatus(midiStatusIds[index], "MIDI Fehler");
    }
}

function ladeAudioDateiDirekt(index, datei) {
    audioBearbeitungen[index] = null;
    audioSpuren[index].audioDatei = datei;
    audioSpuren[index].istAbspielbar = true;
    audioSpuren[index].position = 0;
    setzeDateiAlsQuelle(audioPlayerIds[index], datei);
    aktualisiereAnzeige(audioAnzeigeIds[index], datei.name);
    aktualisiereStatus(audioStatusIds[index], "Geladen");
    zeichneWellenform(datei, audioWaveformIds[index]);
    aktualisiereZeitAnzeige(audioZeitIds[index], 0, 0);
    audioEventLaengenMs[index] = null;
    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
    void ermittleAudioEventLaengeMs(index);
}

async function ladeMidiDatei(index, event) {
    const datei = event.target.files && event.target.files[0];

    if (!datei) {
        return;
    }

    await ladeMidiDateiDirekt(index, datei);
}

function ladeAudioDatei(index, event) {
    const datei = event.target.files && event.target.files[0];

    if (!datei) {
        return;
    }

    ladeAudioDateiDirekt(index, datei);
}

let androidSaveCallbackCounter = 0;
const androidSaveCallbacks = new Map();
const androidDirectoryCallbacks = new Map();

window.midiMixerAndroidSaveResult = function (callbackId, success, message) {
    const resolve = androidSaveCallbacks.get(callbackId);
    if (!resolve) {
        return;
    }

    androidSaveCallbacks.delete(callbackId);
    resolve({ success: success, message: message });
};

window.midiMixerAndroidDirectoryResult = function (callbackId, success, value, message) {
    const resolve = androidDirectoryCallbacks.get(callbackId);
    if (!resolve) {
        return;
    }

    androidDirectoryCallbacks.delete(callbackId);
    if (success) {
        resolve(value);
    } else {
        resolve(null, new Error(message || "Ordnerzugriff fehlgeschlagen"));
    }
};

function androidOrdnerOperation(method, ...argumentsList) {
    return new Promise((resolve, reject) => {
        const callbackId = "midiMixerDirectory" + String(++androidSaveCallbackCounter);
        androidDirectoryCallbacks.set(callbackId, (value, error) => {
            if (error) {
                reject(error);
            } else {
                resolve(value);
            }
        });
        try {
            window.MidiMixerAndroid[method](...argumentsList, callbackId);
        } catch (error) {
            androidDirectoryCallbacks.delete(callbackId);
            reject(error);
        }
    });
}

async function waehleAndroidProjektordner() {
    return androidOrdnerOperation("chooseDirectory");
}

function base64AusDatei(datei) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Datei konnte nicht gelesen werden: " + datei.name));
        reader.onload = () => {
            const dataUrl = String(reader.result || "");
            resolve(dataUrl.slice(dataUrl.indexOf(",") + 1));
        };
        reader.readAsDataURL(datei);
    });
}

async function schreibeAndroidDateiInOrdner(ordnerUri, datei) {
    const base64Data = await base64AusDatei(datei);
    await androidOrdnerOperation(
        "writeDirectoryFile",
        ordnerUri,
        datei.name,
        datei.type || "application/octet-stream",
        base64Data
    );
}

function dateiAusBase64(name, mimeType, base64Data) {
    const binaer = window.atob(base64Data);
    const bytes = new Uint8Array(binaer.length);
    for (let index = 0; index < binaer.length; index += 1) {
        bytes[index] = binaer.charCodeAt(index);
    }
    return new File([bytes], name, { type: mimeType || "application/octet-stream" });
}

async function leseAndroidProjektdateien(ordnerUri) {
    const dateiEintraege = JSON.parse(await androidOrdnerOperation("listDirectory", ordnerUri));
    const dateien = [];
    for (const eintrag of dateiEintraege) {
        const name = String(eintrag.name || "");
        const istManifest = name.toLowerCase() === projektManifestDateiName.toLowerCase();
        const istMidi = /\.(mid|midi)$/i.test(name);
        const istAudio = String(eintrag.mimeType || "").startsWith("audio/")
            || /\.(mp3|wav|ogg|flac|aac|webm|m4a)$/i.test(name);
        if (!istManifest && !istMidi && !istAudio) {
            continue;
        }
        const base64Data = await androidOrdnerOperation("readDirectoryFile", ordnerUri, name);
        dateien.push(dateiAusBase64(name, eintrag.mimeType, base64Data));
    }
    return dateien;
}

async function speichereDatei(datei, anzeigeId, statusId) {
    if (!datei) {
        aktualisiereAnzeige(anzeigeId, "Keine Datei geladen");
        if (statusId) {
            aktualisiereStatus(statusId, "Leer");
        }
        return;
    }

    let speichernErfolgreich = false;

    if (typeof window.showSaveFilePicker === "function") {
        try {
            const dateiname = datei.name || "export.dat";
            const endungIndex = dateiname.lastIndexOf(".");
            const hatEndung = endungIndex > 0 && endungIndex < dateiname.length - 1;
            const endung = hatEndung ? dateiname.slice(endungIndex) : ".dat";
            const mimeType = datei.type || "application/octet-stream";
            const handle = await window.showSaveFilePicker({
                suggestedName: dateiname,
                types: [
                    {
                        description: "Datei speichern",
                        accept: {
                            [mimeType]: [endung]
                        }
                    }
                ]
            });
            const writable = await handle.createWritable();
            await writable.write(datei);
            await writable.close();
            speichernErfolgreich = true;
        } catch (error) {
            if (error && error.name === "AbortError") {
                if (statusId) {
                    aktualisiereStatus(statusId, "Speichern abgebrochen");
                }
                return;
            }
            // Picker nicht nutzbar (z. B. Android-Browser): normaler Download als Ersatz
            const downloadUrl = URL.createObjectURL(datei);
            const downloadLink = document.createElement("a");
            downloadLink.href = downloadUrl;
            downloadLink.download = datei.name || "export.dat";
            downloadLink.style.display = "none";
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
            window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 10000);
        }
    } else if (window.MidiMixerAndroid && typeof window.MidiMixerAndroid.saveFile === "function") {
        const callbackId = "midiMixerSave" + String(++androidSaveCallbackCounter);
        const gespeichert = await new Promise((resolve) => {
            androidSaveCallbacks.set(callbackId, resolve);
            const reader = new FileReader();
            reader.onerror = () => {
                androidSaveCallbacks.delete(callbackId);
                resolve({ success: false, message: "Datei konnte nicht gelesen werden" });
            };
            reader.onload = () => {
                const dataUrl = String(reader.result || "");
                const base64Data = dataUrl.slice(dataUrl.indexOf(",") + 1);
                try {
                    window.MidiMixerAndroid.saveFile(
                        datei.name || "export.dat",
                        datei.type || "application/octet-stream",
                        base64Data,
                        callbackId
                    );
                } catch (error) {
                    androidSaveCallbacks.delete(callbackId);
                    resolve({
                        success: false,
                        message: error && error.message
                            ? error.message
                            : "Speichern fehlgeschlagen"
                    });
                }
            };
            reader.readAsDataURL(datei);
        });

        if (!gespeichert.success) {
            if (statusId) {
                aktualisiereStatus(statusId, gespeichert.message || "Speichern fehlgeschlagen");
            }
            return;
        }

        speichernErfolgreich = true;
    } else {
        const downloadUrl = URL.createObjectURL(datei);
        const downloadLink = document.createElement("a");

        downloadLink.href = downloadUrl;
        downloadLink.download = datei.name;
        downloadLink.style.display = "none";

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(downloadUrl);
        speichernErfolgreich = false;
    }

    aktualisiereAnzeige(anzeigeId, "✔");
    if (statusId) {
        const maxNameLaenge = 24;
        const kurzerDateiname = datei.name.length > maxNameLaenge
            ? datei.name.slice(0, maxNameLaenge - 3) + "..."
            : datei.name;
        aktualisiereStatus(statusId, "Gespeichert: " + kurzerDateiname);
    }

    if (anzeigeResetTimerIds[anzeigeId]) {
        clearTimeout(anzeigeResetTimerIds[anzeigeId]);
    }

    anzeigeResetTimerIds[anzeigeId] = window.setTimeout(() => {
        const anzeige = document.getElementById(anzeigeId);

        if (anzeige && anzeige.textContent === "✔") {
            anzeige.textContent = datei.name;
        }

        delete anzeigeResetTimerIds[anzeigeId];
    }, 2000);
}

////////////////////////////Laden und Speichern von MIDI Dateien/////////////////////////////////////////
function kodierVarLenWert(wert) {
    let v = Math.max(0, Math.floor(Number(wert) || 0));
    const bytes = [v & 0x7F];

    while ((v >>= 7) > 0) {
        bytes.unshift((v & 0x7F) | 0x80);
    }

    return bytes;
}

function kodierAsciiMetaText(text, maxLaenge = 80) {
    const quelltext = String(text || "").trim();
    const asciiBytes = [];

    for (let i = 0; i < quelltext.length && asciiBytes.length < maxLaenge; i += 1) {
        const code = quelltext.charCodeAt(i);
        if (code >= 32 && code <= 126) {
            asciiBytes.push(code);
        } else {
            asciiBytes.push(95);
        }
    }

    return asciiBytes;
}

function erstelleMidiDateiAusEvents(events, dateiname, optionen = {}) {
    if (!Array.isArray(events) || events.length === 0) {
        return null;
    }

    const ticksProViertel = leseMidiExportPpq(optionen.ticksProViertel ?? midiExportOptionen.ticksProViertel);
    const tempoBpm = leseMidiExportTempoBpm(optionen.tempoBpm ?? midiExportOptionen.tempoBpm);
    const schreibeTempoMeta = optionen.schreibeTempoMeta !== false;
    const schreibeSpurnameMeta = optionen.schreibeSpurnameMeta !== false;
    const spurName = String(optionen.spurName || "").trim();
    const tempoMikroProViertel = Math.round(60000000 / (schreibeTempoMeta ? tempoBpm : 120));
    const ticksProMs = ticksProViertel / (tempoMikroProViertel / 1000);

    const sortierteEvents = events
        .filter((e) => e && Array.isArray(e.message) && e.message.length > 0)
        .slice()
        .sort((a, b) => (Number(a.timeMs) || 0) - (Number(b.timeMs) || 0));

    if (!sortierteEvents.length) {
        return null;
    }

    const tempoTrackDaten = [];
    if (schreibeTempoMeta) {
        const tempoBytes = [
            (tempoMikroProViertel >> 16) & 0xFF,
            (tempoMikroProViertel >> 8) & 0xFF,
            tempoMikroProViertel & 0xFF
        ];
        tempoTrackDaten.push(0x00, 0xFF, 0x51, 0x03, ...tempoBytes);
    }

    // Gemeinsamer Track wird am Ende mit einem End-of-Track-Event abgeschlossen.
    tempoTrackDaten.push(0x00, 0xFF, 0x2F, 0x00);

    const midiTrackDaten = [];

    if (schreibeSpurnameMeta && spurName) {
        const spurNameBytes = kodierAsciiMetaText(spurName, 60);
        if (spurNameBytes.length > 0) {
            midiTrackDaten.push(0x00, 0xFF, 0x03, ...kodierVarLenWert(spurNameBytes.length), ...spurNameBytes);
        }
    }

    let letzteTickZeit = 0;

    sortierteEvents.forEach((eventEintrag) => {
        const nachricht = eventEintrag.message.map((v) => Math.max(0, Math.min(255, Number(v) || 0)));
        const status = nachricht[0];

        if (status < 0x80 || status >= 0xF0) {
            return;
        }

        const statusTyp = status & 0xF0;
        const datenLaenge = (statusTyp === 0xC0 || statusTyp === 0xD0) ? 1 : 2;

        if (nachricht.length < 1 + datenLaenge) {
            return;
        }

        const tickZeit = Math.max(0, Math.round((Number(eventEintrag.timeMs) || 0) * ticksProMs));
        const deltaTicks = Math.max(0, tickZeit - letzteTickZeit);
        letzteTickZeit = tickZeit;

        midiTrackDaten.push(...kodierVarLenWert(deltaTicks));
        midiTrackDaten.push(status, nachricht[1]);
        if (datenLaenge === 2) {
            midiTrackDaten.push(nachricht[2]);
        }
    });

    // Ende-Track-Event fuer MIDI-Track
    midiTrackDaten.push(0x00, 0xFF, 0x2F, 0x00);

    // Einzelspuren als SMF Format 0 exportieren: Ein Track ist mit aelteren
    // Sequenzern kompatibler als ein Format-1-Container mit Tempo-Track.
    const trackDaten = [...tempoTrackDaten.slice(0, -4), ...midiTrackDaten];
    const trackLaenge = trackDaten.length;

    const bytes = [
        0x4D, 0x54, 0x68, 0x64, // MThd
        0x00, 0x00, 0x00, 0x06, // Headerlaenge
        0x00, 0x00, // SMF Format 0
        0x00, 0x01, // Ein gemeinsamer Track
        (ticksProViertel >> 8) & 0xFF, ticksProViertel & 0xFF,
        0x4D, 0x54, 0x72, 0x6B, // Gemeinsamer Track (MTrk)
        (trackLaenge >> 24) & 0xFF,
        (trackLaenge >> 16) & 0xFF,
        (trackLaenge >> 8) & 0xFF,
        trackLaenge & 0xFF,
        ...trackDaten
    ];

    const name = (dateiname && String(dateiname).trim()) || "aufnahme.mid";
    return new File([new Uint8Array(bytes)], name, { type: "audio/midi" });
}

function baueMidiTrackDatenAusEvents(events, optionen = {}) {
    if (!Array.isArray(events) || events.length === 0) {
        return null;
    }

    const ticksProViertel = leseMidiExportPpq(optionen.ticksProViertel ?? midiExportOptionen.ticksProViertel);
    const tempoBpm = leseMidiExportTempoBpm(optionen.tempoBpm ?? midiExportOptionen.tempoBpm);
    const schreibeSpurnameMeta = optionen.schreibeSpurnameMeta !== false;
    const spurName = String(optionen.spurName || "").trim();
    const tempoMeta = optionen.schreibeTempoMeta !== false;
    const tempoMikroProViertel = Math.round(60000000 / (tempoMeta ? tempoBpm : 120));
    const ticksProMs = ticksProViertel / (tempoMikroProViertel / 1000);

    const sortierteEvents = events
        .filter((e) => e && Array.isArray(e.message) && e.message.length > 0)
        .slice()
        .sort((a, b) => (Number(a.timeMs) || 0) - (Number(b.timeMs) || 0));

    if (!sortierteEvents.length) {
        return null;
    }

    const midiTrackDaten = [];

    if (schreibeSpurnameMeta && spurName) {
        const spurNameBytes = kodierAsciiMetaText(spurName, 60);
        if (spurNameBytes.length > 0) {
            midiTrackDaten.push(0x00, 0xFF, 0x03, ...kodierVarLenWert(spurNameBytes.length), ...spurNameBytes);
        }
    }

    let letzteTickZeit = 0;

    sortierteEvents.forEach((eventEintrag) => {
        const nachricht = eventEintrag.message.map((v) => Math.max(0, Math.min(255, Number(v) || 0)));
        const status = nachricht[0];

        if (status < 0x80 || status >= 0xF0) {
            return;
        }

        const statusTyp = status & 0xF0;
        const datenLaenge = (statusTyp === 0xC0 || statusTyp === 0xD0) ? 1 : 2;

        if (nachricht.length < 1 + datenLaenge) {
            return;
        }

        const tickZeit = Math.max(0, Math.round((Number(eventEintrag.timeMs) || 0) * ticksProMs));
        const deltaTicks = Math.max(0, tickZeit - letzteTickZeit);
        letzteTickZeit = tickZeit;

        midiTrackDaten.push(...kodierVarLenWert(deltaTicks));
        midiTrackDaten.push(status, nachricht[1]);
        if (datenLaenge === 2) {
            midiTrackDaten.push(nachricht[2]);
        }
    });

    midiTrackDaten.push(0x00, 0xFF, 0x2F, 0x00);
    return midiTrackDaten;
}

function erstelleMehrspurMidiDateiAusProjekt(dateiname, optionen = {}) {
    const ticksProViertel = leseMidiExportPpq(optionen.ticksProViertel ?? midiExportOptionen.ticksProViertel);
    const tempoBpm = leseMidiExportTempoBpm(optionen.tempoBpm ?? midiExportOptionen.tempoBpm);
    const schreibeTempoMeta = optionen.schreibeTempoMeta !== false;
    const schreibeSpurnameMeta = optionen.schreibeSpurnameMeta !== false;
    const tempoMikroProViertel = Math.round(60000000 / (schreibeTempoMeta ? tempoBpm : 120));

    const spurTracks = [];
    midiSpuren.forEach((spur, index) => {
        const status = midiWiedergabeStatus[index];
        const events = status && Array.isArray(status.events) ? status.events : [];
        const trackDaten = baueMidiTrackDatenAusEvents(events, {
            ticksProViertel,
            tempoBpm,
            schreibeSpurnameMeta,
            spurName: spur && spur.name ? spur.name : ("Midi Spur " + String(index + 1))
        });

        if (trackDaten && trackDaten.length) {
            spurTracks.push(trackDaten);
        }
    });

    if (!spurTracks.length) {
        return null;
    }

    const tempoTrackDaten = [];
    if (schreibeTempoMeta) {
        const tempoBytes = [
            (tempoMikroProViertel >> 16) & 0xFF,
            (tempoMikroProViertel >> 8) & 0xFF,
            tempoMikroProViertel & 0xFF
        ];
        tempoTrackDaten.push(0x00, 0xFF, 0x51, 0x03, ...tempoBytes);
    }
    tempoTrackDaten.push(0x00, 0xFF, 0x2F, 0x00);

    const trackAnzahl = 1 + spurTracks.length;
    const bytes = [
        0x4D, 0x54, 0x68, 0x64,
        0x00, 0x00, 0x00, 0x06,
        0x00, 0x01,
        (trackAnzahl >> 8) & 0xFF, trackAnzahl & 0xFF,
        (ticksProViertel >> 8) & 0xFF, ticksProViertel & 0xFF
    ];

    const fuegeTrackHinzu = (trackDaten) => {
        const laenge = trackDaten.length;
        bytes.push(
            0x4D, 0x54, 0x72, 0x6B,
            (laenge >> 24) & 0xFF,
            (laenge >> 16) & 0xFF,
            (laenge >> 8) & 0xFF,
            laenge & 0xFF,
            ...trackDaten
        );
    };

    fuegeTrackHinzu(tempoTrackDaten);
    spurTracks.forEach((trackDaten) => fuegeTrackHinzu(trackDaten));

    const name = (dateiname && String(dateiname).trim()) || "midimixer-projekt.mid";
    return new File([new Uint8Array(bytes)], name, { type: "audio/midi" });
}

async function speichernMidiProjektAlsDatei() {
    const datei = erstelleMehrspurMidiDateiAusProjekt("midimixer-projekt.mid", {
        ticksProViertel: midiExportOptionen.ticksProViertel,
        tempoBpm: midiExportOptionen.tempoBpm,
        schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta,
        schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta
    });

    if (!datei) {
        aktualisiereStatus(midiMehrspurSpeichernStatusId, "Kein MIDI-Event fuer Mehrspur-Export");
        return;
    }

    await speichereDatei(datei, midiMehrspurSpeichernStatusId, midiMehrspurSpeichernStatusId);
}

async function speichernAlleMidiSpurenAlsDateien() {
    const dateien = midiSpuren
        .map((_spur, index) => holeMidiDateiZumSpeichern(index, true))
        .filter(Boolean);
    if (dateien.length === 0) {
        aktualisiereStatus(midiMehrspurSpeichernStatusId, "Keine MIDI-Spuren mit Events zum Speichern");
        return;
    }

    if (typeof window.showDirectoryPicker === "function") {
        let ordner;
        try {
            ordner = await window.showDirectoryPicker({ mode: "readwrite" });
        } catch (_error) {
            aktualisiereStatus(midiMehrspurSpeichernStatusId, "Speichern abgebrochen");
            return;
        }

        let gespeichert = 0;
        for (const datei of dateien) {
            try {
                const handle = await ordner.getFileHandle(datei.name, { create: true });
                const writable = await handle.createWritable();
                await writable.write(datei);
                await writable.close();
                gespeichert += 1;
            } catch (_error) {
                console.error("MIDI-Datei konnte nicht gespeichert werden:", datei.name);
            }
        }
        aktualisiereStatus(
            midiMehrspurSpeichernStatusId,
            gespeichert + " von " + dateien.length + " MIDI-Dateien gespeichert"
        );
        return;
    }

    for (const datei of dateien) {
        await speichereDatei(datei, midiMehrspurSpeichernStatusId, midiMehrspurSpeichernStatusId);
    }
}

function holeMidiDateiZumSpeichern(index, mitSpurnummer = false) {
    const spur = midiSpuren[index];
    if (!spur) {
        return null;
    }

    const status = midiWiedergabeStatus[index];
    if (!status || !Array.isArray(status.events) || !status.events.length) {
        return null;
    }

    const dateiname = (spur.midiDatei && spur.midiDatei.name)
        ? spur.midiDatei.name
        : "aufnahme-spur" + String(index + 1) + ".mid";

    const exportDateiname = mitSpurnummer
        ? "spur-" + String(index + 1) + "-" + dateiname
        : dateiname;

    return erstelleMidiDateiAusEvents(status.events, exportDateiname, {
        ticksProViertel: midiExportOptionen.ticksProViertel,
        tempoBpm: midiExportOptionen.tempoBpm,
        schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta,
        schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta,
        spurName: spur.name || ("Midi Spur " + String(index + 1))
    });
}

async function ladeMidiSpurMitPicker(index) {
    if (typeof window.showOpenFilePicker === "function") {
        let handles;
        try {
            handles = await window.showOpenFilePicker({
                multiple: false,
                types: [{ description: "MIDI-Datei", accept: { "audio/midi": [".mid", ".midi"], "audio/x-midi": [".mid", ".midi"] } }]
            });
        } catch (error) {
            if (!error || error.name !== "AbortError") {
                oeffneDateiauswahl(midiInputIds[index]);
            }
            return;
        }
        if (!handles || !handles.length) return;
        const datei = await handles[0].getFile();
        await ladeMidiDateiDirekt(index, datei);
    } else {
        oeffneDateiauswahl(midiInputIds[index]);
    }
}

function ladenspur1() {
    console.log("Laden Spur 1");
    void ladeMidiSpurMitPicker(0);
}
async function speichernmidispur1() {
    console.log("Speichern Spur 1");
    await speichereDatei(holeMidiDateiZumSpeichern(0, true), midiAnzeigeIds[0], midiStatusIds[0]);
}
function ladenspur2() { console.log("Laden Spur 2"); void ladeMidiSpurMitPicker(1); }
async function speichernmidispur2() {
    console.log("Speichern Spur 2");
    await speichereDatei(holeMidiDateiZumSpeichern(1, true), midiAnzeigeIds[1], midiStatusIds[1]);
}
function ladenspur3() { console.log("Laden Spur 3"); void ladeMidiSpurMitPicker(2); }
async function speichernmidispur3() {
    console.log("Speichern Spur 3");
    await speichereDatei(holeMidiDateiZumSpeichern(2, true), midiAnzeigeIds[2], midiStatusIds[2]);
}
function ladenspur4() { console.log("Laden Spur 4"); void ladeMidiSpurMitPicker(3); }
async function speichernmidispur4() {
    console.log("Speichern Spur 4");
    await speichereDatei(holeMidiDateiZumSpeichern(3, true), midiAnzeigeIds[3], midiStatusIds[3]);
}
/////////////////laden und Speichern der Audio Dateien////////////////////////////////////////
function ladenaudiospur1() {
    console.log("Laden Audio Spur 1");
    oeffneDateiauswahl(audioInputIds[0]);
}

async function speichernaudiospur1() {
    console.log("Speichern Audio Spur 1");
    await speichereDatei(audioSpuren[0].audioDatei, audioAnzeigeIds[0], audioStatusIds[0]);
}
function ladenaudiospur2() {
    console.log("Laden Audio Spur 2");
    oeffneDateiauswahl(audioInputIds[1]);
}
async function speichernaudiospur2() {
    console.log("Speichern Audio Spur 2");
    await speichereDatei(audioSpuren[1].audioDatei, audioAnzeigeIds[1], audioStatusIds[1]);
}

function leseProjektSpurDateiname(datei) {
    return datei && datei.name ? String(datei.name) : null;
}

function holeAktiveAudioBearbeitung(index) {
    const bearbeitung = audioBearbeitungen[index];
    return bearbeitung && bearbeitung.ergebnis === audioSpuren[index].audioDatei
        ? bearbeitung
        : null;
}

function leseProjektReglerWert(spurIndex, reglerName) {
    const container = document.getElementById(spurContainerIds[spurIndex]);
    const regler = container
        ? container.querySelector('input[type="range"][name*="' + reglerName + '"]')
        : null;
    if (!regler) {
        return 50;
    }

    const wert = Number(regler.value);
    return Number.isFinite(wert) ? wert : 50;
}

function wendeProjektMixerEinstellungenAn(spurIndex, spurConfig) {
    const container = document.getElementById(spurContainerIds[spurIndex]);
    if (!container) {
        return;
    }

    [
        ["lautstaerke", "volumenregler"],
        ["panorama", "panoramaregler"]
    ].forEach(([eigenschaft, reglerName]) => {
        if (!Object.prototype.hasOwnProperty.call(spurConfig, eigenschaft)) {
            return;
        }

        const regler = container.querySelector('input[type="range"][name*="' + reglerName + '"]');
        const wert = Number(spurConfig[eigenschaft]);
        if (!regler || !Number.isFinite(wert)) {
            return;
        }

        const minimum = Number(regler.min);
        const maximum = Number(regler.max);
        regler.value = String(Math.max(
            Number.isFinite(minimum) ? minimum : 0,
            Math.min(Number.isFinite(maximum) ? maximum : 100, wert)
        ));
        regler.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

function wendeProjektSequenzerOptionenAn(optionen) {
    if (!optionen || typeof optionen !== "object") {
        return;
    }

    if (Object.prototype.hasOwnProperty.call(optionen, "zeitrasterUnterteilungenProSchlag")) {
        zeitrasterUnterteilungenProSchlag = leseRasterUnterteilungen(optionen.zeitrasterUnterteilungenProSchlag);
        const rasterSelect = document.getElementById(zeitrasterUnterteilungSelectId);
        if (rasterSelect) {
            rasterSelect.value = String(zeitrasterUnterteilungenProSchlag);
        }
    }

    if (Object.prototype.hasOwnProperty.call(optionen, "snapToGridAktiv")) {
        snapToGridAktiv = Boolean(optionen.snapToGridAktiv);
        const snapToggle = document.getElementById(snapToGridToggleId);
        if (snapToggle) {
            snapToggle.checked = snapToGridAktiv;
        }
    }

    if (Object.prototype.hasOwnProperty.call(optionen, "midiExport")) {
        const midiExport = optionen.midiExport;
        if (midiExport && typeof midiExport === "object") {
            midiExportOptionen.ticksProViertel = leseMidiExportPpq(midiExport.ticksProViertel);
            midiExportOptionen.tempoBpm = leseMidiExportTempoBpm(midiExport.tempoBpm);
            midiExportOptionen.schreibeTempoMeta = midiExport.schreibeTempoMeta !== false;
            midiExportOptionen.schreibeSpurnameMeta = midiExport.schreibeSpurnameMeta !== false;

            const ppqSelect = document.getElementById(midiExportPpqSelectId);
            const tempoInput = document.getElementById(midiExportTempoBpmInputId);
            const tempoMetaToggle = document.getElementById(midiExportTempoMetaToggleId);
            const trackNameToggle = document.getElementById(midiExportTrackNameMetaToggleId);

            if (ppqSelect) {
                ppqSelect.value = String(midiExportOptionen.ticksProViertel);
            }
            if (tempoInput) {
                tempoInput.value = String(midiExportOptionen.tempoBpm);
            }
            if (tempoMetaToggle) {
                tempoMetaToggle.checked = Boolean(midiExportOptionen.schreibeTempoMeta);
            }
            if (trackNameToggle) {
                trackNameToggle.checked = Boolean(midiExportOptionen.schreibeSpurnameMeta);
            }
        }
    }

    if (Object.prototype.hasOwnProperty.call(optionen, "metronomTempo")) {
        const tempo = leseMidiExportTempoBpm(optionen.metronomTempo);
        metronomTempo = tempo;
        const tempoRegler = document.getElementById("metronomeTempoRegler");
        if (tempoRegler) {
            tempoRegler.value = String(tempo);
            tempoRegler.dispatchEvent(new Event("input", { bubbles: true }));
        }
    }

    if (Object.prototype.hasOwnProperty.call(optionen, "metronomVorzaehlerPiepser")) {
        const wert = Math.max(1, Math.min(16, Math.round(Number(optionen.metronomVorzaehlerPiepser) || 4)));
        metronomVorzaehlerPiepser = wert;
        const vorzaehlerSelect = document.getElementById(metronomVorzaehlerSelectId);
        if (vorzaehlerSelect) {
            vorzaehlerSelect.value = String(wert);
        }
    }
// -------------------------- globale Wiederholung ----------------------------//
    if (optionen.wiederholung && typeof optionen.wiederholung === "object") {
        const wiederholung = optionen.wiederholung;
        const aktivBox = document.getElementById("globaleWiederholungAktiv");
        const startRegler = document.getElementById("globaleWiederholungStart");
        const endeRegler = document.getElementById("globaleWiederholungEnde");
        if (aktivBox && startRegler && endeRegler) {
            const maxSchritt = fensterGesamtTakteMax * holeWiederholungSchritteProTakt();
            startRegler.max = String(maxSchritt);
            endeRegler.max = String(maxSchritt);
            if (Object.prototype.hasOwnProperty.call(wiederholung, "aktiv")) {
                aktivBox.checked = Boolean(wiederholung.aktiv);
            }
            if (Object.prototype.hasOwnProperty.call(wiederholung, "startSchritt")) {
                const start = Number(wiederholung.startSchritt);
                if (Number.isFinite(start)) {
                    startRegler.value = String(Math.max(0, Math.round(start)));
                }
            }
            if (Object.prototype.hasOwnProperty.call(wiederholung, "endeSchritt")) {
                const ende = Number(wiederholung.endeSchritt);
                if (Number.isFinite(ende)) {
                    endeRegler.value = String(Math.max(0, Math.round(ende)));
                }
            }
            startRegler.dispatchEvent(new Event("input", { bubbles: true }));
            endeRegler.dispatchEvent(new Event("input", { bubbles: true }));
            aktivBox.dispatchEvent(new Event("change", { bubbles: true }));
        }
    }
}

function wendeProjektSpurEinstellungenAn(config) {
    if (!config || typeof config !== "object") {
        return;
    }

    soloSpur = null;
    const midiSpurenConfig = Array.isArray(config.midiSpuren) ? config.midiSpuren : [];
    midiSpuren.forEach((spur, index) => {
        const spurConfig = midiSpurenConfig[index];
        if (!spurConfig || typeof spurConfig !== "object") {
            return;
        }

        if (typeof spurConfig.name === "string" && spurConfig.name.trim()) {
            spur.name = spurConfig.name.trim();
        }

        if (Object.prototype.hasOwnProperty.call(spurConfig, "stumm")) {
            midiSpurStumm[index] = Boolean(spurConfig.stumm);
        }

        wendeProjektMixerEinstellungenAn(index, spurConfig);

        const kanalSelect = document.getElementById(midiKanalSelectIds[index]);
        if (kanalSelect && Object.prototype.hasOwnProperty.call(spurConfig, "kanal")) {
            kanalSelect.value = String(spurConfig.kanal);
            kanalSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }

        const bankSelect = document.getElementById(midiBankMsbSelectIds[index]);
        if (bankSelect && Object.prototype.hasOwnProperty.call(spurConfig, "bankMsb")) {
            bankSelect.value = String(spurConfig.bankMsb);
            bankSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }

        const programmSelect = document.getElementById(midiProgrammSelectIds[index]);
        if (programmSelect && Object.prototype.hasOwnProperty.call(spurConfig, "programm")) {
            programmSelect.value = String(spurConfig.programm);
            programmSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }

        const synthVolume = Number(spurConfig.synthVolume);
        if (Number.isFinite(synthVolume)) {
            internerSynthSpurVolumes[index] = Math.max(0, Math.min(100, Math.round(synthVolume)));
            const volumeRegler = document.getElementById(internerSynthSpurVolumeIds[index]);
            if (volumeRegler) {
                volumeRegler.value = String(internerSynthSpurVolumes[index]);
                volumeRegler.dispatchEvent(new Event("input", { bubbles: true }));
            }
        }

        const synthOktave = Number(spurConfig.synthOktave);
        if (Number.isFinite(synthOktave)) {
            internerSynthSpurOktaven[index] = Math.max(-2, Math.min(2, Math.round(synthOktave)));
            const oktaveSelect = document.getElementById(internerSynthSpurOktaveIds[index]);
            if (oktaveSelect) {
                oktaveSelect.value = String(internerSynthSpurOktaven[index]);
                oktaveSelect.dispatchEvent(new Event("change", { bubbles: true }));
            }
        }

        if (typeof spurConfig.synthWellenform === "string" && spurConfig.synthWellenform.trim()) {
            const gespeicherteWellenform = normalisiereInterneSynthWellenform(spurConfig.synthWellenform.trim());
            internerSynthSpurWellenformen[index] = gespeicherteWellenform;
            const wellenformSelect = document.getElementById(internerSynthSpurWellenformIds[index]);
            if (wellenformSelect) {
                wellenformSelect.value = internerSynthSpurWellenformen[index];
                wellenformSelect.dispatchEvent(new Event("change", { bubbles: true }));
            }
        }

        if (spurConfig.synthHuellkurve && typeof spurConfig.synthHuellkurve === "object") {
            setzeInterneSynthSpurHuellkurve(index, spurConfig.synthHuellkurve);
        }
    });

    const audioSpurenConfig = Array.isArray(config.audioSpuren) ? config.audioSpuren : [];
    audioSpuren.forEach((spur, index) => {
        const spurConfig = audioSpurenConfig[index];
        if (!spurConfig || typeof spurConfig !== "object") {
            return;
        }

        if (typeof spurConfig.name === "string" && spurConfig.name.trim()) {
            spur.name = spurConfig.name.trim();
        }

        if (Object.prototype.hasOwnProperty.call(spurConfig, "stumm")) {
            audioSpurStumm[index] = Boolean(spurConfig.stumm);
        }

        wendeProjektMixerEinstellungenAn(midiSpuren.length + index, spurConfig);
    });

    initialisiereSpurMuteButtons();
}

function erstelleProjektManifest(midiDateien, audioDateien, audioOriginalDateien) {
    const midiSpurenManifest = midiSpuren.map((spur, index) => {
        const kanalSelect = document.getElementById(midiKanalSelectIds[index]);
        const bankSelect = document.getElementById(midiBankMsbSelectIds[index]);
        const programmSelect = document.getElementById(midiProgrammSelectIds[index]);

        return {
            index,
            name: spur.name,
            dateiName: leseProjektSpurDateiname(midiDateien[index]),
            lautstaerke: leseProjektReglerWert(index, "volumenregler"),
            panorama: leseProjektReglerWert(index, "panoramaregler"),
            kanal: kanalSelect ? kanalSelect.value : "0",
            bankMsb: bankSelect ? bankSelect.value : "0",
            programm: programmSelect ? programmSelect.value : "0",
            stumm: Boolean(midiSpurStumm[index]),
            synthVolume: Number.isFinite(Number(internerSynthSpurVolumes[index]))
                ? Number(internerSynthSpurVolumes[index])
                : internerSynthStartVolume,
            synthOktave: Number(internerSynthSpurOktaven[index]) || internerSynthStartOktave,
            synthWellenform: String(internerSynthSpurWellenformen[index] || internerSynthStartWellenform),
            synthHuellkurve: { ...internerSynthSpurHuellkurven[index] }
        };
    });

    const audioSpurenManifest = audioSpuren.map((spur, index) => ({
        index,
        name: spur.name,
        dateiName: leseProjektSpurDateiname(audioDateien[index]),
        lautstaerke: leseProjektReglerWert(midiSpuren.length + index, "volumenregler"),
        panorama: leseProjektReglerWert(midiSpuren.length + index, "panoramaregler"),
        stumm: Boolean(audioSpurStumm[index]),
        bearbeitung: holeAktiveAudioBearbeitung(index) && audioOriginalDateien[index]
            ? {
                originalDateiName: audioOriginalDateien[index].name,
                params: { ...holeAktiveAudioBearbeitung(index).params }
            }
            : null
    }));

    return {
        format: projektManifestFormat,
        version: projektManifestVersion,
        gespeichertAm: new Date().toISOString(),
        optionen: {
            metronomTempo: Number(metronomTempo) || 120,
            metronomVorzaehlerPiepser: Number(metronomVorzaehlerPiepser) || 4,
            zeitrasterUnterteilungenProSchlag: Number(zeitrasterUnterteilungenProSchlag) || 1,
            snapToGridAktiv: Boolean(snapToGridAktiv),
            midiExport: {
                ticksProViertel: leseMidiExportPpq(midiExportOptionen.ticksProViertel),
                tempoBpm: leseMidiExportTempoBpm(midiExportOptionen.tempoBpm),
                schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta !== false,
                schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta !== false
            },
            wiederholung: {
                aktiv: Boolean(globaleWiederholungAktiv),
                startSchritt: globaleWiederholungStartSchritt,
                endeSchritt: globaleWiederholungEndeSchritt
            }
        },
        midiSpuren: midiSpurenManifest,
        audioSpuren: audioSpurenManifest
    };
}

function erstelleProjektManifestDatei(midiDateien, audioDateien, audioOriginalDateien) {
    const manifest = erstelleProjektManifest(midiDateien, audioDateien, audioOriginalDateien);
    const text = JSON.stringify(manifest, null, 2);
    return new File([text], projektManifestDateiName, { type: "application/json" });
}

function parseProjektManifest(text) {
    const daten = JSON.parse(String(text || "{}"));
    if (!daten || typeof daten !== "object") {
        throw new Error("Projektdatei ist ungueltig");
    }
    if (daten.format !== projektManifestFormat) {
        throw new Error("Unbekanntes Projektformat");
    }
    if (!Number.isInteger(daten.version) || daten.version < 1 || daten.version > projektManifestVersion) {
        throw new Error("Nicht unterstuetzte Projektversion");
    }
    return daten;
}

async function ladeProjektManifestAusOrdner(ordner) {
    try {
        const handle = await ordner.getFileHandle(projektManifestDateiName);
        const datei = await handle.getFile();
        const text = await datei.text();
        return parseProjektManifest(text);
    } catch (_error) {
        return null;
    }
}

function mappeDateienNachKleinname(dateien) {
    const map = new Map();
    dateien.forEach((datei) => {
        if (datei && datei.name) {
            map.set(String(datei.name).toLowerCase(), datei);
        }
    });
    return map;
}

function ermittleMidiSpurIndex(datei, parsed) {
    const hinweise = [
        datei && datei.name ? datei.name : "",
        ...(parsed && Array.isArray(parsed.trackNames) ? parsed.trackNames : [])
    ];
    const spurMuster = /(?:^|[^a-z0-9])(?:midi[\s_-]*)?(?:spur|track)[\s_-]*([1-4])(?:$|[^0-9])/i;

    for (const hinweis of hinweise) {
        const treffer = String(hinweis).match(spurMuster);
        if (treffer) {
            return Number(treffer[1]) - 1;
        }
    }

    return -1;
}

async function ladeMidiDateienAufSpuren(midiDateien) {
    const eintraege = await Promise.all(midiDateien.map(async (datei) => {
        try {
            return { datei, parsed: await parseMidiDatei(datei), fehler: null };
        } catch (fehler) {
            return { datei, parsed: null, fehler };
        }
    }));
    const spuren = Array(midiSpuren.length).fill(null);
    const nichtZugeordnete = [];

    eintraege.forEach((eintrag) => {
        const index = ermittleMidiSpurIndex(eintrag.datei, eintrag.parsed);
        if (index >= 0 && !spuren[index]) {
            spuren[index] = eintrag;
        } else {
            nichtZugeordnete.push(eintrag);
        }
    });

    nichtZugeordnete.forEach((eintrag) => {
        const freieSpur = spuren.indexOf(null);
        if (freieSpur >= 0) {
            spuren[freieSpur] = eintrag;
        }
    });

    let geladen = 0;
    for (let index = 0; index < spuren.length; index += 1) {
        const eintrag = spuren[index];
        if (!eintrag) {
            continue;
        }
        await ladeMidiDateiDirekt(index, eintrag.datei, eintrag.parsed, eintrag.fehler);
        geladen += 1;
    }

    return geladen;
}

function istMidiDatei(datei) {
    return Boolean(datei && /\.(mid|midi)$/i.test(datei.name || ""));
}

async function verarbeiteMidiSpurenAusDateien(dateien) {
    const statusId = midiMehrspurSpeichernStatusId;
    const midiDateien = Array.from(dateien || []).filter(istMidiDatei);
    if (midiDateien.length === 0) {
        aktualisiereStatus(statusId, "Keine MIDI-Dateien gefunden");
        return;
    }

    const geladen = await ladeMidiDateienAufSpuren(midiDateien);
    planeProjektAutosaveSnapshot();
    aktualisiereStatus(statusId, geladen + " MIDI-Datei(en) auf Spuren geladen");
}

async function ladeMidiSpurenAusDateiauswahl(event) {
    const input = event && event.target;
    try {
        await verarbeiteMidiSpurenAusDateien(input && input.files ? input.files : []);
    } catch (_error) {
        aktualisiereStatus(midiMehrspurSpeichernStatusId, "MIDI-Dateien konnten nicht geladen werden");
    } finally {
        if (input) {
            input.value = "";
        }
    }
}

function ladenMidiSpurenAusDateien() {
    const input = document.getElementById("midi-mehrspur-datei-input");
    if (!input) {
        aktualisiereStatus(midiMehrspurSpeichernStatusId, "Dateiauswahl nicht verfuegbar");
        return;
    }
    input.click();
}

async function ladeProjektMitManifest(manifest, midiDateien, audioDateien) {
    const midiDateiMap = mappeDateienNachKleinname(midiDateien);
    const audioDateiMap = mappeDateienNachKleinname(audioDateien);
    let geladen = 0;

    const midiSpurenConfig = Array.isArray(manifest.midiSpuren) ? manifest.midiSpuren : [];
    for (let i = 0; i < midiSpuren.length; i += 1) {
        const spurConfig = midiSpurenConfig[i];
        const dateiName = spurConfig && typeof spurConfig.dateiName === "string"
            ? spurConfig.dateiName.trim().toLowerCase()
            : "";
        const datei = dateiName ? midiDateiMap.get(dateiName) : null;
        if (!datei) {
            continue;
        }

        await ladeMidiDateiDirekt(i, datei);
        geladen += 1;
    }

    const audioSpurenConfig = Array.isArray(manifest.audioSpuren) ? manifest.audioSpuren : [];
    for (let i = 0; i < audioSpuren.length; i += 1) {
        const spurConfig = audioSpurenConfig[i];
        const dateiName = spurConfig && typeof spurConfig.dateiName === "string"
            ? spurConfig.dateiName.trim().toLowerCase()
            : "";
        const datei = dateiName ? audioDateiMap.get(dateiName) : null;
        if (!datei) {
            continue;
        }

        ladeAudioDateiDirekt(i, datei);
        const bearbeitung = spurConfig && spurConfig.bearbeitung;
        const originalName = bearbeitung && typeof bearbeitung.originalDateiName === "string"
            ? bearbeitung.originalDateiName.trim().toLowerCase()
            : "";
        const originalDatei = originalName ? audioDateiMap.get(originalName) : null;
        const params = bearbeitung && bearbeitung.params;
        if (originalDatei && params && typeof params === "object"
            && Number.isFinite(Number(params.versatzBeats))
            && Number.isFinite(Number(params.trimStartMs))
            && Number.isFinite(Number(params.trimEndeMs))
            && Number.isFinite(Number(params.wiederholungen))) {
            audioBearbeitungen[i] = {
                originalDatei,
                ergebnis: datei,
                params: {
                    versatzBeats: Math.max(0, Number(params.versatzBeats)),
                    trimStartMs: Math.max(0, Number(params.trimStartMs)),
                    trimEndeMs: Math.max(0, Number(params.trimEndeMs)),
                    wiederholungen: Math.max(1, Math.min(64, Math.round(Number(params.wiederholungen))))
                }
            };
        }
        geladen += 1;
    }

    wendeProjektSequenzerOptionenAn(manifest.optionen);
    wendeProjektSpurEinstellungenAn({
        midiSpuren: midiSpurenConfig,
        audioSpuren: audioSpurenConfig
    });
    await aktualisiereZeitrasterAlleSpuren();

    return geladen;
}

////////////////////////////Projekt speichern ////////////////////////////////////////
async function waehleProjektordnerZumSpeichern() {
    const statusEl = document.getElementById("alle-spuren-status");
    const androidBridgeAktiv = window.MidiMixerAndroid
        && typeof window.MidiMixerAndroid.chooseDirectory === "function";
    if (androidBridgeAktiv) {
        if (!androidProjektOrdnerUri) {
            try {
                androidProjektOrdnerUri = await waehleAndroidProjektordner();
            } catch (error) {
                if (statusEl) aktualisiereStatus("alle-spuren-status", error.message);
                return null;
            }
        }
        starteProjektAutosave();
        return { androidBridgeAktiv: true, ordner: null };
    }

    if (typeof window.showDirectoryPicker === "function") {
        let ordner = projektOrdnerHandle;
        if (!ordner) {
            try {
                ordner = await window.showDirectoryPicker({ mode: "readwrite" });
                projektOrdnerHandle = ordner;
            } catch (_error) {
                if (statusEl) aktualisiereStatus("alle-spuren-status", "Abgebrochen");
                return null;
            }
        }
        starteProjektAutosave();
        return { androidBridgeAktiv: false, ordner: ordner };
    }

    if (statusEl) aktualisiereStatus("alle-spuren-status", "Ordnerwahl nicht verfügbar");
    return null;
}

async function speichernAlleProjektdateien() {
    const statusEl = document.getElementById("alle-spuren-status");
    const speicherziel = await waehleProjektordnerZumSpeichern();
    if (!speicherziel) {
        return false;
    }

    const androidBridgeAktiv = speicherziel.androidBridgeAktiv;
    const ordner = speicherziel.ordner;

    const midiDateien = midiSpuren.map((_spur, i) => holeMidiDateiZumSpeichern(i, true));
    const audioDateien = audioSpuren.map((spur, index) => {
        const datei = spur.audioDatei;
        if (!datei) {
            return null;
        }

        const endung = (datei.name.match(/\.[^.]+$/) || [""])[0];
        const projektDateiname = "midimixer-projekt-audio-spur-" + (index + 1) + endung;
        return new File(
            [datei],
            projektDateiname,
            { type: datei.type, lastModified: datei.lastModified }
        );
    });
    const verwendeteDateinamen = new Set(
        [...midiDateien, ...audioDateien]
            .filter(Boolean)
            .map((datei) => datei.name.toLowerCase())
    );
    const audioOriginalDateien = audioSpuren.map((spur, index) => {
        const bearbeitung = holeAktiveAudioBearbeitung(index);
        if (!bearbeitung) {
            return null;
        }

        const dateiEndung = (bearbeitung.originalDatei.name.match(/\.[^.]+$/) || [""])[0];
        const basisname = "midimixer-audio-original-spur-" + (index + 1);
        let dateiname = basisname + dateiEndung;
        let suffix = 2;
        while (verwendeteDateinamen.has(dateiname.toLowerCase())) {
            dateiname = basisname + "-" + suffix + dateiEndung;
            suffix += 1;
        }
        verwendeteDateinamen.add(dateiname.toLowerCase());
        return new File(
            [bearbeitung.originalDatei],
            dateiname,
            { type: bearbeitung.originalDatei.type, lastModified: bearbeitung.originalDatei.lastModified }
        );
    });
    const eintraege = [
        ...midiDateien.map((datei, i) => ({ datei, statusId: midiStatusIds[i] })),
        ...audioDateien.map((datei, i) => ({ datei, statusId: audioStatusIds[i] })),
        ...audioOriginalDateien.map((datei) => ({ datei, statusId: null })),
    ].filter((e) => e.datei !== null);

    const midiKompatibilitaetsDatei = erstelleMehrspurMidiDateiAusProjekt("midimixer-projekt.mid", {
        ticksProViertel: midiExportOptionen.ticksProViertel,
        tempoBpm: midiExportOptionen.tempoBpm,
        schreibeTempoMeta: midiExportOptionen.schreibeTempoMeta,
        schreibeSpurnameMeta: midiExportOptionen.schreibeSpurnameMeta
    });
    if (midiKompatibilitaetsDatei) {
        eintraege.push({ datei: midiKompatibilitaetsDatei, statusId: null });
    }

    const manifestDatei = erstelleProjektManifestDatei(midiDateien, audioDateien, audioOriginalDateien);
    eintraege.push({ datei: manifestDatei, statusId: null });

    let gespeichert = 0;
    for (const eintrag of eintraege) {
        try {
            if (androidBridgeAktiv) {
                await schreibeAndroidDateiInOrdner(androidProjektOrdnerUri, eintrag.datei);
            } else {
                const fileHandle = await ordner.getFileHandle(eintrag.datei.name, { create: true });
                const writable = await fileHandle.createWritable();
                await writable.write(eintrag.datei);
                await writable.close();
            }
            gespeichert++;
            if (eintrag.statusId) {
                aktualisiereStatus(eintrag.statusId, "Projektdatei gespeichert");
            }
        } catch (error) {
            console.error("Projektdatei konnte nicht gespeichert werden:", eintrag.datei.name, error);
            if (eintrag.statusId) {
                const fehlertext = error && (error.message || error.name)
                    ? (error.name ? error.name + ": " : "") + (error.message || "")
                    : String(error);
                aktualisiereStatus(eintrag.statusId, "Fehler: " + fehlertext);
            }
        }
    }

    planeProjektAutosaveSnapshot();

    if (statusEl) aktualisiereStatus("alle-spuren-status", gespeichert + " / " + eintraege.length + " gespeichert");
    return gespeichert === eintraege.length;
}

async function projektSchliessen() {
    if (!await waehleProjektordnerZumSpeichern()) {
        return;
    }

    const audioFinalisierungen = audioAufnahmeStatus
        .filter((aufnahme) => aufnahme.istAufnahmeLauf && aufnahme.finalisierungPromise)
        .map((aufnahme) => aufnahme.finalisierungPromise);
    stoppeAlleSpuren(true);

    if (audioFinalisierungen.length > 0) {
        const ergebnisse = await Promise.all(audioFinalisierungen);
        if (ergebnisse.some((ergebnis) => !ergebnis)) {
            aktualisiereStatus("alle-spuren-status", "Projekt nicht geschlossen: Audioaufnahme konnte nicht gespeichert werden");
            return;
        }
    }

    if (!await speichernAlleProjektdateien()) {
        aktualisiereStatus("alle-spuren-status", "Projekt nicht geschlossen: Speichern fehlgeschlagen");
        return;
    }

    if (projektAutosaveTimerId) {
        clearInterval(projektAutosaveTimerId);
        projektAutosaveTimerId = null;
    }
    if (projektAutosaveDebounceTimerId) {
        clearTimeout(projektAutosaveDebounceTimerId);
        projektAutosaveDebounceTimerId = null;
    }
    projektOrdnerHandle = null;
    androidProjektOrdnerUri = null;

    midiSpuren.forEach((_spur, index) => loeschenMidiSpur(index));
    audioSpuren.forEach((_spur, index) => {
        loeschenAudioSpur(index);
        audioBearbeitungen[index] = null;
    });
    soloSpur = null;
    initialisiereSpurMuteButtons();
    aktualisiereStatus("alle-spuren-status", "Projekt geschlossen");
}

let globaleWiederholungAktiv = false;
let globaleWiederholungStartSchritt = 0;
let globaleWiederholungEndeSchritt = 0;
let globaleWiederholungTimerId = null;

function holeWiederholungSchritteProSchlag() {
    return Math.max(1, leseRasterUnterteilungen(zeitrasterUnterteilungenProSchlag));
}

function holeWiederholungSchritteProTakt() {
    return Math.max(1, Number(fensterRasterSchlaegeProTakt) || 4) * holeWiederholungSchritteProSchlag();
}

// Schritt -> "Takt.Schlag.Tick" (Takt/Schlag ab 1, Tick ab 0)
function formatiereWiederholungPosition(schritt) {
    const proSchlag = holeWiederholungSchritteProSchlag();
    const proTakt = holeWiederholungSchritteProTakt();
    const takt = Math.floor(schritt / proTakt) + 1;
    const schlag = Math.floor((schritt % proTakt) / proSchlag) + 1;
    return takt + "." + schlag + "." + (schritt % proSchlag);
}

function wiederholungSchrittZuMs(schritt) {
    return schritt * (500 / holeWiederholungSchritteProSchlag());
}

function loescheGlobaleWiederholungTimer() {
    if (globaleWiederholungTimerId !== null) {
        clearTimeout(globaleWiederholungTimerId);
        globaleWiederholungTimerId = null;
    }
}

function planeGlobaleWiederholung() {
    loescheGlobaleWiederholungTimer();

    if (!globaleWiederholungAktiv || !alleSpurenSyncStatus.aktiv
        || globaleWiederholungEndeSchritt <= globaleWiederholungStartSchritt) {
        return;
    }

    const schleifeMs = wiederholungSchrittZuMs(globaleWiederholungEndeSchritt);
    const geschwindigkeit = alleSpurenSyncStatus.geschwindigkeit > 0 ? alleSpurenSyncStatus.geschwindigkeit : 1;
    const verstrichenMs = alleSpurenSyncStatus.startOffsetMs
        + (Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs) * geschwindigkeit);
    const wartenMs = Math.max(0, (schleifeMs - verstrichenMs) / geschwindigkeit);

    globaleWiederholungTimerId = window.setTimeout(async () => {
        globaleWiederholungTimerId = null;
        if (!globaleWiederholungAktiv || !alleSpurenSyncStatus.aktiv) {
            return;
        }
        stoppeAlleSpuren(true);
        setzeAlleSpurenPositionMs(wiederholungSchrittZuMs(globaleWiederholungStartSchritt));
        await starteAlleSpuren(false, true);
    }, wartenMs);
}

function setzeAlleSpurenPositionMs(positionMs) {
    midiWiedergabeStatus.forEach((status) => {
        if (status) {
            status.positionMs = positionMs;
        }
    });
    audioSpuren.forEach((_spur, index) => {
        const player = document.getElementById(audioPlayerIds[index]);
        if (player && player.src) {
            try {
                player.currentTime = positionMs / 1000;
            } catch (_error) {
                // Ohne geladene Metadaten nicht setzbar.
            }
        }
        if (audioLeerlaufStatus[index]) {
            audioLeerlaufStatus[index].positionMs = positionMs;
        }
    });
}

function aktualisiereWiederholungOverlays(sichtbar) {
    // Anteile beziehen sich auf die aktuell sichtbare 8-Takte-Seite.
    const fensterMs = holeFensterPlayheadDauerMs();
    const startAnteil = Math.max(0, Math.min(1, (wiederholungSchrittZuMs(globaleWiederholungStartSchritt) - fensterSeiteStartMs) / fensterMs));
    const endeAnteil = Math.max(0, Math.min(1, (wiederholungSchrittZuMs(globaleWiederholungEndeSchritt) - fensterSeiteStartMs) / fensterMs));
    document.querySelectorAll(".midi-fenster, .waveform-canvas").forEach((canvas) => {
        const eltern = canvas.parentElement;
        if (!eltern) {
            return;
        }

        let overlay = eltern.querySelector(":scope > .wiederholung-bereich");
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.className = "wiederholung-bereich";
            eltern.appendChild(overlay);
        }

        overlay.style.display = sichtbar ? "block" : "none";
        overlay.style.top = canvas.offsetTop + "px";
        overlay.style.height = canvas.offsetHeight + "px";
        overlay.style.left = (canvas.offsetLeft + canvas.offsetWidth * startAnteil) + "px";
        overlay.style.width = (canvas.offsetWidth * (endeAnteil - startAnteil)) + "px";
    });
}

function initialisiereGlobaleWiederholung() {
    const aktivBox = document.getElementById("globaleWiederholungAktiv");
    const startRegler = document.getElementById("globaleWiederholungStart");
    const endeRegler = document.getElementById("globaleWiederholungEnde");
    const startWert = document.getElementById("globaleWiederholungStartWert");
    const endeWert = document.getElementById("globaleWiederholungEndeWert");
    if (!aktivBox || !startRegler || !endeRegler || !startWert || !endeWert) {
        return;
    }

    const aktualisiere = (geaendert) => {
        const maxSchritt = fensterGesamtTakteMax * holeWiederholungSchritteProTakt();
        startRegler.max = String(maxSchritt);
        endeRegler.max = String(maxSchritt);

        let start = Math.max(0, Math.min(maxSchritt, Number(startRegler.value) || 0));
        let ende = Math.max(0, Math.min(maxSchritt, Number(endeRegler.value) || 0));
        if (geaendert === "start" && start >= ende) {
            ende = Math.min(maxSchritt, start + 1);
            start = Math.min(start, ende - 1);
        } else if (geaendert === "ende" && ende <= start) {
            start = Math.max(0, ende - 1);
            ende = Math.max(ende, start + 1);
        }

        startRegler.value = String(start);
        endeRegler.value = String(ende);
        globaleWiederholungAktiv = aktivBox.checked;
        globaleWiederholungStartSchritt = start;
        globaleWiederholungEndeSchritt = ende;
        startWert.value = formatiereWiederholungPosition(start);
        endeWert.value = formatiereWiederholungPosition(ende);
        aktualisiereWiederholungOverlays(aktivBox.checked);
        planeGlobaleWiederholung();
        sendeMidiFensterSnapshotAnAufnahmeFenster();
        planeProjektAutosaveSnapshot();
    };

    const overlayNeuPositionieren = () => aktualisiere();
// -------------------------- globale Wiederholung Popup----------------------------//
    // Antippen eines der schwarzen Zahlenfelder oeffnet ein Popup zum Einstellen von Start und Ende (Takt, Schlag, Tick).
    const oeffneEingabe = () => {
        if (document.querySelector(".audio-edit-overlay")) {
            return;
        }
        const proSchlag = holeWiederholungSchritteProSchlag();
        const proTakt = holeWiederholungSchritteProTakt();
        const schlaegeProTakt = Math.max(1, proTakt / proSchlag);
        const maxSchritt = Number(startRegler.max) || proTakt;
        const werte = { start: Number(startRegler.value) || 0, ende: Number(endeRegler.value) || 0 };

        const root = document.createElement("div");
        root.className = "audio-edit-overlay";
        const spalte = (ziel, name, label) => "<div class='audio-edit-spalte'><span class='audio-edit-label'>" + label + "</span>"
            + "<button type='button' data-ziel='" + ziel + "' data-teil='" + name + "' data-wert='1'>+</button>"
            + "<output class='audio-edit-wert' data-feld='" + ziel + "-" + name + "'></output>"
            + "<button type='button' data-ziel='" + ziel + "' data-teil='" + name + "' data-wert='-1'>&minus;</button></div>";
        const block = (ziel, label) => "<div class='audio-edit-zeile audio-edit-spalten'><span class='audio-edit-label'>" + label + "</span>"
            + spalte(ziel, "takt", "Takt") + spalte(ziel, "schlag", "Schlag") + spalte(ziel, "tick", "Raster") + "</div>";
        root.innerHTML = "<div class='audio-edit-popup' role='dialog' aria-label='Wiederholung'>"
            + "<h3>Wiederholung (alle Spuren)</h3>"
            + block("start", "Start") + block("ende", "Ende")
            + "<div class='audio-edit-zeile audio-edit-aktionen'>"
            + "<button type='button' data-aktion='abbrechen'>Abbrechen</button>"
            + "<button type='button' data-aktion='ok' class='audio-edit-ok'>OK</button></div></div>";
        document.body.appendChild(root);

        const felder = {};
        root.querySelectorAll("[data-feld]").forEach((el) => {
            felder[el.dataset.feld] = el;
        });
        const zeige = () => {
            ["start", "ende"].forEach((ziel) => {
                const teile = formatiereWiederholungPosition(werte[ziel]).split(".");
                felder[ziel + "-takt"].textContent = teile[0];
                felder[ziel + "-schlag"].textContent = teile[1];
                felder[ziel + "-tick"].textContent = teile[2];
            });
        };
        const schliesse = () => root.remove();
        let geaendertZiel;

        const schrittAusfuehren = (knopf) => {
            const ziel = knopf.dataset.ziel;
            geaendertZiel = ziel;
            let schritt = werte[ziel];
            const wert = Number(knopf.dataset.wert);
            const einheit = knopf.dataset.teil === "takt" ? proTakt : knopf.dataset.teil === "schlag" ? proSchlag : 1;
            if (knopf.dataset.teil === "schlag") {
                const schlagIndex = Math.floor((schritt % proTakt) / proSchlag);
                const neu = (schlagIndex + wert + schlaegeProTakt) % schlaegeProTakt;
                schritt += (neu - schlagIndex) * proSchlag;
            } else if (knopf.dataset.teil === "tick") {
                const tick = schritt % proSchlag;
                const neu = (tick + wert + proSchlag) % proSchlag;
                schritt += neu - tick;
            } else {
                schritt += wert * einheit;
            }
            werte[ziel] = Math.max(0, Math.min(maxSchritt, schritt));
            // Start bleibt immer vor Ende
            if (ziel === "start" && werte.start >= werte.ende) {
                werte.ende = Math.min(maxSchritt, werte.start + 1);
                werte.start = Math.min(werte.start, werte.ende - 1);
            } else if (ziel === "ende" && werte.ende <= werte.start) {
                werte.start = Math.max(0, werte.ende - 1);
                werte.ende = Math.max(werte.ende, werte.start + 1);
            }
            zeige();
        };

        // Gedrueckt halten: nach kurzer Pause laeuft der Wert automatisch weiter und wird dabei schneller.
        let haltTimer = null;
        const stoppeHalten = () => {
            if (haltTimer !== null) {
                clearTimeout(haltTimer);
                haltTimer = null;
            }
        };
        root.addEventListener("pointerdown", (event) => {
            const knopf = event.target.closest("button[data-ziel]");
            if (!knopf || event.button > 0) {
                return;
            }
            event.preventDefault();
            stoppeHalten();
            schrittAusfuehren(knopf);
            let anzahl = 0;
            const wiederhole = () => {
                schrittAusfuehren(knopf);
                anzahl += 1;
                haltTimer = window.setTimeout(wiederhole, anzahl > 30 ? 30 : anzahl > 12 ? 60 : 120);
            };
            haltTimer = window.setTimeout(wiederhole, 400);
        });
        ["pointerup", "pointercancel", "pointerleave"].forEach((name) => root.addEventListener(name, stoppeHalten, true));
        root.addEventListener("contextmenu", (event) => event.preventDefault());

        root.addEventListener("click", (event) => {
            if (event.target === root) {
                stoppeHalten();
                schliesse();
                return;
            }
            const knopf = event.target.closest("button");
            if (!knopf) {
                return;
            }
            if (knopf.dataset.aktion === "abbrechen") {
                stoppeHalten();
                schliesse();
                return;
            }
            if (knopf.dataset.aktion === "ok") {
                stoppeHalten();
                startRegler.value = String(werte.start);
                endeRegler.value = String(werte.ende);
                schliesse();
                aktualisiere(geaendertZiel);
            }
        });
        zeige();
    };
    [startWert, endeWert].forEach((anzeige) => {
        anzeige.style.cursor = "pointer";
        anzeige.title = "Antippen zum Einstellen";
        anzeige.addEventListener("click", oeffneEingabe);
    });
    if (typeof ResizeObserver === "function") {
        const beobachter = new ResizeObserver(overlayNeuPositionieren);
        document.querySelectorAll(".midi-fenster, .waveform-canvas").forEach((canvas) => beobachter.observe(canvas));
    }
    window.addEventListener("resize", overlayNeuPositionieren);

    const initialMax = String(fensterGesamtTakteMax * holeWiederholungSchritteProTakt());
    startRegler.max = initialMax;
    endeRegler.max = initialMax;
    endeRegler.value = String(8 * holeWiederholungSchritteProTakt());
    aktivBox.addEventListener("change", () => aktualisiere());
    startRegler.addEventListener("input", () => aktualisiere("start"));
    endeRegler.addEventListener("input", () => aktualisiere("ende"));
    const rasterSelect = document.getElementById("gridSubdivisionSelect");
    if (rasterSelect) {
        rasterSelect.addEventListener("change", () => window.setTimeout(() => aktualisiere(), 0));
    }
    aktualisiere();
}

initialisiereGlobaleWiederholung();

let alleSpurenCursorTimerId = null;
let alleSpurenCursorWorker = null;

function beendeAlleSpurenCursorTimer() {
    if (alleSpurenCursorWorker) {
        alleSpurenCursorWorker.terminate();
        alleSpurenCursorWorker = null;
    }
    if (alleSpurenCursorTimerId && alleSpurenCursorTimerId !== -1) {
        clearInterval(alleSpurenCursorTimerId);
    }
    alleSpurenCursorTimerId = null;
}

// Der Takt kommt aus einem Worker: setInterval wird gedrosselt, sobald das Hauptfenster verdeckt ist oder im Hintergrund liegt
// (z. B. waehrend im Midi-Fenster gearbeitet wird) und liefert dann nur noch ruckelige Updates.
function starteAlleSpurenCursorTimer() {
    if (alleSpurenCursorTimerId) {
        return;
    }

    const tick = () => {
        if (!alleSpurenSyncStatus.aktiv) {
            beendeAlleSpurenCursorTimer();
            return;
        }

        sendeMidiFensterSnapshotAnAufnahmeFenster(false, midiAufnahmeFensterManuellerAktivIndex);
        midiSpuren.forEach((_spur, index) => aktualisiereMidiFensterPlayhead(index));
        audioSpuren.forEach((_spur, index) => aktualisiereWaveformPlayhead(index));
    };

    try {
        const url = URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0);},40);"], { type: "text/javascript" }));
        alleSpurenCursorWorker = new Worker(url);
        URL.revokeObjectURL(url);
        alleSpurenCursorWorker.onmessage = tick;
        alleSpurenCursorTimerId = -1;
    } catch (fehler) {
        alleSpurenCursorWorker = null;
        alleSpurenCursorTimerId = setInterval(tick, 40);
    }
}
async function starteAlleSpuren(nahtlosWeiter = false, ohneVorzaehler = false) {
    const startVersion = ++alleSpurenSteuerungVersion;
    const statusEl = document.getElementById("alle-spuren-status");
    let gestartet = 0;
    const nutzeResume = Boolean(nahtlosWeiter && alleSpurenSyncStatus.resumeMoeglich);
    const nahtlosStartOffsetMs = Math.max(0, Number(alleSpurenSyncStatus.resumeStartOffsetMs) || 0);

    alleSpurenSyncStatus.aktiv = false;
    alleSpurenSyncStatus.startZeitMs = 0;
    alleSpurenSyncStatus.dauerMs = 0;
    alleSpurenSyncStatus.cursorDauerMs = 0;
    alleSpurenSyncStatus.geschwindigkeit = 1;
    alleSpurenSyncStatus.startOffsetMs = 0;

    await bereiteSynthUndMetronomVor();

    if (startVersion !== alleSpurenSteuerungVersion) {
        return;
    }

    if (metronomAktiv && !ohneVorzaehler) {
        if (statusEl) {
            aktualisiereStatus("alle-spuren-status", "Vorzahler...");
        }

        const vorzaehlerOk = await spieleVorzahlerPiepser(false, (schlag, gesamt) => {
            if (statusEl) {
                aktualisiereStatus("alle-spuren-status", "Vorzahler " + String(schlag) + "/" + String(gesamt) + "...");
            }
        });

        if (startVersion !== alleSpurenSteuerungVersion) {
            return;
        }

        if (!vorzaehlerOk) {
            if (statusEl) {
                aktualisiereStatus("alle-spuren-status", "Start abgebrochen");
            }
            return;
        }
    }

    if (nutzeResume) {
        if (statusEl) {
            aktualisiereStatus("alle-spuren-status", "Weiterlauf...");
        }
    }

    const aktiveDauernMs = [];
    const startOffsetKandidatenMs = [];
    midiWiedergabeStatus.forEach((status) => {
        if (!status) {
            return;
        }

        const playheadDauerMs = holeMidiPlayheadDauerMs(status);

        if (playheadDauerMs > 0) {
            aktiveDauernMs.push(playheadDauerMs);
        }

        if (Number.isFinite(status.positionMs) && status.positionMs >= 0) {
            startOffsetKandidatenMs.push(Math.max(0, status.positionMs));
        }
    });
    audioSpuren.forEach((_spur, index) => {
        const player = document.getElementById(audioPlayerIds[index]);
        const cursorDauerMs = holeAudioPlayheadDauerMs(index, player);

        if (cursorDauerMs > 0) {
            aktiveDauernMs.push(cursorDauerMs);
        }

        if (player && Number.isFinite(player.currentTime) && player.currentTime >= 0) {
            startOffsetKandidatenMs.push(Math.max(0, player.currentTime * 1000));
            return;
        }

        const status = audioLeerlaufStatus[index];
        if (status && Number.isFinite(status.positionMs) && status.positionMs >= 0) {
            startOffsetKandidatenMs.push(Math.max(0, status.positionMs));
        }
    });
    if (aktiveDauernMs.length > 0) {
        const tempo = Number(metronomTempo);
        const cursorDauerMs = holeFensterGesamtDauerMs();
        alleSpurenSyncStatus.aktiv = true;
        alleSpurenSyncStatus.startZeitMs = holeTransportZeitMs();
        alleSpurenSyncStatus.dauerMs = Math.max(...aktiveDauernMs);
        alleSpurenSyncStatus.cursorDauerMs = cursorDauerMs;
        alleSpurenSyncStatus.geschwindigkeit = Number.isFinite(tempo) && tempo > 0 ? (tempo / 120) : 1;
        const startOffsetMs = startOffsetKandidatenMs.length > 0 ? Math.max(...startOffsetKandidatenMs) : 0;
        alleSpurenSyncStatus.startOffsetMs = Math.max(0, Math.min(cursorDauerMs, nutzeResume ? nahtlosStartOffsetMs : startOffsetMs));
        setzeAlleSpurenPositionMs(alleSpurenSyncStatus.startOffsetMs);
        alleSpurenSyncStatus.resumeMoeglich = false;
        alleSpurenSyncStatus.resumeBeatCounter = 0;
        alleSpurenSyncStatus.resumeStartOffsetMs = 0;
        starteAlleSpurenCursorTimer();
    }

    midiSpuren.forEach((_spur, index) => {
        if (startVersion !== alleSpurenSteuerungVersion) {
            return;
        }

        const status = midiWiedergabeStatus[index];

        if (status) {
            const playheadDauerMs = holeMidiPlayheadDauerMs(status);

            if (playheadDauerMs > 0 && status.positionMs >= playheadDauerMs) {
                status.positionMs = 0;
            }

            starteMidiWiedergabe(index);

            if (status.isPlaying) {
                gestartet += 1;
            }
        }
    });

    const audioStartJobs = [];
    for (let index = 0; index < audioSpuren.length; index += 1) {
        if (startVersion !== alleSpurenSteuerungVersion) {
            return;
        }

        const player = document.getElementById(audioPlayerIds[index]);
        if (!player || !player.src) {
            starteAudioLeerlauf(index);
            if (audioLeerlaufStatus[index] && audioLeerlaufStatus[index].isPlaying) {
                gestartet += 1;
            }
            continue;
        }
        audioStartJobs.push((async () => {
            try {
                stoppeAudioLeerlauf(index);
                player.playbackRate = 1;
                if (Number.isFinite(player.duration) && player.duration > 0 && player.currentTime >= player.duration - 0.02) {
                    player.currentTime = 0;
                }
                await bereiteWiedergabeVor(audioPlayerIds[index]);
                if (alleSpurenSyncStatus.aktiv) {
                    player.currentTime = alleSpurenSyncStatus.startOffsetMs / 1000;
                }
                await player.play();
                if (startVersion !== alleSpurenSteuerungVersion) {
                    player.pause();
                    return;
                }
                starteAudioCursor(index, (Number.isFinite(player.currentTime) ? player.currentTime : 0) * 1000);
                aktualisiereStatus(audioStatusIds[index], "Spielt");
                gestartet += 1;
            } catch (_error) {
                try {
                    player.load();
                    await bereiteWiedergabeVor(audioPlayerIds[index]);
                    if (alleSpurenSyncStatus.aktiv) {
                        player.currentTime = alleSpurenSyncStatus.startOffsetMs / 1000;
                    }
                    await player.play();
                    if (startVersion !== alleSpurenSteuerungVersion) {
                        player.pause();
                        return;
                    }
                    starteAudioCursor(index, (Number.isFinite(player.currentTime) ? player.currentTime : 0) * 1000);
                    aktualisiereStatus(audioStatusIds[index], "Spielt");
                    gestartet += 1;
                } catch (_errorZwei) {
                    aktualisiereStatus(audioStatusIds[index], "Start fehlgeschlagen");
                }
            }
        })());
    }
    await Promise.all(audioStartJobs);

    if (startVersion !== alleSpurenSteuerungVersion) {
        return;
    }

    if (gestartet > 0) {
        planeGlobaleWiederholung();
    }

    if (statusEl) {
        if (gestartet > 0) {
            aktualisiereStatus("alle-spuren-status", String(gestartet) + " Spur(en) gestartet");
        } else {
            aktualisiereStatus("alle-spuren-status", "Keine abspielbaren Spuren");
        }
    }
}

function stoppeAlleSpuren(setzeZurueck = false) {
    alleSpurenSteuerungVersion += 1;
    loescheGlobaleWiederholungTimer();
    const statusEl = document.getElementById("alle-spuren-status");
    const hatteSyncCursor = alleSpurenSyncStatus.aktiv && alleSpurenSyncStatus.dauerMs > 0;
    const syncZeitMs = hatteSyncCursor
        ? Math.max(0,
            alleSpurenSyncStatus.startOffsetMs
            + (Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs) * alleSpurenSyncStatus.geschwindigkeit))
        : 0;

    if (hatteSyncCursor && !setzeZurueck) {
        const beatMs = 60000 / Math.max(1, metronomTempo);
        const resumeBeatCounter = Math.max(0, Math.floor(syncZeitMs / beatMs));
        midiWiedergabeStatus.forEach((status) => {
            if (!status) {
                return;
            }
            status.positionMs = Math.max(0, Math.min(holeFensterGesamtDauerMs(), syncZeitMs));
        });

        audioSpuren.forEach((_spur, index) => {
            if (audioLeerlaufStatus[index]) {
                audioLeerlaufStatus[index].positionMs = Math.max(0, Math.min(holeFensterGesamtDauerMs(), syncZeitMs));
            }
        });

        alleSpurenSyncStatus.resumeMoeglich = true;
        alleSpurenSyncStatus.resumeBeatCounter = resumeBeatCounter;
        alleSpurenSyncStatus.resumeStartOffsetMs = syncZeitMs;
    } else {
        alleSpurenSyncStatus.resumeMoeglich = false;
        alleSpurenSyncStatus.resumeBeatCounter = 0;
        alleSpurenSyncStatus.resumeStartOffsetMs = 0;
    }

    alleSpurenSyncStatus.aktiv = false;
    alleSpurenSyncStatus.startZeitMs = 0;
    alleSpurenSyncStatus.dauerMs = 0;
    alleSpurenSyncStatus.cursorDauerMs = 0;
    alleSpurenSyncStatus.geschwindigkeit = 1;
    alleSpurenSyncStatus.startOffsetMs = 0;
    metronomVorzaehlerAktiv = false;
    metronomNahtlosStartAktiv = false;
    stoppeMetronomDurchStopAktion();
    midiAufnahmeStartet.fill(false);
    audioAufnahmeStartet.fill(false);

    midiSpuren.forEach((_spur, index) => {
        const status = midiWiedergabeStatus[index];
        const festeMidiPosition = hatteSyncCursor && !setzeZurueck && status
            ? Math.max(0, Math.min(holeFensterGesamtDauerMs(), syncZeitMs))
            : undefined;

        stoppeMidiWiedergabe(index, setzeZurueck, festeMidiPosition);
        stoppeMidiAufnahme(index);
        aktualisiereMidiFensterPlayhead(index);
        aktualisiereStatus(midiStatusIds[index], setzeZurueck ? "Zurueck gesetzt" : "Gestoppt");
    });

    audioSpuren.forEach((_spur, index) => {
        const player = document.getElementById(audioPlayerIds[index]);
        let festeAudioPositionMs;
        if (hatteSyncCursor && !setzeZurueck) {
            festeAudioPositionMs = Math.max(0, Math.min(holeFensterGesamtDauerMs(), syncZeitMs));
        }

        if (player) {
            player.pause();
            player.playbackRate = 1;
            if (setzeZurueck) {
                springeRelativ(player, -999999);
            } else if (festeAudioPositionMs !== undefined && player.src) {
                try {
                    player.currentTime = festeAudioPositionMs / 1000;
                } catch (_error) {
                    // Ohne geladene Metadaten nicht setzbar.
                }
            }
        }
        stoppeAudioLeerlauf(index, setzeZurueck, festeAudioPositionMs);
        stoppeAudioAufnahme(index);
        aktualisiereWaveformPlayhead(index);
        aktualisiereZeitAnzeigeFuerIndex(index);
        aktualisiereStatus(audioStatusIds[index], setzeZurueck ? "Zurueck gesetzt" : "Gestoppt");
    });

    if (statusEl) {
        aktualisiereStatus("alle-spuren-status", setzeZurueck ? "Alle Spuren zurueckgesetzt" : "Alle Spuren gestoppt");
    }
}

function setzeAlleSpurenZurueck() {
    // Erst alle Positionen auf 0, damit kein Spur-Update die Seite wieder zurueckblaettert.
    setzeAlleSpurenPositionMs(0);
    setzeFensterSeiteFuerZeit(0);
    stoppeAlleSpuren(true);
    setzeFensterSeiteFuerZeit(0);
    letzterSichtbarkeitsProgress = -1;
    window.scrollTo({ left: 0, behavior: "instant" });
    midiSpuren.forEach((_spur, index) => aktualisiereMidiFensterPlayhead(index));
    audioSpuren.forEach((_spur, index) => aktualisiereWaveformPlayhead(index));
    sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
}

function holeAlleSpurenAktuellePositionMs() {
    if (alleSpurenSyncStatus.aktiv) {
        const verstrichenMs = Math.max(0, holeTransportZeitMs() - alleSpurenSyncStatus.startZeitMs);
        return Math.max(0, alleSpurenSyncStatus.startOffsetMs + (verstrichenMs * alleSpurenSyncStatus.geschwindigkeit));
    }

    const kandidaten = midiWiedergabeStatus
        .filter((status) => Boolean(status))
        .map((status) => Math.max(0, Number(status.positionMs) || 0))
        .concat(audioLeerlaufStatus
            .filter((status) => Boolean(status))
            .map((status) => Math.max(0, Number(status.positionMs) || 0)));

    return kandidaten.length > 0 ? Math.max(...kandidaten) : 0;
}

async function zurueckSpringenAlleSpuren() {
    const deltaMs = holeVorwaertsSprungSekunden() * 1000;
    const laeuft = alleSpurenSyncStatus.aktiv;
    const zielMs = Math.max(0, holeAlleSpurenAktuellePositionMs() - deltaMs);

    if (laeuft) {
        stoppeAlleSpuren(false);
    }

    setzeAlleSpurenPositionMs(zielMs);
    setzeFensterSeiteFuerZeit(zielMs);

    if (laeuft) {
        await starteAlleSpuren(false, true);
    } else {
        letzterSichtbarkeitsProgress = -1;
        midiSpuren.forEach((_spur, index) => aktualisiereMidiFensterPlayhead(index));
        audioSpuren.forEach((_spur, index) => aktualisiereWaveformPlayhead(index));
        sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
    }

    aktualisiereStatus("alle-spuren-status", "Alle Spuren 2 Takte zurueck");
}

async function vorwartsAlleSpuren() {
    const deltaMs = holeVorwaertsSprungSekunden() * 1000;
    const laeuft = alleSpurenSyncStatus.aktiv;
    const gesamtMs = holeFensterGesamtDauerMs();
    const zielMs = Math.max(0, Math.min(gesamtMs - 1, holeAlleSpurenAktuellePositionMs() + deltaMs));

    if (laeuft) {
        stoppeAlleSpuren(false);
    }

    setzeAlleSpurenPositionMs(zielMs);

    if (laeuft) {
        await starteAlleSpuren(false, true);
    } else {
        midiSpuren.forEach((_spur, index) => aktualisiereMidiFensterPlayhead(index));
        audioSpuren.forEach((_spur, index) => aktualisiereWaveformPlayhead(index));
        sendeMidiFensterSnapshotAnAufnahmeFenster(true, midiAufnahmeFensterManuellerAktivIndex);
    }

    aktualisiereStatus("alle-spuren-status", "Alle Spuren 2 Takte vorwaerts");
}
async function starteAlleSpurenUeberButton() {
    if (metronomVorzaehlerAktiv || istIrgendeineSpurAktiv()) {
        return;
    }

    await starteAlleSpuren(false);
}

async function toggleAlleSpurenStartStop() {
    if (metronomVorzaehlerAktiv) {
        metronomVorzaehlerAktiv = false;
        aktualisiereStatus("alle-spuren-status", "Vorzahler gestoppt");
        return;
    }

    if (istIrgendeineSpurAktiv()) {
        stoppeAlleSpuren(false);
        return;
    }

    await starteAlleSpuren(false);
}

function istIrgendeineSpurAktiv() {
    const laeuftMidi = midiWiedergabeStatus.some((status, index) => {
        const spielt = Boolean(status && status.isPlaying);
        const nimmtAuf = Boolean(midiSpuren[index] && midiSpuren[index].istAufnahme);
        return spielt || nimmtAuf;
    });
    const laeuftAudio = audioPlayerIds.some((playerId) => {
        const player = document.getElementById(playerId);
        return !!player && !player.paused;
    }) || audioSpuren.some((spur) => Boolean(spur && spur.istAufnahme))
        || audioLeerlaufStatus.some((status) => Boolean(status && status.isPlaying));

    return laeuftMidi || laeuftAudio;
}

////////////////////////////Projekt laden ////////////////////////////////////////
async function ladenAlleProjektdateien() {
    const statusEl = document.getElementById("alle-spuren-status");

    if (window.MidiMixerAndroid && typeof window.MidiMixerAndroid.chooseDirectory === "function") {
        try {
            androidProjektOrdnerUri = await waehleAndroidProjektordner();
            starteProjektAutosave();
            const dateien = await leseAndroidProjektdateien(androidProjektOrdnerUri);
            const midiDateien = dateien.filter((datei) => /\.(mid|midi)$/i.test(datei.name));
            const audioDateien = dateien.filter((datei) =>
                datei.type.startsWith("audio/") || /\.(mp3|wav|ogg|flac|aac|webm|m4a)$/i.test(datei.name)
            );
            const manifestDatei = dateien.find(
                (datei) => datei.name.toLowerCase() === projektManifestDateiName.toLowerCase()
            );
            if (manifestDatei) {
                const manifest = parseProjektManifest(await manifestDatei.text());
                const geladen = await ladeProjektMitManifest(manifest, midiDateien, audioDateien);
                planeProjektAutosaveSnapshot();
                if (statusEl) {
                    aktualisiereStatus(
                        "alle-spuren-status",
                        geladen > 0
                            ? geladen + " Datei(en) aus Projektdatei geladen"
                            : "Projektdatei geladen (keine passenden Spurdateien)"
                    );
                }
                return;
            }

            midiDateien.sort((a, b) => a.name.localeCompare(b.name));
            audioDateien.sort((a, b) => a.name.localeCompare(b.name));
            const midiGeladen = await ladeMidiDateienAufSpuren(midiDateien);
            const maxAudio = Math.min(audioDateien.length, audioSpuren.length);
            for (let index = 0; index < maxAudio; index += 1) {
                ladeAudioDateiDirekt(index, audioDateien[index]);
            }
            const gesamt = midiGeladen + maxAudio;
            planeProjektAutosaveSnapshot();
            if (statusEl) {
                aktualisiereStatus(
                    "alle-spuren-status",
                    gesamt > 0 ? gesamt + " Datei(en) geladen" : "Keine Dateien gefunden"
                );
            }
        } catch (error) {
            console.error("Android-Projektordner konnte nicht geladen werden:", error);
            if (statusEl) {
                aktualisiereStatus("alle-spuren-status", error.message || "Projektordner konnte nicht geladen werden");
            }
        }
        return;
    }

    if (typeof window.showDirectoryPicker !== "function") {
        if (statusEl) aktualisiereStatus("alle-spuren-status", "Ordnerwahl nicht verfuegbar");
        return;
    }

    let ordner;
    try {
        ordner = await window.showDirectoryPicker({ mode: "readwrite" });
        projektOrdnerHandle = ordner;
        starteProjektAutosave();
    } catch (_error) {
        if (statusEl) aktualisiereStatus("alle-spuren-status", "Abgebrochen");
        return;
    }

    const midiEndungen = [".mid", ".midi"];
    const midiDateien = [];
    const audioDateien = [];

    for await (const [name, handle] of ordner.entries()) {
        if (handle.kind !== "file") continue;
        if (String(name).toLowerCase() === projektManifestDateiName.toLowerCase()) {
            continue;
        }
        const datei = await handle.getFile();
        const nameLower = name.toLowerCase();
        if (midiEndungen.some(e => nameLower.endsWith(e))) {
            midiDateien.push(datei);
        } else if (datei.type.startsWith("audio/") || /\.(mp3|wav|ogg|flac|aac|webm|m4a)$/i.test(name)) {
            audioDateien.push(datei);
        }
    }

    const projektManifest = await ladeProjektManifestAusOrdner(ordner);
    if (projektManifest) {
        const geladenMitManifest = await ladeProjektMitManifest(projektManifest, midiDateien, audioDateien);
        planeProjektAutosaveSnapshot();
        if (statusEl) {
            aktualisiereStatus(
                "alle-spuren-status",
                geladenMitManifest > 0
                    ? geladenMitManifest + " Datei(en) aus Projektdatei geladen"
                    : "Projektdatei geladen (keine passenden Spurdateien)"
            );
        }
        return;
    }

    midiDateien.sort((a, b) => a.name.localeCompare(b.name));
    audioDateien.sort((a, b) => a.name.localeCompare(b.name));

    const midiGeladen = await ladeMidiDateienAufSpuren(midiDateien);

    const maxAudio = Math.min(audioDateien.length, audioSpuren.length);
    for (let i = 0; i < maxAudio; i++) {
        ladeAudioDateiDirekt(i, audioDateien[i]);
    }

    const gesamt = midiGeladen + maxAudio;
    planeProjektAutosaveSnapshot();
    if (statusEl) aktualisiereStatus("alle-spuren-status", gesamt > 0 ? gesamt + " Datei(en) geladen" : "Keine Dateien gefunden");
}

////////////////////////////Tastatursteuerung ////////////////////////////////////////
let aktiverSpurIndex = 0;

function aktualisiereAktiveSpurAnzeige(index) {
    const anzeige = document.getElementById("aktiveSpurAnzeige");
    if (!anzeige) {
        return;
    }

    const istMidiSpur = index < midiSpuren.length;
    const spurNummer = istMidiSpur ? index + 1 : (index - midiSpuren.length) + 1;
    const typ = istMidiSpur ? "MIDI" : "Audio";
    anzeige.textContent = "Aktive Spur: " + typ + " Spur " + String(spurNummer);
}

function setzeTastaturFokus(neuerIndex) {
    const optionen = arguments.length > 1 && arguments[1] ? arguments[1] : {};
    const sollScroll = optionen.scroll !== false;

    const alter = document.getElementById(spurContainerIds[aktiverSpurIndex]);
    if (alter) alter.classList.remove("spur-tastatur-fokus");

    aktiverSpurIndex = Math.max(0, Math.min(spurContainerIds.length - 1, neuerIndex));

    const neuer = document.getElementById(spurContainerIds[aktiverSpurIndex]);
    if (neuer) {
        neuer.classList.add("spur-tastatur-fokus");
        if (sollScroll) {
            neuer.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
    }

    setzeAlleEingangsPegelAufNull();

    aktualisiereAktiveSpurAnzeige(aktiverSpurIndex);
    sendeMidiFensterSnapshotAnAufnahmeFenster(false, holeFokussierteMidiSpurIndex());
}

function aendereRegler(containerId, selektor, delta) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const regler = container.querySelector(selektor);
    if (!regler) return;
    const aktuell = Number(regler.value);
    regler.value = String(Math.max(Number(regler.min), Math.min(Number(regler.max), aktuell + delta)));
    regler.dispatchEvent(new Event("input", { bubbles: true }));
}

async function tastaturPlayStop(index) {
    const istMidi = index < midiPlayerIds.length;
    if (istMidi) {
        // Aufnahme stoppen hat Vorrang
        if (midiSpuren[index] && midiSpuren[index].istAufnahme) {
            stoppeMidiAufnahme(index);
            return;
        }
        const status = midiWiedergabeStatus[index];
        if (status && status.isPlaying) {
            stoppeMidiWiedergabe(index, false);
        } else {
            await playMidiSpur(index);
        }
    } else {
        const audioIndex = index - midiPlayerIds.length;
        const player = document.getElementById(audioPlayerIds[audioIndex]);
        if (!player) return;
        if (player.paused) {
            await playAudioSpur(audioIndex);
        } else {
            player.pause();
            aktualisiereStatus(audioStatusIds[audioIndex], "Gestoppt");
        }
    }
}

function ermittleSpurIndexAusElement(element) {
    if (!element || typeof element.closest !== "function") {
        return -1;
    }

    const spurContainer = element.closest(".midispur, .audiospur");
    if (!spurContainer) {
        return -1;
    }

    return spurContainerIds.indexOf(spurContainer.id);
}

function initialisiereTastatursteuerung() {
    setzeTastaturFokus(0);

    document.addEventListener("click", (event) => {
        const spurIndex = ermittleSpurIndexAusElement(event.target);
        if (spurIndex >= 0 && spurIndex !== aktiverSpurIndex) {
            setzeTastaturFokus(spurIndex);
        }
    });

    document.addEventListener("focusin", (event) => {
        const spurIndex = ermittleSpurIndexAusElement(event.target);
        if (spurIndex >= 0 && spurIndex !== aktiverSpurIndex) {
            setzeTastaturFokus(spurIndex);
        }
    });

    document.addEventListener("keydown", async (event) => {
        const ziel = event.target;

        if (event.code === "Space" || event.key === " " || event.key === "Spacebar") {
            const inputTypFuerSpace = ziel && ziel.tagName === "INPUT"
                ? String(ziel.type || "").toLowerCase()
                : "";
            const istEchteTextEingabe = ziel && (
                ziel.tagName === "TEXTAREA"
                || ziel.isContentEditable
                || (ziel.tagName === "INPUT" && ["text", "search", "email", "password", "url", "tel", "number"].includes(inputTypFuerSpace))
            );

            if (!istEchteTextEingabe) {
                event.preventDefault();
                await toggleAlleSpurenStartStop();
                return;
            }
        }

        const zielSpurIndex = ermittleSpurIndexAusElement(ziel);
        if (zielSpurIndex >= 0 && zielSpurIndex !== aktiverSpurIndex) {
            setzeTastaturFokus(zielSpurIndex);
        }

        const inputTyp = ziel && ziel.tagName === "INPUT"
            ? String(ziel.type || "").toLowerCase()
            : "";
        const istTextEingabe = ziel && (
            ziel.tagName === "TEXTAREA"
            || ziel.tagName === "SELECT"
            || ziel.isContentEditable
            || (ziel.tagName === "INPUT" && ["text", "search", "email", "password", "url", "tel", "number"].includes(inputTyp))
        );

        if (istTextEingabe) {
            return;
        }

        const containerId = spurContainerIds[aktiverSpurIndex];
        const schritt = event.shiftKey ? 1 : 5;
        if (event.code === "Space" || event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            await toggleAlleSpurenStartStop();
            return;
        }

        const praefix = (event.altKey ? "Alt+" : "") + (event.ctrlKey ? "Strg+" : "");
        const taste = praefix + event.key;

        switch (taste) {
            case "Alt+ArrowLeft":
            case "Alt+ArrowUp":
                event.preventDefault();
                setzeTastaturFokus(aktiverSpurIndex - 1);
                break;

            case "Alt+ArrowRight":
            case "Alt+ArrowDown":
                event.preventDefault();
                setzeTastaturFokus(aktiverSpurIndex + 1);
                break;

            case "ArrowUp":
                event.preventDefault();
                aendereRegler(containerId, 'input[type="range"][name*="volumenregler"]', schritt);
                break;

            case "ArrowDown":
                event.preventDefault();
                aendereRegler(containerId, 'input[type="range"][name*="volumenregler"]', -schritt);
                break;

            case "Strg+ArrowUp":
                event.preventDefault();
                aendereRegler(containerId, 'input[type="range"][name*="panoramaregler"]', -schritt);
                break;

            case "Strg+ArrowDown":
                event.preventDefault();
                aendereRegler(containerId, 'input[type="range"][name*="panoramaregler"]', schritt);
                break;

            default:
                break;
        }

        // Klaviatur-Noten per Computertastatur (klein=Grundton, GROSS=Halbton)
        if (!event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey) {
            const klaviaturTastenMap = {
                c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11, h: 12,
                C: 1, D: 3, F: 6, G: 8, A: 10
            };
            const taste = event.key;
            if (Object.prototype.hasOwnProperty.call(klaviaturTastenMap, taste)) {
                event.preventDefault();
                const klavContainer = document.getElementById(klaviaturContainerId);
                if (klavContainer) {
                    const note = klaviaturStartNote + klaviaturTastenMap[taste];
                    klaviaturNoteAn(klavContainer, note);
                }
            }
        }
    });

    document.addEventListener("keyup", (event) => {
        const ziel = event.target;
        const inputTyp = ziel && ziel.tagName === "INPUT"
            ? String(ziel.type || "").toLowerCase()
            : "";
        const istTextEingabe = ziel && (
            ziel.tagName === "TEXTAREA"
            || ziel.tagName === "SELECT"
            || ziel.isContentEditable
            || (ziel.tagName === "INPUT" && ["text", "search", "email", "password", "url", "tel", "number"].includes(inputTyp))
        );
        if (istTextEingabe) return;

        const klaviaturTastenMap = {
            c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11, h: 12,
            C: 1, D: 3, F: 6, G: 8, A: 10
        };
        const taste = event.key;
        if (Object.prototype.hasOwnProperty.call(klaviaturTastenMap, taste)) {
            const klavContainer = document.getElementById(klaviaturContainerId);
            if (klavContainer) {
                const note = klaviaturStartNote + klaviaturTastenMap[taste];
                klaviaturNoteAus(klavContainer, note);
            }
        }
    });
}
