(function () {
    "use strict";

    const kanalName = "midimixer-aufnahme-fenster";
    const canvasIds = [
        "aufnahme-midifenster1",
        "aufnahme-midifenster2",
        "aufnahme-midifenster3",
        "aufnahme-midifenster4"
    ];
    const audioCanvasIds = [
        "aufnahme-audiofenster1",
        "aufnahme-audiofenster2"
    ];
    const alleCanvasIds = canvasIds.concat(audioCanvasIds);
    const audioRasterSignaturen = new Map();
    const audioSpurDaten = [null, null];
    let ausgewaehlteAudioSpur = -1;
    const spurDaten = [null, null, null, null];
    const spurBilder = [null, null, null, null];
    const spurBildSignaturen = [null, null, null, null];
    const spurCursor = [0, 0, 0, 0];
    let kanal = null;
    let synchronisiereScrollAktiv = false;
    let manuellerAktivIndex = -1;
    let letzterAutoAktivIndex = -1;
    let kompaktAktiv = false;
    let rasterTakte = 300;
    let letzterCursorMsFuerBlaettern = -1;
    let schlaegeProTakt = 4;
    let quantisierung = 1;
    let letzterSnapshotMs = 0;
    let transportPositionMs = 0;
    let transportLaeuft = false;
    let transportGeschwindigkeit = 1;
    let metronomIstAktiv = false;
    let wiederholungAktiv = false;
    let wiederholungStartSchritt = 0;
    let wiederholungEndeSchritt = 32;
    let wiederholungMaxSchritt = 32;
    let wiederholungSchritteProSchlag = 4;
    let wiederholungStartMs = 0;
    let wiederholungEndeMs = 16000;
    const sichtbarTakteBeimStart = 8;
    const zoomMinProzent = 50;
    const zoomMaxProzent = 800;
    const zoomSchrittProzent = 10;
    let zoomProzent = 100;
    const maxCanvasCssBreitePx = 48000;
    const maxCanvasPixelBreite = 32760;
    const maxCanvasPixelHoehe = 4096;
    let taktBreiteBeiZoom100Px = 0;

    function holeCanvas(index) {
        return document.getElementById(canvasIds[index]);
    }

    function istGueltigerSpurIndex(index) {
        return Number.isFinite(index) && index >= 0 && index < canvasIds.length;
    }

    function holeGemeinsameCursorQuelle() {
        if (istGueltigerSpurIndex(manuellerAktivIndex)) {
            return manuellerAktivIndex;
        }

        if (istGueltigerSpurIndex(letzterAutoAktivIndex)) {
            return letzterAutoAktivIndex;
        }

        for (let index = 0; index < canvasIds.length; index += 1) {
            const daten = spurDaten[index];
            if (daten && (daten.isRecording || daten.isPlaying)) {
                return index;
            }
        }

        for (let index = 0; index < canvasIds.length; index += 1) {
            if (Number(spurCursor[index]) > 0) {
                return index;
            }
        }

        for (let index = 0; index < canvasIds.length; index += 1) {
            const daten = spurDaten[index];
            if (daten && Array.isArray(daten.noteEvents) && daten.noteEvents.length > 0) {
                return index;
            }
        }

        return 0;
    }

    let cursorLinksOffsetCache = null;
    let letzteCursorX = null;

    function holeCursorLinksOffsetPx() {
        if (cursorLinksOffsetCache !== null) {
            return cursorLinksOffsetCache;
        }

        const spur = document.querySelector(".aufnahme-spur");
        if (!spur) {
            return 0;
        }

        const style = window.getComputedStyle(spur);
        const rand = Number.parseFloat(style.borderLeftWidth) || 0;
        const innen = Number.parseFloat(style.paddingLeft) || 0;
        cursorLinksOffsetCache = rand + innen;
        return cursorLinksOffsetCache;
    }

    function zeichneGemeinsamenCursor() {
        const overlay = document.getElementById("aufnahmeCursorOverlay");
        const linie = overlay ? overlay.querySelector(".aufnahme-cursor-linie") : null;
        if (!overlay || !linie) {
            return;
        }

        const quelleIndex = holeGemeinsameCursorQuelle();
        if (quelleIndex < 0) {
            overlay.style.visibility = "hidden";
            return;
        }

        const scrollElement = document.querySelector(".aufnahme-spur-scroll");
        const canvas = holeCanvas(quelleIndex);
        const gesamtMs = holeRasterGesamtzeitMs();
        const cursorMs = Math.max(0, Number(spurCursor[quelleIndex]) || 0);
        const norm = Math.max(0, Math.min(1, cursorMs / Math.max(1, gesamtMs)));
        const gesamtBreite = scrollElement
            ? Math.max(1, scrollElement.scrollWidth)
            : Math.max(1, canvas ? canvas.width : 1);
        const cursorGeaendert = Math.abs(cursorMs - letzterCursorMsFuerBlaettern) >= 1;
        letzterCursorMsFuerBlaettern = cursorMs;
        if (scrollElement && cursorGeaendert) {
            // Seitenweise weiterblättern, sobald der Cursor den sichtbaren Bereich verlässt.
            const cursorPx = norm * gesamtBreite;
            const seite = Math.max(1, scrollElement.clientWidth);
            const links = scrollElement.scrollLeft;
            if (cursorPx >= links + seite || cursorPx < links) {
                const maxLinks = Math.max(0, scrollElement.scrollWidth - seite);
                scrollElement.scrollLeft = Math.min(maxLinks, Math.floor(cursorPx / seite) * seite);
            }
        }
        const scrollLeft = scrollElement ? Math.max(0, scrollElement.scrollLeft) : 0;
        const x = Math.round((norm * gesamtBreite) - scrollLeft + holeCursorLinksOffsetPx()) + 0.5;

        // Nur schreiben, wenn sich die Position geaendert hat; transform statt left: kein Layout, nur Compositing.
        if (x !== letzteCursorX) {
            letzteCursorX = x;
            linie.style.transform = "translate3d(" + String(x - 1) + "px,0,0)";
        }
        if (overlay.style.visibility !== "visible") {
            overlay.style.visibility = "visible";
        }
    }

    function holeRasterGesamtzeitMs() {
        const beats = Math.max(1, rasterTakte) * Math.max(1, schlaegeProTakt);
        return beats * (60000 / 120);
    }

    function formatiereWiederholungsPosition(schritt) {
        const proSchlag = Math.max(1, wiederholungSchritteProSchlag);
        const proTakt = Math.max(1, schlaegeProTakt) * proSchlag;
        const takt = Math.floor(schritt / proTakt) + 1;
        const schlag = Math.floor((schritt % proTakt) / proSchlag) + 1;
        return String(takt) + "." + String(schlag) + "." + String(schritt % proSchlag);
    }

    let letzteOverlaySignatur = "";

    function positioniereWiederholungsOverlays() {
        const gesamtMs = Math.max(1, holeRasterGesamtzeitMs());
        const startAnteil = Math.max(0, Math.min(1, wiederholungStartMs / gesamtMs));
        const endeAnteil = Math.max(0, Math.min(1, wiederholungEndeMs / gesamtMs));

        const erstesCanvas = alleCanvasIds.length > 0 ? document.getElementById(alleCanvasIds[0]) : null;
        const signatur = [
            startAnteil,
            endeAnteil,
            wiederholungAktiv,
            erstesCanvas ? erstesCanvas.clientWidth : 0
        ].join(":");
        if (signatur === letzteOverlaySignatur) {
            return;
        }
        letzteOverlaySignatur = signatur;

        alleCanvasIds.forEach((canvasId) => {
            const canvas = document.getElementById(canvasId);
            const scroll = canvas ? canvas.parentElement : null;
            const overlay = scroll ? scroll.querySelector(".aufnahme-wiederholung-overlay") : null;
            if (!overlay || !canvas) {
                return;
            }

            const breite = canvas.clientWidth;
            overlay.style.display = wiederholungAktiv && endeAnteil > startAnteil ? "block" : "none";
            overlay.style.left = String(startAnteil * breite) + "px";
            overlay.style.width = String(Math.max(0, (endeAnteil - startAnteil) * breite)) + "px";
        });
    }

    let letzteReglerSignatur = "";

    function aktualisiereWiederholungsSteuerung(daten) {
        if (!daten) {
            return;
        }

        if (Number.isFinite(daten.repeatMaxStep)) {
            wiederholungMaxSchritt = Math.max(1, Math.round(daten.repeatMaxStep));
        }
        if (Number.isFinite(daten.repeatStepsPerBeat)) {
            wiederholungSchritteProSchlag = Math.max(1, Math.round(daten.repeatStepsPerBeat));
        }
        wiederholungStartSchritt = Math.max(0, Math.min(wiederholungMaxSchritt, Math.round(Number(daten.repeatStartStep) || 0)));
        wiederholungEndeSchritt = Math.max(0, Math.min(wiederholungMaxSchritt, Math.round(Number(daten.repeatEndStep) || 0)));
        if (wiederholungEndeSchritt <= wiederholungStartSchritt) {
            wiederholungEndeSchritt = Math.min(wiederholungMaxSchritt, wiederholungStartSchritt + 1);
            wiederholungStartSchritt = Math.min(wiederholungStartSchritt, wiederholungEndeSchritt - 1);
        }
        wiederholungAktiv = Boolean(daten.repeatEnabled);
        wiederholungStartMs = Number.isFinite(daten.repeatStartMs)
            ? Math.max(0, daten.repeatStartMs)
            : wiederholungStartSchritt * (500 / wiederholungSchritteProSchlag);
        wiederholungEndeMs = Number.isFinite(daten.repeatEndMs)
            ? Math.max(0, daten.repeatEndMs)
            : wiederholungEndeSchritt * (500 / wiederholungSchritteProSchlag);

        const reglerSignatur = [
            wiederholungAktiv,
            wiederholungMaxSchritt,
            wiederholungStartSchritt,
            wiederholungEndeSchritt,
            wiederholungSchritteProSchlag,
            schlaegeProTakt
        ].join(":");
        if (reglerSignatur === letzteReglerSignatur) {
            positioniereWiederholungsOverlays();
            return;
        }
        letzteReglerSignatur = reglerSignatur;

        const aktivBox = document.getElementById("aufnahmeWiederholungAktiv");
        const startRegler = document.getElementById("aufnahmeWiederholungStart");
        const endeRegler = document.getElementById("aufnahmeWiederholungEnde");
        const startWert = document.getElementById("aufnahmeWiederholungStartWert");
        const endeWert = document.getElementById("aufnahmeWiederholungEndeWert");
        if (aktivBox) {
            aktivBox.checked = wiederholungAktiv;
        }
        [startRegler, endeRegler].forEach((regler) => {
            if (regler) {
                regler.max = String(wiederholungMaxSchritt);
                regler.step = "1";
            }
        });
        if (startRegler) {
            startRegler.value = String(wiederholungStartSchritt);
        }
        if (endeRegler) {
            endeRegler.value = String(wiederholungEndeSchritt);
        }
        if (startWert) {
            startWert.value = formatiereWiederholungsPosition(wiederholungStartSchritt);
        }
        if (endeWert) {
            endeWert.value = formatiereWiederholungsPosition(wiederholungEndeSchritt);
        }

        positioniereWiederholungsOverlays();
    }

    function sendeWiederholungsSteuerung(geaendert) {
        const aktivBox = document.getElementById("aufnahmeWiederholungAktiv");
        const startRegler = document.getElementById("aufnahmeWiederholungStart");
        const endeRegler = document.getElementById("aufnahmeWiederholungEnde");
        if (!aktivBox || !startRegler || !endeRegler) {
            return;
        }

        let start = Math.max(0, Math.min(wiederholungMaxSchritt, Number(startRegler.value) || 0));
        let ende = Math.max(0, Math.min(wiederholungMaxSchritt, Number(endeRegler.value) || 0));
        if (geaendert === "start" && start >= ende) {
            ende = Math.min(wiederholungMaxSchritt, start + 1);
            start = Math.min(start, ende - 1);
        } else if (geaendert === "ende" && ende <= start) {
            start = Math.max(0, ende - 1);
            ende = Math.max(ende, start + 1);
        }

        wiederholungAktiv = aktivBox.checked;
        wiederholungStartSchritt = start;
        wiederholungEndeSchritt = ende;
        wiederholungStartMs = start * (500 / wiederholungSchritteProSchlag);
        wiederholungEndeMs = ende * (500 / wiederholungSchritteProSchlag);
        startRegler.value = String(start);
        endeRegler.value = String(ende);

        const startWert = document.getElementById("aufnahmeWiederholungStartWert");
        const endeWert = document.getElementById("aufnahmeWiederholungEndeWert");
        if (startWert) {
            startWert.value = formatiereWiederholungsPosition(start);
        }
        if (endeWert) {
            endeWert.value = formatiereWiederholungsPosition(ende);
        }

        positioniereWiederholungsOverlays();
        if (kanal) {
            kanal.postMessage({
                type: "setGlobalRepeat",
                enabled: wiederholungAktiv,
                startStep: start,
                endStep: ende
            });
        }
    }

    function holeCanvasCssBreite() {
        const viewportBreite = Math.max(640, Math.floor(window.innerWidth || 0));
        const sichtbareBreite = Math.max(360, viewportBreite - 64);

        // Die Fensterbreite bestimmt nur den sichtbaren Ausschnitt, nicht die Taktbreite.
        const scrollEl = document.querySelector(".aufnahme-spur-scroll");
        const echteBreite = scrollEl ? Math.floor(scrollEl.clientWidth) : 0;
        if (!(taktBreiteBeiZoom100Px > 0)) {
            // Tatsaechlich sichtbare Spurbreite verwenden, damit genau 8 Takte pro Seite sichtbar sind.
            const basisBreite = echteBreite > 100 ? echteBreite : sichtbareBreite;
            taktBreiteBeiZoom100Px = basisBreite / Math.max(1, sichtbarTakteBeimStart);
        }

        const zoomFaktor = Math.max(zoomMinProzent, Math.min(zoomMaxProzent, zoomProzent)) / 100;
        const zielBreite = taktBreiteBeiZoom100Px * Math.max(1, rasterTakte) * zoomFaktor;
        return Math.max(1, Math.min(maxCanvasCssBreitePx, Math.round(zielBreite)));
    }

    function setzeZoomStatus(zoomWert) {
        const wert = Math.max(zoomMinProzent, Math.min(zoomMaxProzent, Math.round(Number(zoomWert) || 100)));
        const output = document.getElementById("aufnahmeZoomStatus");
        if (output) {
            output.textContent = "Zoom: " + String(wert) + "%";
        }

        const regler = document.getElementById("aufnahmeZoomRegler");
        if (regler && regler.value !== String(wert)) {
            regler.value = String(wert);
        }
    }

    function setzeZoom(neuerZoom, optionen = {}) {
        const wert = Math.max(zoomMinProzent, Math.min(zoomMaxProzent, Math.round(Number(neuerZoom) || 100)));
        const force = Boolean(optionen.force);
        if (!force && wert === zoomProzent) {
            setzeZoomStatus(wert);
            return;
        }

        const scrollElement = optionen.scrollElement || null;
        const mausX = Number(optionen.mouseX);
        let norm = null;
        let offsetX = 0;
        if (scrollElement) {
            const gesamt = Math.max(1, scrollElement.scrollWidth);
            offsetX = Number.isFinite(mausX)
                ? Math.max(0, Math.min(scrollElement.clientWidth, mausX))
                : Math.floor(scrollElement.clientWidth / 2);
            norm = (scrollElement.scrollLeft + offsetX) / gesamt;
        }

        zoomProzent = wert;
        setzeZoomStatus(zoomProzent);

        for (let index = 0; index < canvasIds.length; index += 1) {
            if (!spurDaten[index]) {
                spurDaten[index] = {
                    noteEvents: [],
                    isPlaying: false,
                    isRecording: false,
                    tempoFaktor: 1
                };
            }
            baueSpurBild(index);
        }
        baueAudioSpurRaster();

        if (scrollElement && Number.isFinite(norm)) {
            const neuGesamt = Math.max(1, scrollElement.scrollWidth);
            const neuesLeft = Math.max(0, Math.round((norm * neuGesamt) - offsetX));
            scrollElement.scrollLeft = neuesLeft;
        }
    }

    function synchronisiereCanvasPixel(canvas) {
        if (!canvas) {
            return;
        }

        const zielCssBreite = holeCanvasCssBreite();
        if (canvas.style.width !== String(zielCssBreite) + "px") {
            canvas.style.width = String(zielCssBreite) + "px";
        }

        const dpr = Math.max(1, window.devicePixelRatio || 1);
        const zielBreite = Math.max(1, Math.min(maxCanvasPixelBreite, Math.floor(canvas.clientWidth * dpr)));
        const zielHoehe = Math.max(1, Math.min(maxCanvasPixelHoehe, Math.floor(canvas.clientHeight * dpr)));

        if (canvas.width !== zielBreite || canvas.height !== zielHoehe) {
            canvas.width = zielBreite;
            canvas.height = zielHoehe;
        }
    }

    function zeichneScharfesRaster(ctx, breite, hoehe) {
        const takte = Math.max(1, rasterTakte);
        const beats = Math.max(1, schlaegeProTakt);
        const teile = Math.max(1, quantisierung);
        const majorStep = breite / takte;
        const beatStep = majorStep / beats;
        const minorStep = beatStep / teile;
        const minorFarbe = teile >= 16
            ? "#7f7f7f"
            : teile >= 8
                ? "#737373"
                : teile >= 4
                    ? "#666666"
                    : "#585858";

        ctx.fillStyle = "#060606";
        ctx.fillRect(0, 0, breite, hoehe);

        ctx.lineWidth = 1;

        // sehr feines Quantisierungsraster
        ctx.strokeStyle = minorFarbe;
        for (let x = 0; x <= breite; x += minorStep) {
            const xr = Math.round(x) + 0.5;
            ctx.beginPath();
            ctx.moveTo(xr, 0);
            ctx.lineTo(xr, hoehe);
            ctx.stroke();
        }

        // Beat-Linien
        ctx.strokeStyle = "#8b8b8b";
        for (let x = 0; x <= breite; x += beatStep) {
            const xr = Math.round(x) + 0.5;
            ctx.beginPath();
            ctx.moveTo(xr, 0);
            ctx.lineTo(xr, hoehe);
            ctx.stroke();
        }

        // Takt-Linien
        ctx.strokeStyle = "#f2f2f2";
        for (let x = 0; x <= breite; x += majorStep) {
            const xr = Math.round(x) + 0.5;
            ctx.beginPath();
            ctx.moveTo(xr, 0);
            ctx.lineTo(xr, hoehe);
            ctx.stroke();
        }

        // Taktzahlen oben einblenden; bei dichter Ansicht automatisch ausduennen.
        const minLabelAbstandPx = 44;
        const labelSchritt = Math.max(1, Math.ceil(minLabelAbstandPx / Math.max(1, majorStep)));
        ctx.fillStyle = "#f0f0f0";
        ctx.font = "bold 12px Arial, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";

        for (let takt = 1; takt <= takte; takt += labelSchritt) {
            const x = Math.round((takt - 1) * majorStep) + 3;
            if (x > breite - 10) {
                break;
            }
            ctx.fillText(String(takt), x, 2);
        }
    }

    function holeAudioEventRechteck(canvas, clip) {
        if (!canvas || !clip || !clip.isLoaded) {
            return null;
        }

        const gesamtMs = Math.max(1, holeRasterGesamtzeitMs());
        const startMs = Math.max(0, Number(clip.startMs) || 0);
        const angezeigteDauerMs = Number.isFinite(clip.durationMs) && clip.durationMs > 0
            ? clip.durationMs
            : gesamtMs * 0.08;
        const x = Math.round(Math.min(1, startMs / gesamtMs) * canvas.width);
        const verfuegbareBreite = Math.max(0, canvas.width - x);
        const breite = Math.max(
            Math.min(2, verfuegbareBreite),
            Math.min(verfuegbareBreite, Math.round((angezeigteDauerMs / gesamtMs) * canvas.width))
        );
        const hoehe = Math.max(12, Math.round(canvas.height * 0.58));
        const y = Math.round((canvas.height - hoehe) / 2);

        return { x, y, breite, hoehe };
    }

    function baueAudioSpurRaster() {
        audioCanvasIds.forEach((canvasId, index) => {
            const canvas = document.getElementById(canvasId);
            if (!canvas) {
                return;
            }

            synchronisiereCanvasPixel(canvas);
            const clip = audioSpurDaten[index];
            const signatur = [
                canvas.width,
                canvas.height,
                rasterTakte,
                schlaegeProTakt,
                quantisierung,
                clip && clip.isLoaded ? clip.fileName : "",
                clip && clip.isLoaded ? clip.startMs : "",
                clip && clip.isLoaded ? clip.durationMs : "",
                ausgewaehlteAudioSpur === index
            ].join(":");
            if (audioRasterSignaturen.get(canvasId) === signatur) {
                return;
            }

            const ctx = canvas.getContext("2d");
            if (ctx) {
                zeichneScharfesRaster(ctx, canvas.width, canvas.height);
                if (clip && clip.isLoaded) {
                    const rechteck = holeAudioEventRechteck(canvas, clip);

                    ctx.fillStyle = "#356f83";
                    ctx.fillRect(rechteck.x, rechteck.y, rechteck.breite, rechteck.hoehe);
                    ctx.strokeStyle = "#9bd8e8";
                    ctx.lineWidth = Math.max(1, Math.round(window.devicePixelRatio || 1));
                    ctx.strokeRect(
                        rechteck.x + 0.5,
                        rechteck.y + 0.5,
                        Math.max(1, rechteck.breite - 1),
                        Math.max(1, rechteck.hoehe - 1)
                    );
                    if (ausgewaehlteAudioSpur === index) {
                        ctx.strokeStyle = "#fff16a";
                        ctx.lineWidth = Math.max(2, Math.round(2 * (window.devicePixelRatio || 1)));
                        ctx.strokeRect(
                            rechteck.x + 1,
                            rechteck.y + 1,
                            Math.max(1, rechteck.breite - 2),
                            Math.max(1, rechteck.hoehe - 2)
                        );
                    }
                    if (rechteck.breite > 36) {
                        ctx.save();
                        ctx.beginPath();
                        ctx.rect(
                            rechteck.x + 4,
                            rechteck.y + 2,
                            Math.max(0, rechteck.breite - 8),
                            rechteck.hoehe - 4
                        );
                        ctx.clip();
                        ctx.fillStyle = "#f2fbff";
                        ctx.font = "bold " + String(Math.max(10, Math.round(11 * (window.devicePixelRatio || 1)))) + "px Arial, sans-serif";
                        ctx.textAlign = "left";
                        ctx.textBaseline = "middle";
                        ctx.fillText(clip.fileName || "Audio-Event", rechteck.x + 7, rechteck.y + (rechteck.hoehe / 2));
                        ctx.restore();
                    }
                }
                audioRasterSignaturen.set(canvasId, signatur);
            }
        });
        positioniereWiederholungsOverlays();
    }

    function zeichneRasterUnabhaengig(index) {
        const canvas = holeCanvas(index);
        if (!canvas) {
            return;
        }

        synchronisiereCanvasPixel(canvas);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        zeichneScharfesRaster(ctx, canvas.width, canvas.height);

        // Als Basisbild zwischenspeichern, damit die reguläre Cursor-Logik sofort weiterarbeiten kann.
        const basis = document.createElement("canvas");
        basis.width = canvas.width;
        basis.height = canvas.height;
        const basisCtx = basis.getContext("2d");
        if (basisCtx) {
            basisCtx.drawImage(canvas, 0, 0);
            spurBilder[index] = basis;
        }
    }

    function baueSpurBild(index) {
        const canvas = holeCanvas(index);
        if (!canvas) {
            return;
        }

        synchronisiereCanvasPixel(canvas);

        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        const breite = canvas.width;
        const hoehe = canvas.height;
        const offscreen = document.createElement("canvas");
        offscreen.width = breite;
        offscreen.height = hoehe;
        const octx = offscreen.getContext("2d");
        if (!octx) {
            return;
        }

        zeichneScharfesRaster(octx, breite, hoehe);

        const daten = spurDaten[index];
        const events = daten && Array.isArray(daten.noteEvents) ? daten.noteEvents : [];
        const gesamtMs = holeRasterGesamtzeitMs();

        if (events.length > 0 && gesamtMs > 0) {
            const minNote = 24;
            const maxNote = 108;
            const innenOben = Math.max(2, Math.round(hoehe * 0.08));
            const innenHoehe = Math.max(1, hoehe - (innenOben * 2));

            octx.lineWidth = Math.max(1, Math.round((window.devicePixelRatio || 1)));
            octx.strokeStyle = "#ffe85a";

            events.forEach((ev) => {
                const zeit = Math.max(0, Number(ev.timeMs) || 0);
                const normZeit = Math.max(0, Math.min(1, zeit / gesamtMs));
                const x = Math.round(normZeit * (breite - 1)) + 0.5;
                const note = Math.max(minNote, Math.min(maxNote, Number(ev.note) || minNote));
                const vel = Math.max(1, Math.min(127, Number(ev.velocity) || 1));
                const noteNorm = (note - minNote) / Math.max(1, (maxNote - minNote));
                const y = innenOben + (1 - noteNorm) * innenHoehe;
                const laenge = Math.max(3, Math.round((vel / 127) * (hoehe * 0.32)));

                octx.globalAlpha = 0.55 + (vel / 127) * 0.45;
                octx.beginPath();
                octx.moveTo(x, y - laenge);
                octx.lineTo(x, y + laenge);
                octx.stroke();
            });

            octx.globalAlpha = 1;
        }

        spurBilder[index] = offscreen;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(offscreen, 0, 0);
        zeichneGemeinsamenCursor();
        positioniereWiederholungsOverlays();
    }

    function zeichneCursor(index) {
        const canvas = holeCanvas(index);
        const basis = spurBilder[index];
        if (!canvas || !basis) {
            return;
        }

        synchronisiereCanvasPixel(canvas);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(basis, 0, 0);

        const gesamtMs = holeRasterGesamtzeitMs();
        const cursorMs = Math.max(0, Number(spurCursor[index]) || 0);
        const norm = Math.max(0, Math.min(1, cursorMs / Math.max(1, gesamtMs)));
        const x = Math.round(norm * (canvas.width - 1)) + 0.5;

        ctx.save();
        ctx.strokeStyle = "#fff16a";
        ctx.shadowColor = "#fff59a";
        ctx.shadowBlur = 10;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
        ctx.restore();
    }

    function aktualisiereCursorFortlaufend() {
        const jetzt = performance.now();
        const delta = Math.max(0, jetzt - letzterSnapshotMs);
        letzterSnapshotMs = jetzt;

        if (transportLaeuft) {
            transportPositionMs = Math.max(0, transportPositionMs + (delta * transportGeschwindigkeit));
            for (let i = 0; i < canvasIds.length; i += 1) {
                if (spurDaten[i]) {
                    spurCursor[i] = transportPositionMs;
                }
            }
        } else {
            for (let i = 0; i < canvasIds.length; i += 1) {
                const daten = spurDaten[i];
                if (!daten) {
                    continue;
                }

                if (daten.isRecording || daten.isPlaying) {
                    const tempoFaktor = Number(daten.tempoFaktor) > 0 ? Number(daten.tempoFaktor) : 1;
                    spurCursor[i] = Math.max(0, spurCursor[i] + (delta / tempoFaktor));
                }
            }
        }

        for (let i = 0; i < canvasIds.length; i += 1) {
            const maxMs = holeRasterGesamtzeitMs();
            if (spurCursor[i] > maxMs) {
                spurCursor[i] = maxMs;
            }
        }

        zeichneGemeinsamenCursor();
        requestAnimationFrame(aktualisiereCursorFortlaufend);
    }

    function initialisiereScrollSynchronisation() {
        const scrollElemente = document.querySelectorAll(".aufnahme-spur-scroll");
        scrollElemente.forEach((scrollElement) => {
            scrollElement.addEventListener("scroll", () => {
                if (synchronisiereScrollAktiv) {
                    return;
                }

                synchronisiereScrollAktiv = true;
                const links = scrollElement.scrollLeft;
                scrollElemente.forEach((anderesElement) => {
                    if (anderesElement !== scrollElement) {
                        anderesElement.scrollLeft = links;
                    }
                });
                synchronisiereScrollAktiv = false;
                zeichneGemeinsamenCursor();
            }, { passive: true });
        });
    }

    function setzeAktiveSpur(activeIndex, optionen = {}) {
        const selectKey = Object.prototype.hasOwnProperty.call(optionen, "selectValue")
            ? optionen.selectValue
            : activeIndex;
        const key = String(activeIndex) + "|" + String(selectKey);
        // Wird bei jedem Snapshot aufgerufen: ohne Aenderung keine DOM-Schreibzugriffe (vermeidet Layout-Neuberechnung).
        if (key === letzterAktiverSpurKey) {
            return;
        }
        letzterAktiverSpurKey = key;

        const spurElemente = document.querySelectorAll(".aufnahme-spur");
        spurElemente.forEach((el) => {
            el.classList.remove("aktiv");
        });

        const aktiveSpur = istGueltigerSpurIndex(activeIndex)
            ? document.querySelector('.aufnahme-spur[data-spur-index="' + String(activeIndex) + '"]')
            : null;
        if (aktiveSpur) {
            aktiveSpur.classList.add("aktiv");
        }

        const fokusSelect = document.getElementById("aufnahmeSpurFokus");
        const selectWert = Object.prototype.hasOwnProperty.call(optionen, "selectValue")
            ? optionen.selectValue
            : activeIndex;
        if (fokusSelect && String(fokusSelect.value) !== String(selectWert)) {
            fokusSelect.value = String(selectWert);
        }
    }

    function setzeQuantisierung(subdivision) {
        const erlaubt = [1, 2, 4, 8, 16];
        const teilung = erlaubt.includes(Number(subdivision)) ? Number(subdivision) : 1;
        const select = document.getElementById("aufnahmeGridSubdivision");
        if (select && select.value !== String(teilung)) {
            select.value = String(teilung);
        }

        // Unveraenderte Teilung nicht neu zeichnen: wird bei jedem Snapshot aufgerufen.
        if (teilung === quantisierung) {
            return;
        }
        quantisierung = teilung;

        for (let i = 0; i < canvasIds.length; i += 1) {
            baueSpurBild(i);
        }
        baueAudioSpurRaster();
    }

    let metronomStatusGesetzt = false;
    let letzterTakteAnzeigeWert = -1;
    let letzterAktiverSpurKey = null;

    function setzeTakteAnzeige(anzahl) {
        if (anzahl === letzterTakteAnzeigeWert) {
            return;
        }
        letzterTakteAnzeigeWert = anzahl;
        const out = document.getElementById("aufnahmeTakteStatus");
        if (!out) {
            return;
        }

        out.textContent = "Raster: " + String(anzahl) + " Takte";
    }

    function verarbeiteSnapshot(daten) {
        if (!daten || !Array.isArray(daten.tracks)) {
            return;
        }

        // Kleine Abweichungen nicht uebernehmen: sonst springt der Cursor bei jedem Snapshot (Ruckeln).
        const maxAbweichungMs = 80;

        if (daten.transport && Number.isFinite(daten.transport.positionMs)) {
            const neuePositionMs = Math.max(0, daten.transport.positionMs);
            const neueGeschwindigkeit = Number(daten.transport.speed) > 0
                ? Number(daten.transport.speed)
                : 1;
            const laeuftWeiter = Boolean(daten.transport.isRunning)
                && transportLaeuft
                && transportGeschwindigkeit === neueGeschwindigkeit
                && Math.abs(transportPositionMs - neuePositionMs) < maxAbweichungMs;
            if (!laeuftWeiter) {
                transportPositionMs = neuePositionMs;
            }
            transportLaeuft = Boolean(daten.transport.isRunning);
            transportGeschwindigkeit = neueGeschwindigkeit;
        } else {
            transportLaeuft = false;
        }

        if (Number.isFinite(daten.bars)) {
            rasterTakte = Math.max(1, Math.min(300, Math.round(daten.bars)));
            setzeTakteAnzeige(rasterTakte);
        }

        if (Number.isFinite(daten.beatsPerBar)) {
            schlaegeProTakt = Math.max(1, Math.round(daten.beatsPerBar));
        }

        if (Number.isFinite(daten.subdivision)) {
            setzeQuantisierung(daten.subdivision);
        }

        aktualisiereWiederholungsSteuerung(daten);

        if (typeof daten.metronomeEnabled === "boolean") {
            setzeMetronomStatus(daten.metronomeEnabled);
        }

        if (Array.isArray(daten.audioTracks)) {
            daten.audioTracks.forEach((spur) => {
                if (!spur || !Number.isFinite(spur.index)) {
                    return;
                }

                const index = Number(spur.index);
                if (index < 0 || index >= audioSpurDaten.length) {
                    return;
                }
                audioSpurDaten[index] = {
                    isLoaded: Boolean(spur.isLoaded),
                    fileName: typeof spur.fileName === "string" ? spur.fileName : "",
                    startMs: Number.isFinite(spur.startMs) ? Math.max(0, spur.startMs) : 0,
                    durationMs: Number.isFinite(spur.durationMs) ? Math.max(0, spur.durationMs) : null
                };
                if (!audioSpurDaten[index].isLoaded && ausgewaehlteAudioSpur === index) {
                    ausgewaehlteAudioSpur = -1;
                }
            });
            baueAudioSpurRaster();
        }

        daten.tracks.forEach((spur) => {
            if (!spur || !Number.isFinite(spur.index)) {
                return;
            }

            const index = Number(spur.index);
            if (index < 0 || index >= canvasIds.length) {
                return;
            }

            if (!spurDaten[index]) {
                spurDaten[index] = {};
            }
            const rasterSignatur = String(rasterTakte) + ":" + String(schlaegeProTakt) + ":" + String(quantisierung);
            let neuZeichnen = spurBildSignaturen[index] !== rasterSignatur || !spurBilder[index];
            if (Array.isArray(spur.noteEvents)) {
                spurDaten[index].noteEvents = spur.noteEvents;
                neuZeichnen = true;
            } else if (!Array.isArray(spurDaten[index].noteEvents)) {
                spurDaten[index].noteEvents = [];
            }
            // Spurbild nur bei geaenderten Noten oder geaendertem Raster neu aufbauen (nicht bei jedem Snapshot).
            if (neuZeichnen) {
                spurBildSignaturen[index] = rasterSignatur;
                baueSpurBild(index);
            }

            if (!spurDaten[index]) {
                spurDaten[index] = {};
            }
            const warLaufend = Boolean(spurDaten[index].isPlaying || spurDaten[index].isRecording);
            spurDaten[index].isPlaying = Boolean(spur.isPlaying);
            spurDaten[index].isRecording = Boolean(spur.isRecording);
            spurDaten[index].tempoFaktor = Number(spur.tempoFaktor) > 0 ? Number(spur.tempoFaktor) : 1;
            const neuerCursorMs = Math.max(0, Number(spur.cursorMs) || 0);
            const laeuftJetzt = Boolean(spur.isPlaying || spur.isRecording);
            if (!(warLaufend && laeuftJetzt && Math.abs(spurCursor[index] - neuerCursorMs) < maxAbweichungMs)) {
                spurCursor[index] = neuerCursorMs;
            }
        });

        if (Number.isFinite(daten.manualActiveIndex)) {
            manuellerAktivIndex = Number(daten.manualActiveIndex);
        }

        if (istGueltigerSpurIndex(manuellerAktivIndex)) {
            setzeAktiveSpur(manuellerAktivIndex, { selectValue: manuellerAktivIndex });
        } else {
            const snapshotAktivIndex = Number(daten.activeIndex);
            const focusedMidiIndex = Number(daten.focusedMidiIndex);
            const autoIndex = istGueltigerSpurIndex(snapshotAktivIndex)
                ? snapshotAktivIndex
                : (istGueltigerSpurIndex(focusedMidiIndex) ? focusedMidiIndex : -1);

            if (istGueltigerSpurIndex(autoIndex)) {
                letzterAutoAktivIndex = autoIndex;
            }

            setzeAktiveSpur(letzterAutoAktivIndex, { selectValue: -1 });
        }

        zeichneGemeinsamenCursor();
        letzterSnapshotMs = performance.now();
    }

    function sendeSnapshotAnfrage() {
        if (!kanal) {
            return;
        }

        kanal.postMessage({ type: "requestSnapshot", activeIndex: -1 });
    }

    function initialisiereKanal() {
        if (typeof BroadcastChannel === "undefined") {
            return;
        }

        kanal = new BroadcastChannel(kanalName);
        kanal.addEventListener("message", (event) => {
            const daten = event && event.data ? event.data : null;
            if (!daten || typeof daten.type !== "string") {
                return;
            }

            if (daten.type === "snapshot") {
                verarbeiteSnapshot(daten);
            }
        });

        kanal.postMessage({ type: "ready", activeIndex: -1 });
        sendeSnapshotAnfrage();
    }

    function initialisiereResize() {
        window.addEventListener("resize", () => {
            cursorLinksOffsetCache = null;
            letzteCursorX = null;
            for (let index = 0; index < canvasIds.length; index += 1) {
                if (!spurDaten[index]) {
                    continue;
                }

                baueSpurBild(index);
            }
            baueAudioSpurRaster();
        });
    }

    function initialisiereZoomMausrad() {
        document.addEventListener("wheel", (event) => {
            if (!event || !Number.isFinite(event.deltaY) || event.deltaY === 0) {
                return;
            }

            const ziel = event.target;
            if (!ziel || typeof ziel.closest !== "function") {
                return;
            }

            const scrollElement = ziel.closest(".aufnahme-spur-scroll");
            if (!scrollElement) {
                return;
            }

            event.preventDefault();
            const rect = scrollElement.getBoundingClientRect();
            const mouseX = Number.isFinite(event.clientX) ? (event.clientX - rect.left) : Math.floor(scrollElement.clientWidth / 2);
            const delta = event.deltaY < 0 ? zoomSchrittProzent : -zoomSchrittProzent;
            setzeZoom(zoomProzent + delta, {
                scrollElement: scrollElement,
                mouseX: mouseX
            });
        }, { passive: false });
    }

    function sendeManuellenSpurfokus(index) {
        if (!kanal) {
            return;
        }

        kanal.postMessage({ type: "setActiveTrack", activeIndex: index });
    }

    function sendeQuantisierung(subdivision) {
        if (!kanal) {
            return;
        }

        kanal.postMessage({ type: "setSubdivision", subdivision: subdivision });
    }
// -------------------------- globale Wiederholung ----------------------------//
    function initialisiereWiederholungsSteuerung() {
        const aktivBox = document.getElementById("aufnahmeWiederholungAktiv");
        const startRegler = document.getElementById("aufnahmeWiederholungStart");
        const endeRegler = document.getElementById("aufnahmeWiederholungEnde");
        if (!aktivBox || !startRegler || !endeRegler) {
            return;
        }

        aktivBox.addEventListener("change", () => sendeWiederholungsSteuerung("aktiv"));
        startRegler.addEventListener("input", () => sendeWiederholungsSteuerung("start"));
        endeRegler.addEventListener("input", () => sendeWiederholungsSteuerung("ende"));
    }

    function setzeMetronomStatus(aktiv) {
        const neu = Boolean(aktiv);
        if (neu === metronomIstAktiv && metronomStatusGesetzt) {
            return;
        }
        metronomStatusGesetzt = true;
        metronomIstAktiv = neu;

        const status = document.getElementById("aufnahmeMetronomStatus");
        if (status) {
            status.textContent = metronomIstAktiv ? "Metronom: an" : "Metronom: aus";
        }

        const toggle = document.getElementById("aufnahmeMetronomToggle");
        if (toggle) {
            toggle.textContent = metronomIstAktiv ? "Metronom: an" : "Metronom: aus";
            toggle.setAttribute("aria-pressed", metronomIstAktiv ? "true" : "false");
        }

    }

    function initialisiereBedienung() {
        audioCanvasIds.forEach((canvasId, index) => {
            const canvas = document.getElementById(canvasId);
            if (!canvas) {
                return;
            }

            canvas.addEventListener("pointerdown", () => {
                ausgewaehlteAudioSpur = audioSpurDaten[index] && audioSpurDaten[index].isLoaded ? index : -1;
                baueAudioSpurRaster();
            });
        });

        const fokusSelect = document.getElementById("aufnahmeSpurFokus");
        if (fokusSelect) {
            fokusSelect.addEventListener("change", () => {
                const index = Number(fokusSelect.value);
                manuellerAktivIndex = Number.isFinite(index) ? index : -1;
                sendeManuellenSpurfokus(manuellerAktivIndex);
                if (manuellerAktivIndex >= 0) {
                    setzeAktiveSpur(manuellerAktivIndex);
                }
            });
        }

        const quantSelect = document.getElementById("aufnahmeGridSubdivision");
        if (quantSelect) {
            quantSelect.addEventListener("change", () => {
                const teilung = Number(quantSelect.value);
                setzeQuantisierung(teilung);
                sendeQuantisierung(teilung);
            });
        }

        const zoomRegler = document.getElementById("aufnahmeZoomRegler");
        if (zoomRegler) {
            setzeZoomStatus(zoomProzent);
            zoomRegler.addEventListener("input", () => {
                setzeZoom(Number(zoomRegler.value), { force: true });
            });
            zoomRegler.addEventListener("wheel", (event) => {
                if (!event || !Number.isFinite(event.deltaY) || event.deltaY === 0) {
                    return;
                }

                event.preventDefault();
                const delta = event.deltaY < 0 ? zoomSchrittProzent : -zoomSchrittProzent;
                setzeZoom(zoomProzent + delta, { force: true });
            }, { passive: false });
        }

        const ansichtButton = document.getElementById("aufnahmeAnsichtToggle");
        if (ansichtButton) {
            ansichtButton.addEventListener("click", () => {
                setzeAnsicht(!kompaktAktiv);
            });
        }

        const metronomToggle = document.getElementById("aufnahmeMetronomToggle");
        if (metronomToggle) {
            metronomToggle.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "setMetronomeEnabled", enabled: !metronomIstAktiv });
                }
            });
        }

        const alleZurueckButton = document.getElementById("aufnahmeAlleZurueck");
        if (alleZurueckButton) {
            alleZurueckButton.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "alleZurueck", quelle: "haupt" });
                }
            });
        }

        const alle2TakteZurueckButton = document.getElementById("aufnahmeAlle2TakteZurueck");
        if (alle2TakteZurueckButton) {
            alle2TakteZurueckButton.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "alleZweiTakteZurueck", quelle: "haupt" });
                }
            });
        }

        const alleStartButton = document.getElementById("aufnahmeAlleStart");
        if (alleStartButton) {
            alleStartButton.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "alleStart", quelle: "haupt" });
                }
            });
        }

        const alleStopButton = document.getElementById("aufnahmeAlleStop");
        if (alleStopButton) {
            alleStopButton.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "alleStop", quelle: "haupt" });
                }
            });
        }

        const alleVorwaertsButton = document.getElementById("aufnahmeAlleVorwaerts");
        if (alleVorwaertsButton) {
            alleVorwaertsButton.addEventListener("click", () => {
                if (kanal) {
                    kanal.postMessage({ type: "alleVorwaerts", quelle: "haupt" });
                }
            });
        }

        window.addEventListener("beforeunload", () => {
            if (kanal) {
                kanal.close();
            }
        });

        document.body.classList.remove("aufnahme-kompakt");
        setzeMetronomStatus(false);
        setzeZoomStatus(zoomProzent);
    }

    function setzeAnsicht(kompakt) {
        kompaktAktiv = Boolean(kompakt);
        document.body.classList.toggle("aufnahme-kompakt", kompaktAktiv);

        const status = document.getElementById("aufnahmeAnsichtStatus");
        if (status) {
            status.textContent = kompaktAktiv ? "Ansicht: Kompakt" : "Ansicht: Normal";
        }

        const button = document.getElementById("aufnahmeAnsichtToggle");
        if (button) {
            button.textContent = kompaktAktiv ? "Normal" : "Kompakt";
        }

        for (let index = 0; index < canvasIds.length; index += 1) {
            if (spurDaten[index]) {
                baueSpurBild(index);
            }
        }
        baueAudioSpurRaster();

        zeichneGemeinsamenCursor();
    }

    function initialisiereLeeresRaster() {
        for (let index = 0; index < canvasIds.length; index += 1) {
            if (!spurDaten[index]) {
                spurDaten[index] = {};
            }
            if (!Array.isArray(spurDaten[index].noteEvents)) {
                spurDaten[index].noteEvents = [];
            }
            spurDaten[index].isPlaying = false;
            spurDaten[index].isRecording = false;
            spurDaten[index].tempoFaktor = 1;
            spurCursor[index] = 0;
            zeichneRasterUnabhaengig(index);
            baueSpurBild(index);
        }
        baueAudioSpurRaster();

        zeichneGemeinsamenCursor();
    }

    document.addEventListener("DOMContentLoaded", () => {
        initialisiereLeeresRaster();
        initialisiereBedienung();
        initialisiereWiederholungsSteuerung();
        initialisiereResize();
        initialisiereZoomMausrad();
        initialisiereScrollSynchronisation();
        initialisiereKanal();
        // Bei manchen Browsern stehen Breiten erst nach dem ersten Layout stabil bereit.
        requestAnimationFrame(() => {
            initialisiereLeeresRaster();
        });
        letzterSnapshotMs = performance.now();
        requestAnimationFrame(aktualisiereCursorFortlaufend);
    });
})();
