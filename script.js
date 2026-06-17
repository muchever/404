let allGlitches = [];
let shownIndices = [];

async function loadData() {
    try {
        const response = await fetch('coords.csv');
        const text = await response.text();
        const lines = text.trim().split('\n');
        allGlitches = lines.map((line, index) => {
            const [lat, lng] = line.split(',').map(Number);
            return { id: index, file: `${index}.png`, lat, lng };
        });
        console.log(`Загружено ${allGlitches.length} глитчей`);
        if (allGlitches.length > 0) addNewGlitch();
    } catch (error) {
        console.error('Ошибка:', error);
        document.getElementById('gallery').innerHTML = '<div style="text-align:center;padding:60px;color:#999;">⚠️ coords.csv not found</div>';
    }
}

function addNewGlitch() {
    const available = allGlitches.filter((_, i) => !shownIndices.includes(i));
    if (available.length === 0) { alert('все аномалии уже показаны'); return; }
    const glitch = available[Math.floor(Math.random() * available.length)];
    shownIndices.push(glitch.id);
    const gallery = document.getElementById('gallery');
    const card = document.createElement('div');
    card.className = 'glitch-card';
    card.innerHTML = `
        <div class="glitch-img-wrapper">
            <img src="static/glitches/${glitch.file}" loading="lazy" 
                 onerror="this.parentElement.innerHTML='<div style=\'padding:20px;color:red;\'>⚠️ картинка не найдена</div>'">
        </div>
        <div class="card-info">${glitch.lat.toFixed(4)}, ${glitch.lng.toFixed(4)}</div>
    `;
    gallery.insertBefore(card, gallery.firstChild);
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('findBtn').onclick = addNewGlitch;
loadData();{\rtf1\ansi\ansicpg1251\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let allGlitches = [];\
let shownIndices = [];\
\
async function loadData() \{\
    try \{\
        const response = await fetch('coords.csv');\
        const text = await response.text();\
        const lines = text.trim().split('\\n');\
        allGlitches = lines.map((line, index) => \{\
            const [lat, lng] = line.split(',').map(Number);\
            return \{ id: index, file: `$\{index\}.png`, lat, lng \};\
        \});\
        console.log(`\uc0\u1047 \u1072 \u1075 \u1088 \u1091 \u1078 \u1077 \u1085 \u1086  $\{allGlitches.length\} \u1075 \u1083 \u1080 \u1090 \u1095 \u1077 \u1081 `);\
        if (allGlitches.length > 0) addNewGlitch();\
    \} catch (error) \{\
        console.error('\uc0\u1054 \u1096 \u1080 \u1073 \u1082 \u1072 :', error);\
        document.getElementById('gallery').innerHTML = '<div style="text-align:center;padding:60px;color:#999;">\uc0\u9888 \u65039  coords.csv not found</div>';\
    \}\
\}\
\
function addNewGlitch() \{\
    const available = allGlitches.filter((_, i) => !shownIndices.includes(i));\
    if (available.length === 0) \{ alert('\uc0\u1074 \u1089 \u1077  \u1072 \u1085 \u1086 \u1084 \u1072 \u1083 \u1080 \u1080  \u1091 \u1078 \u1077  \u1087 \u1086 \u1082 \u1072 \u1079 \u1072 \u1085 \u1099 '); return; \}\
    const glitch = available[Math.floor(Math.random() * available.length)];\
    shownIndices.push(glitch.id);\
    const gallery = document.getElementById('gallery');\
    const card = document.createElement('div');\
    card.className = 'glitch-card';\
    card.innerHTML = `\
        <div class="glitch-img-wrapper">\
            <img src="static/glitches/$\{glitch.file\}" loading="lazy" \
                 onerror="this.parentElement.innerHTML='<div style=\\'padding:20px;color:red;\\'>\uc0\u9888 \u65039  \u1082 \u1072 \u1088 \u1090 \u1080 \u1085 \u1082 \u1072  \u1085 \u1077  \u1085 \u1072 \u1081 \u1076 \u1077 \u1085 \u1072 </div>'">\
        </div>\
        <div class="card-info">$\{glitch.lat.toFixed(4)\}, $\{glitch.lng.toFixed(4)\}</div>\
    `;\
    gallery.insertBefore(card, gallery.firstChild);\
    card.scrollIntoView(\{ behavior: 'smooth', block: 'start' \});\
\}\
\
document.getElementById('findBtn').onclick = addNewGlitch;\
loadData();}
