---
# Infrastructure au Québec: the thesis research, everything on the site that is not one of the three
# buildings. Named Recherche when set up; renamed 11 Dec (his words in the website session: "Change the
# project name to Infrastructure au Québec. Make sure we are capitalizing project name according to
# French title grammar rules"): a capital on the first word and on proper nouns only.
# (since 11 Dec, his "Publish everything" in the website session; his words in the website projects restructure session, 10 Dec: "I want
# us really to have just 4 projects, the 3 buildings, and then like a research project. ... I want
# you to cluster all of the other drawings and diagrams and stuff into a new project called
# Recherche. Which will house everything else that's on the website." / "Recherche will go at the
# bottom of all three." / "The abstract will lead recherche."). The title is his, in French in
# every language like the other project names. It takes in the four projects Infrastructure
# touristique au Québec, Infrastructure énergétique au Québec, Vallée de la Matapédia and
# Aménagement de Routhierville (their old addresses forward here, see astro.config.mjs), in that
# order after the abstract. Not brought over: the spruce availability diagram (his words: "the wood
# diagram stays off of recherche"; each building gets its own version instead) and Aménagement's
# site plan and site sections A and B (given out to the three buildings, each with only itself in
# black; his words in the website session, 11 Dec: "Yes, the combined site plans and section should
# come off when the 4 projects go live."). Each image's notes below come from its old project file, unchanged.
# FR/DE text translated from the English with DeepL.

title: Infrastructure au Québec
order: 7
year: '2026'
location: Québec

# Type, one of: Cultural, Hospitality, Infrastructure, Research, Residential, Transportation
#   FR: Culturel, Hôtellerie, Infrastructure, Recherche, Résidentiel, Transport
#   DE: Kultur, Hotellerie, Infrastruktur, Forschung, Wohnen, Verkehr
# Research, as the three research projects it takes in.
type:
  fr: Recherche
  en: Research
  de: Forschung

status:
  fr: En cours
  en: In progress
  de: In Bearbeitung

context:
  fr: Mémoire de maîtrise « Railway-Oriented Tourism », Harvard Graduate School of Design
  en: Thesis “Railway-Oriented Tourism”, Harvard Graduate School of Design
  de: Masterarbeit „Railway-Oriented Tourism“, Harvard Graduate School of Design

# The page's description for search engines: the abstract's first paragraph, his words, in the
# DeepL translations below.
summary:
  fr: 'Cette thèse propose de concevoir les bâtiments selon les mêmes principes que les économies touristiques, en assurant leur robustesse grâce à la redondance des éléments structuraux et des infrastructures touristiques.'
  en: 'This thesis suggests designing buildings the same way as tourism economies, by providing robustness through redundancy of structural members and tourism infrastructure.'
  de: 'Diese Arbeit schlägt vor, Gebäude nach dem Vorbild der Tourismuswirtschaft zu entwerfen, indem durch Redundanz der Bauteile und der touristischen Infrastruktur Robustheit gewährleistet wird.'

# Leave a blank line between paragraphs.
text:
  fr: |
    [Description du projet à venir : emplacement, programme, concept et construction. Deux à quatre courts paragraphes.]
  en: |
    [Project description to come: site, programme, concept and construction. Two to four short paragraphs.]
  de: |
    [Projektbeschreibung folgt: Standort, Programm, Konzept und Bauausführung. Zwei bis vier kurze Absätze.]

# No cover: the project page and the Work page thumbnails start with the abstract.
#
# size: full (whole width), half (two side by side) or half-right (one image on the right half)
# src2x: drawings only, the same drawing at twice the size; both files are then
#   served exactly as exported, never recompressed
# caption: a simple name (never the sheet title), shown in the left column of
#   the project page; the scale on the line below
images:
  # From Aménagement de Routhierville:
  # His six site-visit photographs, the covered bridge's two 1:50 elevations and the
  # spruce availability diagram were taken off on 20 Nov, his call; the photos are in
  # Mayer_Thesis_Fall2026/Content/Site_Visit, the drawings in the thesis folder.
  # The thesis abstract, as live text in the bio's type. Text: Mayer_Thesis_Fall2026/
  # Writing/Abstract/abstract_round29.html (14 Nov), word for word, in English,
  # without the name and advisor lines (his call, 17 Nov).
  # abstract.png is only its Work page thumbnail (tools/abstract-sheet/render.mjs).
  # Since 11 Dec (his "Publish everything") in all three languages, shown in the page's language: the
  # English as before; French and German from the DeepL translations of abstract_round29.html
  # made 10 Dec (Writing/Abstract/abstract_round29_FR.md and _DE.md, their notes at the top of
  # each file), without the advisor line, like the English. French: "bateau de Thésée", "Construit
  # en 1931 selon le type Town élaboré" and "chevilles" are his or that session's changes. German:
  # three wordings flagged to him there, not confirmed yet. 11 Dec, his change (website session:
  # "Remove \"der Les\" in the German version of the abstract and replace with der"): "entlang der
  # Routes touristiques du Québec" in the title and the last paragraph, in place of DeepL's "der Les
  # Routes". abstract.png stays English.
  - src: ./images/abstract.png
    size: full
    caption: { fr: 'Résumé', en: 'Abstract', de: 'Zusammenfassung' }
    textSlide:
      fr: |
        Concevoir le bateau de Thésée : la robustesse par la redondance le long des *Routes touristiques du Québec*

        Cette thèse propose de concevoir les bâtiments selon les mêmes principes que les économies touristiques, en assurant leur robustesse grâce à la redondance des éléments structuraux et des infrastructures touristiques.

        En 2009, le pont couvert de Routhierville a été classé monument historique et a fait l’objet de travaux de restauration au cours des années suivantes. Construit en 1931 selon le type Town élaboré, ce pont a été conçu pour être édifié à partir de bois d’œuvre local par des charpentiers de la région, dont les éléments ont été assemblés par des chevilles pour former un treillis capable de franchir des distances impressionnantes. En raison des multiples voies de charge, aucun élément n’est critique, et les éléments peuvent être facilement retirés et remplacés dans le cadre de l’entretien. Dans le cadre de la conception axée sur l’entretien, cette thèse applique la logique de construction de ce pont à trois nouveaux bâtiments servant de prototypes pour le « bateau de Thésée » : des assemblages redondants en bois léger conçus de manière à ce que les éléments puissent être remplacés en permanence à mesure qu’ils se détériorent, afin d’éviter l’obsolescence structurelle. Les remplacements pourraient être effectués par des travailleurs locaux, avec du bois local dont les dimensions correspondraient à ce que la forêt voisine pourrait raisonnablement fournir.

        Cette thèse examine le cas de Routhierville comme l’une des nombreuses étapes susceptibles d’être aménagées le long des *Routes touristiques du Québec* afin de favoriser le développement économique régional. S’inspirant du succès des Routes touristiques nationales de la Norvège, cette thèse propose de développer des infrastructures touristiques le long des lignes ferroviaires de voyageurs existantes afin d’accroître la fréquentation et de soutenir les économies régionales. À Routhierville, la construction d’une nouvelle gare, d’une auberge et d’un musée de la foresterie est proposée afin de favoriser un tourisme ferroviaire confortable au sein de la région touristique de la Gaspésie, qui accueille déjà plus de 700 000 touristes dépendants de l’auto chaque été.
      en: |
        Designing the Ship of Theseus: Robustness through Redundancy along *Les Routes touristiques du Québec*

        This thesis suggests designing buildings the same way as tourism economies, by providing robustness through redundancy of structural members and tourism infrastructure.

        In 2009, the covered bridge of Routhierville was designated a historic monument and underwent restoration in the following years. A 1931 Québec Town truss, the bridge was designed to be built of local timber by local carpenters, pinned together into a lattice to span impressive distances. Because of the multiple load paths, no single piece is critical, and members could be easily removed and replaced under maintenance conditions. Within the framework of design for maintenance, this thesis applies the bridge’s construction logic to three new buildings as prototypes for the Ship of Theseus: redundant light timber assemblies designed so that members could be perpetually replaced as they decay, to prevent structural obsolescence. The replacements could be made by local workers, with local timber sized to what the nearby forest could reasonably supply.

        This thesis looks at Routhierville as one of many stops that could be developed along *Les Routes touristiques du Québec* to promote regional economic development. Drawing on the success of Norway’s National Tourist Routes, this thesis proposes developing tourism infrastructure along existing passenger railways to simultaneously increase ridership and support regional economies. In Routhierville, a new train station, inn, and forestry museum are proposed to support comfortable tourism by rail within the Gaspésie touristic region, which already hosts over 700,000 car-dependent tourists each summer.
      de: |
        Das Schiff des Theseus entwerfen: Robustheit durch Redundanz entlang der *Routes touristiques du Québec*

        Diese Arbeit schlägt vor, Gebäude nach dem Vorbild der Tourismuswirtschaft zu entwerfen, indem durch Redundanz der Bauteile und der touristischen Infrastruktur Robustheit gewährleistet wird.

        Im Jahr 2009 wurde die überdachte Brücke von Routhierville zum historischen Denkmal erklärt und in den folgenden Jahren restauriert. Die Brücke, ein Fachwerkbau nach dem „Québec Town“-Prinzip aus dem Jahr 1931, war so konzipiert, dass sie aus lokalem Holz von örtlichen Zimmerleuten errichtet und zu einem Fachwerk zusammengefügt wurde, um beeindruckende Spannweiten zu überbrücken. Aufgrund der vielfältigen Lastwege ist kein einzelnes Bauteil kritisch, und die Bauteile konnten im Rahmen von Instandhaltungsmaßnahmen leicht entfernt und ersetzt werden. Im Rahmen des „Design for Maintenance“ wendet diese Arbeit die Konstruktionslogik der Brücke auf drei neue Gebäude als Prototypen für das „Schiff des Theseus“ an: redundante Leichtbau-Holzkonstruktionen, die so konzipiert sind, dass Bauteile bei Verfall fortlaufend ausgetauscht werden können, um eine strukturelle Veralterung zu verhindern. Die Austauscharbeiten könnten von lokalen Handwerkern durchgeführt werden, wobei das lokale Holz so dimensioniert wäre, dass es in angemessener Menge aus den nahegelegenen Wäldern bezogen werden könnte.

        Diese Arbeit betrachtet Routhierville als eine von vielen Stationen, die entlang der *Routes touristiques du Québec* ausgebaut werden könnten, um die regionale Wirtschaftsentwicklung zu fördern. Ausgehend vom Erfolg der norwegischen „National Tourist Routes“ schlägt diese Arbeit vor, die touristische Infrastruktur entlang bestehender Personenzugstrecken auszubauen, um gleichzeitig die Fahrgastzahlen zu steigern und die regionale Wirtschaft zu stärken. In Routhierville werden ein neuer Bahnhof, ein Gasthaus und ein Forstmuseum vorgeschlagen, um einen komfortablen Schienentourismus in der Tourismusregion Gaspésie zu ermöglichen, die bereits jeden Sommer über 700.000 auf das Auto angewiesene Touristen empfängt.
  # From Infrastructure touristique au Québec:
  # Map 14c, VIA Rail's three federally mandated routes in Québec (Montréal–Senneterre,
  # Montréal–Jonquière, Montréal–Gaspé; Matapédia–Gaspé, being rebuilt, dashed), every
  # stop named, over population density by municipality in stipple (2021 census).
  # Drawings/Map_VIAMandatedRoutes_A1_1-1500000.pdf (QGIS, A1, 20 Nov), legend removed
  # (his ask in the Minard session: "remove the legend and send the drawing to the website
  # session for a new project called Les Routes touristiques du Québec"). Web files from
  # Drawings/Sections_v6g/Web_2026-11-17/export_web.py (Map_VIAMandatedRoutes), cropped to
  # the QGIS map frame, copied unchanged. Caption: what the map shows (his ask, 20 Nov,
  # "please add the right caption", after a plain "Map"), from DeepL asked as "Federally
  # mandated VIA Rail routes and stops, 1:1,500,000" (with a placeholder for VIA Rail it
  # came back as "la ligne" / "der Linie"). Scale from DeepL too, the number written
  # each language's way (French with no-break spaces).
  - src: ./images/map-via-routes.jpg
    src2x: ./images/map-via-routes@2x.jpg
    size: full
    caption: { fr: 'Itinéraires et arrêts de VIA Rail imposés par le gouvernement fédéral', en: 'Federally mandated VIA Rail routes and stops', de: 'Von der Bundesregierung vorgeschriebene VIA Rail-Strecken und -Haltestellen' }
    scale: { fr: '1:1 500 000', en: '1:1,500,000', de: '1:1.500.000' }
  # Map 14d, the companion to 14c on the same base: Tourisme Québec's 19 signed tourist
  # routes (named on leaders) and Bonjour Québec's 34 itineraries, one bold dashed line,
  # over population density in stipple; no trains. Drawings/Map_TouristRoutesPopulation_
  # A1_1-1500000.pdf (QGIS, A1, 20 Nov), sent from the Minard session (his words there:
  # "send this to website session"). Web files from export_web.py
  # (Map_TouristRoutesPopulation), cropped to the QGIS map frame, copied unchanged.
  # Caption from DeepL, asked as "Tourist routes and itineraries, 1:1,500,000".
  - src: ./images/map-tourist-routes.jpg
    src2x: ./images/map-tourist-routes@2x.jpg
    size: full
    caption: { fr: 'Circuits et itinéraires touristiques', en: 'Tourist routes and itineraries', de: 'Touristische Routen und Reiserouten' }
    scale: { fr: '1:1 500 000', en: '1:1,500,000', de: '1:1.500.000' }
  # Two VIA Rail gap diagrams, A5 spreads like the Ocean week diagram (Drawings/
  # Diagrams_Gap_2026-11-18/Diagram_PassengersWhoPays and Diagram_RailRoad_A5spread.pdf,
  # Rhino, 20 Nov), sent from the subsidy session (his words there: "publish these two
  # graphs to the tourist infrastructure project"), in that order. No title, axis, key or
  # source on the drawings, on purpose; the routes and years are written on them. Web files
  # from export_web.py (whole page), copied unchanged.
  # 21 Nov: their stipple versions replace them under the same file names (same data, layout
  # and order; the Government of Canada share and the roads in the timetable diagram's
  # stipple, the trains as outlined white boxes): Diagram_PassengersWhoPays_Stipple and
  # Diagram_RailRoad_Stipple_A5spread.pdf, from the subsidy session (his words there: "put
  # the line back and publish", and "Yes, replace"). The 20 Nov web files are kept in
  # Web_2026-11-17 (Diagram_PassengersWhoPays.jpg, Diagram_RailRoad.jpg and their @2x) to
  # swap back. Captions unchanged.
  # Captions: a simple name (the site's rule), with the sources on a data line, as the
  # spruce diagram had (the session's longer captions are in its message, 20 Nov). FR/DE
  # from DeepL; the first German caption asked as "Passengers per year and who pays for
  # each train" (the first phrasing came back with the wrong word order); MTMD and
  # "Débit de circulation" (its dataset) kept out with placeholders.
  - src: ./images/diagram-passengers-who-pays.jpg
    src2x: ./images/diagram-passengers-who-pays@2x.jpg
    size: full
    caption: { fr: 'Nombre de passagers par année et qui assume les coûts de chaque train', en: 'Passengers a year and who pays for each train', de: 'Fahrgastzahlen pro Jahr und wer für den jeweiligen Zug bezahlt' }
    credit:
      fr: 'Données : VIA Rail, rapports annuels de 2025 et 2013'
      en: 'Data: VIA Rail, Annual Reports 2025 and 2013'
      de: 'Daten: VIA Rail, Jahresberichte 2025 und 2013'
  - src: ./images/diagram-rail-road.jpg
    src2x: ./images/diagram-rail-road@2x.jpg
    size: full
    caption: { fr: 'Nombre annuel de passagers de train et de véhicules routiers', en: 'Train passengers and road vehicles a year', de: 'Zugfahrgäste und Straßenfahrzeuge pro Jahr' }
    credit:
      fr: 'Données : VIA Rail, rapports annuels de 2025 et 2013; MTMD, Débit de circulation'
      en: 'Data: VIA Rail, Annual Reports 2025 and 2013; MTMD, Débit de circulation'
      de: 'Daten: VIA Rail, Jahresberichte 2025 und 2013; MTMD, Débit de circulation'
  # From Infrastructure énergétique au Québec:
  # Map 14e, Québec's transmission lines in three voltage classes (735 kV solid, 315–450 kV
  # dashed, 120–230 kV dotted), its hydroelectric plants (open circles) and the interconnections
  # into Ontario, New Brunswick, New York, Vermont and Maine (each ending in a black dot), over
  # population density in stipple; the same base, frame and scale as maps 14c and 14d. No legend.
  # Drawings/Map_HydroLinesPopulation_A1_1-1500000.pdf (QGIS, A1, 600 dpi, 8 Dec), sent by the
  # Brand's layers session (his words there: "Send this to the website session"). Web files from
  # export_web.py (Map_HydroLinesPopulation), cropped to the QGIS map frame (the sheet's title,
  # "Electricity Transmission Lines and Hydroelectric Plants: Québec", left off), copied unchanged.
  # Since 8 Dec (his "publish all of it" in the website session). Caption: what the map shows, as for 14c and 14d (not his
  # words yet), from DeepL asked as "Transmission lines and hydroelectric plants, 1:1,500,000".
  # Credit: OpenStreetMap's ODbL asks for "© OpenStreetMap contributors" with a link to its
  # copyright page (its French and German pages for FR and DE); the population is Statistics
  # Canada's 2021 census (its open licence asks for the source); the borders (Natural Earth)
  # are public domain. FR/DE from DeepL, asked as "Data: © OpenStreetMap contributors; Statistics
  # Canada, 2021 Census".
  - src: ./images/map-transmission-lines.jpg
    src2x: ./images/map-transmission-lines@2x.jpg
    size: full
    caption: { fr: 'Lignes de transport d’électricité et centrales hydroélectriques', en: 'Transmission lines and hydroelectric plants', de: 'Stromleitungen und Wasserkraftwerke' }
    scale: { fr: '1:1 500 000', en: '1:1,500,000', de: '1:1.500.000' }
    credit:
      fr: 'Données : [© Contributeurs d’OpenStreetMap](https://www.openstreetmap.org/copyright/fr); Statistique Canada, Recensement de 2021'
      en: 'Data: [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright); Statistics Canada, 2021 Census'
      de: 'Daten: [© OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright/de); Statistics Canada, Volkszählung 2021'
  # Since 8 Dec (his "publish all of it" in the website session): moved here from Vallée de la Matapédia, where it was live from
  # 8 Dec (commit 5de8bd6, his "Publish"), with the caption and credit changes below (his words in the
  # Brand's layers session: "The energy diagram should be removed from the Valley Dilemmatpedia page").
  # Québec's electricity through a year, week by week. 52 bars,
  # each the week's average demand in Québec, split by that week's share of each source in
  # Québec's generation (hydro in stipple 92.7 %, wind 4.7 %, other renewables 2.6 %: biomass,
  # biogas, small hydro, solar); the line is supply, the average generation in Québec that week.
  # 2023, shown from 1 July so the winter sits in the middle. Thermal (one plant, under 0.01 %),
  # imports and exports not drawn. Laid out like the Vallée de la Matapédia page's two diagrams (250 × 144 mm on the
  # A5 spread, same frame, ticks, dashes, 6 pt type, 0.09 lines). Sent by the subsidy session
  # (his words there: "Send to website session, under matapedia project"), placed after the
  # spruce diagram at its suggestion. Drawings/Energy_Supply/Diagram_EnergySupply_A5spread_600dpi_
  # 2026-12-08.png, a Python preview at 600 dpi (no Rhino print yet; a later print gets a new
  # name), exported whole by export_web.py (Diagram_EnergySupply), not upscaled.
  # Caption: the first clause of the subsidy session's draft (not his words yet); FR/DE from
  # DeepL. Credit as CC BY-NC 4.0 asks (source and a link to the licence), like the spruce
  # one; data: Hydro-Québec open data, "Historique de la demande d'électricité au Québec" and
  # "Historique des sources d'électricité au Québec", 2023, hourly. NC = non-commercial only.
  # Since 8 Dec (his "publish all of it" in the website session): the full credit (his words: "Credit the energy diagram"),
  # in place of the short one live since 5de8bd6 ("Data: Hydro-Québec, CC BY-NC 4.0"): CC BY-NC
  # 4.0 also asks for a link to the source and a note that the data were changed (hourly data
  # averaged by week), so the source links to Hydro-Québec's open data page (French page for FR,
  # English for EN and DE; it has no German) and "adapted" is added. Licence checked on
  # hydroquebec.com (documents-donnees/donnees-ouvertes/licence.html and the demand dataset's
  # page: CC-BY-NC 4.0). FR/DE from DeepL, asked as "Data: Hydro-Québec open data, 2023, adapted".
  # Since 8 Dec (his "publish all of it" in the website session): the caption his ("Change the caption to energy supply and
  # demand in Quebec"), in place of the subsidy session's "Québec's electricity through a year,
  # week by week" (live since 5de8bd6); FR/DE from DeepL, asked as "Energy supply and demand in Québec".
  - src: ./images/diagram-energy-supply.jpg
    src2x: ./images/diagram-energy-supply@2x.jpg
    size: full
    caption: { fr: 'L’offre et la demande d’énergie au Québec', en: 'Energy supply and demand in Québec', de: 'Energieangebot und -nachfrage in Québec' }
    credit:
      fr: 'Données : [données ouvertes d’Hydro-Québec](https://www.hydroquebec.com/documents-donnees/donnees-ouvertes/), 2023, adaptées, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.fr)'
      en: 'Data: [Hydro-Québec open data](https://www.hydroquebec.com/documents-data/open-data/), 2023, adapted, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)'
      de: 'Daten: [Open Data von Hydro-Québec](https://www.hydroquebec.com/documents-data/open-data/), 2023, angepasst, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.de)'
  # From Vallée de la Matapédia (without the spruce availability diagram):
  # Map 16, the Matapédia valley at 1:100,000, Lac Matapédia to the Restigouche: the river
  # and lakes in black, the forest in stipple (NRCan land cover 2020) with every harvest
  # since 1970 left open, 20 m contours, logging roads dashed, CN's Mont-Joli Subdivision,
  # VIA's four stops and Routhierville's disc. Drawings/Map_MatapediaValley_A1_1-100000.pdf
  # (QGIS, A1 portrait, 21 Nov, no legend), sent from the valley session (GIS/README_Map16_
  # MatapediaValley.md). Web files from export_web.py (Map_MatapediaValley), cropped to the
  # QGIS map frame (title lines dropped), copied unchanged. Reprinted 21 Nov (his words:
  # "dont make the routhierville point bigger than the rest": the stops' 2.8 mm dot) and
  # again ("make sure the railway passes over the river": a white band under the rail at
  # its four crossings of the river), exported again each time. Caption his, in French (21 Nov, via the valley session: "change the
  # caption to Exploitation forestière autour de la Matapédia"; it replaced "Railway and
  # river through logged forest"); English from DeepL (FR to EN), German from DeepL from
  # that English, asked as "Logging around the Matapédia River, 1:100,000".
  - src: ./images/map-matapedia-valley.jpg
    src2x: ./images/map-matapedia-valley@2x.jpg
    size: full
    caption: { fr: 'Exploitation forestière autour de la Matapédia', en: 'Logging around the Matapédia River', de: 'Holzeinschlag im Gebiet um den Matapédia-Fluss' }
    scale: { fr: '1:100 000', en: '1:100,000', de: '1:100.000' }
  # VIA's Ocean, Montréal–Halifax, 20–26 July 2025, as a timetable graph: the trains
  # (thin lines), the night (stipple) and each train passing Routhierville (black
  # circles). Exported whole, as an A5 spread (Drawings/Diagrams_Gap_2026-11-18), 18 Nov.
  # Caption his (20 Nov): "timetable diagram of VIA Rail's Ocean line (use the right
  # terms)": the Ocean is VIA's train (its French name is l'Océan, as on viarail.ca/fr),
  # the line is CN's, so "train". FR/DE from DeepL, asked as "Timetable diagram of VIA
  # Rail's Ocean train"; in French the name went in through a placeholder (DeepL kept
  # the English « Ocean »), German keeps the English name as DeepL gave it.
  # Moved here from the Aménagement page 21 Nov (his words: "timetable only on new project").
  - src: ./images/diagram-ocean-week.jpg
    src2x: ./images/diagram-ocean-week@2x.jpg
    size: full
    caption: { fr: 'Schéma des horaires du train l’Océan de VIA Rail', en: 'Timetable diagram of VIA Rail’s Ocean train', de: 'Fahrplandiagramm des „Ocean“-Zugs von VIA Rail' }
---
