// App State
let userLocation = null;
let map, userMarker;
const ALERT_RADIUS_KM = 5.0;

// EMBEDDED STATION DATA (Fixed CORS/File Protocol Loading)
const stations = [
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-74BBF4F8-678F-15E2-F8F5-B535FE8F6EAF",
        "lat": 40.142408,
        "lng": -7.497353,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-EE5E23C5-8EFE-3D60-3330-567EE4547303",
        "lat": 40.89818,
        "lng": -8.479,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-0CB3F19F-2D22-CBC8-F1A2-3017C3F10213",
        "lat": 39.7454,
        "lng": -8.89058,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7BFD2993-CA2D-4889-77B4-3E084F3BE488",
        "lat": 41.101417,
        "lng": -8.599467,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-805C0037-2B4A-8A5B-3E99-38C946A1EE46",
        "lat": 41.31519,
        "lng": -8.1391,
        "brand": "Repsol"
    },
    {
        "name": "Lamelita Lda Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Lamelita-Lda-Repsol-314302F7-76BD-C72A-683B-975E1A5AA422",
        "lat": 40.85363,
        "lng": -7.50846,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-E8533E4F-6F81-CCAA-15E0-2605521CBF7B",
        "lat": 40.39773,
        "lng": -8.12852,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-882BBBC0-DDE3-953B-819B-84896703AFC7",
        "lat": 41.3347,
        "lng": -8.48098,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-9E356770-E0E9-46FC-36B5-B9B271A79140",
        "lat": 38.71226,
        "lng": -8.96557,
        "brand": "Repsol"
    },
    {
        "name": "Repsol Moreira",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Moreira-85F8A2B7-43A6-E44B-6BDF-8F5CE43378CF",
        "lat": 41.246089,
        "lng": -8.648967,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-184AF5FF-C1A6-D11C-BAC8-6A1DDCDCCFE8",
        "lat": 37.030327,
        "lng": -7.850788,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-5C90988C-1461-4616-1587-6897AEC791AB",
        "lat": 41.32683,
        "lng": -8.56734,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-3F9F7E62-B454-9A21-A73B-7031C6F87BE8",
        "lat": 41.43987,
        "lng": -8.32216,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-57C1D260-A4CA-5103-0860-533C6954E9BA",
        "lat": 38.738997,
        "lng": -9.202767,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-3D9C58D8-A37F-9C5F-6B27-A1BE9B154083",
        "lat": 41.2327555555556,
        "lng": -8.29481111111111,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-44EA619A-76C1-C253-13C1-4E4DF31701B4",
        "lat": 38.63780773,
        "lng": -9.19879675,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-B338EA80-3A7B-EEA4-D6FE-477F9B7AC908",
        "lat": 39.92142,
        "lng": -8.36953,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-AF03C183-0933-1588-050E-58E2E16FF86E",
        "lat": 42.014733,
        "lng": -8.638795,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-015F9C24-9F07-BEC3-4846-5E4201D8757F",
        "lat": 39.767417,
        "lng": -8.775519,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-0AC4B052-1051-15BA-DB25-52895181F91A",
        "lat": 38.16738046,
        "lng": -8.492945558,
        "brand": "Repsol"
    },
    {
        "name": "Repsol - Temporarily out of order - 05.04.2026",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Temporarily-out-of-order-05042026-B7E396E7-FD42-A312-D4B4-BCC266BCD7E6",
        "lat": 38.90655,
        "lng": -9.032439,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-C8613DBD-BE1D-DC33-6A50-3EA91A449BFC",
        "lat": 38.762778,
        "lng": -9.1412,
        "brand": "Repsol"
    },
    {
        "name": "Repsol - Temporarily out of order - 09.05.2025",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Temporarily-out-of-order-09052025-0E607819-D3B1-7087-BEB9-E5BDC7A8C4F8",
        "lat": 40.1259,
        "lng": -8.48953,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-B2B083CE-E927-8246-1311-D5CB093DD506",
        "lat": 39.773658,
        "lng": -8.109689,
        "brand": "Repsol"
    },
    {
        "name": "REPSOL Vila Verde",
        "url": "https://www.mylpg.eu/stations/portugal/station/REPSOL-Vila-Verde-6221308C-DA8C-DCDF-06CA-E3305233348F",
        "lat": 41.644604,
        "lng": -8.436118,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-11992038-8A76-E89C-27FF-91E10BF721D6",
        "lat": 39.857197,
        "lng": -7.459347,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7C6AECFC-AB6E-0B9A-D24F-68B5CCB8807E",
        "lat": 41.55132,
        "lng": -8.406,
        "brand": "Repsol"
    },
    {
        "name": "E.S. FATIMA - Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/ES-FATIMA-Repsol-0681A520-F7C7-5F5F-B6AC-15784271DDCB",
        "lat": 39.64321,
        "lng": -8.68515,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-641151DC-53C7-B4DE-635B-CF592DFE88A8",
        "lat": 41.494,
        "lng": -8.36231,
        "brand": "Repsol"
    },
    {
        "name": "Repsol Santo Ant\u00f3nio",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Santo-Antonio-97A26D38-9F41-316E-0BB8-23E11756900B",
        "lat": 38.636189,
        "lng": -9.044457,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-958D43D8-C963-4381-071D-18D24F422C64",
        "lat": 39.26658,
        "lng": -7.43713,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-6BC1A26C-7E60-EA3B-D0DA-B33D3054EE28",
        "lat": 41.76622,
        "lng": -8.5945,
        "brand": "Repsol"
    },
    {
        "name": "Esta\u00e7\u00e3o de Servi\u00e7o Repsol, Repsol Cercado de Boliqueime B",
        "url": "https://www.mylpg.eu/stations/portugal/station/Estacao-de-Servico-Repsol-Repsol-Cercado-de-Boliqueime-B-0C047E61-2EE4-6BF5-6ABA-1EAFBA92C141",
        "lat": 37.103748,
        "lng": -8.072913,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-8B2D94AC-793F-86F2-4283-613F420BB8AA",
        "lat": 40.61653,
        "lng": -7.75982,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-C9BF8A74-4BA3-CF96-90D0-FBE023BCDCAC",
        "lat": 38.763383,
        "lng": -9.140311,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-C59D836F-DB39-C207-9FD7-BF1E6515C075",
        "lat": 39.20197,
        "lng": -8.62803,
        "brand": "Repsol"
    },
    {
        "name": "Repsol sentido Norte-Sul",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-sentido-Norte-Sul-4F1A6FBB-3EA4-7421-1289-E5BD7E0A3A9C",
        "lat": 39.24329,
        "lng": -8.69662,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7D0E48EF-D175-2041-298A-2FF111EF2C2F",
        "lat": 40.66386,
        "lng": -7.91913,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-F1A5C381-6482-9AED-A43E-592D94FEB9F8",
        "lat": 41.220761,
        "lng": -8.558206,
        "brand": "Repsol"
    },
    {
        "name": "Repsol E.S. RIO TINTO II",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-ES-RIO-TINTO-II-7095F8A0-40AB-B605-825F-CA037D636AB9",
        "lat": 41.180241,
        "lng": -8.568891,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-D0173F67-BE4C-59E1-67D2-D9BFF896F81C",
        "lat": 40.754536,
        "lng": -8.534894,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-FFCC0B02-D836-FBFD-F8B7-21C61149CFF4",
        "lat": 41.26708,
        "lng": -8.37683,
        "brand": "Repsol"
    },
    {
        "name": "Repsol E.S. Pa\u00e7os Ferreira II",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-ES-Pacos-Ferreira-II-3F90D5A5-9F5F-E6B9-0D9E-86B332AD7623",
        "lat": 41.2611,
        "lng": -8.39889,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7C694373-E6D1-7C34-89B4-A678966C9533",
        "lat": 38.633119,
        "lng": -9.149581,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-11BD4578-8071-A536-6E46-6565449F1188",
        "lat": 40.227689,
        "lng": -8.446369,
        "brand": "Repsol"
    },
    {
        "name": "Repsol Cardosas",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Cardosas-76EDBBC5-8804-EE8E-F097-E57C30214129",
        "lat": 37.15011,
        "lng": -8.53958,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-18D2C7A0-0B2F-D403-2B37-A967D3C78997",
        "lat": 38.56164,
        "lng": -8.88792,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-8706ECE4-0066-ECE2-0F66-7692D99624B5",
        "lat": 41.7395,
        "lng": -7.4761,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7CC69129-2DBF-A09C-6DF5-11DDBACF69EF",
        "lat": 40.626848,
        "lng": -8.652699,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-B523CF0D-52C3-3036-B195-EBD5BB8127EB",
        "lat": 41.22577,
        "lng": -8.53078,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-324A6B3F-7EC6-C9F1-EAB6-1C5B052C102A",
        "lat": 41.1823142,
        "lng": -8.6768922,
        "brand": "Repsol"
    },
    {
        "name": "Repsol Porto",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Porto-E0CAE0E7-C939-B5DD-F166-479BE75E8415",
        "lat": 41.161561,
        "lng": -8.656427,
        "brand": "Repsol"
    },
    {
        "name": "Repsol ES MEM MARTINS B",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-ES-MEM-MARTINS-B-A70BA621-4F26-B7ED-846E-56505509DCE1",
        "lat": 38.783357,
        "lng": -9.338588,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-9FD20799-D816-8628-A66E-321C95C3373C",
        "lat": 38.858539,
        "lng": -9.161692,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-E1B8C618-EBAB-DE1E-89A6-46E3F14C5D05",
        "lat": 41.56547,
        "lng": -8.45018,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-52FD0F5D-5FCA-2D68-8674-60E3806EE3F6",
        "lat": 40.61075,
        "lng": -6.83067,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-510643EB-138F-FFB6-3301-D6C82F63DD72",
        "lat": 39.64325,
        "lng": -8.843011,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-FBB2ABA3-035F-36F3-428C-951962C1DC5C",
        "lat": 38.7142,
        "lng": -9.38999,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-249AD23A-78DD-6382-D5C7-9F18648A525A",
        "lat": 39.66289,
        "lng": -8.570868,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-E91D71F3-A738-E198-6EE0-A4C7EA52222F",
        "lat": 37.95812,
        "lng": -8.86573,
        "brand": "Repsol"
    },
    {
        "name": "REPSOL Famalicao Sul",
        "url": "https://www.mylpg.eu/stations/portugal/station/REPSOL-Famalicao-Sul-CD98EEC1-F1F0-3D5A-6D27-2490E7489AF7",
        "lat": 41.38188,
        "lng": -8.53853,
        "brand": "Repsol"
    },
    {
        "name": "Repsol E.S. ALCOCHETE",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-ES-ALCOCHETE-811CCE10-E23F-C3F8-90E0-5977DE222AFF",
        "lat": 38.745533,
        "lng": -8.930792,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-CD4D6693-FB71-7016-A094-67CF50034A6A",
        "lat": 39.40614,
        "lng": -9.15249,
        "brand": "Repsol"
    },
    {
        "name": "Repsol Abrantes",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-Abrantes-6E9D728D-E6F7-210B-DCB5-536D8A781F7B",
        "lat": 39.472035,
        "lng": -8.195451,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-77941B96-62BF-B9CF-7FBA-535B463A82E6",
        "lat": 38.566531,
        "lng": -7.902219,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-DFE9F69F-E213-B873-EFC2-3C319ABFC130",
        "lat": 38.883521,
        "lng": -7.048765,
        "brand": "Repsol"
    },
    {
        "name": "REPSOL",
        "url": "https://www.mylpg.eu/stations/portugal/station/REPSOL-9A7AE2B6-DC75-32F5-22F4-4BF2A057EA0C",
        "lat": 40.756322,
        "lng": -8.537286,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-A2935E9E-025A-DCD1-C599-CB2B88A4DD73",
        "lat": 40.064013,
        "lng": -8.618356,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-C60C2003-1068-526E-7493-0FD746F85E69",
        "lat": 41.098026,
        "lng": -7.685713,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7527D332-E2D2-879A-1A18-4D6476CAD3CE",
        "lat": 40.6516,
        "lng": -8.60898,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-01DA9F2E-AF70-FEB4-0616-F05D074F684E",
        "lat": 39.922311,
        "lng": -8.629056,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-7BF8E267-B188-68FC-A7AF-F704CC000846",
        "lat": 38.61758,
        "lng": -9.11642,
        "brand": "Repsol"
    },
    {
        "name": "REPSOL",
        "url": "https://www.mylpg.eu/stations/portugal/station/REPSOL-53BE474E-DC19-DA6A-2192-A9D664A75DC2",
        "lat": 41.136936,
        "lng": -8.62923,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-A7236948-529B-7F0E-0B9D-9BCB7F50E8DF",
        "lat": 40.53712,
        "lng": -8.45097,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-573AE604-773C-619F-1166-56FD94B05D01",
        "lat": 38.755417,
        "lng": -9.183167,
        "brand": "Repsol"
    },
    {
        "name": "E.S. ODEMIRA / Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/ES-ODEMIRA-Repsol-BBBEC439-40A4-4237-4EAD-BFAC6C9CA256",
        "lat": 37.59879,
        "lng": -8.64547,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-89F288F6-323F-B85E-1189-91539008C4C6",
        "lat": 40.54162,
        "lng": -7.2607,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-0F8E1742-37B6-88CD-3181-27F2267DCBDE",
        "lat": 40.364032,
        "lng": -8.453945,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-CCAA9661-19E7-FCCB-D889-32159A14641F",
        "lat": 38.62257,
        "lng": -8.57766,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-6F34B7F5-9FD2-0737-A004-8518951239C9",
        "lat": 40.89171,
        "lng": -8.49362,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-EDE5A6E2-B95F-76D3-1AC4-E21F8688849A",
        "lat": 40.921489,
        "lng": -8.5633,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-D6925345-5C8D-B4B2-6587-4EF30EE7E23C",
        "lat": 41.23329,
        "lng": -8.17894,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-B5DBF3D7-7704-49A8-3F3E-94773113C660",
        "lat": 38.16773826,
        "lng": -8.491088969,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-AB4CFA24-CB7C-7929-7BCC-C6FF0A27E29C",
        "lat": 38.72953,
        "lng": -9.30175,
        "brand": "Repsol"
    },
    {
        "name": "Repsol E.S. MARCO CANAVESES",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-ES-MARCO-CANAVESES-86F47781-D6D4-CB28-D404-B1471BF5776A",
        "lat": 41.186696,
        "lng": -8.155601,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-9268BA79-96FB-4A27-1CE9-A7B870B80AE7",
        "lat": 41.530255,
        "lng": -8.76303,
        "brand": "Repsol"
    },
    {
        "name": "Repsol",
        "url": "https://www.mylpg.eu/stations/portugal/station/Repsol-54AC66B7-B43C-7939-BCDB-AC38EB181904",
        "lat": 41.1857638888889,
        "lng": -8.48685555555556,
        "brand": "Repsol"
    },
    {
        "name": "Auchan Amadora",
        "url": "https://www.mylpg.eu/stations/portugal/station/Auchan-Amadora-0E45D453-248A-983C-2A8C-97029C8999B0",
        "lat": 38.773517,
        "lng": -9.216392,
        "brand": "Other"
    },
    {
        "name": "Moeve",
        "url": "https://www.mylpg.eu/stations/portugal/station/Moeve-CBFBF3D4-E759-4DEE-B80F-C5909AA71FE1",
        "lat": 41.60582,
        "lng": -8.55058,
        "brand": "Other"
    },
    {
        "name": "Galp",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-8F274264-5C2C-88CA-0015-77AEDF240A01",
        "lat": 38.553806,
        "lng": -7.91798,
        "brand": "Other"
    },
    {
        "name": "Moeve",
        "url": "https://www.mylpg.eu/stations/portugal/station/Moeve-DA097B84-9B7D-DA6E-C70C-27830E522F11",
        "lat": 38.665189,
        "lng": -8.957188,
        "brand": "Other"
    },
    {
        "name": "PRIO Pousada de Saramagos",
        "url": "https://www.mylpg.eu/stations/portugal/station/PRIO-Pousada-de-Saramagos-1BACA92C-EA5B-9F0E-13B1-54AB36899865",
        "lat": 41.42762,
        "lng": -8.43019,
        "brand": "Other"
    },
    {
        "name": "AB Albergaria-a-Velha",
        "url": "https://www.mylpg.eu/stations/portugal/station/AB-Albergaria-a-Velha-2F9C75C5-E2BB-080B-ECFD-35416DA8CBC8",
        "lat": 40.70629,
        "lng": -8.482127,
        "brand": "Other"
    },
    {
        "name": "BP SETUBAL(BJC)",
        "url": "https://www.mylpg.eu/stations/portugal/station/BP-SETUBALBJC-E5F80AB0-71B5-B16E-B5C5-7F45D61F3FEF",
        "lat": 38.5256,
        "lng": -8.8702,
        "brand": "Other"
    },
    {
        "name": "PORTO - HOSP. S. JO\u00c3O",
        "url": "https://www.mylpg.eu/stations/portugal/station/PORTO-HOSP-S-JOAO-9753C556-F011-EF90-8640-74AD5A0E5FE9",
        "lat": 41.18306,
        "lng": -8.59851,
        "brand": "Other"
    },
    {
        "name": "ECOBRENT SANTAR\u00c9M RETAIL",
        "url": "https://www.mylpg.eu/stations/portugal/station/ECOBRENT-SANTAREM-RETAIL-65D8FB43-9762-AA70-FFB2-4FADB432655A",
        "lat": 39.214976,
        "lng": -8.691306,
        "brand": "Other"
    },
    {
        "name": "Prio",
        "url": "https://www.mylpg.eu/stations/portugal/station/Prio-FBE63ED1-20C4-6B91-03EB-E88DAEB4A065",
        "lat": 40.53793,
        "lng": -8.05248,
        "brand": "Other"
    },
    {
        "name": "Galp",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-C1A8A7AA-42C0-9243-3BD6-C1C2C7062FF5",
        "lat": 41.20439,
        "lng": -8.63937,
        "brand": "Other"
    },
    {
        "name": "GUI",
        "url": "https://www.mylpg.eu/stations/portugal/station/GUI-E7608DA2-C300-3447-298C-594722E1E9B4",
        "lat": 39.72426,
        "lng": -8.80619,
        "brand": "Other"
    },
    {
        "name": "BP CARTAXO",
        "url": "https://www.mylpg.eu/stations/portugal/station/BP-CARTAXO-B3164D8F-9421-E0F2-1059-82DDFD75D472",
        "lat": 39.165572,
        "lng": -8.780816,
        "brand": "Other"
    },
    {
        "name": "Gen\u00e9rico",
        "url": "https://www.mylpg.eu/stations/portugal/station/Generico-C96B69DA-255A-AF6B-697F-BB50EDC94C8D",
        "lat": 39.22422,
        "lng": -9.29038,
        "brand": "Other"
    },
    {
        "name": "Auchan",
        "url": "https://www.mylpg.eu/stations/portugal/station/Auchan-46BF1A3C-E5BC-4864-7A1A-24548F27724B",
        "lat": 41.130763,
        "lng": -8.646549,
        "brand": "Other"
    },
    {
        "name": "Galp",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-E5A20A7C-6638-28FB-727E-6AF58A1507AD",
        "lat": 41.52204,
        "lng": -8.7748,
        "brand": "Other"
    },
    {
        "name": "BP MASSAMA",
        "url": "https://www.mylpg.eu/stations/portugal/station/BP-MASSAMA-2C237C5C-DC16-F6CD-0DC3-71F1BB501445",
        "lat": 38.7536,
        "lng": -9.2678,
        "brand": "Other"
    },
    {
        "name": "NEVEGAS",
        "url": "https://www.mylpg.eu/stations/portugal/station/NEVEGAS-518C05F0-DA52-2944-57C3-8FB8C92CC50C",
        "lat": 40.284923159732074,
        "lng": -7.487528129495746,
        "brand": "Other"
    },
    {
        "name": "Galp",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-8462FDDA-0AE3-6EC2-DAED-5152AD3BF61B",
        "lat": 39.057035,
        "lng": -8.666127,
        "brand": "Other"
    },
    {
        "name": "Intermarch\u00e9",
        "url": "https://www.mylpg.eu/stations/portugal/station/Intermarche-27CAFCCD-6F51-650E-FE1E-35FB3B5C2B63",
        "lat": 38.86376,
        "lng": -9.09955,
        "brand": "Other"
    },
    {
        "name": "Moeve",
        "url": "https://www.mylpg.eu/stations/portugal/station/Moeve-104601AC-2FC3-61DC-F8A7-BBE5900BCD0D",
        "lat": 38.8007,
        "lng": -7.66054,
        "brand": "Other"
    },
    {
        "name": "Prio",
        "url": "https://www.mylpg.eu/stations/portugal/station/Prio-0421DBE2-0527-54E2-513C-EAD238ECF546",
        "lat": 40.01876,
        "lng": -8.37316,
        "brand": "Other"
    },
    {
        "name": "Prio",
        "url": "https://www.mylpg.eu/stations/portugal/station/Prio-A350E833-60FF-5609-F081-A0A7B0BC0109",
        "lat": 41.117076,
        "lng": -8.647321,
        "brand": "Other"
    },
    {
        "name": "Prio",
        "url": "https://www.mylpg.eu/stations/portugal/station/Prio-29B16048-82BF-4F71-5CB2-AD775D9A5B95",
        "lat": 38.559606,
        "lng": -9.100747,
        "brand": "Other"
    },
    {
        "name": "LusiadaG\u00e1s",
        "url": "https://www.mylpg.eu/stations/portugal/station/LusiadaGas-C42137A6-77DD-1E50-F492-89A30EF09DB7",
        "lat": 37.10865,
        "lng": -8.2315,
        "brand": "Other"
    },
    {
        "name": "Rubis Gas Posto GPL - Petrozona - Comercio de Combust\u00edvel, LDA (Braga)",
        "url": "https://www.mylpg.eu/stations/portugal/station/Rubis-Gas-Posto-GPL-Petrozona-Comercio-de-Combustivel-LDA-Braga-984C8646-E4CA-63E8-0ACC-24127A80DD9B",
        "lat": 41.501406,
        "lng": -8.391266,
        "brand": "Other"
    },
    {
        "name": "Galp Galpgeste - A.s. A.santas (p/a)",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-Galpgeste-As-Asantas-pa-95161CD5-9DD9-FCD6-F5F7-60D0A6BB693A",
        "lat": 41.2007919999999,
        "lng": -8.56841999999999,
        "brand": "Other"
    },
    {
        "name": "Argoncilhe",
        "url": "https://www.mylpg.eu/stations/portugal/station/Argoncilhe-3120BB52-2BE8-6A9A-8ED5-32C1B6B32E4F",
        "lat": 41.0164167,
        "lng": -8.5571389,
        "brand": "Other"
    },
    {
        "name": "Galp - Temporarily out of order - 15.04.2026",
        "url": "https://www.mylpg.eu/stations/portugal/station/Galp-Temporarily-out-of-order-15042026-305992C8-F15B-4328-7B9F-97AEEF866E2D",
        "lat": 37.136975,
        "lng": -8.110044,
        "brand": "Other"
    },
    {
        "name": "Prio Ermesinde Santa Rita",
        "url": "https://www.mylpg.eu/stations/portugal/station/Prio-Ermesinde-Santa-Rita-9D833EB5-2E45-A1FA-0CC6-BA78B3E7427B",
        "lat": 41.208536,
        "lng": -8.541897,
        "brand": "Other"
    },
    {
        "name": "bp",
        "url": "https://www.mylpg.eu/stations/portugal/station/bp-30CDA3E4-495D-4638-C194-8C58EC856608",
        "lat": 39.392178,
        "lng": -8.63767,
        "brand": "Other"
    },
    {
        "name": "Auchan",
        "url": "https://www.mylpg.eu/stations/portugal/station/Auchan-FF756E41-CCB3-6746-C5BB-DE54BEC9A7F8",
        "lat": 39.81453,
        "lng": -7.52132,
        "brand": "Other"
    },
    {
        "name": "BP terrinxa",
        "url": "https://www.mylpg.eu/stations/portugal/station/BP-terrinxa-31BD51E5-3E6C-41F6-4C05-C4BB9082D889",
        "lat": 38.806018,
        "lng": -9.155683,
        "brand": "Other"
    },
    {
        "name": "CARDIELOS- VIANA DO CASTELO",
        "lat": 41.71166,
        "lng": -8.742,
        "brand": "Moeve",
        "address": "LUGAR DO PORTO - CARDIELOS"
    },
    {
        "name": "SAN SIMON II",
        "lat": 42.317667,
        "lng": -8.662222,
        "brand": "Moeve",
        "address": "AP-9 PK: 144"
    },
    {
        "name": "SAN SIMON I",
        "lat": 42.3185,
        "lng": -8.662806,
        "brand": "Moeve",
        "address": "AP-9 PK: 144"
    },
    {
        "name": "CARREGAL DO SAL - SUL DA VILA",
        "lat": 40.4311,
        "lng": -7.99496,
        "brand": "Moeve",
        "address": "ARRUAMENTO URBANO A SUL DA VILA, S/N - CARREGAL DO SAL"
    },
    {
        "name": "PA MACEDO DE CAVALEIROS",
        "lat": 41.570773,
        "lng": -6.994039,
        "brand": "Moeve",
        "address": "ZONA INDUSTRIAL DA AMENDOEIRA, ROTUNDA IP2, M15 (A4)"
    },
    {
        "name": "ISLA DE AROSA",
        "lat": 42.549429,
        "lng": -8.829049,
        "brand": "Moeve",
        "address": "LG O TERRON (CALEIRO), 39 PTA C"
    },
    {
        "name": "PUNTA DEL SEBO",
        "lat": 37.233378,
        "lng": -6.952614,
        "brand": "Moeve",
        "address": "AVDA. FRANCISCO MONTENEGRO, 30"
    },
    {
        "name": "A23 FUND\u00c3O (FND/CBR)",
        "lat": 40.189831,
        "lng": -7.487696,
        "brand": "Moeve",
        "address": "A23, LAN\u00c7O KM 18,5 TEIXOSO ALQUERIA, "
    },
    {
        "name": "A6 ESTREMOZ (LIS/ELV)",
        "lat": 38.79901,
        "lng": -7.66071,
        "brand": "Moeve",
        "address": "A6, SUBLAN\u00c7O \u00c9VORA, KM 23, "
    },
    {
        "name": "A28 VIANA DO CASTELO (POR/VNC)",
        "lat": 41.660307,
        "lng": -8.775702,
        "brand": "Moeve",
        "address": "A28 (ANTIGO IC 1), KM 372, VILA NOVA DE ANHA,"
    },
    {
        "name": "A23 CASTELO BRANCO (ABR/CBR)",
        "lat": 39.887724,
        "lng": -7.487027,
        "brand": "Moeve",
        "address": "A23, KM 127, SUBLAN\u00c7O CASTELO BRANCO"
    },
    {
        "name": "LAN\u00c7ADA (MOITA/MONTIJO)",
        "lat": 38.664141,
        "lng": -8.956504,
        "brand": "Moeve",
        "address": "IC32 - N\u00d3 DO BARREIRO / A12 (IP1) - KM 9,4"
    },
    {
        "name": "A23 ABRANTES (LIS/ABR)",
        "lat": 39.485093,
        "lng": -8.155059,
        "brand": "Moeve",
        "address": "A 23, KM 44, SUB-LAN\u00c7O ABRANTES - MOURISCAS"
    },
    {
        "name": "PALMEIRA (VV / BRG)",
        "lat": 41.59746,
        "lng": -8.42892,
        "brand": "Moeve",
        "address": "AVDA. DO CAVADO, S/N"
    },
    {
        "name": "IP3 (CBR/VIS)",
        "lat": 40.349325,
        "lng": -8.172613,
        "brand": "Moeve",
        "address": "IP 3, LAN\u00c7O CHAMADOURO - RAIVA (ANTIGA EN2), KM 222,100"
    },
    {
        "name": "A23 ABRANTES (ABR/LIS)",
        "lat": 39.485698,
        "lng": -8.158823,
        "brand": "Moeve",
        "address": "A 23, KM 44, SUB-LAN\u00c7O ABRANTES - MOURISCAS"
    },
    {
        "name": "A28 VIANA DO CASTELO (VNC/POR)",
        "lat": 41.660037,
        "lng": -8.777017,
        "brand": "Moeve",
        "address": "A28 (ANTIGO IC 1), KM 372, VILA NOVA DE ANHA,"
    },
    {
        "name": "A23 CASTELO BRANCO (CBR/ABR)",
        "lat": 39.88884,
        "lng": -7.48802,
        "brand": "Moeve",
        "address": "A23, KM 127, SUBLAN\u00c7O CASTELO BRANCO"
    },
    {
        "name": "IP3 (VIS/CBR)",
        "lat": 40.348696,
        "lng": -8.172456,
        "brand": "Moeve",
        "address": "IP 3, LAN\u00c7O CHAMADOURO - RAIVA (ANTIGA EN2), KM 222,100"
    },
    {
        "name": "BRAGA (VV/POR)",
        "lat": 41.54291,
        "lng": -8.43956,
        "brand": "Moeve",
        "address": "VARIANTE E.N N\u00ba 14, QUINTA DE MADEDREUS MAXIMINOS "
    },
    {
        "name": "NUESTRA SE\u00d1ORA DE LA PALMA",
        "lat": 36.468594,
        "lng": -6.18934,
        "brand": "Moeve",
        "address": "AVDA. PUENTE ZUAZO, S/N"
    },
    {
        "name": "PASARON",
        "lat": 39.453708,
        "lng": -6.38384,
        "brand": "Moeve",
        "address": "N-630 PK: 556,5"
    },
    {
        "name": "LOS ROSALES",
        "lat": 42.597828,
        "lng": -6.50434,
        "brand": "Moeve",
        "address": "A-6 PK: 374,8"
    },
    {
        "name": "CANGAS DE MORRAZO",
        "lat": 42.289388,
        "lng": -8.784795,
        "brand": "Moeve",
        "address": "PO-551 PK: 15,4"
    },
    {
        "name": "DACON",
        "lat": 42.425813,
        "lng": -8.058034,
        "brand": "Moeve",
        "address": "N-541 PK: 24,7"
    },
    {
        "name": "ES PUERTO SEVILLA",
        "lat": 37.362596,
        "lng": -6.001467,
        "brand": "Moeve",
        "address": "CALLE JOSE DELGADO BRACKENBURY, 10"
    },
    {
        "name": "GUEIF\u00c3ES",
        "lat": 41.21755,
        "lng": -8.60416,
        "brand": "Moeve",
        "address": "AV. DR. GERMANO VIEIRA, 559"
    },
    {
        "name": "A3 BARCELOS (POR/VAL)",
        "lat": 41.60373,
        "lng": -8.55005,
        "brand": "Moeve",
        "address": "A3 AUTO EST. PORTO/VALEN\u00c7A, SUB LAN\u00c7O BRAGA/EN201, "
    },
    {
        "name": "LOUL\u00c9",
        "lat": 37.129402,
        "lng": -8.039556,
        "brand": "Moeve",
        "address": "ZONA IND\u00daSTRIAL, LOTE 1"
    },
    {
        "name": "CARVALHOS",
        "lat": 41.056349,
        "lng": -8.567109,
        "brand": "Moeve",
        "address": "AV. DR. MOREIRA DE SOUSA  PEDROSO"
    },
    {
        "name": "P\u00d3VOA SANTAR\u00c9M",
        "lat": 39.30292,
        "lng": -8.68543,
        "brand": "Moeve",
        "address": "EN-3, PK 46.6 - POVOA DE SANTAREM"
    },
    {
        "name": "OLIVEIRA AZEMEIS",
        "lat": 40.84614,
        "lng": -8.4687,
        "brand": "Moeve",
        "address": "AVDA. FRANCISCO TAVARES, S/N"
    },
    {
        "name": "PENELA",
        "lat": 40.01571,
        "lng": -8.37086,
        "brand": "Moeve",
        "address": "ESTRADA MUNICIPAL 558 ZONA INDUSTRIAL PENELA"
    },
    {
        "name": "VALE DE CAVALOS",
        "lat": 39.29212,
        "lng": -8.52056,
        "brand": "Moeve",
        "address": "EN-118 - VALE DE CAVALOS"
    },
    {
        "name": "NELAS",
        "lat": 40.558067,
        "lng": -7.835172,
        "brand": "Moeve",
        "address": "EN-234, PK 95.6"
    },
    {
        "name": "A2 ALMOD\u00d4VAR (ALG/LIS)",
        "lat": 37.536065,
        "lng": -8.182737,
        "brand": "Moeve",
        "address": "A2, KM 193, SUB-LAN\u00c7O CASTRO VERDE/ALMOD\u00d4VAR,"
    },
    {
        "name": "A2 ALMOD\u00d4VAR (LIS/ALG)",
        "lat": 37.535779,
        "lng": -8.184768,
        "brand": "Moeve",
        "address": "A2, KM 193, SUB-LAN\u00c7O CASTRO VERDE/ALMOD\u00d4VAR, "
    },
    {
        "name": "AVEIRO ZI",
        "lat": 40.651415,
        "lng": -8.611181,
        "brand": "Moeve",
        "address": "RUA JOAO FRANCISCO DO CASAL"
    },
    {
        "name": "OLIVEIRA DO BAIRRO",
        "lat": 40.506336,
        "lng": -8.535701,
        "brand": "Moeve",
        "address": "ZONA INDUSTRIAL DE VALE VERDE LOTE 20"
    },
    {
        "name": "PINHEIRO DA BEMPOSTA",
        "lat": 40.78468,
        "lng": -8.49143,
        "brand": "Moeve",
        "address": "RUA DE SAO PAIO, S/N - PINHEIRO DA BEMPOSTA"
    },
    {
        "name": "PORTO - HOSPITAL DE S\u00c3O JO\u00c3O",
        "lat": 41.183161,
        "lng": -8.598917,
        "brand": "Moeve",
        "address": "ESTRADA EXTERIOR DA CIRCUNVALA\u00c7\u00c3O N\u00ba.7446 E 7448"
    },
    {
        "name": "A23 FUND\u00c3O (CBR/FND)",
        "lat": 40.190791,
        "lng": -7.486535,
        "brand": "Moeve",
        "address": "A23, LAN\u00c7O KM 18,5 TEIXOSO ALQUERIA,"
    },
    {
        "name": "GULPILHARES",
        "lat": 41.070519,
        "lng": -8.625314,
        "brand": "Moeve",
        "address": "RUA SALVADOR BRAND\u00c3O, GULPILHARES"
    },
    {
        "name": "ANTA - ESPINHO",
        "lat": 41.000606,
        "lng": -8.605586,
        "brand": "Moeve",
        "address": "RUA DE ESMOJ\u00c3ES, LUGAR DE ANTA"
    }
];

// Initialize Map
function initMap() {
    // Center on Portugal
    map = L.map('map', { zoomControl: false }).setView([39.5, -8.0], 7);
    
    // Premium Map Layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    renderStations();
}

function renderStations() {
    stations.forEach(station => {
        // Custom Icon color based on brand
        let color = "#3b82f6"; // Default Blue
        if (station.brand === "Repsol") color = "#f97316"; // Orange
        if (station.brand === "Moeve") color = "#ef4444"; // Red
        if (station.brand === "BP") color = "#22c55e"; // Green
        
        const marker = L.circleMarker([station.lat, station.lng], {
            radius: 8,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);
        
        const distance = userLocation ? getDistance(
            userLocation.lat, userLocation.lng,
            station.lat, station.lng
        ) : null;

        marker.bindPopup(`
            <div class="p-1 min-w-[150px]">
                <div class="flex items-center gap-2 mb-1">
                    <span class="px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase" style="background-color: ${color}">
                        ${station.brand}
                    </span>
                    <strong class="text-gray-800 text-sm">${station.name}</strong>
                </div>
                ${distance ? `<p class="text-[10px] text-gray-500 mb-2">📍 ${distance.toFixed(2)} km away</p>` : ''}
                <a href="https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}" 
                   target="_blank" 
                   class="block w-full text-center text-white text-[11px] py-1.5 rounded font-bold transition-all"
                   style="background-color: ${color}; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    NAVIGATE
                </a>
            </div>
        `, { maxWidth: 200 });
    });
}

// Distance Calculation (Haversine)
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              駅Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Geolocation
function watchPosition() {
    if ("geolocation" in navigator) {
        navigator.geolocation.watchPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                userLocation = { lat: latitude, lng: longitude };
                
                updateUserMarker(latitude, longitude);
                checkProximity();
                
                document.getElementById('status').innerText = 'LIVE GPS';
                document.getElementById('status').className = 'bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase';
            },
            (error) => {
                console.warn("Geolocation error:", error);
                document.getElementById('status').innerText = 'GPS BLOCKED';
            },
            { enableHighAccuracy: true }
        );
    } else {
        document.getElementById('status').innerText = 'NO GPS';
    }
}

function updateUserMarker(lat, lng) {
    if (!userMarker) {
        userMarker = L.marker([lat, lng]).addTo(map);
        // On first lock, zoom to user
        map.setView([lat, lng], 13);
    } else {
        userMarker.setLatLng([lat, lng]);
    }
}

function checkProximity() {
    if (!userLocation || stations.length === 0) return;

    let nearest = null;
    let minDist = Infinity;

    stations.forEach(s => {
        const d = getDistance(userLocation.lat, userLocation.lng, s.lat, s.lng);
        if (d < minDist) {
            minDist = d;
            nearest = s;
        }
    });

    document.getElementById('nearest-dist').innerText = `${minDist.toFixed(1)} km`;

    const alertBox = document.getElementById('alert-box');
    if (minDist <= ALERT_RADIUS_KM) {
        alertBox.classList.remove('hidden');
        document.getElementById('alert-text').innerText = `${nearest.name} is ${minDist.toFixed(1)}km away. REFUEL NOW!`;
        document.getElementById('nav-btn').onclick = () => {
            window.open(`https://www.google.com/maps/dir/?api=1&destination=${nearest.lat},${nearest.lng}`, '_blank');
        };
        // Trigger Vibration
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    } else {
        alertBox.classList.add('hidden');
    }
}

// Start
window.onload = () => {
    initMap();
    watchPosition();
};
