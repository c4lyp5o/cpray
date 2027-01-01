/**
 * An array of valid zones, each representing a specific region with its associated details.
 *
 * @typedef {Object} Zone
 * @property {string} zone - The unique identifier for the zone.
 * @property {string} negeri - The state or region the zone belongs to.
 * @property {string} label - A descriptive label for the zone.
 * @property {string|undefined} bearing - The bearing information for the zone, represented as a string or undefined if not available.
 *
 * @constant {Zone[]} validZones
 */
export const validZones = [
  {
    zone: 'KDH01',
    negeri: 'Kedah',
    label: 'KOTA SETAR, POKOK SENA DAN KUBANG PASU',
    bearing: '291&#176; 5&#8242; 39&#8243;',
  },
  {
    zone: 'KDH02',
    negeri: 'Kedah',
    label: 'KUALA MUDA, PENDANG DAN YAN',
    bearing: '291&#176; 7&#8242; 23&#8243;',
  },
  {
    zone: 'KDH03',
    negeri: 'Kedah',
    label: 'PADANG TERAP DAN SIK',
    bearing: '291&#176; 10&#8242; 23&#8243;',
  },
  {
    zone: 'KDH04',
    negeri: 'Kedah',
    label: 'BALING',
    bearing: '291&#176; 7&#8242; 48&#8243;',
  },
  {
    zone: 'KDH05',
    negeri: 'Kedah',
    label: 'KULIM DAN BANDAR BAHARU',
    bearing: '219',
  },
  {
    zone: 'KDH06',
    negeri: 'Kedah',
    label: 'LANGKAWI',
    bearing: undefined,
  },
  {
    zone: 'KDH07',
    negeri: 'Kedah',
    label: 'GUNUNG JERAI',
    bearing: undefined,
  },
  {
    zone: 'MLK01',
    negeri: 'Melaka',
    label: 'SELURUH NEGERI MELAKA',
    bearing: '292&#176; 50&#8242; 49&#8243;',
  },
  {
    zone: 'NGS01',
    negeri: 'Negeri Sembilan',
    label: 'JEMPOL DAN TAMPIN',
    bearing: '292&#176; 33&#8242; 31&#8243;',
  },
  {
    zone: 'NGS02',
    negeri: 'Negeri Sembilan',
    label: 'JELEBU, KUALA PILAH DAN REMBAU',
    bearing: '292&#176; 48&#8242; 18&#8243;',
  },
  {
    zone: 'NGS03',
    negeri: 'Negeri Sembilan',
    label: 'PORT DICKSON DAN SEREMBAN',
    bearing: undefined,
  },
  {
    zone: 'PHG01',
    negeri: 'Pahang',
    label: 'PULAU TIOMAN',
    bearing: '292&#176; 22&#8242; 32&#8243;',
  },
  {
    zone: 'PHG02',
    negeri: 'Pahang',
    label: 'KUANTAN, PEKAN DAN MUADZAM SHAH',
    bearing: '292&#176; 24&#8242; 36&#8243;',
  },
  {
    zone: 'PHG03',
    negeri: 'Pahang',
    label: 'MARAN, CHENOR, TEMERLOH, BERA, JENGKA DAN JERANTUT',
    bearing: '292&#176; 19&#8242; 16&#8243;',
  },
  {
    zone: 'PHG04',
    negeri: 'Pahang',
    label: 'BENTONG, RAUB DAN LIPIS',
    bearing: '292&#176; 7&#8242; 27&#8243;',
  },
  {
    zone: 'PHG05',
    negeri: 'Pahang',
    label: 'BUKIT TINGGI, GENTING SEMPAH, DAN JANDA BAIK',
    bearing: '292&#176; 15&#8242; 10&#8243;',
  },
  {
    zone: 'PHG06',
    negeri: 'Pahang',
    label: 'CAMERON HIGHLANDS, BUKIT FRASER DAN GENTING HIGHLANDS',
    bearing: '291&#176; 55&#8242; 59&#8243;',
  },
  {
    zone: 'PHG07',
    negeri: 'Pahang',
    label: 'ROMPIN (MUKIM ROMPIN, MUKIM ENDAU DAN MUKIM PONTIAN)',
    bearing: undefined,
  },
  {
    zone: 'PRK01',
    negeri: 'Perak',
    label: 'TAPAH, SLIM RIVER DAN TANJUNG MALIM',
    bearing: '291&#176; 50&#8242; 6&#8243;',
  },
  {
    zone: 'PRK02',
    negeri: 'Perak',
    label: 'IPOH, BATU GAJAH, KAMPAR, SG. SIPUT DAN KUALA KANGSAR',
    bearing: '291&#176; 42&#8242;',
  },
  {
    zone: 'PRK03',
    negeri: 'Perak',
    label: 'PENGKALAN HULU, GERIK DAN LENGGONG',
    bearing: '291&#176; 48&#8242; 0&#8243;',
  },
  {
    zone: 'PRK04',
    negeri: 'Perak',
    label: 'TEMENGOR DAN BELUM',
    bearing: undefined,
  },
  {
    zone: 'PRK05',
    negeri: 'Perak',
    label:
      'TELUK INTAN, BAGAN DATUK, KG. GAJAH, SERI ISKANDAR, BERUAS, PARIT, LUMUT, SITIAWAN DAN PULAU PANGKOR',
    bearing: undefined,
  },
  {
    zone: 'PRK06',
    negeri: 'Perak',
    label: 'SELAMA, TAIPING, BAGAN SERAI DAN PARIT BUNTAR',
    bearing: undefined,
  },
  {
    zone: 'PRK07',
    negeri: 'Perak',
    label: 'BUKIT LARUT',
    bearing: undefined,
  },
  {
    zone: 'PLS01',
    negeri: 'Perlis',
    label: 'SELURUH NEGERI PERLIS',
    bearing: '291&#176; 2&#8242; 45&#8243;',
  },
  {
    zone: 'PNG01',
    negeri: 'Pulau Pinang',
    label: 'SELURUH NEGERI PULAU PINANG',
    bearing: '291&#176; 34&#8242; 37&#8243;',
  },
  {
    zone: 'SGR01',
    negeri: 'Selangor',
    label: 'HULU SELANGOR',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR02',
    negeri: 'Selangor',
    label: 'GOMBAK',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR03',
    negeri: 'Selangor',
    label: 'PETALING',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR04',
    negeri: 'Selangor',
    label: 'HULU LANGAT',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR05',
    negeri: 'Selangor',
    label: 'SEPANG',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR06',
    negeri: 'Selangor',
    label: 'SABAK BERNAM',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR07',
    negeri: 'Selangor',
    label: 'KUALA SELANGOR',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR08',
    negeri: 'Selangor',
    label: 'KLANG',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SGR09',
    negeri: 'Selangor',
    label: 'KUALA LANGAT',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'TRG01',
    negeri: 'Terengganu',
    label: 'KUALA TERENGGANU, MARANG DAN KUALA NERUS',
    bearing: '291&#176; 23&#8242; 2&#8243;',
  },
  {
    zone: 'TRG02',
    negeri: 'Terengganu',
    label: 'BESUT DAN SETIU',
    bearing: '291&#176; 21&#8242;  20&#8243;',
  },
  {
    zone: 'TRG03',
    negeri: 'Terengganu',
    label: 'HULU TERENGGANU',
    bearing: '291&#176; 32&#8242; 40&#8243;',
  },
  {
    zone: 'TRG04',
    negeri: 'Terengganu',
    label: 'DUNGUN DAN KEMAMAN',
    bearing: '291&#176; 44&#8242; 46&#8243;',
  },
  {
    zone: 'JHR01',
    negeri: 'Johor',
    label: 'PULAU AUR DAN PULAU PEMANGGIL',
    bearing: '292&#176; 25&#8242; 40&#8243;',
  },
  {
    zone: 'JHR02',
    negeri: 'Johor',
    label: 'JOHOR BAHRU, KOTA TINGGI, MERSING DAN KULAI',
    bearing: '292&#176; 54&#8242; 30&#8243;',
  },
  {
    zone: 'JHR03',
    negeri: 'Johor',
    label: 'KLUANG DAN PONTIAN',
    bearing: '292&#176; 59&#8242; 18&#8243;',
  },
  {
    zone: 'JHR04',
    negeri: 'Johor',
    label: 'BATU PAHAT, MUAR, SEGAMAT, GEMAS JOHOR DAN TANGKAK',
    bearing: '292&#176;  49&#8242;',
  },
  {
    zone: 'KTN01',
    negeri: 'Kelantan',
    label:
      'BACHOK, KOTA BHARU, MACHANG, PASIR MAS, PASIR PUTEH, TANAH MERAH, TUMPAT, KUALA KRAI DAN MUKIM CHIKU',
    bearing: '291&#176; 6&#8242;',
  },
  {
    zone: 'KTN02',
    negeri: 'Kelantan',
    label:
      'GUA MUSANG (DAERAH GALAS DAN BERTAM), JELI DAN JAJAHAN KECIL LOJING',
    bearing: undefined,
  },
  {
    zone: 'SBH01',
    negeri: 'Sabah',
    label:
      'BAHAGIAN SANDAKAN (TIMUR), TOMANGGONG, SUKAU, BANDAR SANDAKAN, SAMAWANG, KOTA KINABATANGAN DAN BUKIT GARAM',
    bearing: '290&#176; 44&#8242; 58&#8243;',
  },
  {
    zone: 'SBH02',
    negeri: 'Sabah',
    label:
      'BAHAGIAN SANDAKAN (BARAT), TERUSAN, BELURAN, KUAMUT, JAMBONGAN, PAITAN, TELUPID, TONGOD DAN PINANGAH',
    bearing: '290&#176; 48&#8242; 20&#8243;',
  },
  {
    zone: 'SBH03',
    negeri: 'Sabah',
    label:
      'BAHAGIAN TAWAU (TIMUR), TAMBISAN, SAHABAT, TUNGKU, SEMPORNA, SILABUKAN, KUNAK DAN LAHAD DATU',
    bearing: '290&#176; 51&#8242; 30&#8243;',
  },
  {
    zone: 'SBH04',
    negeri: 'Sabah',
    label:
      'BAHAGIAN TAWAU (BARAT), BALUNG, BANDAR TAWAU, PULAU SEBATIK, MEROTAI DAN KALABAKAN',
    bearing: '290&#176; 59&#8242; 4&#8243;',
  },
  {
    zone: 'SBH05',
    negeri: 'Sabah',
    label:
      'BAHAGIAN KUDAT, PULAU BANGGI, PITAS, KOTA MARUDU, MATUNGGONG DAN KUDAT',
    bearing: '290&#176; 24&#8242; 31&#8243;',
  },
  {
    zone: 'SBH06',
    negeri: 'Sabah',
    label: 'GUNUNG KINABALU',
    bearing: '290&#176; 35&#8242; 48&#8243;',
  },
  {
    zone: 'SBH07',
    negeri: 'Sabah',
    label:
      'BAHAGIAN PANTAI BARAT, RANAU, KOTA BELUD, TUARAN, TAMPARULI, KOTA KINABALU, PUTATAN, PENAMPANG DAN PAPAR',
    bearing: '290&#176; 40&#8242; 37&#8243;',
  },
  {
    zone: 'SBH08',
    negeri: 'Sabah',
    label:
      'BAHAGIAN PEDALAMAN (ATAS), PENSIANGAN, NABAWAN, SOOK, SEPULUT, TAMBUNAN DAN KENINGAU',
    bearing: '290&#176; 46&#8242; 36&#8243;',
  },
  {
    zone: 'SBH09',
    negeri: 'Sabah',
    label:
      'BAHAGIAN PEDALAMAN (BAWAH), TENOM, LONG PA SIA, MEMBAKUT, BEAUFORT, KUALA PENYU, WESTON, MENUMBOK DAN SIPITANG',
    bearing: '290&#176; 50&#8242; 27&#8243;',
  },
  {
    zone: 'SWK01',
    negeri: 'Sarawak',
    label: "BARIO DAN BA'KELALAN",
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK02',
    negeri: 'Sarawak',
    label: 'MERAPOK',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK03',
    negeri: 'Sarawak',
    label: 'LAWAS, SUNDAR, TRUSAN, LIMBANG DAN NANGA MENDAMIT',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK04',
    negeri: 'Sarawak',
    label: 'SUNGAI ASAP, LONG MURUM, LONG BUSANG DAN BELAGA',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK05',
    negeri: 'Sarawak',
    label:
      'MIRI, BEKENU, SIBUTI, MARUDI, MULU, SUBIS, BELURU, TINJAR, TELANG USAN, LONG LAMA, LONG BEDIAN, NIAH DAN SUAI',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK06',
    negeri: 'Sarawak',
    label: 'SEBAUH, PANDAN, BINTULU DAN TATAU',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK07',
    negeri: 'Sarawak',
    label: 'BUKIT MABONG, NANGA MERIT, KAPIT DAN SONG',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK08',
    negeri: 'Sarawak',
    label: 'BALINGIAN, MUKAH, OYA, DALAT, IGAN, SELANGAU, KANOWIT DAN SIBU',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK09',
    negeri: 'Sarawak',
    label:
      'MATU, DARO, JULAU, BINTANGOR, PAKAN, MERADONG, SARIKEI, TANJUNG MANIS, BELAWAI DAN RAJANG',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK10',
    negeri: 'Sarawak',
    label:
      'KABONG, ROBAN, SARATOK, NANGA BUDU, PUSA, DEBAK, SPAOH, BETONG, LUBOK ANTU, ENGKILILI, SRI AMAN, LINGGA DAN PANTU',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK11',
    negeri: 'Sarawak',
    label:
      'MALUDAM, SEBUYAU, SIMUNJAN, GEDONG, TEBEDU, BALAI RINGIN, SERIAN, SADONG JAYA, ASAJAYA DAN SAMARAHAN',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'SWK12',
    negeri: 'Sarawak',
    label: 'SIBURAN, PADAWAN, BAU, KUCHING, LUNDU DAN SEMATAN',
    bearing: '292&#176; 0&#8242; 0&#8243;',
  },
  {
    zone: 'WLY01',
    negeri: 'Wilayah Persekutuan',
    label: 'KUALA LUMPUR DAN PUTRAJAYA',
    bearing: '292&#176; 31&#8242; 16&#8243;',
  },
  {
    zone: 'WLY02',
    negeri: 'Wilayah Persekutuan',
    label: 'LABUAN',
    bearing: '290&#176; 47&#8242; 30&#8243;',
  },
];
