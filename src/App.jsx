import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const EMOJI_CATEGORIES = {
  "💪 Fitness": ["💧","🏃","🚴","🏋️","🤸","🏊","🧗","⛹️","🤾","🎾","⚽","🏀","🏈","⚾","🎱","🏓","🏸","🥊","🥋","🤼","🤺","🏇","⛷️","🏂","🪂","🏄","🚣","🧘","🛹","🛼","🛷","🥅","⛳","🎣","🤿","🎽","🥾","🧢","🏆","🥇","🥈","🥉","🎖️","🏅","🎗️","🎯","🎳","🤽","🧜","🏌️","🏊","🤽","🧗","🚵","🏆","🥋","🤸","🏇","⛷️","🏂","🤺","🥊","🎿","🛷","🥌","🪃","🏹","🛶","🚤","⛵","🪁"],
  "🍎 Essen": ["🍎","🍏","🍊","🍋","🍌","🍍","🥭","🍑","🍒","🍓","🫐","🥝","🍅","🫒","🥥","🥑","🍆","🥔","🥕","🌽","🌶️","🫑","🥒","🥬","🥦","🧄","🧅","🍄","🥜","🫘","🌰","🍞","🥐","🥖","🫓","🥨","🥯","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫔","🌮","🌯","🥙","🧆","🥚","🍱","🍘","🍙","🍚","🍛","🍜","🍝","🍠","🍢","🍣","🍤","🍥","🥮","🍡","🥟","🥠","🥡","🦀","🦞","🦐","🦑","🦪","🍦","🍧","🍨","🍩","🍪","🎂","🍰","🧁","🥧","🍫","🍬","🍭","🍮","🍯","🍼","🥛","☕","🫖","🍵","🧃","🥤","🧋","🍶","🍾","🍷","🍸","🍹","🍺","🍻","🥂","🥃","🫗","🥤","🧊","🥢","🍽️","🍴","🥄","🔪","🫙"],
  "🌿 Natur": ["🌱","🌲","🌳","🌴","🌵","🎋","🎍","🍀","🌿","🍃","🍂","🍁","🍄","🐚","🪸","🪨","🪵","🌾","💐","🌷","🌹","🥀","🪷","🌺","🌸","🌼","🌻","🌞","🌝","🌛","🌜","🌚","🌕","🌖","🌗","🌘","🌑","🌒","🌓","🌔","🌙","🌟","⭐","🌠","🌌","⛅","🌤️","🌥️","☁️","🌦️","🌧️","⛈️","🌩️","🌨️","❄️","☃️","⛄","🌬️","💨","🌪️","🌫️","🌈","☂️","☔","⛱️","⚡","❄️","🔥","💧","🌊","🌏","🌍","🌎","🗺️","🧭","🏔️","⛰️","🌋","🗻","🏕️","🏖️","🏜️","🏝️","🏞️","🌅","🌄","🌠","🎇","🎆","🌃","🌆","🌇","🌉","🌁","🪐","☄️","🌑","⚗️","🔭"],
  "🐶 Tiere": ["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🦆","🐦","🐤","🐣","🐥","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪲","🦟","🦗","🪳","🕷️","🕸️","🦂","🦟","🪰","🪸","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🦣","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐕‍🦺","🐈","🐈‍⬛","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🐉","🐲","🌵","🎄","🦠","🧫","🧬"],
  "🎨 Hobbys": ["🎨","🖌️","🖍️","✏️","📝","📖","📚","📓","📔","📒","📃","📜","📄","📑","🗒️","🗓️","📅","📆","📇","🗃️","🗂️","📁","📂","🗑️","🗄️","📊","📈","📉","📋","📌","📍","📎","🖇️","📏","📐","✂️","🎵","🎶","🎸","🎹","🎺","🎻","🥁","🪘","🎤","🎧","🎼","🪗","🪕","🎷","🎭","🎬","🎥","📽️","🎞️","📸","📷","📹","📼","📿","🎮","🕹️","🎲","🎯","🎳","🎪","🎠","🎡","🎢","🎟️","🎫","🎀","🎁","🎊","🎉","🎈","🎆","🎇","🧨","✨","🎋","🎍","🎎","🎐","🎑","🧧","🎃","🎄","🎋","🪆","🪅","🪄","🧩","♟️","🖼️","🎠","🧸","🪀","🪁","🎿","🛷","🥌","🪃","🏹","🛶","🎣","🤿","🧲","🪄","🔮","🧿","🪬","🪩","🪭"],
  "✈️ Reisen": ["🚗","🚕","🚙","🚌","🚎","🏎️","🚓","🚑","🚒","🚐","🛻","🚚","🚛","🚜","🏍️","🛵","🛺","🚲","🛴","🛹","🛼","🚏","🛣️","🛤️","⛽","🚨","🚥","🚦","🛑","🚧","⚓","🛟","⛵","🚤","🛥️","🛳️","⛴️","🚢","✈️","🛩️","🛫","🛬","🪂","💺","🚁","🚟","🚠","🚡","🛰️","🚀","🛸","🛶","🚂","🚃","🚄","🚅","🚆","🚇","🚈","🚉","🚊","🚝","🚞","🚋","🚍","🚘","🏠","🏡","🏢","🏣","🏤","🏥","🏦","🏨","🏩","🏪","🏫","🏬","🏭","🏯","🏰","🗼","🗽","🗾","🎌","⛪","🕌","🛕","⛩️","🕍","🌁","🌃","🏙️","🌄","🌅","🌆","🌇","🌉","🌌","🌠","🏕️","🏖️","🏜️","🏝️","🏞️","🏟️","🗺️","🧭","🏔️","⛰️","🌋","🗻","🏛️","🗿","🗼","🎡","🎢","🎠","⛺","🌐","🏗️"],
  "💻 Objekte": ["💡","🔦","🕯️","🪔","💻","🖥️","🖨️","⌨️","🖱️","💽","💾","💿","📀","📱","☎️","📞","📟","📠","📺","📻","🎙️","📡","🔋","🔌","🧮","🔬","🔭","📷","📸","📹","🎥","📽️","🎞️","🔍","🔎","🕯️","💡","🪩","🏮","🪄","🔮","🧿","🪬","🪞","🪟","🛋️","🪑","🚽","🪠","🚿","🛁","🧴","🧷","🧹","🧺","🧻","🪣","🧼","🫧","🪥","🧽","🪒","🧻","🛒","🧲","🪜","🧰","🔧","🔨","⚒️","🛠️","⛏️","🪚","🔩","🪛","🔗","⛓️","🧲","🔑","🗝️","🔐","🔒","🔓","🚪","🪤","💣","🪓","🔱","⚜️","🔰","♻️","✅","🔛","🔜","🔚","🔝","🔙","💤","🔕","🔔","📣","📢","🔇","🔈","🔉","🔊","📯","🎵","🎶","📲","📳","📴","📵","📶","📷","📸","🔅","🔆","🔱","🏧","💳","💰","💴","💵","💶","💷","💸","💹","💱","💲","🏦","🪙","💎","⚖️","🧾","📦","📫","📬","📭","📮","🗳️","✏️","✒️","🖊️","🖋️","📝","📓","📔","📒","📃","📜","📄","📑","🗒️","📊","📈","📉","📋","🗂️","🗃️","🗄️","🗑️","📌","📍","🗺️","📎","🖇️","📏","📐","✂️","🪡","🧵","🪢","🧶","👓","🕶️","🥽","🧣","🧤","🧥","👔","👕","👖","🩲","🩳","👗","👘","🥻","🩱","👙","👚","👛","👜","👝","🎒","🧳","👒","🎩","🧢","👑","💍","💄","👡","👠","🥿","👟","🥾","👞","🧦","🩴","🩸","🔬","🧬","🩻","🩺","💊","🩹","🏥"],
  "🏠 Zuhause": ["🛏️","🛋️","🪑","🚽","🪠","🚿","🛁","🧴","🧷","🧹","🧺","🧻","🪣","🧼","🫧","🪥","🧽","🪒","🛒","🚪","🪟","🪞","🏠","🏡","🏢","🏣","🏤","🏥","🏦","🏨","🏩","🏪","🏫","🏬","🏭","🏯","🏰","🏛️","⛪","🕌","⛩️","🕍","🌁","🌃","🏙️","🏗️","🔑","🗝️","🔐","🔒","🔓","💡","🔦","🕯️","🪔","📺","📻","☎️","📞","🖥️","💻","📱","🛜","🔌","🔋","💡","🌡️","🧯","🪣","🧰","🔧","🔨","🪚","🔩","🪛","🪜","🛠️","🎨","🖼️","🪞","🪟","🛋️","🪴","🌿","🪑","🛏️","🧸","🪆","🎀","🧺","🧹","🫧","🧼","🧽"],
  "❤️ Symbole": ["❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔","❣️","💕","💞","💓","💗","💖","💘","💝","💟","❤️‍🔥","❤️‍🩹","🩷","🩵","🩶","☮️","✝️","☪️","🕉️","✡️","🔯","🕎","☯️","☦️","🛐","⛎","♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓","🆔","⚛️","🉑","☢️","☣️","📴","📳","🈶","🈚","🈸","🈺","🈷️","✴️","🆚","💮","🉐","㊙️","㊗️","🈴","🈵","🈹","🈲","🅰️","🅱️","🆎","🆑","🅾️","🆘","❌","⭕","🛑","⛔","📛","🚫","💯","💢","♨️","🚷","🚯","🚳","🚱","🔞","📵","🚭","❗","❕","❓","❔","‼️","⁉️","🔅","🔆","〽️","⚠️","🚸","🔱","⚜️","🔰","♻️","✅","❎","🌐","💠","Ⓜ️","🌀","💤","🏧","🚾","♿","🅿️","🈳","🈂️","🛂","🛃","🛄","🛅","🚹","🚺","🚼","⚧️","🚻","🚮","🎦","📶","🈁","ℹ️","🔤","🔡","🔠","🆖","🆗","🆙","🆒","🆕","🆓","🔟","🔢","▶️","⏸️","⏹️","⏺️","⏭️","⏮️","⏩","⏪","⏫","⏬","◀️","🔼","🔽","➡️","⬅️","⬆️","⬇️","↗️","↘️","↙️","↖️","↕️","↔️","↪️","↩️","⤴️","⤵️","🔀","🔁","🔂","🔄","🔃","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","✔️","☑️","🔘","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔷","🔶","🔹","🔸","🔳","🔲","▪️","▫️","◾","◽","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫"],
  "😀 Gesichter": ["😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃","🫠","😉","😊","😇","🥰","😍","🤩","😘","😗","☺️","😚","😙","🥲","😋","😛","😜","🤪","😝","🤑","🤗","🫗","🤭","🫢","🫣","🤫","🤔","🫡","🤐","🤨","😐","😑","😶","🫥","😏","😒","🙄","😬","🤥","🫨","😌","😔","😪","🤤","😴","😷","🤒","🤕","🤢","🤮","🤧","🥵","🥶","🥴","😵","💫","🤯","🤠","🥳","🥸","😎","🤓","🧐","😕","🫤","😟","🙁","☹️","😮","😯","😲","😳","🥺","🥹","😦","😧","😨","😰","😥","😢","😭","😱","😖","😣","😞","😓","😩","😫","🥱","😤","😡","😠","🤬","😈","👿","💀","☠️","💩","🤡","👹","👺","👻","👽","👾","🤖","😺","😸","😹","😻","😼","😽","🙀","😿","😾","🫶","👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦿","🦶","👂","🦻","👃","🫀","🫁","🧠","🦷","🦴","👀","👁️","👅","👄","💋","🩸","👶","🧒","👦","👧","🧑","👱","👨","🧔","👩","🧓","👴","👵","🙍","🙎","🙅","🙆","💁","🙋","🧏","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🫅","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🫃","🫄","🤱","👼","🎅","🤶","🧑‍🎄","🦸","🦹","🧙","🧝","🧛","🧟","🧌","🧞","🧜","🧚","👫","👬","👭","💏","💑","👪"],
  "👋 Gesten": ["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦿","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","💋","🩸"],
  "🌍 Flaggen": ["🏳️","🏴","🏁","🚩","🎌","🏳️‍🌈","🏳️‍⚧️","🏴‍☠️","🇦🇫","🇦🇱","🇩🇿","🇦🇩","🇦🇴","🇦🇮","🇦🇶","🇦🇬","🇦🇷","🇦🇲","🇦🇼","🇦🇺","🇦🇹","🇦🇿","🇧🇸","🇧🇭","🇧🇩","🇧🇧","🇧🇾","🇧🇪","🇧🇿","🇧🇯","🇧🇲","🇧🇹","🇧🇴","🇧🇦","🇧🇼","🇧🇷","🇧🇳","🇧🇬","🇧🇫","🇧🇮","🇨🇻","🇨🇰","🇨🇦","🇨🇫","🇹🇩","🇨🇱","🇨🇳","🇨🇴","🇰🇲","🇨🇬","🇨🇩","🇨🇷","🇭🇷","🇨🇺","🇨🇾","🇨🇿","🇩🇰","🇩🇯","🇩🇲","🇩🇴","🇪🇨","🇪🇬","🇸🇻","🇬🇶","🇪🇷","🇪🇪","🇸🇿","🇪🇹","🇫🇯","🇫🇮","🇫🇷","🇬🇦","🇬🇲","🇬🇪","🇩🇪","🇬🇭","🇬🇷","🇬🇩","🇬🇹","🇬🇳","🇬🇼","🇬🇾","🇭🇹","🇭🇳","🇭🇰","🇭🇺","🇮🇸","🇮🇳","🇮🇩","🇮🇷","🇮🇶","🇮🇪","🇮🇱","🇮🇹","🇯🇲","🇯🇵","🇯🇴","🇰🇿","🇰🇪","🇰🇮","🇰🇵","🇰🇷","🇰🇼","🇰🇬","🇱🇦","🇱🇻","🇱🇧","🇱🇸","🇱🇷","🇱🇾","🇱🇮","🇱🇹","🇱🇺","🇲🇴","🇲🇬","🇲🇼","🇲🇾","🇲🇻","🇲🇱","🇲🇹","🇲🇭","🇲🇷","🇲🇺","🇲🇽","🇫🇲","🇲🇩","🇲🇨","🇲🇳","🇲🇪","🇲🇸","🇲🇦","🇲🇿","🇲🇲","🇳🇦","🇳🇷","🇳🇵","🇳🇱","🇳🇿","🇳🇮","🇳🇪","🇳🇬","🇳🇴","🇴🇲","🇵🇰","🇵🇼","🇵🇸","🇵🇦","🇵🇬","🇵🇾","🇵🇪","🇵🇭","🇵🇱","🇵🇹","🇶🇦","🇷🇴","🇷🇺","🇷🇼","🇰🇳","🇱🇨","🇻🇨","🇼🇸","🇸🇲","🇸🇹","🇸🇦","🇸🇳","🇷🇸","🇸🇨","🇸🇱","🇸🇬","🇸🇽","🇸🇰","🇸🇮","🇸🇧","🇸🇴","🇿🇦","🇸🇸","🇪🇸","🇱🇰","🇸🇩","🇸🇷","🇸🇪","🇨🇭","🇸🇾","🇹🇼","🇹🇯","🇹🇿","🇹🇭","🇹🇱","🇹🇬","🇹🇴","🇹🇹","🇹🇳","🇹🇷","🇹🇲","🇹🇻","🇺🇬","🇺🇦","🇦🇪","🇬🇧","🇺🇸","🇺🇾","🇺🇿","🇻🇺","🇻🇪","🇻🇳","🇾🇪","🇿🇲","🇿🇼"],
};

const EMOJI_SEARCH = {
  "💧":["wasser","trinken","tropfen","hydration","flüssigkeit","nass","regen","blau"],
  "🏃":["laufen","joggen","rennen","sport","fitness","marathon","sprinten","bewegung"],
  "🚴":["fahrrad","radfahren","bike","cycling","sport","rad","fahren"],
  "🏋️":["gewichte","krafttraining","gym","fitness","hantel","sport","muskel","bodybuilding"],
  "🤸":["turnen","dehnen","akrobatik","sport","yoga","flexibel","gymnastics"],
  "🏊":["schwimmen","pool","wasser","sport","badeanzug","freibad","schwimmbad"],
  "🧘":["meditation","yoga","entspannung","ruhe","achtsamkeit","zen","geist"],
  "😴":["schlafen","bett","müde","ruhe","nacht","schlaf","ausruhen","träumen","nickerchen"],
  "💤":["schlafen","bett","müde","nacht","schlaf","zzzz","ruhe","pause","ausruhen"],
  "🛏️":["bett","schlafen","ausruhen","schlaf","nacht","ruhe","müde","raum","zimmer","schlafzimmer","matratze"],
  "🛋️":["sofa","couch","entspannen","sitzen","wohnzimmer","ruhen","liegen","polster"],
  "🛁":["bad","badewanne","waschen","hygiene","entspannung","bad","badezimmer","wanne"],
  "🚿":["duschen","waschen","hygiene","sauber","bad","badezimmer","dusche"],
  "🦷":["zähne","zähneputzen","zahnbürste","hygiene","mund","zahnarzt","zahn"],
  "💊":["pille","medizin","tablette","gesundheit","medikament","arznei","apotheke"],
  "🩺":["arzt","doktor","gesundheit","untersuchung","stethoskop","medizin","klinik"],
  "🧴":["creme","lotion","pflege","haut","kosmetik","seife","duschgel","shampoo"],
  "🧹":["putzen","reinigen","aufräumen","sauber","haushalt","fegen","besen"],
  "🧺":["wäsche","waschen","korb","haushalt","wäschekorb","sauber"],
  "🧼":["seife","waschen","hygiene","sauber","hände","reinigen","schaum"],
  "🛒":["einkaufen","supermarkt","einkauf","kaufen","markt","lebensmittel"],
  "📚":["bücher","lesen","lernen","studieren","bildung","buch","bibliothek","wissen"],
  "📝":["schreiben","notizen","aufgaben","liste","stift","aufschreiben","memo"],
  "✏️":["stift","schreiben","zeichnen","malen","skizzieren","bleistift"],
  "🖊️":["stift","kugelschreiber","schreiben","unterschreiben","notiz","pen"],
  "🎨":["malen","kunst","kreativ","zeichnen","farbe","pinsel","künstler","bild"],
  "🎵":["musik","lied","singen","melodie","audio","note","musik"],
  "🎸":["gitarre","musik","band","rock","instrument","zupfen","string"],
  "🎹":["klavier","piano","musik","instrument","tasten","melodie","konzert"],
  "🎧":["kopfhörer","musik","hören","audio","podcast","sound","ohrstöpsel"],
  "🎮":["spielen","videospiele","gaming","controller","computer","konsole","zocken"],
  "📖":["buch","lesen","roman","seiten","bibliothek","lektüre","story"],
  "💻":["computer","laptop","arbeit","programmieren","technik","code","entwickler"],
  "📱":["handy","telefon","smartphone","app","social media","iphone","android"],
  "🌿":["pflanze","natur","grün","gesundheit","kräuter","blatt","grünpflanze"],
  "🌱":["pflanze","wachsen","natur","grün","anfang","keimling","säen"],
  "🪴":["topfpflanze","pflanze","zuhause","grün","deko","zimmerpflanze","topf"],
  "🌲":["baum","natur","wald","grün","groß","tannenbaum","holz"],
  "🌳":["baum","natur","wald","grün","laubbaum","schatten"],
  "🌴":["palme","tropisch","strand","urlaub","sommer","palm","kokos"],
  "🌸":["kirschblüte","blume","frühling","sakura","rosa","natur","japanisch"],
  "🌺":["hibiskus","blume","tropisch","pink","natur","exotisch"],
  "🌻":["sonnenblume","sommer","gelb","natur","blume","groß","feld"],
  "🌹":["rose","blume","romantik","rot","liebe","geschenk","dorn"],
  "🌷":["tulpe","blume","frühling","bunt","natur","garten"],
  "💐":["blumenstrauß","blumen","geschenk","liebe","hochzeit","bunt","natur"],
  "🍀":["kleeblatt","glück","natur","grün","vierblättrig","irland","lucky"],
  "🍎":["apfel","obst","gesund","frucht","essen","rot","grün"],
  "🍊":["orange","mandarine","obst","gesund","frucht","zitrus","vitamin c"],
  "🍋":["zitrone","obst","gesund","frucht","sauer","zitrus","gelb"],
  "🍇":["trauben","obst","gesund","frucht","wein","weinberg","lila"],
  "🍓":["erdbeere","obst","gesund","frucht","rot","süß","sommer"],
  "🥦":["brokkoli","gemüse","gesund","grün","essen","vitamine"],
  "🥕":["karotte","gemüse","gesund","orange","essen","rübe"],
  "🌽":["mais","gemüse","gelb","feld","sommer","maiskolben","essen"],
  "🍅":["tomate","gemüse","rot","salat","essen","pizza","soße"],
  "🥑":["avocado","obst","gesund","fett","grün","trendy","smoothie"],
  "🍳":["kochen","eier","braten","küche","frühstück","pfanne","spiegelei"],
  "☕":["kaffee","trinken","morgen","espresso","heißgetränk","tasse","kaffeepause"],
  "🍵":["tee","trinken","warm","kräutertee","heißgetränk","tasse","grüntee"],
  "🥤":["getränk","smoothie","trinken","saft","becher","straw","shake"],
  "🥗":["salat","gesund","gemüse","diät","essen","schüssel","grün"],
  "🍽️":["essen","teller","mahlzeit","restaurant","kochen","besteck","abendessen"],
  "🍰":["kuchen","torte","geburtstag","süß","dessert","backen","sahne"],
  "🎂":["geburtstagskuchen","feier","geburtstag","kerzen","torte","backen"],
  "🍩":["donut","süß","dessert","essen","rund","glasur","snack"],
  "🍪":["keks","cookie","süß","dessert","backen","snack","schokolade"],
  "🍫":["schokolade","süß","dessert","kakao","snack","lecker","braun"],
  "🍬":["bonbon","süß","candy","zucker","snack","lecker"],
  "🍭":["lutscher","lolly","süß","bonbon","candy","bunt","zucker"],
  "🍺":["bier","trinken","alkohol","flasche","krug","party","hops"],
  "🍷":["wein","rotwein","weißwein","trinken","alkohol","glas","edel"],
  "🍹":["cocktail","trinken","alkohol","bunt","tropical","party","strand"],
  "🥂":["champagner","anstoßen","feiern","prosit","sekt","luxus","party"],
  "🌙":["nacht","schlafen","mond","abend","dunkel","schlaf","stern"],
  "☀️":["sonne","tag","morgen","hell","wetter","warm","sonnig","strahlen"],
  "🌈":["regenbogen","farben","bunt","glück","wetter","regen","schön"],
  "❄️":["eis","schnee","kalt","winter","frost","gefroren","weiß"],
  "☃️":["schneemann","schnee","winter","kalt","spaß","weihnachten","bauen"],
  "⛄":["schneemann","schnee","winter","kalt","kindheit","spaß"],
  "🔥":["feuer","heiß","energie","motivation","stark","flamme","leidenschaft"],
  "💧":["wasser","tropfen","nass","trinken","regen","blau","feuchtigkeit"],
  "🌊":["wellen","meer","wasser","ozean","schwimmen","surfen","strand"],
  "⚡":["blitz","strom","energie","schnell","elektrizität","gewitter","power"],
  "🌡️":["temperatur","thermometer","heiß","kalt","fieber","messen","wetter"],
  "🐶":["hund","haustier","tier","gassi","welpe","hündchen","bello"],
  "🐱":["katze","haustier","tier","kätzchen","fell","schnurren","miau"],
  "🐭":["maus","tier","klein","nager","mäuschen","grau"],
  "🐰":["hase","tier","kaninchen","osterhase","niedlich","flauschig"],
  "🦊":["fuchs","tier","orange","wald","schlau","fuchs"],
  "🐻":["bär","tier","braun","wald","kuscheltier","brummen"],
  "🐼":["pandabär","tier","schwarz weiß","bambus","china","niedlich"],
  "🦁":["löwe","tier","könig","mähne","safari","stark","wild"],
  "🐸":["frosch","tier","grün","teich","quaken","amphibie"],
  "🐠":["fisch","tier","wasser","bunt","aquarium","tropisch","schwimmen"],
  "🐬":["delfin","tier","wasser","meer","intelligent","springen","ozean"],
  "🦋":["schmetterling","tier","bunt","natur","fliegen","metamorphose","frühling"],
  "🐝":["biene","tier","honig","blume","stechen","schwärmen","gelb"],
  "🐢":["schildkröte","tier","langsam","wasser","grün","reptil","gepanzert"],
  "🦔":["igel","tier","stacheln","klein","nacht","wald","niedlich"],
  "🐕":["hund","haustier","tier","gassi","welpe","treue","bester freund"],
  "🐈":["katze","haustier","tier","kätzchen","fell","schnurren"],
  "❤️":["herz","liebe","rot","fürsorge","romantik","leidenschaft","valentinstag"],
  "🧡":["herz","orange","liebe","freundschaft","kreativität"],
  "💛":["herz","gelb","liebe","freundschaft","glück","sonne"],
  "💚":["herz","grün","liebe","natur","gesundheit"],
  "💙":["herz","blau","liebe","ruhe","treue","vertrauen"],
  "💜":["herz","lila","liebe","spirituell","magie"],
  "🖤":["herz","schwarz","liebe","dunkel","trauer","eleganz"],
  "💔":["gebrochenes herz","trennung","schmerz","trauer","liebeskummer"],
  "🙏":["beten","dankbarkeit","meditation","respekt","wünsche","danke","gebet"],
  "🎯":["ziel","treffen","fokus","präzision","aufgabe","dartscheibe","bullseye"],
  "🏆":["trophäe","sieg","erfolg","gewinner","preis","champion","sieger"],
  "🥇":["gold","erster platz","sieg","medaille","gewinner","bestes","champion"],
  "⭐":["stern","favorit","highlight","besonders","gut","rating","auszeichnung"],
  "🌟":["stern","glänzen","besonders","herausragend","glitzer","leuchten"],
  "💫":["magie","funken","energie","glitzer","besonders","schwindelig","stern"],
  "✨":["glitzern","magie","funkeln","besonders","glamour","sterne"],
  "💪":["muskel","stark","fitness","kraft","arm","stärke","bodybuilding"],
  "🧠":["gehirn","denken","lernen","klug","wissen","intelligenz","mindset"],
  "👁️":["auge","sehen","beobachten","blick","vision","wahrnehmung"],
  "🦴":["knochen","gesundheit","hund","skelett","kalzium","körper"],
  "🦷":["zahn","zähne","zähneputzen","zahnbürste","hygiene","zahnarzt"],
  "👂":["ohr","hören","musik","lauschen","aufmerksamkeit","taub"],
  "👃":["nase","riechen","duft","geruch","schnuppern"],
  "💋":["kuss","liebe","küssen","romantik","lippenstift","rot"],
  "🚗":["auto","fahren","reise","transport","fahrzeug","pkw","straße"],
  "✈️":["fliegen","flug","reise","urlaub","flugzeug","flieger","abheben"],
  "🏠":["haus","zuhause","home","wohnen","gebäude","zuhause","heimat"],
  "🏡":["haus","garten","zuhause","home","idyllisch","heimat","siedlung"],
  "🏥":["krankenhaus","arzt","gesundheit","klinik","nofall","medizin"],
  "🎉":["feier","party","feiern","spaß","event","konfetti","geburtstag"],
  "🎂":["geburtstagskuchen","feier","geburtstag","kerzen","torte","backen","fest"],
  "📅":["kalender","datum","termin","planen","tag","monat","zeitplan"],
  "⏰":["wecker","zeit","alarm","morgen","aufwachen","pünktlich","uhr"],
  "⌚":["uhr","armbanduhr","zeit","pünktlich","stunden","minuten"],
  "🕐":["uhr","zeit","stunde","zwölf","clock","zeitangabe"],
  "🌍":["welt","erde","global","umwelt","planet","international","globus"],
  "♻️":["recycling","umwelt","nachhaltig","grün","wiederverwenden","kreislauf"],
  "💰":["geld","sparen","finanzen","euro","budget","reichtum","münzen"],
  "💳":["kreditkarte","bezahlen","banking","geld","einkaufen","karte"],
  "🎓":["abschluss","studium","bildung","lernen","diplom","uni","mütze"],
  "🔬":["mikroskop","wissenschaft","labor","forschen","biologie","detail"],
  "🔭":["teleskop","sterne","astronomie","weltraum","schauen","forschen"],
  "🧬":["dna","genetik","wissenschaft","biologie","genforschung","labor"],
  "🧪":["experiment","labor","wissenschaft","chemie","forschen","reagenzglas"],
  "📊":["diagramm","statistik","analyse","daten","bericht","grafik","balken"],
  "📈":["wachstum","steigerung","fortschritt","statistik","aufwärts","trend"],
  "📉":["rückgang","verlust","sinken","statistik","abwärts","kurve"],
  "✅":["erledigt","abhaken","fertig","aufgabe","check","done","abgehakt"],
  "❌":["nein","falsch","fehler","löschen","abbrechen","kreuz","no"],
  "🚀":["rakete","ziel","schnell","start","fortschritt","space","abheben"],
  "💡":["idee","licht","einfall","kreativ","glühbirne","innovation","lösung"],
  "🔑":["schlüssel","öffnen","zugang","tür","geheimnis","öffnen","entsperren"],
  "🎁":["geschenk","überraschung","present","geburtstag","paket","wickeln"],
  "🎈":["luftballon","feier","party","bunt","aufgeblasen","fliegen"],
  "🧸":["teddybär","kuscheltier","kind","spielzeug","plüsch","niedlich"],
  "🎀":["schleife","geschenk","rosa","deko","binden","band"],
  "🪴":["zimmerpflanze","pflanze","topf","natur","deko","grün","blume"],
  "🌡️":["fieber","temperatur","messen","thermometer","krank","kalt","heiß"],
  "🩺":["stethoskop","arzt","doktor","medizin","gesundheit","untersuchung"],
  "🩹":["pflaster","wunde","heilen","erste hilfe","verletzte","kleben"],
  "💊":["medikament","pille","tablette","arznei","gesundheit","apotheke"],
  "🏋️":["hantel","gewichte","krafttraining","fitness","bodybuilding","gym"],
  "🤸":["akrobat","gymnastics","yoga","dehnen","turnen","flexibel","sport"],
  "⚽":["fußball","sport","tor","spielen","mannschaft","kicken","ball"],
  "🏀":["basketball","sport","spielen","korb","mannschaft","slam dunk"],
  "🎾":["tennis","sport","spielen","schläger","ball","aufschlag","match"],
  "🏓":["tischtennis","pingpong","sport","spielen","schläger","ball"],
  "🎱":["billard","pool","sport","spielen","kugel","queue","schwarze"],
  "⛳":["golf","sport","spielen","grün","loch","schlagen","fahne"],
  "🎣":["angeln","fischen","entspannen","see","geduld","haken","rute"],
  "🏄":["surfen","wellen","meer","sport","strand","wave","brett"],
  "🧗":["klettern","sport","fels","wand","bouldern","aufsteigen","berg"],
  "🎤":["mikrofon","singen","musik","karaoke","vortrag","auftritt","bühne"],
  "🎭":["theater","drama","maske","kunst","schauspiel","bühne","kultur"],
  "🎬":["kino","film","drehen","klappe","cinema","movie","action"],
  "🎲":["würfel","spiel","zufall","brettspiel","spielen","glück","casino"],
  "♟️":["schach","strategie","denken","spiel","brett","figuren","matt"],
  "🧩":["puzzle","zusammensetzen","spiel","logik","teile","knobeln"],
  "📸":["foto","fotografieren","kamera","bild","instagram","moment","selfie"],
  "🖼️":["bild","gemälde","kunst","rahmen","galerie","ausstellung","wandbild"],
  "🎵":["note","musik","melodie","lied","ton","klang","sound"],
  "🎷":["saxofon","jazz","musik","instrument","blasinstrument","note"],
  "🎺":["trompete","jazz","musik","instrument","blasinstrument","note"],
  "🥁":["schlagzeug","percussion","musik","rhythmus","beat","takt","drum"],
  "🎻":["geige","violine","klassisch","musik","bogen","konzert","streicher"],
  "🪗":["akkordeon","folk","musik","instrument","balg","tasten"],
  "🌅":["sonnenaufgang","morgen","schön","himmel","horizont","hell","sonne"],
  "🌄":["sonnenuntergang","abend","schön","himmel","berge","horizont","pink"],
  "🏖️":["strand","sommer","meer","urlaub","sand","sonne","bikini"],
  "🏕️":["camping","zelt","natur","abenteuer","wald","übernachten","freiheit"],
  "🏔️":["berg","gipfel","wandern","natur","schnee","hoch","alpen"],
  "⛰️":["berg","wandern","natur","gipfel","klettern","outdoor"],
  "🌋":["vulkan","ausbruch","feuer","lava","natur","berg","rot"],
  "🏝️":["insel","paradies","urlaub","strand","palme","einsam","tropisch"],
  "🗺️":["karte","reise","navigation","entdecken","welt","route","atlas"],
  "🧭":["kompass","orientierung","navigation","richtung","norden","süden"],
  "🚀":["rakete","weltraum","start","fortschritt","ziel","astronaut","abheben"],
  "🛸":["ufo","außerirdisch","weltraum","sci-fi","fliegen","alien"],
  "🌌":["galaxie","weltraum","sterne","universum","dunkel","unendlich"],
  "🪐":["saturn","planet","weltraum","ring","astronomie","universum"],
  "☄️":["komet","weltraum","treffer","meteorit","astronomie","einschlag"],
  "🧲":["magnet","anziehen","polarität","metall","physik","kraft"],
  "💻":["laptop","computer","arbeit","code","programmieren","tippen","technologie"],
  "🖥️":["monitor","computer","bildschirm","arbeit","büro","desktop","pc"],
  "📡":["antenne","signal","kommunikation","satellit","verbindung","funk"],
  "🔋":["akku","aufladen","energie","batterie","strom","laden","voll"],
  "🔌":["stecker","strom","aufladen","energie","verbinden","kabel","power"],
  "🔒":["schloss","sicherheit","geschlossen","privat","passwort","schutz"],
  "🔓":["offen","entsperren","freigegeben","schloss","zugang","entsperren"],
  "🚪":["tür","öffnen","schließen","eingang","ausgang","zuhause","zimmer"],
  "🪟":["fenster","licht","durchblick","aussicht","glas","luft","öffnen"],
  "🗑️":["mülleimer","löschen","entsorgen","abfall","müll","recycling"],
  "📦":["paket","lieferung","box","versand","einpacken","karton","post"],
  "📫":["briefkasten","post","brief","empfangen","lieferung","nachricht"],
  "🏧":["geldautomat","atm","geld","abheben","bank","karte","pin"],
  "💈":["friseur","barbier","haare","schneiden","streifen","salon"],
  "🧻":["toilettenpapier","klo","bad","hygiene","rollen","papier"],
  "🧽":["schwamm","putzen","reinigen","abwaschen","spülen","sauber"],
  "🧹":["besen","fegen","reinigen","sauber","haushalt","kehren"],
  "🧺":["korb","wäsche","waschen","haushalt","sammeln","tragen"],
  "🫙":["glas","einmachen","aufbewahren","vorrat","küche","konservieren"],
  "🍽️":["teller","essen","mahlzeit","besteck","restaurant","kochen"],
  "🥄":["löffel","essen","rühren","suppe","süß","kochen","besteck"],
  "🔪":["messer","schneiden","kochen","küche","scharf","klinge","hacken"],
  "🧂":["salz","kochen","würzen","küche","mineral","streuer"],
  "🫕":["topf","kochen","eintopf","warm","schmoren","küche","ragout"],
  "🥘":["pfannengericht","kochen","warm","mahlzeit","gericht","küche"],
  "🍲":["eintopf","kochen","warm","suppe","gemüse","herd","schmorpot"],
  "🍜":["nudeln","ramen","asiatisch","warm","suppe","essen","china"],
  "🍝":["spaghetti","pasta","bolognese","italienisch","essen","nudeln"],
  "🍛":["curry","indisch","scharf","reis","essen","würzig","gelb"],
  "😊":["lächeln","glücklich","freude","fröhlich","positiv","zufrieden"],
  "😂":["lachen","lustig","witzig","tränen","humor","comedy","joke"],
  "🥰":["verliebt","herz","liebe","niedlich","schwärmen","glücklich"],
  "😍":["verliebt","herz","liebe","begeistert","wow","schwärmen","augen"],
  "🤔":["nachdenken","überlegen","frage","grübeln","hmm","idee","denken"],
  "😎":["cool","selbstbewusst","sonnenbrille","lässig","entspannt","swag"],
  "🥺":["bitte","traurig","flehen","süß","niedlich","weinen","augen"],
  "😭":["weinen","traurig","schluchzen","tränen","trauer","kummer","heulsuse"],
  "😤":["ärger","wut","frustriert","dampf","nase","genervt","sauer"],
  "😡":["wut","ärger","wütend","rot","explodieren","zorn","böse"],
  "🤯":["schock","überrascht","explodieren","wow","unglaublich","mind blown"],
  "🥳":["party","feiern","geburtstag","hut","konfetti","freude","feier"],
  "😴":["schlafen","müde","nacht","bett","zzz","gähnen","ausruhen"],
  "🤒":["krank","fieber","schnupfen","unwohlsein","thermometer","erkältet"],
  "🤢":["übel","übelkeit","grün","krank","erbrechen","nicht gut","schlecht"],
  "🥵":["heiß","schwitzen","sommer","hitze","rot","temperatur","warm"],
  "🥶":["kalt","frieren","winter","blau","frost","zittern","gefroren"],
  "👍":["super","gut","daumen","zustimmung","like","okay","prima"],
  "👎":["schlecht","nein","ablehnung","daumen runter","dislike","nicht gut"],
  "👏":["applaus","klatschen","bravo","toll","begeistert","respekt","lob"],
  "🙌":["feier","hochstrecken","freude","jubel","party","erfolg","yeah"],
  "🤝":["handschlag","einigung","zusammenarbeit","deal","freundschaft","respekt"],
  "💪":["stark","muskel","kraft","fitness","stärke","gym","trainieren"],
  "🫂":["umarmung","umarmen","liebe","fürsorge","trösten","nähe","wärme"],
  "🧘":["meditation","entspannung","yoga","ruhe","zen","achtsamkeit","frieden"],
  "🏋️":["training","fitness","gewichte","hantel","gym","kraftsport","körper"],
  "🛌":["schlafen","bett","liegen","ausruhen","nacht","schlaf","müde"],
  "🧖":["spa","massage","entspannung","pflege","wellness","sauna","gesicht"],
  "🧗":["klettern","sport","bouldern","wand","aufsteigen","gipfel","fels"],
  "🤾":["handball","sport","werfen","ball","team","spielen","treffer"],
  "🏇":["pferderennen","reiten","pferd","sport","jockey","rennen","galoppieren"],
  "🥊":["boxen","sport","kämpfen","faust","boxhandschuh","training","fight"],
  "🥋":["kampfsport","karate","judo","sport","gürtel","training","kick"],
  "⛷️":["skifahren","winter","sport","schnee","piste","alpin","ski"],
  "🏂":["snowboard","winter","sport","schnee","piste","style","rider"],
  "🪂":["fallschirm","springen","adrenalin","fliegen","höhe","sport","freiheit"],
  "🏄":["surfen","wellen","meer","sport","strand","brett","wave"],
  "🚣":["rudern","boot","see","sport","wasser","paddeln","kanu"],
  "🎿":["ski","wintersport","piste","schnee","abfahrt","alpin","nordic"],
  "🛷":["schlitten","winter","schnee","spaß","bergab","kind","rodeln"],
  "🥌":["curling","wintersport","eis","sport","stein","team","besen"],
  "🎯":["ziel","darts","treffen","fokus","präzision","bullseye","treffer"],
  "🎳":["bowling","kegel","sport","spielen","kugel","streik","bahn"],
  "🤿":["tauchen","wasser","meer","sport","maske","schnorcheln","unterwasser"],
  "🎽":["trikot","sport","rennen","fitness","shirt","uniformen","team"],
  "🥾":["wanderschuh","wandern","outdoor","sport","berg","trekking","natur"],
};



function EmojiPicker({ selected, onSelect }) {
  const categories = Object.keys(EMOJI_CATEGORIES);
  const [activeCat, setActiveCat] = useState(categories[0]);
  const [search, setSearch] = useState("");

  const searchResults = search.trim().length > 0
    ? Object.entries(EMOJI_SEARCH)
        .filter(([, tags]) => tags.some(t => t.includes(search.toLowerCase().trim())))
        .map(([em]) => em)
    : null;

  return (
    <div style={{marginBottom:11}}>
      {/* Search bar */}
      <div style={{position:"relative",marginBottom:8}}>
        <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:14,color:"#bbb"}}>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Emoji suchen z.B. bett, kaffee..."
          style={{width:"100%",border:"1.5px solid #e5e5e5",borderRadius:10,padding:"8px 10px 8px 32px",fontSize:13,fontFamily:"inherit",color:"#111",background:"#fafafa",outline:"none"}}/>
        {search && <button onClick={()=>setSearch("")} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#bbb",cursor:"pointer",fontSize:14}}>✕</button>}
      </div>

      {/* Category tabs – hidden during search */}
      {!searchResults && (
        <div style={{display:"flex",gap:4,overflowX:"auto",paddingBottom:6,marginBottom:8}}>
          {categories.map(cat => (
            <button key={cat} onClick={()=>setActiveCat(cat)} style={{
              flexShrink:0, padding:"5px 8px", borderRadius:8, border:"1.5px solid",
              borderColor: activeCat===cat?"#111":"#e5e5e5",
              background: activeCat===cat?"#111":"#fff",
              color: activeCat===cat?"#fff":"#555",
              fontSize:15, cursor:"pointer", lineHeight:1
            }}>{cat.split(" ")[0]}</button>
          ))}
        </div>
      )}

      {/* Emoji grid */}
      <div style={{display:"flex",flexWrap:"wrap",gap:4,maxHeight:130,overflowY:"auto",padding:"2px 0"}}>
        {searchResults ? (
          searchResults.length > 0
            ? searchResults.map((em,i)=>(
                <button key={`search-${i}`} onClick={()=>onSelect(em)} style={{
                  fontSize:18,padding:"4px 5px",borderRadius:7,border:"1.5px solid",
                  borderColor:selected===em?"#111":"transparent",
                  background:selected===em?"#f0f0f0":"transparent",cursor:"pointer"
                }}>{em}</button>
              ))
            : <div style={{fontSize:13,color:"#bbb",padding:"10px 4px"}}>Keine Ergebnisse für „{search}"</div>
        ) : (
          EMOJI_CATEGORIES[activeCat].map((em,i)=>(
            <button key={`${activeCat}-${i}`} onClick={()=>onSelect(em)} style={{
              fontSize:18,padding:"4px 5px",borderRadius:7,border:"1.5px solid",
              borderColor:selected===em?"#111":"transparent",
              background:selected===em?"#f0f0f0":"transparent",cursor:"pointer"
            }}>{em}</button>
          ))
        )}
      </div>
    </div>
  );
}

const defaultHabits = [
  { id: 1, name: "3L Wasser trinken", emoji: "💧", color: "#3b82f6" },
  { id: 2, name: "30 Min Sport", emoji: "🏃", color: "#10b981" },
  { id: 3, name: "10 Seiten lesen", emoji: "📚", color: "#f59e0b" },
];

function getTodayKey() { return new Date().toISOString().split("T")[0]; }
function formatDate(d) { return new Date(d + "T12:00:00").toLocaleDateString("de-DE", { day: "2-digit", month: "short" }); }
function getDaysInMonth(ym) { const [y,m] = ym.split("-").map(Number); return new Date(y,m,0).getDate(); }
function getFirstDayOfMonth(ym) { const [y,m] = ym.split("-").map(Number); return (new Date(y,m-1,1).getDay()+6)%7; }

export default function App() {
  const today = getTodayKey();
  const [tab, setTab] = useState("habits");

  const [habits, setHabits] = useState(() => { try { return JSON.parse(localStorage.getItem("habits")||"null")||defaultHabits; } catch { return defaultHabits; }});
  const [completions, setCompletions] = useState(() => { try { return JSON.parse(localStorage.getItem("completions")||"{}"); } catch { return {}; }});
  const [journal, setJournal] = useState(() => { try { return JSON.parse(localStorage.getItem("journal")||"{}"); } catch { return {}; }});
  const [sleep, setSleep] = useState(() => { try { return JSON.parse(localStorage.getItem("sleep")||"{}"); } catch { return {}; }});
  const [dailyLog, setDailyLog] = useState(() => { try { return JSON.parse(localStorage.getItem("dailyLog")||"{}"); } catch { return {}; }});

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitEmoji, setNewHabitEmoji] = useState("⭐");
  const [newHabitColor, setNewHabitColor] = useState("#3b82f6");
  const [ripple, setRipple] = useState(null);

  const [journalDate, setJournalDate] = useState(today);
  const [journalTitle, setJournalTitle] = useState(() => { try { return JSON.parse(localStorage.getItem("journal")||"{}")[today]?.title||""; } catch { return ""; }});
  const [journalText, setJournalText] = useState(() => { try { const e=JSON.parse(localStorage.getItem("journal")||"{}")[today]; return e?.text||(typeof e==="string"?e:"")||""; } catch { return ""; }});

  const [sleepDate, setSleepDate] = useState(today);
  const [sleepHours, setSleepHours] = useState("");
  const [sleepMinutes, setSleepMinutes] = useState("");

  const [dailyLogDate, setDailyLogDate] = useState(today);
  const [dailyLogTitle, setDailyLogTitle] = useState(() => { try { return JSON.parse(localStorage.getItem("dailyLog")||"{}")[today]?.title||""; } catch { return ""; }});
  const [dailyLogText, setDailyLogText] = useState(() => { try { return JSON.parse(localStorage.getItem("dailyLog")||"{}")[today]?.text||""; } catch { return ""; }});
  const [logViewMonth, setLogViewMonth] = useState(() => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`; });

  useEffect(() => { localStorage.setItem("habits", JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem("completions", JSON.stringify(completions)); }, [completions]);
  useEffect(() => { localStorage.setItem("journal", JSON.stringify(journal)); }, [journal]);
  useEffect(() => { localStorage.setItem("sleep", JSON.stringify(sleep)); }, [sleep]);
  useEffect(() => { localStorage.setItem("dailyLog", JSON.stringify(dailyLog)); }, [dailyLog]);

  const todayCompletions = completions[today]||{};
  const completedCount = Object.values(todayCompletions).filter(Boolean).length;
  const progress = habits.length > 0 ? (completedCount/habits.length)*100 : 0;

  function toggleHabit(id) {
    setRipple(id); setTimeout(()=>setRipple(null),350);
    setCompletions(prev=>({...prev,[today]:{...(prev[today]||{}),[id]:!(prev[today]||{})[id]}}));
  }
  function addHabit() {
    if (!newHabitName.trim()||habits.length>=20) return;
    setHabits(prev=>[...prev,{id:Date.now(),name:newHabitName.trim(),emoji:newHabitEmoji,color:newHabitColor}]);
    setNewHabitName(""); setNewHabitEmoji("⭐"); setNewHabitColor("#3b82f6"); setShowAddHabit(false);
  }
  function saveSleep() {
    const h=parseFloat(sleepHours)||0, m=parseFloat(sleepMinutes)||0, total=h+m/60;
    if (total<=0||total>24) return;
    setSleep(prev=>({...prev,[sleepDate]:parseFloat(total.toFixed(2))}));
    setSleepHours(""); setSleepMinutes("");
  }

  const sleepData = Object.entries(sleep).sort(([a],[b])=>a.localeCompare(b)).slice(-14).map(([date,hours])=>({date:formatDate(date),hours}));
  const avgSleep = sleepData.length>0 ? (sleepData.reduce((s,d)=>s+d.hours,0)/sleepData.length).toFixed(1) : null;
  const journalEntries = Object.entries(journal).sort(([a],[b])=>b.localeCompare(a)).filter(([,v])=>(v?.text||(typeof v==="string"?v:"")).trim());

  const TABS = [{key:"habits",label:"Habits",icon:"✓"},{key:"journal",label:"Journal",icon:"✍️"},{key:"sleep",label:"Schlaf",icon:"🌙"},{key:"dailylog",label:"Daily Log",icon:"📅"}];
  const tabTitle = {habits:"Mein Habit-Tracker",journal:"Mein Journal",sleep:"Mein Schlaf-Tracker",dailylog:"Daily Log"};

  const inputStyle = { border:"1.5px solid #e5e5e5", borderRadius:10, padding:"9px 13px", fontSize:14, fontFamily:"inherit", color:"#111", background:"#fafafa", outline:"none" };
  const cardStyle = { background:"#fff", borderRadius:14, border:"1.5px solid #e5e5e5" };
  const saveBtnStyle = { padding:"9px 22px", borderRadius:10, border:"none", background:"#111", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s" };

  return (
    <div style={{minHeight:"100vh",background:"#f7f7f7",fontFamily:"'Outfit','Segoe UI',sans-serif",color:"#111",paddingBottom:80}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        textarea,input { outline:none; }
        textarea { resize:none; }
        input[type=number]::-webkit-inner-spin-button { opacity:1; }
        input[type=date]::-webkit-calendar-picker-indicator { cursor:pointer; }
        .habit-row { transition:transform 0.18s ease; }
        .habit-row:hover { transform:translateX(3px); }
        .habit-row:hover .del-btn { opacity:1 !important; }
        .check-btn { transition:all 0.18s ease; }
        .check-btn:hover { transform:scale(1.08); }
        .save-btn:hover { filter:brightness(0.85); transform:translateY(-1px); }
        .save-btn:active { transform:translateY(0); }
        .progress-fill { transition:width 0.5s cubic-bezier(.34,1.56,.64,1); }
        .fade-in { animation:fi 0.28s ease; }
        @keyframes fi { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ripple { 0%{opacity:0.35;transform:scale(0.5)} 100%{opacity:0;transform:scale(2)} }
        .entry-row:hover { background:#f5f5f5 !important; }
        .cal-btn:hover:not(:disabled) { border-color:#999 !important; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{background:"#fff",borderBottom:"1px solid #e5e5e5",padding:"22px 18px 0",maxWidth:500,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <div style={{fontSize:10,letterSpacing:3,color:"#bbb",fontWeight:700,textTransform:"uppercase",marginBottom:2}}>
              {new Date().toLocaleDateString("de-DE",{weekday:"long"})}
            </div>
            <h1 style={{fontSize:23,fontWeight:800,letterSpacing:-0.5,color:"#111"}}>{tabTitle[tab]}</h1>
            <div style={{fontSize:12,color:"#bbb",marginTop:2}}>
              {new Date().toLocaleDateString("de-DE",{day:"2-digit",month:"long",year:"numeric"})}
            </div>
          </div>
          {tab==="habits" && (
            <div style={{position:"relative",width:50,height:50}}>
              <svg width="50" height="50" style={{transform:"rotate(-90deg)"}}>
                <circle cx="25" cy="25" r="19" fill="none" stroke="#f0f0f0" strokeWidth="3.5"/>
                <circle cx="25" cy="25" r="19" fill="none" stroke="#111" strokeWidth="3.5"
                  strokeDasharray={`${2*Math.PI*19}`}
                  strokeDashoffset={`${2*Math.PI*19*(1-progress/100)}`}
                  strokeLinecap="round" style={{transition:"stroke-dashoffset 0.5s ease"}}/>
              </svg>
              <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#111"}}>
                {completedCount}/{habits.length}
              </div>
            </div>
          )}
        </div>
        <div style={{display:"flex"}}>
          {TABS.map(t=>(
            <button key={t.key} onClick={()=>setTab(t.key)} style={{
              flex:1,padding:"9px 2px",border:"none",background:"transparent",
              borderBottom:tab===t.key?"2.5px solid #111":"2.5px solid transparent",
              color:tab===t.key?"#111":"#bbb",fontSize:10,fontWeight:700,
              cursor:"pointer",fontFamily:"inherit",letterSpacing:0.3,transition:"all 0.15s"
            }}>{t.icon} {t.label}</button>
          ))}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{maxWidth:500,margin:"0 auto",padding:"18px 16px"}} className="fade-in">

        {/* HABITS */}
        {tab==="habits" && (
          <div>
            <div style={{background:"#e5e5e5",borderRadius:4,height:4,marginBottom:18,overflow:"hidden"}}>
              <div className="progress-fill" style={{height:"100%",width:`${progress}%`,background:"#111",borderRadius:4}}/>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {habits.map(habit=>{
                const done=!!(completions[today]||{})[habit.id];
                return (
                  <div key={habit.id} className="habit-row" style={{display:"flex",alignItems:"center",gap:11,...cardStyle,padding:"12px 13px",opacity:done?0.65:1,border:done?`1.5px solid ${habit.color}44`:"1.5px solid #e5e5e5"}}>
                    <span style={{fontSize:19,minWidth:26,textAlign:"center"}}>{habit.emoji}</span>
                    <span style={{flex:1,fontSize:14,fontWeight:600,color:done?"#aaa":"#111",textDecoration:done?"line-through":"none"}}>{habit.name}</span>
                    <button className="del-btn" onClick={()=>setHabits(prev=>prev.filter(h=>h.id!==habit.id))}
                      style={{opacity:0,background:"none",border:"none",color:"#f87171",fontSize:13,cursor:"pointer",padding:"0 3px",transition:"opacity 0.15s"}}>✕</button>
                    <button className="check-btn" onClick={()=>toggleHabit(habit.id)} style={{
                      width:27,height:27,borderRadius:7,
                      border:done?`2px solid ${habit.color}`:"2px solid #ddd",
                      background:done?habit.color:"#fff",cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"
                    }}>
                      {done && <span style={{fontSize:12,color:"#fff",fontWeight:800}}>✓</span>}
                      {ripple===habit.id && <span style={{position:"absolute",inset:0,borderRadius:5,background:habit.color,animation:"ripple 0.35s ease-out"}}/>}
                    </button>
                  </div>
                );
              })}
            </div>

            {habits.length<20 && !showAddHabit && (
              <button onClick={()=>setShowAddHabit(true)} style={{width:"100%",marginTop:10,padding:13,borderRadius:14,border:"1.5px dashed #ddd",background:"transparent",color:"#bbb",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                + Neues Habit ({habits.length}/20)
              </button>
            )}

            {showAddHabit && (
              <div style={{marginTop:10,...cardStyle,padding:16}} className="fade-in">
                <input value={newHabitName} onChange={e=>setNewHabitName(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&addHabit()} placeholder="Name des Habits..." maxLength={40}
                  style={{...inputStyle,width:"100%",marginBottom:11}}/>
                <EmojiPicker selected={newHabitEmoji} onSelect={setNewHabitEmoji} />
                <div style={{display:"flex",gap:6,marginBottom:13}}>
                  {["#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#ec4899","#06b6d4","#84cc16"].map(c=>(
                    <button key={c} onClick={()=>setNewHabitColor(c)} style={{width:22,height:22,borderRadius:"50%",background:c,cursor:"pointer",border:newHabitColor===c?"3px solid #111":"2px solid transparent",transition:"all 0.1s"}}/>
                  ))}
                </div>
                <div style={{display:"flex",gap:7}}>
                  <button className="save-btn" onClick={addHabit} style={{...saveBtnStyle,flex:1}}>Hinzufügen</button>
                  <button onClick={()=>setShowAddHabit(false)} style={{padding:"9px 13px",borderRadius:10,border:"1.5px solid #e5e5e5",background:"#fff",color:"#aaa",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Abbrechen</button>
                </div>
              </div>
            )}

            {habits.length===0 && (
              <div style={{textAlign:"center",padding:"36px 0",color:"#ccc"}}>
                <div style={{fontSize:34,marginBottom:8}}>🌱</div>
                <div style={{fontSize:13}}>Noch keine Habits. Füge dein erstes hinzu!</div>
              </div>
            )}
          </div>
        )}

        {/* JOURNAL */}
        {tab==="journal" && (
          <div>
            <div style={{display:"flex",gap:9,alignItems:"center",marginBottom:13}}>
              <input type="date" value={journalDate} max={today}
                onChange={e=>{
                  setJournalDate(e.target.value);
                  const entry=journal[e.target.value];
                  setJournalTitle(entry?.title||"");
                  setJournalText(entry?.text||(typeof entry==="string"?entry:"")||"");
                }}
                style={{...inputStyle}}/>
              <span style={{fontSize:12,color:"#bbb"}}>{journalDate===today?"Heute":formatDate(journalDate)}</span>
            </div>
            <input value={journalTitle} onChange={e=>setJournalTitle(e.target.value)}
              placeholder="Titel des Eintrags..." maxLength={60}
              style={{...inputStyle,width:"100%",fontSize:14,fontWeight:700,marginBottom:7}}/>
            <div style={{...cardStyle,marginBottom:9}}>
              <textarea value={journalText} onChange={e=>setJournalText(e.target.value)}
                placeholder="Wie war dein Tag? Schreib einfach drauf los..." rows={8}
                style={{width:"100%",background:"transparent",border:"none",padding:"13px 15px",fontSize:14,lineHeight:1.7,fontFamily:"inherit",color:"#111"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
              <span style={{fontSize:12,color:"#ccc"}}>{journalText.length} Zeichen</span>
              <button className="save-btn" onClick={()=>setJournal(prev=>({...prev,[journalDate]:{title:journalTitle,text:journalText}}))} style={saveBtnStyle}>Speichern ✓</button>
            </div>
            {journalEntries.length>0 && (
              <div>
                <div style={{fontSize:10,letterSpacing:2,color:"#bbb",textTransform:"uppercase",marginBottom:9,fontWeight:700}}>Frühere Einträge</div>
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {journalEntries.slice(0,5).map(([date,entry])=>{
                    const title=entry?.title||"";
                    const text=entry?.text||(typeof entry==="string"?entry:"")||"";
                    return (
                      <div key={date} className="entry-row" onClick={()=>{setJournalDate(date);setJournalTitle(entry?.title||"");setJournalText(text);}}
                        style={{...cardStyle,padding:"11px 13px",cursor:"pointer",transition:"background 0.12s"}}>
                        <div style={{fontSize:11,fontWeight:700,color:"#bbb",marginBottom:3}}>
                          {new Date(date+"T12:00:00").toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"long"})}
                          {date===today&&" · Heute"}
                        </div>
                        {title&&<div style={{fontSize:13,fontWeight:700,color:"#111",marginBottom:2}}>{title}</div>}
                        <div style={{fontSize:13,color:"#555",lineHeight:1.5,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{text}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SCHLAF */}
        {tab==="sleep" && (
          <div>
            <div style={{...cardStyle,padding:17,marginBottom:18}}>
              <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:14}}>
                <span style={{fontSize:13,color:"#999",fontWeight:500}}>Datum:</span>
                <input type="date" value={sleepDate} max={today}
                  onChange={e=>{
                    setSleepDate(e.target.value);
                    const ex=sleep[e.target.value];
                    if(ex){setSleepHours(String(Math.floor(ex)));setSleepMinutes(String(Math.round((ex%1)*60)));}
                    else{setSleepHours("");setSleepMinutes("");}
                  }} style={{...inputStyle}}/>
                <span style={{fontSize:12,color:"#bbb"}}>{sleepDate===today?"Heute":formatDate(sleepDate)}</span>
              </div>
              <div style={{display:"flex",gap:9,alignItems:"center",marginBottom:13}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:10,color:"#bbb",marginBottom:4,letterSpacing:1,fontWeight:700}}>STUNDEN</div>
                  <input type="number" value={sleepHours} onChange={e=>setSleepHours(e.target.value)} placeholder="7" min="0" max="24"
                    style={{...inputStyle,width:"100%",fontSize:22,fontWeight:800,textAlign:"center",padding:"11px"}}/>
                </div>
                <div style={{fontSize:20,color:"#ddd",marginTop:18,fontWeight:700}}>:</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10,color:"#bbb",marginBottom:4,letterSpacing:1,fontWeight:700}}>MINUTEN</div>
                  <input type="number" value={sleepMinutes} onChange={e=>setSleepMinutes(e.target.value)} placeholder="30" min="0" max="59"
                    style={{...inputStyle,width:"100%",fontSize:22,fontWeight:800,textAlign:"center",padding:"11px"}}/>
                </div>
              </div>
              <button className="save-btn" onClick={saveSleep} style={{...saveBtnStyle,width:"100%",padding:11}}>🌙 Schlaf speichern</button>
              {sleep[sleepDate] && (
                <div style={{marginTop:11,textAlign:"center",fontSize:13,color:"#10b981",fontWeight:600}}>
                  {sleepDate===today?"Heute":formatDate(sleepDate)}: {Math.floor(sleep[sleepDate])}h {Math.round((sleep[sleepDate]%1)*60)}min gespeichert ✓
                </div>
              )}
            </div>

            {sleepData.length>0 && (
              <div>
                <div style={{display:"flex",gap:7,marginBottom:14}}>
                  {[{label:"Ø Schlaf",value:avgSleep?`${avgSleep}h`:"–"},{label:"Einträge",value:sleepData.length},{label:"Gewählter Tag",value:sleep[sleepDate]?`${Math.floor(sleep[sleepDate])}h ${Math.round((sleep[sleepDate]%1)*60)}m`:"–"}].map(s=>(
                    <div key={s.label} style={{flex:1,...cardStyle,padding:"11px 7px",textAlign:"center"}}>
                      <div style={{fontSize:17,fontWeight:800,color:"#111"}}>{s.value}</div>
                      <div style={{fontSize:10,color:"#bbb",marginTop:2,fontWeight:600}}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{...cardStyle,padding:"15px 7px 9px"}}>
                  <div style={{fontSize:10,color:"#bbb",letterSpacing:2,textTransform:"uppercase",marginBottom:12,paddingLeft:7,fontWeight:700}}>Schlafverlauf (letzte 14 Tage)</div>
                  <ResponsiveContainer width="100%" height={165}>
                    <LineChart data={sleepData} margin={{top:3,right:9,left:-24,bottom:3}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                      <XAxis dataKey="date" tick={{fill:"#bbb",fontSize:10}} axisLine={false} tickLine={false}/>
                      <YAxis domain={[0,12]} tick={{fill:"#bbb",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}h`}/>
                      <Tooltip contentStyle={{background:"#fff",border:"1.5px solid #e5e5e5",borderRadius:10,color:"#111",fontSize:12,boxShadow:"0 4px 12px rgba(0,0,0,0.07)"}}
                        formatter={v=>[`${Math.floor(v)}h ${Math.round((v%1)*60)}min`,"Schlaf"]} labelStyle={{color:"#999",fontWeight:600}}/>
                      <Line type="monotone" dataKey="hours" stroke="#111" strokeWidth={2} dot={{fill:"#111",r:3,strokeWidth:0}} activeDot={{r:5,fill:"#111",strokeWidth:0}}/>
                      <Line type="monotone" data={sleepData.map(d=>({...d,ref:8}))} dataKey="ref" stroke="#e0e0e0" strokeWidth={1} strokeDasharray="4 4" dot={false}/>
                    </LineChart>
                  </ResponsiveContainer>
                  <div style={{textAlign:"right",fontSize:10,color:"#ddd",paddingRight:9}}>gestrichelt = 8h Ziel</div>
                </div>
              </div>
            )}
            {sleepData.length===0 && (
              <div style={{textAlign:"center",padding:"30px 0",color:"#ccc"}}>
                <div style={{fontSize:34,marginBottom:8}}>😴</div>
                <div style={{fontSize:13}}>Trag deinen ersten Schlaf ein!</div>
              </div>
            )}
          </div>
        )}

        {/* DAILY LOG */}
        {tab==="dailylog" && (
          <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:13}}>
              <button onClick={()=>{const[y,m]=logViewMonth.split("-").map(Number);const p=new Date(y,m-2,1);setLogViewMonth(`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}`);}}
                style={{...cardStyle,border:"1.5px solid #e5e5e5",color:"#111",fontSize:15,borderRadius:9,width:33,height:33,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
              <div style={{fontSize:14,fontWeight:700,color:"#111"}}>
                {new Date(logViewMonth+"-15").toLocaleDateString("de-DE",{month:"long",year:"numeric"})}
              </div>
              <button onClick={()=>{const[y,m]=logViewMonth.split("-").map(Number);const n=new Date(y,m,1);const nk=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`;if(nk<=today.slice(0,7))setLogViewMonth(nk);}}
                style={{...cardStyle,border:"1.5px solid #e5e5e5",color:logViewMonth>=today.slice(0,7)?"#ddd":"#111",fontSize:15,borderRadius:9,width:33,height:33,cursor:logViewMonth>=today.slice(0,7)?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:4}}>
              {["Mo","Di","Mi","Do","Fr","Sa","So"].map(d=>(
                <div key={d} style={{textAlign:"center",fontSize:10,color:"#bbb",fontWeight:700}}>{d}</div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:16}}>
              {Array.from({length:getFirstDayOfMonth(logViewMonth)}).map((_,i)=><div key={`e${i}`}/>)}
              {Array.from({length:getDaysInMonth(logViewMonth)}).map((_,i)=>{
                const day=i+1, dk=`${logViewMonth}-${String(day).padStart(2,"0")}`;
                const isToday=dk===today, isFuture=dk>today, isSel=dk===dailyLogDate;
                const hasEntry=!!(dailyLog[dk]&&(dailyLog[dk].text||dailyLog[dk]).trim?.());
                return (
                  <button key={dk} className="cal-btn" disabled={isFuture} onClick={()=>{
                    setDailyLogDate(dk);
                    const e=dailyLog[dk];
                    setDailyLogTitle(e?.title||"");
                    setDailyLogText(e?.text||(typeof e==="string"?e:"")||"");
                  }} style={{
                    aspectRatio:"1",borderRadius:9,
                    border:isSel?"2px solid #111":isToday?"2px solid #999":"1.5px solid #e5e5e5",
                    background:isSel?"#111":hasEntry?"#f0fdf4":"#fff",
                    color:isFuture?"#ddd":isSel?"#fff":isToday?"#111":"#555",
                    fontSize:12,fontWeight:isToday||isSel?800:400,
                    cursor:isFuture?"default":"pointer",fontFamily:"inherit",
                    position:"relative",display:"flex",alignItems:"center",justifyContent:"center",
                    transition:"all 0.1s"
                  }}>
                    {day}
                    {hasEntry&&!isSel&&<span style={{position:"absolute",bottom:2,right:2,width:4,height:4,borderRadius:"50%",background:"#10b981"}}/>}
                  </button>
                );
              })}
            </div>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div style={{fontSize:13,fontWeight:700,color:"#111"}}>
                {new Date(dailyLogDate+"T12:00:00").toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"long"})}
                {dailyLogDate===today&&<span style={{color:"#bbb",fontWeight:400}}> · Heute</span>}
              </div>
              {dailyLog[dailyLogDate]&&(dailyLog[dailyLogDate].text||dailyLog[dailyLogDate]).trim?.()&&(
                <button onClick={()=>{setDailyLog(prev=>{const n={...prev};delete n[dailyLogDate];return n;});setDailyLogTitle("");setDailyLogText("");}}
                  style={{background:"none",border:"none",color:"#f87171",fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Löschen</button>
              )}
            </div>

            <input value={dailyLogTitle} onChange={e=>setDailyLogTitle(e.target.value)}
              placeholder="Titel des Tages..." maxLength={60}
              style={{...inputStyle,width:"100%",fontSize:14,fontWeight:700,marginBottom:7}}/>

            <div style={{...cardStyle,marginBottom:9}}>
              <textarea value={dailyLogText} onChange={e=>setDailyLogText(e.target.value)}
                placeholder={`Was hast du am ${new Date(dailyLogDate+"T12:00:00").toLocaleDateString("de-DE",{day:"2-digit",month:"long"})} erlebt?`}
                rows={6} style={{width:"100%",background:"transparent",border:"none",padding:"12px 14px",fontSize:14,lineHeight:1.7,fontFamily:"inherit",color:"#111"}}/>
            </div>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <span style={{fontSize:11,color:"#ccc"}}>🟢 = Eintrag vorhanden</span>
              <button className="save-btn" onClick={()=>setDailyLog(prev=>({...prev,[dailyLogDate]:{title:dailyLogTitle,text:dailyLogText}}))} style={saveBtnStyle}>Speichern ✓</button>
            </div>

            {Object.keys(dailyLog).filter(k=>dailyLog[k]&&(dailyLog[k].text||dailyLog[k]).trim?.()).length>0&&(
              <div>
                <div style={{fontSize:10,letterSpacing:2,color:"#bbb",textTransform:"uppercase",marginBottom:9,fontWeight:700}}>Alle Einträge</div>
                <div style={{display:"flex",flexDirection:"column",gap:5}}>
                  {Object.entries(dailyLog)
                    .filter(([,e])=>e&&(e.text||e).trim?.())
                    .sort(([a],[b])=>b.localeCompare(a))
                    .map(([date,entry])=>{
                      const isSel=date===dailyLogDate;
                      return (
                        <button key={date} className="entry-row" onClick={()=>{
                          setDailyLogDate(date);setDailyLogTitle(entry?.title||"");
                          setDailyLogText(entry?.text||(typeof entry==="string"?entry:"")||"");
                          setLogViewMonth(date.slice(0,7));
                          window.scrollTo({top:0,behavior:"smooth"});
                        }} style={{display:"flex",alignItems:"center",gap:11,background:isSel?"#f5f5f5":"#fff",border:isSel?"1.5px solid #111":"1.5px solid #e5e5e5",borderRadius:11,padding:"10px 13px",cursor:"pointer",fontFamily:"inherit",textAlign:"left",transition:"all 0.1s"}}>
                          <div style={{minWidth:38,fontSize:11,fontWeight:700,color:"#10b981"}}>
                            {new Date(date+"T12:00:00").toLocaleDateString("de-DE",{day:"2-digit",month:"short"})}
                          </div>
                          <div style={{flex:1,fontSize:13,fontWeight:600,color:isSel?"#111":"#555",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>
                            {entry?.title||<span style={{color:"#ccc",fontWeight:400,fontStyle:"italic"}}>Kein Titel</span>}
                          </div>
                          <div style={{fontSize:12,color:"#ccc"}}>›</div>
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div style={{height:20}}/>
    </div>
  );
}
