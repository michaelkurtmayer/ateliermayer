---
# Infrastructure énergétique au Québec: Québec's electricity, its transmission lines and
# hydroelectric plants, and its supply and demand through the year. Since 8 Dec (his
# "publish all of it" in the website session), at his ask in the Brand's layers session: "I want this map plus the energy
# diagram, which we just made, to fit into a new project called Energy Infrastructure in
# Quebec". The name in French in every language, like the other project names, in the
# singular at his word ("It shouldn't be a plural"), like Infrastructure touristique au
# Québec; DeepL gave "Les infrastructures énergétiques au Québec" each time it was asked
# (as "Energy Infrastructure in Quebec"), the article dropped per his ask of 21 Nov ("remove
# the le, la and l' from the project names"). Set up first as "Infrastructures énergétiques
# au Québec" (folder infrastructures-energetiques-au-quebec), never published.
# FR/DE text translated from the English with DeepL.
# Web images live in ./images/ next to this file (full-resolution
# originals are in /originals/infrastructure-energetique-au-quebec). To add one, drop it
# in ./images/ and add an entry under "images:".

title: Infrastructure énergétique au Québec
# Second on the Work page, after Infrastructure touristique au Québec: the province's scale
order: 1
year: '2026'
location: Québec

# Type, one of: Cultural, Hospitality, Infrastructure, Research, Residential, Transportation
#   FR: Culturel, Hôtellerie, Infrastructure, Recherche, Résidentiel, Transport
#   DE: Kultur, Hotellerie, Infrastruktur, Forschung, Wohnen, Verkehr
# Research, like the other two studies (Infrastructure touristique au Québec, Vallée de la Matapédia)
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

# The page's description for search engines. FR/DE from DeepL (asked a second time as "links
# to the neighbouring provinces and states": "links to its neighbours" came back in German as
# neighbouring countries).
summary:
  fr: 'L’électricité au Québec : ses lignes de transport, ses centrales hydroélectriques et ses interconnexions avec les provinces et les États voisins, ainsi que l’évolution de l’offre et de la demande au cours d’une année.'
  en: 'Québec’s electricity: its transmission lines, hydroelectric plants and links to the neighbouring provinces and states, and its supply and demand through a year.'
  de: 'Die Stromversorgung in Québec: die Übertragungsleitungen, Wasserkraftwerke und Verbindungen zu den benachbarten Provinzen und Bundesstaaten sowie Angebot und Nachfrage im Jahresverlauf.'

# Leave a blank line between paragraphs.
text:
  fr: |
    [Description du projet à venir : emplacement, programme, concept et construction. Deux à quatre courts paragraphes.]
  en: |
    [Project description to come: site, programme, concept and construction. Two to four short paragraphs.]
  de: |
    [Projektbeschreibung folgt: Standort, Programm, Konzept und Bauausführung. Zwei bis vier kurze Absätze.]

# size: full (whole width), half (two side by side) or half-right (one image on the right half)
# src2x: drawings only, the same drawing at twice the size; both files are then
#   served exactly as exported (never recompressed), so the lines stay crisp
# caption: a simple name (never the sheet title), shown in the left column of
#   the project page and used as alt text; scale: shown under it (drawings only).
#   FR/DE from DeepL, asked as "<name>, <scale>" so it reads them as drawings.
images:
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
---
