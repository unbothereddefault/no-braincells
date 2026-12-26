/* NO BRAINCELLS — 195-country flag catalogue. Flags are served as images by ISO country code. */
(function(g){
  const countries = [
  {
    "id": "af",
    "code": "af",
    "name": "Afghanistan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/af.png"
  },
  {
    "id": "al",
    "code": "al",
    "name": "Albania",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/al.png"
  },
  {
    "id": "dz",
    "code": "dz",
    "name": "Algeria",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/dz.png"
  },
  {
    "id": "ad",
    "code": "ad",
    "name": "Andorra",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ad.png"
  },
  {
    "id": "ao",
    "code": "ao",
    "name": "Angola",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ao.png"
  },
  {
    "id": "ag",
    "code": "ag",
    "name": "Antigua and Barbuda",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ag.png"
  },
  {
    "id": "ar",
    "code": "ar",
    "name": "Argentina",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ar.png"
  },
  {
    "id": "am",
    "code": "am",
    "name": "Armenia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/am.png"
  },
  {
    "id": "au",
    "code": "au",
    "name": "Australia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/au.png"
  },
  {
    "id": "at",
    "code": "at",
    "name": "Austria",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/at.png"
  },
  {
    "id": "az",
    "code": "az",
    "name": "Azerbaijan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/az.png"
  },
  {
    "id": "bs",
    "code": "bs",
    "name": "Bahamas",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bs.png"
  },
  {
    "id": "bh",
    "code": "bh",
    "name": "Bahrain",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bh.png"
  },
  {
    "id": "bd",
    "code": "bd",
    "name": "Bangladesh",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bd.png"
  },
  {
    "id": "bb",
    "code": "bb",
    "name": "Barbados",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bb.png"
  },
  {
    "id": "by",
    "code": "by",
    "name": "Belarus",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/by.png"
  },
  {
    "id": "be",
    "code": "be",
    "name": "Belgium",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/be.png"
  },
  {
    "id": "bz",
    "code": "bz",
    "name": "Belize",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bz.png"
  },
  {
    "id": "bj",
    "code": "bj",
    "name": "Benin",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bj.png"
  },
  {
    "id": "bt",
    "code": "bt",
    "name": "Bhutan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bt.png"
  },
  {
    "id": "bo",
    "code": "bo",
    "name": "Bolivia",
    "acceptedNames": [
      "Bolivia (Plurinational State of)"
    ],
    "flagUrl": "https://flagcdn.com/w640/bo.png"
  },
  {
    "id": "ba",
    "code": "ba",
    "name": "Bosnia and Herzegovina",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ba.png"
  },
  {
    "id": "bw",
    "code": "bw",
    "name": "Botswana",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bw.png"
  },
  {
    "id": "br",
    "code": "br",
    "name": "Brazil",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/br.png"
  },
  {
    "id": "bn",
    "code": "bn",
    "name": "Brunei",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bn.png"
  },
  {
    "id": "bg",
    "code": "bg",
    "name": "Bulgaria",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bg.png"
  },
  {
    "id": "bf",
    "code": "bf",
    "name": "Burkina Faso",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bf.png"
  },
  {
    "id": "bi",
    "code": "bi",
    "name": "Burundi",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/bi.png"
  },
  {
    "id": "cv",
    "code": "cv",
    "name": "Cabo Verde",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cv.png"
  },
  {
    "id": "kh",
    "code": "kh",
    "name": "Cambodia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/kh.png"
  },
  {
    "id": "cm",
    "code": "cm",
    "name": "Cameroon",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cm.png"
  },
  {
    "id": "ca",
    "code": "ca",
    "name": "Canada",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ca.png"
  },
  {
    "id": "cf",
    "code": "cf",
    "name": "Central African Republic",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cf.png"
  },
  {
    "id": "td",
    "code": "td",
    "name": "Chad",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/td.png"
  },
  {
    "id": "cl",
    "code": "cl",
    "name": "Chile",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cl.png"
  },
  {
    "id": "cn",
    "code": "cn",
    "name": "China",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cn.png"
  },
  {
    "id": "co",
    "code": "co",
    "name": "Colombia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/co.png"
  },
  {
    "id": "km",
    "code": "km",
    "name": "Comoros",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/km.png"
  },
  {
    "id": "cr",
    "code": "cr",
    "name": "Costa Rica",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cr.png"
  },
  {
    "id": "hr",
    "code": "hr",
    "name": "Croatia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/hr.png"
  },
  {
    "id": "cu",
    "code": "cu",
    "name": "Cuba",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cu.png"
  },
  {
    "id": "cy",
    "code": "cy",
    "name": "Cyprus",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/cy.png"
  },
  {
    "id": "cz",
    "code": "cz",
    "name": "Czechia",
    "acceptedNames": [
      "Czech Republic"
    ],
    "flagUrl": "https://flagcdn.com/w640/cz.png"
  },
  {
    "id": "ci",
    "code": "ci",
    "name": "Côte d’Ivoire",
    "acceptedNames": [
      "Ivory Coast"
    ],
    "flagUrl": "https://flagcdn.com/w640/ci.png"
  },
  {
    "id": "cd",
    "code": "cd",
    "name": "Democratic Republic of the Congo",
    "acceptedNames": [
      "DR Congo",
      "Congo-Kinshasa"
    ],
    "flagUrl": "https://flagcdn.com/w640/cd.png"
  },
  {
    "id": "dk",
    "code": "dk",
    "name": "Denmark",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/dk.png"
  },
  {
    "id": "dj",
    "code": "dj",
    "name": "Djibouti",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/dj.png"
  },
  {
    "id": "dm",
    "code": "dm",
    "name": "Dominica",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/dm.png"
  },
  {
    "id": "do",
    "code": "do",
    "name": "Dominican Republic",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/do.png"
  },
  {
    "id": "ec",
    "code": "ec",
    "name": "Ecuador",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ec.png"
  },
  {
    "id": "eg",
    "code": "eg",
    "name": "Egypt",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/eg.png"
  },
  {
    "id": "sv",
    "code": "sv",
    "name": "El Salvador",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sv.png"
  },
  {
    "id": "gq",
    "code": "gq",
    "name": "Equatorial Guinea",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gq.png"
  },
  {
    "id": "er",
    "code": "er",
    "name": "Eritrea",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/er.png"
  },
  {
    "id": "ee",
    "code": "ee",
    "name": "Estonia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ee.png"
  },
  {
    "id": "sz",
    "code": "sz",
    "name": "Eswatini",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sz.png"
  },
  {
    "id": "et",
    "code": "et",
    "name": "Ethiopia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/et.png"
  },
  {
    "id": "fj",
    "code": "fj",
    "name": "Fiji",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/fj.png"
  },
  {
    "id": "fi",
    "code": "fi",
    "name": "Finland",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/fi.png"
  },
  {
    "id": "fr",
    "code": "fr",
    "name": "France",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/fr.png"
  },
  {
    "id": "ga",
    "code": "ga",
    "name": "Gabon",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ga.png"
  },
  {
    "id": "gm",
    "code": "gm",
    "name": "Gambia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gm.png"
  },
  {
    "id": "ge",
    "code": "ge",
    "name": "Georgia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ge.png"
  },
  {
    "id": "de",
    "code": "de",
    "name": "Germany",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/de.png"
  },
  {
    "id": "gh",
    "code": "gh",
    "name": "Ghana",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gh.png"
  },
  {
    "id": "gr",
    "code": "gr",
    "name": "Greece",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gr.png"
  },
  {
    "id": "gd",
    "code": "gd",
    "name": "Grenada",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gd.png"
  },
  {
    "id": "gt",
    "code": "gt",
    "name": "Guatemala",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gt.png"
  },
  {
    "id": "gn",
    "code": "gn",
    "name": "Guinea",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gn.png"
  },
  {
    "id": "gw",
    "code": "gw",
    "name": "Guinea-Bissau",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gw.png"
  },
  {
    "id": "gy",
    "code": "gy",
    "name": "Guyana",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/gy.png"
  },
  {
    "id": "ht",
    "code": "ht",
    "name": "Haiti",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ht.png"
  },
  {
    "id": "hn",
    "code": "hn",
    "name": "Honduras",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/hn.png"
  },
  {
    "id": "hu",
    "code": "hu",
    "name": "Hungary",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/hu.png"
  },
  {
    "id": "is",
    "code": "is",
    "name": "Iceland",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/is.png"
  },
  {
    "id": "in",
    "code": "in",
    "name": "India",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/in.png"
  },
  {
    "id": "id",
    "code": "id",
    "name": "Indonesia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/id.png"
  },
  {
    "id": "ir",
    "code": "ir",
    "name": "Iran",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ir.png"
  },
  {
    "id": "iq",
    "code": "iq",
    "name": "Iraq",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/iq.png"
  },
  {
    "id": "ie",
    "code": "ie",
    "name": "Ireland",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ie.png"
  },
  {
    "id": "il",
    "code": "il",
    "name": "Israel",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/il.png"
  },
  {
    "id": "it",
    "code": "it",
    "name": "Italy",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/it.png"
  },
  {
    "id": "jm",
    "code": "jm",
    "name": "Jamaica",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/jm.png"
  },
  {
    "id": "jp",
    "code": "jp",
    "name": "Japan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/jp.png"
  },
  {
    "id": "jo",
    "code": "jo",
    "name": "Jordan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/jo.png"
  },
  {
    "id": "kz",
    "code": "kz",
    "name": "Kazakhstan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/kz.png"
  },
  {
    "id": "ke",
    "code": "ke",
    "name": "Kenya",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ke.png"
  },
  {
    "id": "ki",
    "code": "ki",
    "name": "Kiribati",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ki.png"
  },
  {
    "id": "kw",
    "code": "kw",
    "name": "Kuwait",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/kw.png"
  },
  {
    "id": "kg",
    "code": "kg",
    "name": "Kyrgyzstan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/kg.png"
  },
  {
    "id": "la",
    "code": "la",
    "name": "Laos",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/la.png"
  },
  {
    "id": "lv",
    "code": "lv",
    "name": "Latvia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lv.png"
  },
  {
    "id": "lb",
    "code": "lb",
    "name": "Lebanon",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lb.png"
  },
  {
    "id": "ls",
    "code": "ls",
    "name": "Lesotho",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ls.png"
  },
  {
    "id": "lr",
    "code": "lr",
    "name": "Liberia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lr.png"
  },
  {
    "id": "ly",
    "code": "ly",
    "name": "Libya",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ly.png"
  },
  {
    "id": "li",
    "code": "li",
    "name": "Liechtenstein",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/li.png"
  },
  {
    "id": "lt",
    "code": "lt",
    "name": "Lithuania",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lt.png"
  },
  {
    "id": "lu",
    "code": "lu",
    "name": "Luxembourg",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lu.png"
  },
  {
    "id": "mg",
    "code": "mg",
    "name": "Madagascar",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mg.png"
  },
  {
    "id": "mw",
    "code": "mw",
    "name": "Malawi",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mw.png"
  },
  {
    "id": "my",
    "code": "my",
    "name": "Malaysia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/my.png"
  },
  {
    "id": "mv",
    "code": "mv",
    "name": "Maldives",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mv.png"
  },
  {
    "id": "ml",
    "code": "ml",
    "name": "Mali",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ml.png"
  },
  {
    "id": "mt",
    "code": "mt",
    "name": "Malta",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mt.png"
  },
  {
    "id": "mh",
    "code": "mh",
    "name": "Marshall Islands",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mh.png"
  },
  {
    "id": "mr",
    "code": "mr",
    "name": "Mauritania",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mr.png"
  },
  {
    "id": "mu",
    "code": "mu",
    "name": "Mauritius",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mu.png"
  },
  {
    "id": "mx",
    "code": "mx",
    "name": "Mexico",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mx.png"
  },
  {
    "id": "fm",
    "code": "fm",
    "name": "Micronesia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/fm.png"
  },
  {
    "id": "md",
    "code": "md",
    "name": "Moldova",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/md.png"
  },
  {
    "id": "mc",
    "code": "mc",
    "name": "Monaco",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mc.png"
  },
  {
    "id": "mn",
    "code": "mn",
    "name": "Mongolia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mn.png"
  },
  {
    "id": "me",
    "code": "me",
    "name": "Montenegro",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/me.png"
  },
  {
    "id": "ma",
    "code": "ma",
    "name": "Morocco",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ma.png"
  },
  {
    "id": "mz",
    "code": "mz",
    "name": "Mozambique",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mz.png"
  },
  {
    "id": "mm",
    "code": "mm",
    "name": "Myanmar",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mm.png"
  },
  {
    "id": "na",
    "code": "na",
    "name": "Namibia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/na.png"
  },
  {
    "id": "nr",
    "code": "nr",
    "name": "Nauru",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/nr.png"
  },
  {
    "id": "np",
    "code": "np",
    "name": "Nepal",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/np.png"
  },
  {
    "id": "nl",
    "code": "nl",
    "name": "Netherlands",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/nl.png"
  },
  {
    "id": "nz",
    "code": "nz",
    "name": "New Zealand",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/nz.png"
  },
  {
    "id": "ni",
    "code": "ni",
    "name": "Nicaragua",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ni.png"
  },
  {
    "id": "ne",
    "code": "ne",
    "name": "Niger",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ne.png"
  },
  {
    "id": "ng",
    "code": "ng",
    "name": "Nigeria",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ng.png"
  },
  {
    "id": "kp",
    "code": "kp",
    "name": "North Korea",
    "acceptedNames": [
      "Democratic People's Republic of Korea"
    ],
    "flagUrl": "https://flagcdn.com/w640/kp.png"
  },
  {
    "id": "mk",
    "code": "mk",
    "name": "North Macedonia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/mk.png"
  },
  {
    "id": "no",
    "code": "no",
    "name": "Norway",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/no.png"
  },
  {
    "id": "om",
    "code": "om",
    "name": "Oman",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/om.png"
  },
  {
    "id": "pk",
    "code": "pk",
    "name": "Pakistan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pk.png"
  },
  {
    "id": "pw",
    "code": "pw",
    "name": "Palau",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pw.png"
  },
  {
    "id": "ps",
    "code": "ps",
    "name": "Palestine",
    "acceptedNames": [
      "State of Palestine"
    ],
    "flagUrl": "https://flagcdn.com/w640/ps.png"
  },
  {
    "id": "pa",
    "code": "pa",
    "name": "Panama",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pa.png"
  },
  {
    "id": "pg",
    "code": "pg",
    "name": "Papua New Guinea",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pg.png"
  },
  {
    "id": "py",
    "code": "py",
    "name": "Paraguay",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/py.png"
  },
  {
    "id": "pe",
    "code": "pe",
    "name": "Peru",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pe.png"
  },
  {
    "id": "ph",
    "code": "ph",
    "name": "Philippines",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ph.png"
  },
  {
    "id": "pl",
    "code": "pl",
    "name": "Poland",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pl.png"
  },
  {
    "id": "pt",
    "code": "pt",
    "name": "Portugal",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/pt.png"
  },
  {
    "id": "qa",
    "code": "qa",
    "name": "Qatar",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/qa.png"
  },
  {
    "id": "cg",
    "code": "cg",
    "name": "Republic of the Congo",
    "acceptedNames": [
      "Congo",
      "Congo-Brazzaville"
    ],
    "flagUrl": "https://flagcdn.com/w640/cg.png"
  },
  {
    "id": "ro",
    "code": "ro",
    "name": "Romania",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ro.png"
  },
  {
    "id": "ru",
    "code": "ru",
    "name": "Russia",
    "acceptedNames": [
      "Russian Federation"
    ],
    "flagUrl": "https://flagcdn.com/w640/ru.png"
  },
  {
    "id": "rw",
    "code": "rw",
    "name": "Rwanda",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/rw.png"
  },
  {
    "id": "kn",
    "code": "kn",
    "name": "Saint Kitts and Nevis",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/kn.png"
  },
  {
    "id": "lc",
    "code": "lc",
    "name": "Saint Lucia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lc.png"
  },
  {
    "id": "vc",
    "code": "vc",
    "name": "Saint Vincent and the Grenadines",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/vc.png"
  },
  {
    "id": "ws",
    "code": "ws",
    "name": "Samoa",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ws.png"
  },
  {
    "id": "sm",
    "code": "sm",
    "name": "San Marino",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sm.png"
  },
  {
    "id": "st",
    "code": "st",
    "name": "Sao Tome and Principe",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/st.png"
  },
  {
    "id": "sa",
    "code": "sa",
    "name": "Saudi Arabia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sa.png"
  },
  {
    "id": "sn",
    "code": "sn",
    "name": "Senegal",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sn.png"
  },
  {
    "id": "rs",
    "code": "rs",
    "name": "Serbia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/rs.png"
  },
  {
    "id": "sc",
    "code": "sc",
    "name": "Seychelles",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sc.png"
  },
  {
    "id": "sl",
    "code": "sl",
    "name": "Sierra Leone",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sl.png"
  },
  {
    "id": "sg",
    "code": "sg",
    "name": "Singapore",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sg.png"
  },
  {
    "id": "sk",
    "code": "sk",
    "name": "Slovakia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sk.png"
  },
  {
    "id": "si",
    "code": "si",
    "name": "Slovenia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/si.png"
  },
  {
    "id": "sb",
    "code": "sb",
    "name": "Solomon Islands",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sb.png"
  },
  {
    "id": "so",
    "code": "so",
    "name": "Somalia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/so.png"
  },
  {
    "id": "za",
    "code": "za",
    "name": "South Africa",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/za.png"
  },
  {
    "id": "kr",
    "code": "kr",
    "name": "South Korea",
    "acceptedNames": [
      "Republic of Korea",
      "Korea"
    ],
    "flagUrl": "https://flagcdn.com/w640/kr.png"
  },
  {
    "id": "ss",
    "code": "ss",
    "name": "South Sudan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ss.png"
  },
  {
    "id": "es",
    "code": "es",
    "name": "Spain",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/es.png"
  },
  {
    "id": "lk",
    "code": "lk",
    "name": "Sri Lanka",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/lk.png"
  },
  {
    "id": "sd",
    "code": "sd",
    "name": "Sudan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sd.png"
  },
  {
    "id": "sr",
    "code": "sr",
    "name": "Suriname",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sr.png"
  },
  {
    "id": "se",
    "code": "se",
    "name": "Sweden",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/se.png"
  },
  {
    "id": "ch",
    "code": "ch",
    "name": "Switzerland",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ch.png"
  },
  {
    "id": "sy",
    "code": "sy",
    "name": "Syria",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/sy.png"
  },
  {
    "id": "tj",
    "code": "tj",
    "name": "Tajikistan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tj.png"
  },
  {
    "id": "tz",
    "code": "tz",
    "name": "Tanzania",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tz.png"
  },
  {
    "id": "th",
    "code": "th",
    "name": "Thailand",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/th.png"
  },
  {
    "id": "tl",
    "code": "tl",
    "name": "Timor-Leste",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tl.png"
  },
  {
    "id": "tg",
    "code": "tg",
    "name": "Togo",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tg.png"
  },
  {
    "id": "to",
    "code": "to",
    "name": "Tonga",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/to.png"
  },
  {
    "id": "tt",
    "code": "tt",
    "name": "Trinidad and Tobago",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tt.png"
  },
  {
    "id": "tn",
    "code": "tn",
    "name": "Tunisia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tn.png"
  },
  {
    "id": "tm",
    "code": "tm",
    "name": "Turkmenistan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tm.png"
  },
  {
    "id": "tv",
    "code": "tv",
    "name": "Tuvalu",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/tv.png"
  },
  {
    "id": "tr",
    "code": "tr",
    "name": "Türkiye",
    "acceptedNames": [
      "Turkey",
      "Republic of Türkiye"
    ],
    "flagUrl": "https://flagcdn.com/w640/tr.png"
  },
  {
    "id": "ug",
    "code": "ug",
    "name": "Uganda",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ug.png"
  },
  {
    "id": "ua",
    "code": "ua",
    "name": "Ukraine",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ua.png"
  },
  {
    "id": "ae",
    "code": "ae",
    "name": "United Arab Emirates",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ae.png"
  },
  {
    "id": "gb",
    "code": "gb",
    "name": "United Kingdom",
    "acceptedNames": [
      "UK",
      "Great Britain",
      "Britain",
      "United Kingdom of Great Britain and Northern Ireland"
    ],
    "flagUrl": "https://flagcdn.com/w640/gb.png"
  },
  {
    "id": "us",
    "code": "us",
    "name": "United States",
    "acceptedNames": [
      "USA",
      "United States of America",
      "America"
    ],
    "flagUrl": "https://flagcdn.com/w640/us.png"
  },
  {
    "id": "uy",
    "code": "uy",
    "name": "Uruguay",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/uy.png"
  },
  {
    "id": "uz",
    "code": "uz",
    "name": "Uzbekistan",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/uz.png"
  },
  {
    "id": "vu",
    "code": "vu",
    "name": "Vanuatu",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/vu.png"
  },
  {
    "id": "va",
    "code": "va",
    "name": "Vatican City",
    "acceptedNames": [
      "Holy See"
    ],
    "flagUrl": "https://flagcdn.com/w640/va.png"
  },
  {
    "id": "ve",
    "code": "ve",
    "name": "Venezuela",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ve.png"
  },
  {
    "id": "vn",
    "code": "vn",
    "name": "Vietnam",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/vn.png"
  },
  {
    "id": "ye",
    "code": "ye",
    "name": "Yemen",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/ye.png"
  },
  {
    "id": "zm",
    "code": "zm",
    "name": "Zambia",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/zm.png"
  },
  {
    "id": "zw",
    "code": "zw",
    "name": "Zimbabwe",
    "acceptedNames": [],
    "flagUrl": "https://flagcdn.com/w640/zw.png"
  }
];
  g.NO_BRAINCELLS_FLAGS = countries;
})(window);
