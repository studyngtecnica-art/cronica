// Contenedor donde se mostrará el titular de la Placa Roja (manteniendo la funcionalidad)
const titularElemento = document.getElementById('titular-rotativo');
const newsContainer = document.querySelector('.news-container');

// --- 1. DATOS DE LAS NOTICIAS (Contenido de la SPA) ---
// AGREGA AQUÍ EL LINK QUE DESEES EN LA PROPIEDAD 'sourceLink'
const newsData = {
    // Noticias del INDEX.HTML
    'hackeo': {
        title: "HACKEO MASIVO: DESBARATAN ORGANIZACIÓN QUE VENDÍA CARNE HUMANA COMO COMIDA",
        section: "Tecnología y Policiales",
        image: "https://via.placeholder.com/1000x500/D32F2F/FFFFFF?text=EVIDENCIA+DEL+DELITO+CIBERNETICO",
        // >>>>>>>>>> AQUÍ PUEDES AGREGAR TU LINK <<<<<<<<<<
        sourceLink: "https://studyngtecnica-art.github.io/comida/", // Reemplaza con el link que desees
        body: `
            <p>BUENOS AIRES.- La operación, calificada como "un golpe sin precedentes" por fuentes policiales, desmanteló una red que operaba desde la web oscura. La Policía Federal logró acceder al servidor de la web criminal. La banda, con conexiones en Europa del Este, vendia carne humana a traves de paginas web y restaurantes.</p>
            <h2 style="color: #FFEB3B; margin-top: 30px;">"El pueblo debe saber la verdad"</h2>
            <p>En una conferencia de prensa de último momento, el titular de la Policía Federal aseguró que la investigación se inició gracias a una denuncia anónima. Se realizaron allanamientos simultáneos en tres provincias, logrando la incautación de estos restaurantes y la detención de cinco personas, todos ellos jóvenes con alta capacitación de herramientas.</p>
        `
    },
    // NOTICIA SECUNDARIA DEL INDEX - RUIDOS
    'ruidos': {
        title: "VECINOS EN ALERTA: EXTRAÑOS RUIDOS NO DEJAN DORMIR A NADIE EN EL BARRIO",
        section: "Sociedad",
        image: "https://via.placeholder.com/1000x500/000000/FFFFFF?text=RUIDOS+MISTERIOSOS+EN+LA+NOCHE",
        body: `<p>FLORES.- Desde hace tres semanas, los habitantes de Flores no consiguen conciliar el sueño. Los ruidos, descritos como "un martilleo metálico y constante", comienzan a la medianoche y terminan al amanecer. Si bien algunos creen en la teoría del vecino baterista, otros apuestan a algo más misterioso... incluso paranormal. La policía ya interviene.</p>`
    },
    
    // NOTICIA POLICIALES - CRIMEN
    'crimen': {
        title: "CRIMEN EN EL COUNTRY: LA VÍCTIMA NO PUDO DEFENDERSE DEL ATACANTE MISTERIOSO",
        section: "Policiales",
        image: "https://via.placeholder.com/1000x500/8B0000/FFFFFF?text=ESCENA+DEL+CRIMEN+SIN+PISTAS",
        body: `<p>PINAMAR.- El silencio de la madrugada en el exclusivo barrio privado fue roto por el macabro hallazgo. La única pista del homicidio es un reloj de alta gama que fue roto intencionalmente y abandonado en la escena. La falta de cámaras operativas en la zona complica la investigación. Se emitió alerta roja para identificar a un sospechoso que se movilizaba en un vehículo sin patente.</p>`
    },
    // NOTICIA MUNDO - EXTRATERRESTRE
    'extraterrestre': {
        title: "PÁNICO EN EUROPA: EXTRATERRESTRES ENCONTRADOS EN UN BARRIO RESIDENCIAL DE FRANCIA",
        section: "Mundo y Mitos",
        image: "https://via.placeholder.com/1000x500/008080/FFFFFF?text=FOTO+DE+EXTRATERRESTRE+BORROSA",
        body: `<p>PARÍS.- El pánico se apoderó de un suburbio francés luego de que varios vecinos reportaran haber visto figuras humanoides de más de dos metros de altura que emitían una luz verdosa. A pesar de los desmentidos oficiales del gobierno, la zona permanece acordonada por fuerzas especiales. Crónica Web te trae la verdad que ocultan los poderosos.</p>`
    },
    // NOTA: Recuerda agregar aquí los datos para las noticias 'economia', 'gato', 'motochorros', 'estafa', etc.
};

// --- 2. PLANTILLA HTML PARA LA NOTICIA DETALLADA (MODIFICADA) ---
function createDetailView(data) {
    
    // Genera el bloque de enlace solo si la propiedad sourceLink existe
    const linkBlock = data.sourceLink ? 
        `<div style="margin-top: 30px; padding: 15px; border: 2px solid #C60000; background-color: #333333;">
            <p style="color: #FFEB3B; font-weight: bold; margin: 0;">¡LA PRUEBA CLAVE!</p>
            <p style="margin: 5px 0 0 0;">
                <span style="color: white;">Enlace a la web oscura encontrada:</span>
                <a href="${data.sourceLink}" target="_blank" style="color: #4CAF50; text-decoration: underline; font-weight: bold;">
                    ${data.sourceLink}
                </a>
            </p>
        </div>`
        : ''; // Si no hay link, el bloque está vacío
        
    return `
        <article class="full-article" style="background-color: #000000; padding: 20px;">
            <h1 style="color: #C60000; font-size: 2.5em;">${data.title}</h1>
            
            <p style="color: #CCCCCC; font-style: italic;">Publicado en Sección: ${data.section}. Por: Equipo de Investigación Crónica Web.</p>
            
            <img src="${data.image}" alt="Imagen detallada" style="width: 100%; height: auto; margin: 20px 0;">
            
            ${data.body}
            
            ${linkBlock} <button onclick="window.location.reload()" style="background-color: #C60000; color: white; border: none; padding: 10px 20px; margin-top: 30px; cursor: pointer; text-transform: uppercase; font-weight: bold;">
                VOLVER A PORTADA
            </button>
        </article>
    `;
}

// --- 3. LÓGICA DE CARGA DE LA SPA (SIN CAMBIOS) ---
function loadNewsDetail(newsId, event) {
    event.preventDefault(); 
    
    if (newsData[newsId]) {
        const newContent = createDetailView(newsData[newsId]);
        newsContainer.innerHTML = newContent;
        window.scrollTo(0, 0); 
    } else {
        console.error(`Noticia ID '${newsId}' no encontrada.`);
    }
}

// --- 4. FUNCIÓN PARA ROTACIÓN DE PLACA ROJA (SIN CAMBIOS) ---
const titularesCronica = [
    "URGENTE: CIENTÍFICOS CONFIRMAN LA PRESENCIA DE UN EXTRAÑO OBJETO EN EL CIELO",
    "¡ATENCIÓN! FRAUDE MILLONARIO EN REDES SOCIALES DEJA MILES DE VÍCTIMAS",
    //... (el resto de tus titulares)
];

let indiceActual = 0;

function rotarTitular() {
    const nuevoTitular = titularesCronica[indiceActual];
    titularElemento.textContent = nuevoTitular;
    indiceActual = (indiceActual + 1) % titularesCronica.length;
}
setInterval(rotarTitular, 5000);
rotarTitular();


// --- 5. ASIGNAR EVENT LISTENERS A TODOS LOS ENLACES (SIN CAMBIOS) ---
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', (event) => {
        const link = event.target.closest('.news-link-hero, .news-link-card');
        
        if (link) {
            const href = link.getAttribute('href');
            // Regex para buscar 'noticia-ID.html'
            const newsIdMatch = href.match(/noticia-([a-z]+)\.html/);
            
            if (newsIdMatch) {
                const newsId = newsIdMatch[1];
                loadNewsDetail(newsId, event);
            } else if (href.endsWith('.html') && href !== 'index.html') {
                // Permite navegación normal a las secciones policiales.html, etc.
                return true; 
            } else if (href === 'index.html') {
                return true;
            } else {
                event.preventDefault(); 
            }
        }
    });

});
