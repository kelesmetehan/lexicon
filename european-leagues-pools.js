/* 2025/26 domestic league pools. Transfermarkt competition pages verified 2026-07-26. */
const LL_MULTI_LEAGUE_DATA_VERSION=2;
const LL_COUNTRY_META={"TUR":{"country":"Türkiye","flag":"🇹🇷","tier1Label":"Süper Lig","tier2Label":"TFF 1. Lig","cupName":"Ziraat Türkiye Kupası","promoteDirect":2,"promotePlayoff":1,"relegate":3},"ENG":{"country":"İngiltere","flag":"🏴","tier1Label":"Premier League","tier2Label":"Championship","cupName":"FA Cup","promoteDirect":2,"promotePlayoff":1,"relegate":3},"GER":{"country":"Almanya","flag":"🇩🇪","tier1Label":"Bundesliga","tier2Label":"2. Bundesliga","cupName":"DFB-Pokal","promoteDirect":2,"promotePlayoff":1,"relegate":3},"ESP":{"country":"İspanya","flag":"🇪🇸","tier1Label":"La Liga","tier2Label":"Segunda División","cupName":"Copa del Rey","promoteDirect":2,"promotePlayoff":1,"relegate":3},"FRA":{"country":"Fransa","flag":"🇫🇷","tier1Label":"Ligue 1","tier2Label":"Ligue 2","cupName":"Coupe de France","promoteDirect":2,"promotePlayoff":1,"relegate":3},"ITA":{"country":"İtalya","flag":"🇮🇹","tier1Label":"Serie A","tier2Label":"Serie B","cupName":"Coppa Italia","promoteDirect":2,"promotePlayoff":1,"relegate":3},"NED":{"country":"Hollanda","flag":"🇳🇱","tier1Label":"Eredivisie","tier2Label":"Eerste Divisie","cupName":"KNVB Beker","promoteDirect":2,"promotePlayoff":1,"relegate":3},"POR":{"country":"Portekiz","flag":"🇵🇹","tier1Label":"Liga Portugal","tier2Label":"Liga Portugal 2","cupName":"Taça de Portugal","promoteDirect":2,"promotePlayoff":1,"relegate":3}};
const LL_TIER1_POOLS={"ENG":[{"name":"Manchester City","short":"MAN","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/281.png","logoId":281,"country":"ENG","tier":"domestic-tier1"},{"name":"Arsenal FC","short":"ARS","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/11.png","logoId":11,"country":"ENG","tier":"domestic-tier1"},{"name":"Chelsea FC","short":"CHE","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/631.png","logoId":631,"country":"ENG","tier":"domestic-tier1"},{"name":"Liverpool FC","short":"LIV","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/31.png","logoId":31,"country":"ENG","tier":"domestic-tier1"},{"name":"Manchester United","short":"MAN","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/985.png","logoId":985,"country":"ENG","tier":"domestic-tier1"},{"name":"Tottenham Hotspur","short":"TOT","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/148.png","logoId":148,"country":"ENG","tier":"domestic-tier1"},{"name":"Newcastle United","short":"NEW","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/762.png","logoId":762,"country":"ENG","tier":"domestic-tier1"},{"name":"AFC Bournemouth","short":"AFC","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/989.png","logoId":989,"country":"ENG","tier":"domestic-tier1"},{"name":"Nottingham Forest","short":"NOT","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/703.png","logoId":703,"country":"ENG","tier":"domestic-tier1"},{"name":"Brighton & Hove Albion","short":"BRI","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1237.png","logoId":1237,"country":"ENG","tier":"domestic-tier1"},{"name":"Aston Villa","short":"AST","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/405.png","logoId":405,"country":"ENG","tier":"domestic-tier1"},{"name":"Crystal Palace","short":"CRY","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/873.png","logoId":873,"country":"ENG","tier":"domestic-tier1"},{"name":"Brentford FC","short":"BRE","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1148.png","logoId":1148,"country":"ENG","tier":"domestic-tier1"},{"name":"Everton FC","short":"EVE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/29.png","logoId":29,"country":"ENG","tier":"domestic-tier1"},{"name":"Sunderland AFC","short":"SUN","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/289.png","logoId":289,"country":"ENG","tier":"domestic-tier1"},{"name":"Leeds United","short":"LEE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/399.png","logoId":399,"country":"ENG","tier":"domestic-tier1"},{"name":"Fulham FC","short":"FUL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/931.png","logoId":931,"country":"ENG","tier":"domestic-tier1"},{"name":"Ipswich Town","short":"PSW","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/677.png","logoId":677,"country":"ENG","tier":"domestic-tier1"},{"name":"Coventry City","short":"COV","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/990.png","logoId":990,"country":"ENG","tier":"domestic-tier1"},{"name":"Hull City","short":"HUL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3008.png","logoId":3008,"country":"ENG","tier":"domestic-tier1"}],"GER":[{"name":"Bayern Munich","short":"BAY","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/27.png","logoId":27,"country":"GER","tier":"domestic-tier1"},{"name":"RB Leipzig","short":"RBL","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/23826.png","logoId":23826,"country":"GER","tier":"domestic-tier1"},{"name":"Borussia Dortmund","short":"BOR","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/16.png","logoId":16,"country":"GER","tier":"domestic-tier1"},{"name":"Bayer 04 Leverkusen","short":"BAY","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/15.png","logoId":15,"country":"GER","tier":"domestic-tier1"},{"name":"VfB Stuttgart","short":"VFB","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/79.png","logoId":79,"country":"GER","tier":"domestic-tier1"},{"name":"Eintracht Frankfurt","short":"EIN","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/24.png","logoId":24,"country":"GER","tier":"domestic-tier1"},{"name":"TSG 1899 Hoffenheim","short":"TSG","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/533.png","logoId":533,"country":"GER","tier":"domestic-tier1"},{"name":"SC Freiburg","short":"SCF","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/60.png","logoId":60,"country":"GER","tier":"domestic-tier1"},{"name":"Hamburger SV","short":"HAM","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/41.png","logoId":41,"country":"GER","tier":"domestic-tier1"},{"name":"SV Werder Bremen","short":"SVW","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/86.png","logoId":86,"country":"GER","tier":"domestic-tier1"},{"name":"FC Augsburg","short":"FCA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/167.png","logoId":167,"country":"GER","tier":"domestic-tier1"},{"name":"1.FSV Mainz 05","short":"1FS","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/39.png","logoId":39,"country":"GER","tier":"domestic-tier1"},{"name":"1.FC Köln","short":"1FC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3.png","logoId":3,"country":"GER","tier":"domestic-tier1"},{"name":"Borussia Mönchengladbach","short":"BOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/18.png","logoId":18,"country":"GER","tier":"domestic-tier1"},{"name":"1.FC Union Berlin","short":"1FC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/89.png","logoId":89,"country":"GER","tier":"domestic-tier1"},{"name":"FC Schalke 04","short":"FCS","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/33.png","logoId":33,"country":"GER","tier":"domestic-tier1"},{"name":"SC Paderborn 07","short":"SCP","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/127.png","logoId":127,"country":"GER","tier":"domestic-tier1"},{"name":"SV 07 Elversberg","short":"SV0","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/64.png","logoId":64,"country":"GER","tier":"domestic-tier1"}],"ESP":[{"name":"Real Madrid","short":"REA","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/418.png","logoId":418,"country":"ESP","tier":"domestic-tier1"},{"name":"FC Barcelona","short":"FCB","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/131.png","logoId":131,"country":"ESP","tier":"domestic-tier1"},{"name":"Atlético de Madrid","short":"ATL","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/13.png","logoId":13,"country":"ESP","tier":"domestic-tier1"},{"name":"Villarreal CF","short":"VIL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1050.png","logoId":1050,"country":"ESP","tier":"domestic-tier1"},{"name":"Real Sociedad","short":"REA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/681.png","logoId":681,"country":"ESP","tier":"domestic-tier1"},{"name":"Real Betis Balompié","short":"REA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/150.png","logoId":150,"country":"ESP","tier":"domestic-tier1"},{"name":"Athletic Bilbao","short":"ATH","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/621.png","logoId":621,"country":"ESP","tier":"domestic-tier1"},{"name":"Celta de Vigo","short":"CEL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/940.png","logoId":940,"country":"ESP","tier":"domestic-tier1"},{"name":"Sevilla FC","short":"SEV","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/368.png","logoId":368,"country":"ESP","tier":"domestic-tier1"},{"name":"Valencia CF","short":"VAL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1049.png","logoId":1049,"country":"ESP","tier":"domestic-tier1"},{"name":"RCD Espanyol Barcelona","short":"RCD","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/714.png","logoId":714,"country":"ESP","tier":"domestic-tier1"},{"name":"Levante UD","short":"LEV","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3368.png","logoId":3368,"country":"ESP","tier":"domestic-tier1"},{"name":"Rayo Vallecano","short":"RAY","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/367.png","logoId":367,"country":"ESP","tier":"domestic-tier1"},{"name":"Elche CF","short":"ELC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1531.png","logoId":1531,"country":"ESP","tier":"domestic-tier1"},{"name":"CA Osasuna","short":"CAO","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/331.png","logoId":331,"country":"ESP","tier":"domestic-tier1"},{"name":"Getafe CF","short":"GET","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3709.png","logoId":3709,"country":"ESP","tier":"domestic-tier1"},{"name":"Deportivo Alavés","short":"DEP","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1108.png","logoId":1108,"country":"ESP","tier":"domestic-tier1"},{"name":"Racing Santander","short":"RAC","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/630.png","logoId":630,"country":"ESP","tier":"domestic-tier1"},{"name":"Deportivo de La Coruña","short":"DEP","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/897.png","logoId":897,"country":"ESP","tier":"domestic-tier1"},{"name":"Málaga CF","short":"MLA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1084.png","logoId":1084,"country":"ESP","tier":"domestic-tier1"}],"FRA":[{"name":"Paris Saint-Germain","short":"PAR","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/583.png","logoId":583,"country":"FRA","tier":"domestic-tier1"},{"name":"RC Strasbourg Alsace","short":"RCS","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/667.png","logoId":667,"country":"FRA","tier":"domestic-tier1"},{"name":"AS Monaco","short":"ASM","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/162.png","logoId":162,"country":"FRA","tier":"domestic-tier1"},{"name":"Olympique Marseille","short":"OLY","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/244.png","logoId":244,"country":"FRA","tier":"domestic-tier1"},{"name":"Olympique Lyon","short":"OLY","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1041.png","logoId":1041,"country":"FRA","tier":"domestic-tier1"},{"name":"Stade Rennais FC","short":"STA","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/273.png","logoId":273,"country":"FRA","tier":"domestic-tier1"},{"name":"LOSC Lille","short":"LOS","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1082.png","logoId":1082,"country":"FRA","tier":"domestic-tier1"},{"name":"RC Lens","short":"RCL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/826.png","logoId":826,"country":"FRA","tier":"domestic-tier1"},{"name":"OGC Nice","short":"OGC","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/417.png","logoId":417,"country":"FRA","tier":"domestic-tier1"},{"name":"FC Toulouse","short":"FCT","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/415.png","logoId":415,"country":"FRA","tier":"domestic-tier1"},{"name":"Paris FC","short":"PAR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10004.png","logoId":10004,"country":"FRA","tier":"domestic-tier1"},{"name":"FC Lorient","short":"FCL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1158.png","logoId":1158,"country":"FRA","tier":"domestic-tier1"},{"name":"AJ Auxerre","short":"AJA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/290.png","logoId":290,"country":"FRA","tier":"domestic-tier1"},{"name":"Stade Brestois 29","short":"STA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3911.png","logoId":3911,"country":"FRA","tier":"domestic-tier1"},{"name":"Angers SCO","short":"ANG","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1420.png","logoId":1420,"country":"FRA","tier":"domestic-tier1"},{"name":"Le Havre AC","short":"LEH","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/738.png","logoId":738,"country":"FRA","tier":"domestic-tier1"},{"name":"ESTAC Troyes","short":"EST","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1095.png","logoId":1095,"country":"FRA","tier":"domestic-tier1"},{"name":"Le Mans FC","short":"LEM","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1164.png","logoId":1164,"country":"FRA","tier":"domestic-tier1"}],"ITA":[{"name":"Inter Milan","short":"NTE","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/46.png","logoId":46,"country":"ITA","tier":"domestic-tier1"},{"name":"Juventus FC","short":"JUV","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/506.png","logoId":506,"country":"ITA","tier":"domestic-tier1"},{"name":"AS Roma","short":"ASR","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/12.png","logoId":12,"country":"ITA","tier":"domestic-tier1"},{"name":"AC Milan","short":"ACM","stars":6,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/5.png","logoId":5,"country":"ITA","tier":"domestic-tier1"},{"name":"SSC Napoli","short":"SSC","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/6195.png","logoId":6195,"country":"ITA","tier":"domestic-tier1"},{"name":"Atalanta BC","short":"ATA","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/800.png","logoId":800,"country":"ITA","tier":"domestic-tier1"},{"name":"Como 1907","short":"COM","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1047.png","logoId":1047,"country":"ITA","tier":"domestic-tier1"},{"name":"Bologna FC 1909","short":"BOL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1025.png","logoId":1025,"country":"ITA","tier":"domestic-tier1"},{"name":"ACF Fiorentina","short":"ACF","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/430.png","logoId":430,"country":"ITA","tier":"domestic-tier1"},{"name":"SS Lazio","short":"SSL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/398.png","logoId":398,"country":"ITA","tier":"domestic-tier1"},{"name":"US Sassuolo","short":"USS","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/6574.png","logoId":6574,"country":"ITA","tier":"domestic-tier1"},{"name":"Udinese Calcio","short":"UDI","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/410.png","logoId":410,"country":"ITA","tier":"domestic-tier1"},{"name":"Parma Calcio 1913","short":"PAR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/130.png","logoId":130,"country":"ITA","tier":"domestic-tier1"},{"name":"Cagliari Calcio","short":"CAG","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1390.png","logoId":1390,"country":"ITA","tier":"domestic-tier1"},{"name":"Genoa CFC","short":"GEN","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/252.png","logoId":252,"country":"ITA","tier":"domestic-tier1"},{"name":"Torino FC","short":"TOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/416.png","logoId":416,"country":"ITA","tier":"domestic-tier1"},{"name":"US Lecce","short":"USL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1005.png","logoId":1005,"country":"ITA","tier":"domestic-tier1"},{"name":"Venezia FC","short":"VEN","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/607.png","logoId":607,"country":"ITA","tier":"domestic-tier1"},{"name":"Frosinone Calcio","short":"FRO","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/8970.png","logoId":8970,"country":"ITA","tier":"domestic-tier1"},{"name":"AC Monza","short":"ACM","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2919.png","logoId":2919,"country":"ITA","tier":"domestic-tier1"}],"NED":[{"name":"PSV Eindhoven","short":"PSV","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/383.png","logoId":383,"country":"NED","tier":"domestic-tier1"},{"name":"Feyenoord Rotterdam","short":"FEY","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/234.png","logoId":234,"country":"NED","tier":"domestic-tier1"},{"name":"Ajax Amsterdam","short":"AJA","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/610.png","logoId":610,"country":"NED","tier":"domestic-tier1"},{"name":"AZ Alkmaar","short":"AZA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1090.png","logoId":1090,"country":"NED","tier":"domestic-tier1"},{"name":"FC Utrecht","short":"FCU","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/200.png","logoId":200,"country":"NED","tier":"domestic-tier1"},{"name":"FC Twente Enschede","short":"FCT","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/317.png","logoId":317,"country":"NED","tier":"domestic-tier1"},{"name":"NEC Nijmegen","short":"NEC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/467.png","logoId":467,"country":"NED","tier":"domestic-tier1"},{"name":"SC Heerenveen","short":"SCH","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/306.png","logoId":306,"country":"NED","tier":"domestic-tier1"},{"name":"FC Groningen","short":"FCG","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/202.png","logoId":202,"country":"NED","tier":"domestic-tier1"},{"name":"Sparta Rotterdam","short":"SPA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/468.png","logoId":468,"country":"NED","tier":"domestic-tier1"},{"name":"Go Ahead Eagles","short":"GOA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1435.png","logoId":1435,"country":"NED","tier":"domestic-tier1"},{"name":"PEC Zwolle","short":"PEC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1269.png","logoId":1269,"country":"NED","tier":"domestic-tier1"},{"name":"Fortuna Sittard","short":"FOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/385.png","logoId":385,"country":"NED","tier":"domestic-tier1"},{"name":"Excelsior Rotterdam","short":"EXC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/798.png","logoId":798,"country":"NED","tier":"domestic-tier1"},{"name":"SC Telstar","short":"SCT","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1434.png","logoId":1434,"country":"NED","tier":"domestic-tier1"},{"name":"SC Cambuur Leeuwarden","short":"SCC","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/133.png","logoId":133,"country":"NED","tier":"domestic-tier1"},{"name":"Willem II Tilburg","short":"WIL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/403.png","logoId":403,"country":"NED","tier":"domestic-tier1"},{"name":"ADO Den Haag","short":"ADO","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1268.png","logoId":1268,"country":"NED","tier":"domestic-tier1"}],"POR":[{"name":"Sporting CP","short":"SCP","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/336.png","logoId":336,"country":"POR","tier":"domestic-tier1"},{"name":"FC Porto","short":"FCP","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/720.png","logoId":720,"country":"POR","tier":"domestic-tier1"},{"name":"SL Benfica","short":"SLB","stars":5,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/294.png","logoId":294,"country":"POR","tier":"domestic-tier1"},{"name":"SC Braga","short":"SCB","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1075.png","logoId":1075,"country":"POR","tier":"domestic-tier1"},{"name":"FC Famalicão","short":"FAM","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3329.png","logoId":3329,"country":"POR","tier":"domestic-tier1"},{"name":"GD Estoril Praia","short":"EST","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1465.png","logoId":1465,"country":"POR","tier":"domestic-tier1"},{"name":"Vitória Guimarães SC","short":"VIT","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2420.png","logoId":2420,"country":"POR","tier":"domestic-tier1"},{"name":"Gil Vicente FC","short":"GIL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2424.png","logoId":2424,"country":"POR","tier":"domestic-tier1"},{"name":"Rio Ave FC","short":"RIO","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2425.png","logoId":2425,"country":"POR","tier":"domestic-tier1"},{"name":"CD Santa Clara","short":"SAN","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2423.png","logoId":2423,"country":"POR","tier":"domestic-tier1"},{"name":"FC Arouca","short":"ARO","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/8024.png","logoId":8024,"country":"POR","tier":"domestic-tier1"},{"name":"FC Alverca","short":"ALV","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2521.png","logoId":2521,"country":"POR","tier":"domestic-tier1"},{"name":"CD Nacional","short":"NAC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/982.png","logoId":982,"country":"POR","tier":"domestic-tier1"},{"name":"Moreirense FC","short":"MOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/979.png","logoId":979,"country":"POR","tier":"domestic-tier1"},{"name":"Casa Pia AC","short":"CAS","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3268.png","logoId":3268,"country":"POR","tier":"domestic-tier1"},{"name":"CF Estrela Amadora","short":"EDA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2431.png","logoId":2431,"country":"POR","tier":"domestic-tier1"},{"name":"Académico Viseu FC","short":"AVI","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/7788.png","logoId":7788,"country":"POR","tier":"domestic-tier1"},{"name":"CS Marítimo","short":"MAR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1301.png","logoId":1301,"country":"POR","tier":"domestic-tier1"}]};
const LL_TIER2_POOLS={"ENG":[{"name":"Southampton FC","short":"SOU","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/180.png","logoId":180,"country":"ENG","tier":"domestic-tier2"},{"name":"Middlesbrough FC","short":"MID","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/641.png","logoId":641,"country":"ENG","tier":"domestic-tier2"},{"name":"Sheffield United","short":"SHE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/350.png","logoId":350,"country":"ENG","tier":"domestic-tier2"},{"name":"Leicester City","short":"LEI","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1003.png","logoId":1003,"country":"ENG","tier":"domestic-tier2"},{"name":"Birmingham City","short":"BIR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/337.png","logoId":337,"country":"ENG","tier":"domestic-tier2"},{"name":"Norwich City","short":"NOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1123.png","logoId":1123,"country":"ENG","tier":"domestic-tier2"},{"name":"Millwall FC","short":"MIL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1028.png","logoId":1028,"country":"ENG","tier":"domestic-tier2"},{"name":"Watford FC","short":"WAT","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1010.png","logoId":1010,"country":"ENG","tier":"domestic-tier2"},{"name":"Swansea City","short":"SWA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2288.png","logoId":2288,"country":"ENG","tier":"domestic-tier2"},{"name":"Stoke City","short":"STO","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/512.png","logoId":512,"country":"ENG","tier":"domestic-tier2"},{"name":"Wrexham AFC","short":"WRE","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1112.png","logoId":1112,"country":"ENG","tier":"domestic-tier2"},{"name":"Bristol City","short":"BRI","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/698.png","logoId":698,"country":"ENG","tier":"domestic-tier2"},{"name":"Queens Park Rangers","short":"QUE","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1039.png","logoId":1039,"country":"ENG","tier":"domestic-tier2"},{"name":"West Bromwich Albion","short":"WES","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/984.png","logoId":984,"country":"ENG","tier":"domestic-tier2"},{"name":"Derby County","short":"DER","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/22.png","logoId":22,"country":"ENG","tier":"domestic-tier2"},{"name":"Preston North End","short":"PRE","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/466.png","logoId":466,"country":"ENG","tier":"domestic-tier2"},{"name":"Blackburn Rovers","short":"BLA","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/164.png","logoId":164,"country":"ENG","tier":"domestic-tier2"},{"name":"Portsmouth FC","short":"POR","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1020.png","logoId":1020,"country":"ENG","tier":"domestic-tier2"},{"name":"Oxford United","short":"OXF","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/988.png","logoId":988,"country":"ENG","tier":"domestic-tier2"},{"name":"Charlton Athletic","short":"CHA","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/358.png","logoId":358,"country":"ENG","tier":"domestic-tier2"},{"name":"Sheffield Wednesday","short":"SHE","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1035.png","logoId":1035,"country":"ENG","tier":"domestic-tier2"},{"name":"West Ham United","short":"WES","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/379.png","logoId":379,"country":"ENG","tier":"domestic-tier2"},{"name":"Wolverhampton Wanderers","short":"WOL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/543.png","logoId":543,"country":"ENG","tier":"domestic-tier2"},{"name":"Burnley FC","short":"BUR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1132.png","logoId":1132,"country":"ENG","tier":"domestic-tier2"}],"GER":[{"name":"Hertha BSC","short":"HER","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/44.png","logoId":44,"country":"GER","tier":"domestic-tier2"},{"name":"Hannover 96","short":"HAN","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/42.png","logoId":42,"country":"GER","tier":"domestic-tier2"},{"name":"1.FC Nuremberg","short":"1FC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4.png","logoId":4,"country":"GER","tier":"domestic-tier2"},{"name":"VfL Bochum","short":"VFL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/80.png","logoId":80,"country":"GER","tier":"domestic-tier2"},{"name":"Karlsruher SC","short":"KAR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/48.png","logoId":48,"country":"GER","tier":"domestic-tier2"},{"name":"Holstein Kiel","short":"HOL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/269.png","logoId":269,"country":"GER","tier":"domestic-tier2"},{"name":"1.FC Kaiserslautern","short":"1FC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2.png","logoId":2,"country":"GER","tier":"domestic-tier2"},{"name":"SV Darmstadt 98","short":"SVD","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/105.png","logoId":105,"country":"GER","tier":"domestic-tier2"},{"name":"SpVgg Greuther Fürth","short":"SPV","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/65.png","logoId":65,"country":"GER","tier":"domestic-tier2"},{"name":"Fortuna Düsseldorf","short":"FOR","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/38.png","logoId":38,"country":"GER","tier":"domestic-tier2"},{"name":"1.FC Magdeburg","short":"1FC","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/187.png","logoId":187,"country":"GER","tier":"domestic-tier2"},{"name":"SG Dynamo Dresden","short":"SGD","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/129.png","logoId":129,"country":"GER","tier":"domestic-tier2"},{"name":"Eintracht Braunschweig","short":"EIN","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/23.png","logoId":23,"country":"GER","tier":"domestic-tier2"},{"name":"Arminia Bielefeld","short":"ARM","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10.png","logoId":10,"country":"GER","tier":"domestic-tier2"},{"name":"Preußen Münster","short":"PRE","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/91.png","logoId":91,"country":"GER","tier":"domestic-tier2"},{"name":"VfL Wolfsburg","short":"VFL","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/82.png","logoId":82,"country":"GER","tier":"domestic-tier2"},{"name":"1.FC Heidenheim 1846","short":"1FC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2036.png","logoId":2036,"country":"GER","tier":"domestic-tier2"},{"name":"FC St. Pauli","short":"FCS","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/35.png","logoId":35,"country":"GER","tier":"domestic-tier2"}],"ESP":[{"name":"UD Almería","short":"UDA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3302.png","logoId":3302,"country":"ESP","tier":"domestic-tier2"},{"name":"UD Las Palmas","short":"UDL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/472.png","logoId":472,"country":"ESP","tier":"domestic-tier2"},{"name":"Real Valladolid CF","short":"REA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/366.png","logoId":366,"country":"ESP","tier":"domestic-tier2"},{"name":"Sporting Gijón","short":"SPO","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2448.png","logoId":2448,"country":"ESP","tier":"domestic-tier2"},{"name":"Granada CF","short":"GRA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/16795.png","logoId":16795,"country":"ESP","tier":"domestic-tier2"},{"name":"Real Sociedad B","short":"REA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/9899.png","logoId":9899,"country":"ESP","tier":"domestic-tier2"},{"name":"FC Andorra","short":"FCA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10718.png","logoId":10718,"country":"ESP","tier":"domestic-tier2"},{"name":"Real Zaragoza","short":"REA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/142.png","logoId":142,"country":"ESP","tier":"domestic-tier2"},{"name":"Cádiz CF","short":"CDI","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2687.png","logoId":2687,"country":"ESP","tier":"domestic-tier2"},{"name":"CD Castellón","short":"CDC","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2502.png","logoId":2502,"country":"ESP","tier":"domestic-tier2"},{"name":"CD Mirandés","short":"CDM","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/13222.png","logoId":13222,"country":"ESP","tier":"domestic-tier2"},{"name":"Burgos CF","short":"BUR","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1536.png","logoId":1536,"country":"ESP","tier":"domestic-tier2"},{"name":"CD Leganés","short":"CDL","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1244.png","logoId":1244,"country":"ESP","tier":"domestic-tier2"},{"name":"Córdoba CF","short":"CRD","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/993.png","logoId":993,"country":"ESP","tier":"domestic-tier2"},{"name":"SD Eibar","short":"SDE","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1533.png","logoId":1533,"country":"ESP","tier":"domestic-tier2"},{"name":"Albacete Balompié","short":"ALB","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1532.png","logoId":1532,"country":"ESP","tier":"domestic-tier2"},{"name":"AD Ceuta FC","short":"ADC","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/8568.png","logoId":8568,"country":"ESP","tier":"domestic-tier2"},{"name":"Cultural Leonesa","short":"CUL","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4542.png","logoId":4542,"country":"ESP","tier":"domestic-tier2"},{"name":"SD Huesca","short":"SDH","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/5358.png","logoId":5358,"country":"ESP","tier":"domestic-tier2"},{"name":"Girona FC","short":"GIR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/12321.png","logoId":12321,"country":"ESP","tier":"domestic-tier2"},{"name":"RCD Mallorca","short":"RCD","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/237.png","logoId":237,"country":"ESP","tier":"domestic-tier2"},{"name":"Real Oviedo","short":"REA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2497.png","logoId":2497,"country":"ESP","tier":"domestic-tier2"}],"FRA":[{"name":"Stade Reims","short":"STA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1421.png","logoId":1421,"country":"FRA","tier":"domestic-tier2"},{"name":"AS Saint-Étienne","short":"ASS","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/618.png","logoId":618,"country":"FRA","tier":"domestic-tier2"},{"name":"USL Dunkerque","short":"USL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/9202.png","logoId":9202,"country":"FRA","tier":"domestic-tier2"},{"name":"Montpellier HSC","short":"MON","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/969.png","logoId":969,"country":"FRA","tier":"domestic-tier2"},{"name":"Amiens SC","short":"AMI","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1416.png","logoId":1416,"country":"FRA","tier":"domestic-tier2"},{"name":"Clermont Foot 63","short":"CLE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3524.png","logoId":3524,"country":"FRA","tier":"domestic-tier2"},{"name":"Pau FC","short":"PAU","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3166.png","logoId":3166,"country":"FRA","tier":"domestic-tier2"},{"name":"Rodez AF","short":"ROD","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/11273.png","logoId":11273,"country":"FRA","tier":"domestic-tier2"},{"name":"Red Star FC","short":"RED","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1154.png","logoId":1154,"country":"FRA","tier":"domestic-tier2"},{"name":"EA Guingamp","short":"EAG","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/855.png","logoId":855,"country":"FRA","tier":"domestic-tier2"},{"name":"AS Nancy-Lorraine","short":"ASN","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1159.png","logoId":1159,"country":"FRA","tier":"domestic-tier2"},{"name":"SC Bastia","short":"SCB","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/595.png","logoId":595,"country":"FRA","tier":"domestic-tier2"},{"name":"Grenoble Foot 38","short":"GRE","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1290.png","logoId":1290,"country":"FRA","tier":"domestic-tier2"},{"name":"FC Annecy","short":"FCA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/30204.png","logoId":30204,"country":"FRA","tier":"domestic-tier2"},{"name":"Stade Lavallois","short":"STA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1080.png","logoId":1080,"country":"FRA","tier":"domestic-tier2"},{"name":"US Boulogne","short":"USB","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/7042.png","logoId":7042,"country":"FRA","tier":"domestic-tier2"},{"name":"FC Nantes","short":"FCN","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/995.png","logoId":995,"country":"FRA","tier":"domestic-tier2"},{"name":"FC Metz","short":"FCM","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/347.png","logoId":347,"country":"FRA","tier":"domestic-tier2"}],"ITA":[{"name":"UC Sampdoria","short":"UCS","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1038.png","logoId":1038,"country":"ITA","tier":"domestic-tier2"},{"name":"US Catanzaro","short":"USC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4097.png","logoId":4097,"country":"ITA","tier":"domestic-tier2"},{"name":"Palermo FC","short":"PAL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/458.png","logoId":458,"country":"ITA","tier":"domestic-tier2"},{"name":"Modena FC","short":"MOD","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1385.png","logoId":1385,"country":"ITA","tier":"domestic-tier2"},{"name":"FC Empoli","short":"FCE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/749.png","logoId":749,"country":"ITA","tier":"domestic-tier2"},{"name":"Mantova 1911","short":"MAN","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2581.png","logoId":2581,"country":"ITA","tier":"domestic-tier2"},{"name":"Spezia Calcio","short":"SPE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3522.png","logoId":3522,"country":"ITA","tier":"domestic-tier2"},{"name":"Cesena FC","short":"CES","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1429.png","logoId":1429,"country":"ITA","tier":"domestic-tier2"},{"name":"SS Juve Stabia","short":"SSJ","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/5587.png","logoId":5587,"country":"ITA","tier":"domestic-tier2"},{"name":"Carrarese Calcio 1908","short":"CAR","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4159.png","logoId":4159,"country":"ITA","tier":"domestic-tier2"},{"name":"SSC Bari","short":"SSC","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/332.png","logoId":332,"country":"ITA","tier":"domestic-tier2"},{"name":"US Avellino 1912","short":"USA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2331.png","logoId":2331,"country":"ITA","tier":"domestic-tier2"},{"name":"FC Südtirol","short":"FCS","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4554.png","logoId":4554,"country":"ITA","tier":"domestic-tier2"},{"name":"Calcio Padova","short":"CAL","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3037.png","logoId":3037,"country":"ITA","tier":"domestic-tier2"},{"name":"Delfino Pescara 1936","short":"DEL","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2921.png","logoId":2921,"country":"ITA","tier":"domestic-tier2"},{"name":"AC Reggiana 1919","short":"ACR","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/5621.png","logoId":5621,"country":"ITA","tier":"domestic-tier2"},{"name":"Virtus Entella","short":"VIR","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/20519.png","logoId":20519,"country":"ITA","tier":"domestic-tier2"},{"name":"Pisa Sporting Club","short":"PIS","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4172.png","logoId":4172,"country":"ITA","tier":"domestic-tier2"},{"name":"Hellas Verona","short":"HEL","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/276.png","logoId":276,"country":"ITA","tier":"domestic-tier2"},{"name":"US Cremonese","short":"USC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2239.png","logoId":2239,"country":"ITA","tier":"domestic-tier2"}],"NED":[{"name":"AZ Alkmaar U21","short":"AZA","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/11368.png","logoId":11368,"country":"NED","tier":"domestic-tier2"},{"name":"PSV Eindhoven U21","short":"PSV","stars":4,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/9715.png","logoId":9715,"country":"NED","tier":"domestic-tier2"},{"name":"Ajax Amsterdam U21","short":"AJA","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/8817.png","logoId":8817,"country":"NED","tier":"domestic-tier2"},{"name":"FC Dordrecht","short":"FCD","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1455.png","logoId":1455,"country":"NED","tier":"domestic-tier2"},{"name":"Almere City FC","short":"ALM","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/723.png","logoId":723,"country":"NED","tier":"domestic-tier2"},{"name":"RKC Waalwijk","short":"RKC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/235.png","logoId":235,"country":"NED","tier":"domestic-tier2"},{"name":"FC Emmen","short":"FCE","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1283.png","logoId":1283,"country":"NED","tier":"domestic-tier2"},{"name":"Roda JC Kerkrade","short":"ROD","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/192.png","logoId":192,"country":"NED","tier":"domestic-tier2"},{"name":"FC Utrecht U21","short":"FCU","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/17596.png","logoId":17596,"country":"NED","tier":"domestic-tier2"},{"name":"De Graafschap Doetinchem","short":"DEG","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/642.png","logoId":642,"country":"NED","tier":"domestic-tier2"},{"name":"FC Den Bosch","short":"FCD","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/404.png","logoId":404,"country":"NED","tier":"domestic-tier2"},{"name":"FC Eindhoven","short":"FCE","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3892.png","logoId":3892,"country":"NED","tier":"domestic-tier2"},{"name":"MVV Maastricht","short":"MVV","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/384.png","logoId":384,"country":"NED","tier":"domestic-tier2"},{"name":"Helmond Sport","short":"HEL","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/500.png","logoId":500,"country":"NED","tier":"domestic-tier2"},{"name":"VVV-Venlo","short":"VVV","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1426.png","logoId":1426,"country":"NED","tier":"domestic-tier2"},{"name":"Vitesse Arnhem","short":"VIT","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/499.png","logoId":499,"country":"NED","tier":"domestic-tier2"},{"name":"TOP Oss","short":"TOP","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1228.png","logoId":1228,"country":"NED","tier":"domestic-tier2"},{"name":"FC Volendam","short":"FCV","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/724.png","logoId":724,"country":"NED","tier":"domestic-tier2"},{"name":"NAC Breda","short":"NAC","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/132.png","logoId":132,"country":"NED","tier":"domestic-tier2"},{"name":"Heracles Almelo","short":"HER","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1304.png","logoId":1304,"country":"NED","tier":"domestic-tier2"}],"POR":[{"name":"SL Benfica B","short":"SLB","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10330.png","logoId":10330,"country":"POR","tier":"domestic-tier2"},{"name":"FC Porto B","short":"FCP","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10331.png","logoId":10331,"country":"POR","tier":"domestic-tier2"},{"name":"Sporting CP B","short":"SCP","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/10949.png","logoId":10949,"country":"POR","tier":"domestic-tier2"},{"name":"SC União Torreense","short":"TOR","stars":3,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2432.png","logoId":2432,"country":"POR","tier":"domestic-tier2"},{"name":"CD Tondela","short":"TON","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/7179.png","logoId":7179,"country":"POR","tier":"domestic-tier2"},{"name":"FC Vizela","short":"VIZ","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/6912.png","logoId":6912,"country":"POR","tier":"domestic-tier2"},{"name":"SC Farense","short":"FAR","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/4294.png","logoId":4294,"country":"POR","tier":"domestic-tier2"},{"name":"UD Leiria","short":"LEI","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2639.png","logoId":2639,"country":"POR","tier":"domestic-tier2"},{"name":"Leixões SC","short":"LEX","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3345.png","logoId":3345,"country":"POR","tier":"domestic-tier2"},{"name":"Avs Futebol","short":"AVS","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/110302.png","logoId":110302,"country":"POR","tier":"domestic-tier2"},{"name":"FC Felgueiras 1932","short":"FEL","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/1701.png","logoId":1701,"country":"POR","tier":"domestic-tier2"},{"name":"GD Chaves","short":"CHA","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3325.png","logoId":3325,"country":"POR","tier":"domestic-tier2"},{"name":"Portimonense SAD","short":"PTM","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/7378.png","logoId":7378,"country":"POR","tier":"domestic-tier2"},{"name":"Lusitânia FC Lourosa","short":"LUS","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/8189.png","logoId":8189,"country":"POR","tier":"domestic-tier2"},{"name":"FC Penafiel","short":"PEN","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3327.png","logoId":3327,"country":"POR","tier":"domestic-tier2"},{"name":"CD Feirense","short":"FEI","stars":2,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/3349.png","logoId":3349,"country":"POR","tier":"domestic-tier2"},{"name":"Académica Coimbra","short":"ACA","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/2990.png","logoId":2990,"country":"POR","tier":"domestic-tier2"},{"name":"Amarante FC","short":"AMA","stars":1,"icon":"⚽","logo":"https://tmssl.akamaized.net/images/wappen/head/7789.png","logoId":7789,"country":"POR","tier":"domestic-tier2"}]};
const LL_TEAM_NAME_ALIASES={"Arsenal":"Arsenal FC","Liverpool":"Liverpool FC","Chelsea":"Chelsea FC","Bayern München":"Bayern Munich","Barcelona":"FC Barcelona","Inter":"Inter Milan","Juventus":"Juventus FC","Atlético Madrid":"Atlético de Madrid","Atalanta":"Atalanta BC","Bayer Leverkusen":"Bayer 04 Leverkusen","Monaco":"AS Monaco","Marseille":"Olympique Marseille","Ajax":"Ajax Amsterdam","Villarreal":"Villarreal CF","Lyon":"Olympique Lyon","Real Betis":"Real Betis Balompié","Roma":"AS Roma","Bologna":"Bologna FC 1909","Celta Vigo":"Celta de Vigo","Lille":"LOSC Lille","Feyenoord":"Feyenoord Rotterdam","Nice":"OGC Nice","Utrecht":"FC Utrecht","Strasbourg":"RC Strasbourg Alsace","Mainz 05":"1.FSV Mainz 05","AZ":"AZ Alkmaar","Fiorentina":"ACF Fiorentina","Athletic Club":"Athletic Bilbao","Napoli":"SSC Napoli","Sporting Lizbon":"Sporting CP","Sporting Lisbon":"Sporting CP","Porto":"FC Porto","Benfica":"SL Benfica","Braga":"SC Braga","Vitória SC":"Vitória Guimarães SC","Vitória de Guimarães":"Vitória Guimarães SC","Vitoria Guimaraes":"Vitória Guimarães SC","Estoril":"GD Estoril Praia","Famalicão":"FC Famalicão","Famalicao":"FC Famalicão","Santa Clara":"CD Santa Clara","Arouca":"FC Arouca","Alverca":"FC Alverca","Nacional":"CD Nacional","Moreirense":"Moreirense FC","Casa Pia":"Casa Pia AC","Estrela Amadora":"CF Estrela Amadora","Académico Viseu":"Académico Viseu FC","Academico Viseu":"Académico Viseu FC","Marítimo":"CS Marítimo","Maritimo":"CS Marítimo","Torreense":"SC União Torreense","Tondela":"CD Tondela","Vizela":"FC Vizela","Farense":"SC Farense","Leiria":"UD Leiria","Leixões":"Leixões SC","Leixoes":"Leixões SC","AVS":"Avs Futebol","AVS Futebol SAD":"Avs Futebol","Felgueiras":"FC Felgueiras 1932","Chaves":"GD Chaves","Portimonense":"Portimonense SAD","Lusitânia Lourosa":"Lusitânia FC Lourosa","Penafiel":"FC Penafiel","Feirense":"CD Feirense","Académica":"Académica Coimbra","Academica Coimbra":"Académica Coimbra","Amarante":"Amarante FC"};
LL_TIER1_POOLS.TUR=LL_TEAMS.map(team=>({...team,country:'TUR',tier:'domestic-tier1',logoId:Number((team.logo||'').match(/\/(\d+)\.png$/)?.[1])||null}));
LL_TIER2_POOLS.TUR=LL_FIRST_TEAMS.map(team=>({...team,country:'TUR',tier:'domestic-tier2',logoId:Number((team.logo||'').match(/\/(\d+)\.png$/)?.[1])||null}));
/* Reserve/B teams may compete in tier 2, but they are never eligible for senior
   promotion or promotion play-offs. Keep the explicit list authoritative and
   use only conservative name fallbacks for future U21/U23/Jong/B additions. */
const LL_PROMOTION_INELIGIBLE_TEAMS=Object.freeze([
  'TSG 1899 Hoffenheim II','VfB Stuttgart II',
  'Real Sociedad B',
  'AZ Alkmaar U21','PSV Eindhoven U21','Ajax Amsterdam U21','FC Utrecht U21',
  'SL Benfica B','FC Porto B','Sporting CP B'
]);
const LL_PROMOTION_INELIGIBLE_TEAM_SET=new Set(LL_PROMOTION_INELIGIBLE_TEAMS);
function llIsReserveTeam(name){
  const canonical=LL_TEAM_NAME_ALIASES[String(name||'')]||String(name||'');
  return ['Juventus Next Gen','Bilbao Athletic','Deportivo Fabril','RC Celta Fortuna','Atlético Madrileño','RM Castilla'].includes(canonical)||LL_PROMOTION_INELIGIBLE_TEAM_SET.has(canonical)||/\bU(?:21|23)\b/i.test(canonical)||/^Jong\s/i.test(canonical)||/\sB$/i.test(canonical);
}
function llIsPromotionEligibleTeam(name){return !!name&&!llIsReserveTeam(name);}
/* Eredivisie 2026 başlangıç dizilimi: kullanıcı tarafından sağlanan güncel 18 kulüp sırası.
   Uzun/resmî adlar mevcut logo, kart ve Avrupa havuzu kimliklerini korur. */
const LL_NED_ERE_DIVISIE_2026_ORDER=[
  'ADO Den Haag','AZ Alkmaar','Ajax Amsterdam','SC Cambuur Leeuwarden','Excelsior Rotterdam','FC Groningen',
  'FC Twente Enschede','FC Utrecht','Feyenoord Rotterdam','Fortuna Sittard','Go Ahead Eagles','NEC Nijmegen',
  'PEC Zwolle','PSV Eindhoven','SC Heerenveen','Sparta Rotterdam','SC Telstar','Willem II Tilburg'
];
LL_TIER1_POOLS.NED=LL_NED_ERE_DIVISIE_2026_ORDER.map(name=>{
  const team=(LL_TIER1_POOLS.NED||[]).find(item=>item.name===name);
  if(!team)throw new Error(`Eredivisie 2026 kadrosunda tanımsız takım: ${name}`);
  return {...team};
});
/* Kaynak tablodaki 17–18 doğrudan düşer. 16. sıra play-off'u motorun ayrı bir aşaması
   olmadığından bu sürümde doğrudan düşme sayısına dahil edilmez. */
LL_COUNTRY_META.NED.relegate=2;
LL_COUNTRY_META.NED.promoteDirect=2;
LL_COUNTRY_META.NED.promotePlayoff=0;
/* Portugal 2026/27: 18 + 18 real club pools. The game deliberately keeps the same
   movement model as the other playable countries (2 direct + 1 play-off up, 3 down);
   senior B teams remain ineligible for promotion. */
const LL_DOMESTIC_CUP_NAMES=Object.fromEntries(Object.entries(LL_COUNTRY_META).map(([code,meta])=>[code,meta.cupName]));
const LL_LEAGUE_META=Object.fromEntries(Object.entries(LL_COUNTRY_META).map(([code,meta])=>[code,{...meta,tier1:{label:meta.tier1Label,teamCount:LL_TIER1_POOLS[code].length,promoteDirect:0,promotePlayoff:0,relegate:meta.relegate,cupName:meta.cupName,seasonGoalThresholds:{top40:.40,top50:.50,top75:.75}},tier2:{label:meta.tier2Label,teamCount:LL_TIER2_POOLS[code].length,promoteDirect:meta.promoteDirect,promotePlayoff:meta.promotePlayoff,relegate:0,cupName:meta.cupName,seasonGoalThresholds:{top40:.40,top50:.50,top75:.75}},seasonGoalThresholds:{top10Percent:size=>Math.max(1,Math.round(size*.10)),top25Percent:size=>Math.max(1,Math.round(size*.25)),top40Percent:size=>Math.max(1,Math.round(size*.40)),top50Percent:size=>Math.max(1,Math.round(size*.50)),top75Percent:size=>Math.max(1,Math.round(size*.75))}}]));

const LL_TIER3_POOLS={ENG:[
  {
    "name": "Huddersfield Town",
    "short": "HUD",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/huddersfield-town.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Stockport County",
    "short": "STO",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/stockport-county.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Bradford City",
    "short": "BRA",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/bradford-city.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Luton Town",
    "short": "LUT",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/luton-town.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Reading",
    "short": "REA",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/reading.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Cambridge United",
    "short": "CAM",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/cambridge-united.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Milton Keynes Dons",
    "short": "MKD",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/milton-keynes-dons.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Leyton Orient",
    "short": "LEO",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/leyton-orient.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Plymouth Argyle",
    "short": "PLY",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/plymouth-argyle.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Notts County",
    "short": "NOT",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/notts-county.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Wycombe Wanderers",
    "short": "WYC",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/wycombe-wanderers.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Burton Albion",
    "short": "BUR",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/burton-albion.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Doncaster Rovers",
    "short": "DON",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/doncaster-rovers.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Wigan Athletic",
    "short": "WIG",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/wigan-athletic.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Stevenage",
    "short": "STE",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/stevenage.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Mansfield Town",
    "short": "MAN2",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/mansfield-town.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "AFC Wimbledon",
    "short": "WIM",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/afc-wimbledon.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Peterborough United",
    "short": "PET",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/peterborough-united.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Bromley",
    "short": "BRO",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/bromley.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Blackpool",
    "short": "BLP",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/blackpool.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Barnsley",
    "short": "BAR",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/barnsley.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Lincoln City",
    "short": "LIN",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/lincoln-city.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Cardiff City",
    "short": "CAR",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/cardiff-city.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  },
  {
    "name": "Bolton Wanderers",
    "short": "BOL",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/eng/bolton-wanderers.png",
    "country": "ENG",
    "tier": "domestic-tier3"
  }
]};
LL_TIER3_POOLS.ESP=[
  {
    "name": "AD Mérida",
    "country": "ESP",
    "short": "ES1",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/11989.png"
  },
  {
    "name": "Arenas de Getxo",
    "country": "ESP",
    "short": "ES2",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/4657.png"
  },
  {
    "name": "Barakaldo",
    "country": "ESP",
    "short": "ES3",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/425.png"
  },
  {
    "name": "Bilbao Athletic",
    "country": "ESP",
    "short": "ES4",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/348.png"
  },
  {
    "name": "CD Coria",
    "country": "ESP",
    "short": "ES5",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/677.png"
  },
  {
    "name": "CD Extremadura",
    "country": "ESP",
    "short": "ES6",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/152505.png"
  },
  {
    "name": "CD Lugo",
    "country": "ESP",
    "short": "ES7",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1598.png"
  },
  {
    "name": "CP Cacereño",
    "country": "ESP",
    "short": "ES8",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/602.png"
  },
  {
    "name": "CD Tenerife",
    "country": "ESP",
    "short": "ES9",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/cd_tenerife.png"
  },
  {
    "name": "Deportivo Fabril",
    "country": "ESP",
    "short": "ES10",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/905.png"
  },
  {
    "name": "RC Celta Fortuna",
    "country": "ESP",
    "short": "ES11",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/rc_celta_fortuna.png"
  },
  {
    "name": "Ponferradina",
    "country": "ESP",
    "short": "ES12",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/3287.png"
  },
  {
    "name": "Pontevedra",
    "country": "ESP",
    "short": "ES13",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1997.png"
  },
  {
    "name": "Racing Ferrol",
    "country": "ESP",
    "short": "ES14",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2055.png"
  },
  {
    "name": "Real Avilés Industrial",
    "country": "ESP",
    "short": "ES15",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2096.png"
  },
  {
    "name": "Real Unión Club",
    "country": "ESP",
    "short": "ES16",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2130.png"
  },
  {
    "name": "UD Logroñés",
    "country": "ESP",
    "short": "ES17",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1578.png"
  },
  {
    "name": "UD Ourense",
    "country": "ESP",
    "short": "ES18",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/27634.png"
  },
  {
    "name": "Unionistas CF",
    "country": "ESP",
    "short": "ES19",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/54657.png"
  },
  {
    "name": "Zamora CF",
    "country": "ESP",
    "short": "ES20",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2785.png"
  },
  {
    "name": "Águilas FC",
    "country": "ESP",
    "short": "ES21",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/90.png"
  },
  {
    "name": "Alcorcón",
    "country": "ESP",
    "short": "ES22",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/64.png"
  },
  {
    "name": "Algeciras CF",
    "country": "ESP",
    "short": "ES23",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/166.png"
  },
  {
    "name": "Antequera CF",
    "country": "ESP",
    "short": "ES24",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/227.png"
  },
  {
    "name": "Atlético Madrileño",
    "country": "ESP",
    "short": "ES25",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/323.png"
  },
  {
    "name": "CD Teruel",
    "country": "ESP",
    "short": "ES26",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2485.png"
  },
  {
    "name": "CE Europa",
    "country": "ESP",
    "short": "ES27",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/8760.png"
  },
  {
    "name": "FC Cartagena",
    "country": "ESP",
    "short": "ES28",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/643.png"
  },
  {
    "name": "Gimnàstic Tarragona",
    "country": "ESP",
    "short": "ES29",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1228.png"
  },
  {
    "name": "Hércules",
    "country": "ESP",
    "short": "ES30",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1311.png"
  },
  {
    "name": "CD Eldense",
    "country": "ESP",
    "short": "ES31",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/cd_eldense.png"
  },
  {
    "name": "Juventud Torremolinos",
    "country": "ESP",
    "short": "ES32",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/4770.png"
  },
  {
    "name": "Rayo Majadahonda",
    "country": "ESP",
    "short": "ES33",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2078.png"
  },
  {
    "name": "Real Jaén",
    "country": "ESP",
    "short": "ES34",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2104.png"
  },
  {
    "name": "Real Murcia",
    "country": "ESP",
    "short": "ES35",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2113.png"
  },
  {
    "name": "CE Sabadell FC",
    "country": "ESP",
    "short": "ES36",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/ce_sabadell_fc.png"
  },
  {
    "name": "RM Castilla",
    "country": "ESP",
    "short": "ES37",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2170.png"
  },
  {
    "name": "UD Ibiza",
    "country": "ESP",
    "short": "ES38",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/1352.png"
  },
  {
    "name": "UE Sant Andreu",
    "country": "ESP",
    "short": "ES39",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2247.png"
  },
  {
    "name": "Villarreal B",
    "country": "ESP",
    "short": "ES40",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/esp/primera-federacion/2717.png"
  }
];
LL_COUNTRY_META.ESP.tier3Label='Primera Federación';
LL_LEAGUE_META.ESP.tier3={...LL_LEAGUE_META.ESP.tier2,label:'Primera Federación',teamCount:40,groupSize:20,promoteDirect:1,playoffFrom:2,playoffTo:5,relegate:0};
LL_TIER3_POOLS.FRA=[
  {
    "name": "SC Aubagne Air Bel",
    "country": "FRA",
    "short": "FR1",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/aubagne.png"
  },
  {
    "name": "FBBP 01",
    "country": "FRA",
    "short": "FR2",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/bourg.png"
  },
  {
    "name": "SM Caen",
    "country": "FRA",
    "short": "FR3",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/caen.png"
  },
  {
    "name": "AS Cannes",
    "country": "FRA",
    "short": "FR4",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/cannes.png"
  },
  {
    "name": "US Concarneau",
    "country": "FRA",
    "short": "FR5",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/concarneau.png"
  },
  {
    "name": "FC Fleury 91",
    "country": "FRA",
    "short": "FR6",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/fleury.png"
  },
  {
    "name": "La Roche VF",
    "country": "FRA",
    "short": "FR7",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/la-roche.png"
  },
  {
    "name": "Le Puy Foot 43",
    "country": "FRA",
    "short": "FR8",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/le-puy.png"
  },
  {
    "name": "US Orléans",
    "country": "FRA",
    "short": "FR9",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/orleans.png"
  },
  {
    "name": "Paris 13 Atletico",
    "country": "FRA",
    "short": "FR10",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/paris13.png"
  },
  {
    "name": "Quevilly Rouen Métropole",
    "country": "FRA",
    "short": "FR11",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/qrm.png"
  },
  {
    "name": "FC Rouen 1899",
    "country": "FRA",
    "short": "FR12",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/rouen.png"
  },
  {
    "name": "US Thionville Lusitanos",
    "country": "FRA",
    "short": "FR13",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/thionville.png"
  },
  {
    "name": "Valenciennes FC",
    "country": "FRA",
    "short": "FR14",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/valenciennes.png"
  },
  {
    "name": "FC Versailles",
    "country": "FRA",
    "short": "FR15",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/versailles.png"
  },
  {
    "name": "FC Villefranche Beaujolais",
    "country": "FRA",
    "short": "FR16",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/villefranche.png"
  },
  {
    "name": "Dijon FCO",
    "country": "FRA",
    "short": "FR17",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/dijon.png"
  },
  {
    "name": "FC Sochaux",
    "country": "FRA",
    "short": "FR18",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/fra/ligue-3/sochaux.png"
  }
];
LL_COUNTRY_META.FRA.tier3Label='Ligue 3';
LL_LEAGUE_META.FRA.tier3={...LL_LEAGUE_META.FRA.tier2,label:'Ligue 3',teamCount:18,promoteDirect:2,promotePlayoff:1,playoffFrom:3,playoffTo:7,relegate:0};
LL_TIER3_POOLS.ITA=[
  {
    "name": "AlbinoLeffe",
    "country": "ITA",
    "short": "IT1",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/albinoleffe.png"
  },
  {
    "name": "Alcione Milano",
    "country": "ITA",
    "short": "IT2",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/alcione-milano.png"
  },
  {
    "name": "Arzignano Valchiampo",
    "country": "ITA",
    "short": "IT3",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/arzignano-valchiampo.png"
  },
  {
    "name": "Carpi",
    "country": "ITA",
    "short": "IT4",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/carpi.png"
  },
  {
    "name": "Cittadella",
    "country": "ITA",
    "short": "IT5",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/cittadella.png"
  },
  {
    "name": "Desenzano",
    "country": "ITA",
    "short": "IT6",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/desenzano.png"
  },
  {
    "name": "Dolomiti Bellunesi",
    "country": "ITA",
    "short": "IT7",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/dolomiti-bellunesi.png"
  },
  {
    "name": "Folgore Caratese",
    "country": "ITA",
    "short": "IT8",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/folgore-caratese.png"
  },
  {
    "name": "Giana Erminio",
    "country": "ITA",
    "short": "IT9",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/giana-erminio.png"
  },
  {
    "name": "Juventus Next Gen",
    "country": "ITA",
    "short": "IT10",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/juventus-next-gen.png"
  },
  {
    "name": "Lecco",
    "country": "ITA",
    "short": "IT11",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/lecco.png"
  },
  {
    "name": "Lumezzane",
    "country": "ITA",
    "short": "IT12",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/lumezzane.png"
  },
  {
    "name": "Novara",
    "country": "ITA",
    "short": "IT13",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/novara.png"
  },
  {
    "name": "Ospitaletto",
    "country": "ITA",
    "short": "IT14",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/ospitaletto.png"
  },
  {
    "name": "Pergolettese",
    "country": "ITA",
    "short": "IT15",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/pergolettese.png"
  },
  {
    "name": "Pro Vercelli",
    "country": "ITA",
    "short": "IT16",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/pro-vercelli.png"
  },
  {
    "name": "Renate",
    "country": "ITA",
    "short": "IT17",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/renate.png"
  },
  {
    "name": "Trento",
    "country": "ITA",
    "short": "IT18",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/trento.png"
  },
  {
    "name": "Treviso",
    "country": "ITA",
    "short": "IT19",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/treviso.png"
  },
  {
    "name": "Union Brescia",
    "country": "ITA",
    "short": "IT20",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/union-brescia.png"
  },
  {
    "name": "Atalanta U23",
    "country": "ITA",
    "short": "IT21",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/atalanta-u23.png"
  },
  {
    "name": "Campobasso",
    "country": "ITA",
    "short": "IT22",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/campobasso.png"
  },
  {
    "name": "Forlì",
    "country": "ITA",
    "short": "IT23",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/forli.png"
  },
  {
    "name": "Grosseto",
    "country": "ITA",
    "short": "IT24",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/grosseto.png"
  },
  {
    "name": "Gubbio",
    "country": "ITA",
    "short": "IT25",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/gubbio.png"
  },
  {
    "name": "Guidonia Montecelio",
    "country": "ITA",
    "short": "IT26",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/guidonia-montecelio.png"
  },
  {
    "name": "Latina",
    "country": "ITA",
    "short": "IT27",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/latina.png"
  },
  {
    "name": "Livorno",
    "country": "ITA",
    "short": "IT28",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/livorno.png"
  },
  {
    "name": "Ostiamare",
    "country": "ITA",
    "short": "IT29",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/ostiamare.png"
  },
  {
    "name": "LR Vicenza",
    "country": "ITA",
    "short": "IT30",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/lr-vicenza.png"
  },
  {
    "name": "Perugia",
    "country": "ITA",
    "short": "IT31",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/perugia.png"
  },
  {
    "name": "Pianese",
    "country": "ITA",
    "short": "IT32",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/pianese.png"
  },
  {
    "name": "Pineto",
    "country": "ITA",
    "short": "IT33",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/pineto.png"
  },
  {
    "name": "Ravenna",
    "country": "ITA",
    "short": "IT34",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/ravenna.png"
  },
  {
    "name": "SS Arezzo",
    "country": "ITA",
    "short": "IT35",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/ss-arezzo.png"
  },
  {
    "name": "Sambenedettese",
    "country": "ITA",
    "short": "IT36",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/sambenedettese.png"
  },
  {
    "name": "Ascoli Calcio",
    "country": "ITA",
    "short": "IT37",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/ascoli-calcio.png"
  },
  {
    "name": "Torres",
    "country": "ITA",
    "short": "IT38",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/torres.png"
  },
  {
    "name": "Vado",
    "country": "ITA",
    "short": "IT39",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/vado.png"
  },
  {
    "name": "Vis Pesaro",
    "country": "ITA",
    "short": "IT40",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/vis-pesaro.png"
  },
  {
    "name": "Altamura",
    "country": "ITA",
    "short": "IT41",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/altamura.png"
  },
  {
    "name": "Audace Cerignola",
    "country": "ITA",
    "short": "IT42",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/audace-cerignola.png"
  },
  {
    "name": "Benevento Calcio",
    "country": "ITA",
    "short": "IT43",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/benevento-calcio.png"
  },
  {
    "name": "Barletta",
    "country": "ITA",
    "short": "IT44",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/barletta.png"
  },
  {
    "name": "Casarano",
    "country": "ITA",
    "short": "IT45",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/casarano.png"
  },
  {
    "name": "Casertana",
    "country": "ITA",
    "short": "IT46",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/casertana.png"
  },
  {
    "name": "Catania",
    "country": "ITA",
    "short": "IT47",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/catania.png"
  },
  {
    "name": "Cavese",
    "country": "ITA",
    "short": "IT48",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/cavese.png"
  },
  {
    "name": "Cosenza",
    "country": "ITA",
    "short": "IT49",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/cosenza.png"
  },
  {
    "name": "Crotone",
    "country": "ITA",
    "short": "IT50",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/crotone.png"
  },
  {
    "name": "Foggia",
    "country": "ITA",
    "short": "IT51",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/foggia.png"
  },
  {
    "name": "Giugliano",
    "country": "ITA",
    "short": "IT52",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/giugliano.png"
  },
  {
    "name": "Inter Milan U23",
    "country": "ITA",
    "short": "IT53",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/inter-milan-u23.png"
  },
  {
    "name": "Monopoli",
    "country": "ITA",
    "short": "IT54",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/monopoli.png"
  },
  {
    "name": "Picerno",
    "country": "ITA",
    "short": "IT55",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/picerno.png"
  },
  {
    "name": "Potenza",
    "country": "ITA",
    "short": "IT56",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/potenza.png"
  },
  {
    "name": "Salernitana",
    "country": "ITA",
    "short": "IT57",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/salernitana.png"
  },
  {
    "name": "Savoia",
    "country": "ITA",
    "short": "IT58",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/savoia.png"
  },
  {
    "name": "Scafatese",
    "country": "ITA",
    "short": "IT59",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/scafatese.png"
  },
  {
    "name": "Sorrento",
    "country": "ITA",
    "short": "IT60",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ita/serie-c/sorrento.png"
  }
];
LL_COUNTRY_META.ITA.tier3Label='Serie C';
LL_LEAGUE_META.ITA.tier3={...LL_LEAGUE_META.ITA.tier2,label:'Serie C',teamCount:60,groupSize:20,promoteDirect:1,playoffFrom:2,playoffTo:5,relegate:0};
LL_TIER3_POOLS.NED=[
  {
    "name": "AFC Amsterdam",
    "country": "NED",
    "short": "NL1",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/afc-amsterdam.png"
  },
  {
    "name": "BVV Barendrecht",
    "country": "NED",
    "short": "NL2",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/bvv-barendrecht.png"
  },
  {
    "name": "GVVV",
    "country": "NED",
    "short": "NL3",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/gvvv.png"
  },
  {
    "name": "HHC Hardenberg",
    "country": "NED",
    "short": "NL4",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/hhc-hardenberg.png"
  },
  {
    "name": "HSV Hoek",
    "country": "NED",
    "short": "NL5",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/hsv-hoek.png"
  },
  {
    "name": "IJsselmeervogels",
    "country": "NED",
    "short": "NL6",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/ijsselmeervogels.png"
  },
  {
    "name": "Jong Almere City",
    "country": "NED",
    "short": "NL7",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/jong-almere-city.png"
  },
  {
    "name": "Jong Sparta Rotterdam",
    "country": "NED",
    "short": "NL8",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/jong-sparta-rotterdam.png"
  },
  {
    "name": "Koninklijke HFC",
    "country": "NED",
    "short": "NL9",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/koninklijke-hfc.png"
  },
  {
    "name": "VV Katwijk",
    "country": "NED",
    "short": "NL10",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/vv-katwijk.png"
  },
  {
    "name": "VV Kloetinge",
    "country": "NED",
    "short": "NL11",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/vv-kloetinge.png"
  },
  {
    "name": "Kozakken Boys",
    "country": "NED",
    "short": "NL12",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/kozakken-boys.png"
  },
  {
    "name": "Quick Boys",
    "country": "NED",
    "short": "NL13",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/quick-boys.png"
  },
  {
    "name": "Rijnsburgse Boys",
    "country": "NED",
    "short": "NL14",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/rijnsburgse-boys.png"
  },
  {
    "name": "ROHDA Raalte",
    "country": "NED",
    "short": "NL15",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/rohda-raalte.png"
  },
  {
    "name": "SV Spakenburg",
    "country": "NED",
    "short": "NL16",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/sv-spakenburg.png"
  },
  {
    "name": "De Treffers",
    "country": "NED",
    "short": "NL17",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/de-treffers.png"
  },
  {
    "name": "RKAV Volendam",
    "country": "NED",
    "short": "NL18",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ned/tweede-divisie/rkav-volendam.png"
  }
];
LL_COUNTRY_META.NED.tier3Label='Tweede Divisie';
LL_LEAGUE_META.NED.tier3={...LL_LEAGUE_META.NED.tier2,label:'Tweede Divisie',teamCount:18,promoteDirect:2,promotePlayoff:1,playoffFrom:3,playoffTo:7,relegate:0};
LL_TIER3_POOLS.POR=[
  {
    "name": "AD Fafe",
    "country": "POR",
    "short": "PT1",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/ad-fafe.png"
  },
  {
    "name": "Leça FC",
    "country": "POR",
    "short": "PT2",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/leca-fc.png"
  },
  {
    "name": "AD Marco 09",
    "country": "POR",
    "short": "PT3",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/ad-marco-09.png"
  },
  {
    "name": "FC Paços de Ferreira",
    "country": "POR",
    "short": "PT4",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/fc-pacos-de-ferreira.png"
  },
  {
    "name": "USC Paredes",
    "country": "POR",
    "short": "PT5",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/usc-paredes.png"
  },
  {
    "name": "SC São João de Ver",
    "country": "POR",
    "short": "PT6",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/sc-sao-joao-de-ver.png"
  },
  {
    "name": "CD Trofense",
    "country": "POR",
    "short": "PT7",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/cd-trofense.png"
  },
  {
    "name": "Varzim SC",
    "country": "POR",
    "short": "PT8",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/varzim-sc.png"
  },
  {
    "name": "SC Vianense",
    "country": "POR",
    "short": "PT9",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/sc-vianense.png"
  },
  {
    "name": "Vitória Guimarães B",
    "country": "POR",
    "short": "PT10",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/vitoria-guimaraes-b.png"
  },
  {
    "name": "Atlético CP",
    "country": "POR",
    "short": "PT11",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/atletico-cp.png"
  },
  {
    "name": "CF Os Belenenses",
    "country": "POR",
    "short": "PT12",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/cf-os-belenenses.png"
  },
  {
    "name": "Caldas SC",
    "country": "POR",
    "short": "PT13",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/caldas-sc.png"
  },
  {
    "name": "Louletano DC",
    "country": "POR",
    "short": "PT14",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/louletano-dc.png"
  },
  {
    "name": "Lusitano Évora",
    "country": "POR",
    "short": "PT15",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/lusitano-evora.png"
  },
  {
    "name": "CD Mafra",
    "country": "POR",
    "short": "PT16",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/cd-mafra.png"
  },
  {
    "name": "UD Oliveirense",
    "country": "POR",
    "short": "PT17",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/ud-oliveirense.png"
  },
  {
    "name": "SC Covilhã",
    "country": "POR",
    "short": "PT18",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/sc-covilha.png"
  },
  {
    "name": "União de Santarém",
    "country": "POR",
    "short": "PT19",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/uniao-de-santarem.png"
  },
  {
    "name": "Vitória de Sernache",
    "country": "POR",
    "short": "PT20",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/por/liga-3/vitoria-de-sernache.png"
  }
];
LL_COUNTRY_META.POR.tier3Label='Liga 3';
LL_LEAGUE_META.POR.tier3={...LL_LEAGUE_META.POR.tier2,label:'Liga 3',teamCount:20,groupSize:10,promoteDirect:1,promotePlayoff:1,playoffFrom:2,playoffTo:5,relegate:0};
LL_TIER3_POOLS.TUR=[
  {
    "name": "Hatayspor",
    "short": "TR121",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/121.png"
  },
  {
    "name": "Gebzespor",
    "short": "TR746",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/746.png"
  },
  {
    "name": "Menemen FK",
    "short": "TR1120",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/1120.png"
  },
  {
    "name": "İnegöl Kafkas SK",
    "short": "TR3276",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3276.png"
  },
  {
    "name": "Isparta 32 Spor",
    "short": "TR1484",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/1484.png"
  },
  {
    "name": "Adana Demirspor",
    "short": "TR3603",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3603.png"
  },
  {
    "name": "Kastamonuspor",
    "short": "TR4342",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/4342.png"
  },
  {
    "name": "Çorluspor 1947",
    "short": "TR5044",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/5044.png"
  },
  {
    "name": "Arnavutköy Belediyespor",
    "short": "TR6039",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/6039.png"
  },
  {
    "name": "Aliağa FK",
    "short": "TR2720",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/2720.png"
  },
  {
    "name": "Şanlıurfaspor",
    "short": "TR31",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/31.png"
  },
  {
    "name": "Ankaraspor",
    "short": "TR4355",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/4355.png"
  },
  {
    "name": "Elazığspor",
    "short": "TR37",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/37.png"
  },
  {
    "name": "Sebat SK",
    "short": "TR10300",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/10300.png"
  },
  {
    "name": "Somaspor",
    "short": "TR497",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/497.png"
  },
  {
    "name": "68 Aksaray Belediyespor",
    "short": "TR6496",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/6496.png"
  },
  {
    "name": "Erbaaspor",
    "short": "TR3641",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3641.png"
  },
  {
    "name": "Muş Spor",
    "short": "TR8722",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/8722.png"
  },
  {
    "name": "1461 Trabzon FK",
    "short": "TR2375",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/2375.png"
  },
  {
    "name": "Sakaryaspor",
    "short": "TR3594",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3594.png"
  },
  {
    "name": "Kahramanmaraş İstiklalspor",
    "short": "TR9908",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/9908.png"
  },
  {
    "name": "Beyoğlu Yeni Çarşı",
    "short": "TR3096",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3096.png"
  },
  {
    "name": "Fethiyespor",
    "short": "TR58",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/58.png"
  },
  {
    "name": "52 Orduspor FK",
    "short": "TR4910",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/4910.png"
  },
  {
    "name": "Adana 01 FK",
    "short": "TR9498",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/9498.png"
  },
  {
    "name": "Erzincan FK",
    "short": "TR2035",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/2035.png"
  },
  {
    "name": "Karacabey Belediyespor",
    "short": "TR3292",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3292.png"
  },
  {
    "name": "Serik Spor",
    "short": "TR4167",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/4167.png"
  },
  {
    "name": "Kütahyaspor",
    "short": "TR133",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/133.png"
  },
  {
    "name": "İskenderunspor",
    "short": "TR4258",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/4258.png"
  },
  {
    "name": "İnegölspor",
    "short": "TR131",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/131.png"
  },
  {
    "name": "12 Bingölspor",
    "short": "TR7632",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/7632.png"
  },
  {
    "name": "MKE Ankaragücü",
    "short": "TR3595",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/3595.png"
  },
  {
    "name": "Ankara Demirspor",
    "short": "TR11",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/11.png"
  },
  {
    "name": "Kırklarelispor",
    "short": "TR50",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/50.png"
  },
  {
    "name": "Altınordu",
    "short": "TR104",
    "country": "TUR",
    "tier": "domestic-tier3",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/tur/2-lig/104.png"
  }
];
LL_COUNTRY_META.TUR.tier3Label='TFF 2. Lig';
LL_LEAGUE_META.TUR.tier3={...LL_LEAGUE_META.TUR.tier2,label:'TFF 2. Lig',teamCount:36,groupSize:18,promoteDirect:1,playoffFrom:2,playoffTo:5,relegate:0};
LL_TIER3_POOLS.GER=[
  {
    "name": "1. FC Saarbrücken",
    "short": "SBR",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/417.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Alemannia Aachen",
    "short": "AAC",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/23.svg",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "FC Ingolstadt 04",
    "short": "FCI",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/171.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Fortuna Köln",
    "short": "FKO",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/1718.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Hansa Rostock",
    "short": "HRO",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/102.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Jahn Regensburg",
    "short": "JRE",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/181.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "MSV Duisburg",
    "short": "MSV",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/107.svg",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Rot-Weiss Essen",
    "short": "RWE",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/109.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "SC Verl",
    "short": "VER",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/114.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "SG Sonnenhof Großaspach",
    "short": "SGA",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/529.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "SV Meppen",
    "short": "MEP",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/599.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "SV Waldhof Mannheim",
    "short": "SVM",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/553.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "SV Wehen Wiesbaden",
    "short": "WEH",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/174.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "TSG 1899 Hoffenheim II",
    "short": "HOF2",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/2396.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "TSV Havelse",
    "short": "HAV",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/126.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "VfB Stuttgart II",
    "short": "VFB2",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/184.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Viktoria Köln",
    "short": "VIK",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/2199.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Würzburger Kickers",
    "short": "FWK",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/398.png",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "Energie Cottbus",
    "short": "COT",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/93.svg",
    "country": "GER",
    "tier": "domestic-tier3"
  },
  {
    "name": "VfL Osnabrück",
    "short": "OSN",
    "stars": 1,
    "icon": "⚽",
    "logo": "assets/team-logos/ger/3-liga/36.png",
    "country": "GER",
    "tier": "domestic-tier3"
  }
];
LL_COUNTRY_META.GER.tier3Label='3. Liga';
LL_LEAGUE_META.GER.tier3={...LL_LEAGUE_META.GER.tier2,label:'3. Liga',teamCount:20,relegate:0};
LL_COUNTRY_META.ENG.tier3Label='League One';
LL_LEAGUE_META.ENG.tier3={...LL_LEAGUE_META.ENG.tier2,label:'League One',teamCount:24,relegate:0};
globalThis.LL_LOCAL_TEAM_LOGOS={...globalThis.LL_LOCAL_TEAM_LOGOS,...Object.fromEntries(LL_TIER3_POOLS.POR.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.NED.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.ITA.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.FRA.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.ESP.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.TUR.map(t=>[t.name,t.logo])),...Object.fromEntries(LL_TIER3_POOLS.GER.map(t=>[t.name,t.logo])),...{
  "Huddersfield Town": "assets/team-logos/eng/huddersfield-town.png",
  "Stockport County": "assets/team-logos/eng/stockport-county.png",
  "Bradford City": "assets/team-logos/eng/bradford-city.png",
  "Luton Town": "assets/team-logos/eng/luton-town.png",
  "Reading": "assets/team-logos/eng/reading.png",
  "Cambridge United": "assets/team-logos/eng/cambridge-united.png",
  "Milton Keynes Dons": "assets/team-logos/eng/milton-keynes-dons.png",
  "Leyton Orient": "assets/team-logos/eng/leyton-orient.png",
  "Plymouth Argyle": "assets/team-logos/eng/plymouth-argyle.png",
  "Notts County": "assets/team-logos/eng/notts-county.png",
  "Wycombe Wanderers": "assets/team-logos/eng/wycombe-wanderers.png",
  "Burton Albion": "assets/team-logos/eng/burton-albion.png",
  "Doncaster Rovers": "assets/team-logos/eng/doncaster-rovers.png",
  "Wigan Athletic": "assets/team-logos/eng/wigan-athletic.png",
  "Stevenage": "assets/team-logos/eng/stevenage.png",
  "Mansfield Town": "assets/team-logos/eng/mansfield-town.png",
  "AFC Wimbledon": "assets/team-logos/eng/afc-wimbledon.png",
  "Peterborough United": "assets/team-logos/eng/peterborough-united.png",
  "Bromley": "assets/team-logos/eng/bromley.png",
  "Blackpool": "assets/team-logos/eng/blackpool.png",
  "Barnsley": "assets/team-logos/eng/barnsley.png",
  "Lincoln City": "assets/team-logos/eng/lincoln-city.png",
  "Cardiff City": "assets/team-logos/eng/cardiff-city.png",
  "Bolton Wanderers": "assets/team-logos/eng/bolton-wanderers.png",
  "FC Famalicão": "assets/team-logos/por/3329.png",
  "GD Estoril Praia": "assets/team-logos/por/1465.png",
  "Vitória Guimarães SC": "assets/team-logos/por/2420.png",
  "Gil Vicente FC": "assets/team-logos/por/2424.png",
  "CD Santa Clara": "assets/team-logos/por/2423.png",
  "FC Arouca": "assets/team-logos/por/8024.png",
  "FC Alverca": "assets/team-logos/por/2521.png",
  "CD Nacional": "assets/team-logos/por/982.png",
  "Moreirense FC": "assets/team-logos/por/979.png",
  "Casa Pia AC": "assets/team-logos/por/3268.png",
  "CF Estrela Amadora": "assets/team-logos/por/2431.png",
  "Académico Viseu FC": "assets/team-logos/por/7788.png",
  "CS Marítimo": "assets/team-logos/por/1301.png",
  "SL Benfica B": "assets/team-logos/por/10330.png",
  "FC Porto B": "assets/team-logos/por/10331.png",
  "Sporting CP B": "assets/team-logos/por/10949.png",
  "SC União Torreense": "assets/team-logos/por/2432.png",
  "CD Tondela": "assets/team-logos/por/7179.png",
  "FC Vizela": "assets/team-logos/por/6912.png",
  "SC Farense": "assets/team-logos/por/4294.png",
  "UD Leiria": "assets/team-logos/por/2639.png",
  "Leixões SC": "assets/team-logos/por/3345.png",
  "Avs Futebol": "assets/team-logos/por/110302.png",
  "FC Felgueiras 1932": "assets/team-logos/por/1701.png",
  "GD Chaves": "assets/team-logos/por/3325.png",
  "Portimonense SAD": "assets/team-logos/por/7378.png",
  "Lusitânia FC Lourosa": "assets/team-logos/por/8189.png",
  "FC Penafiel": "assets/team-logos/por/3327.png",
  "CD Feirense": "assets/team-logos/por/3349.png",
  "Académica Coimbra": "assets/team-logos/por/2990.png",
  "Amarante FC": "assets/team-logos/por/7789.png"
}};
const LL_ALL_DOMESTIC_TEAMS=Object.keys(LL_COUNTRY_META).flatMap(code=>[...LL_TIER1_POOLS[code],...LL_TIER2_POOLS[code],...(LL_TIER3_POOLS[code]||[])]);
const LL_TEAM_REGISTRY=Object.create(null);
LL_ALL_DOMESTIC_TEAMS.forEach(team=>{const reserveTeam=llIsReserveTeam(team.name);LL_TEAM_REGISTRY[team.name]={...team,source:'domestic',country:team.country,tier:team.tier,reserveTeam,promotionEligible:!reserveTeam};});
Object.entries(LL_TEAM_NAME_ALIASES).forEach(([alias,canonical])=>{if(LL_TEAM_REGISTRY[canonical])LL_TEAM_REGISTRY[alias]=LL_TEAM_REGISTRY[canonical];});
if(typeof LL_V14_EURO_META==='object')Object.entries(LL_V14_EURO_META).forEach(([name,team])=>{const canonical=LL_TEAM_NAME_ALIASES[name]||name;if(LL_TEAM_REGISTRY[canonical]){LL_TEAM_REGISTRY[name]=LL_TEAM_REGISTRY[canonical];return;}if(!LL_TEAM_REGISTRY[name])LL_TEAM_REGISTRY[name]={name:team.name,short:team.short,stars:team.stars,icon:team.flag,logo:team.logoId?'https://tmssl.akamaized.net/images/wappen/head/'+team.logoId+'.png':'',logoId:team.logoId,country:team.country,tier:'europe-pool',source:'europe-pool'};});
function llCanonicalTeamName(name){return LL_TEAM_NAME_ALIASES[name]||name;}
function llDomesticTeamDef(name){return LL_TEAM_REGISTRY[name]||LL_TEAM_REGISTRY[llCanonicalTeamName(name)]||null;}
