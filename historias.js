"use strict";

(function () {
  const HISTORIAS = {
    A: {
      id: "A",
      code: "Ruta A",
      slug: "ruta-a-el-bosque-de-asfalto",
      title: "El bosque de asfalto",
      defaultDraftTitle: "El bosque de asfalto: otra Caperucita",
      subtitle: "Caperucita hoy saliendo sola por la ciudad",
      description:
        "Horarios, advertencias en casa y el «lobo» actualizado en la calle: miedo al espacio público, vigilancia y acoso cotidiano.",
      badge: "Ruta A · 3 escenas",
      openingLine:
        "En esta ciudad, el bosque tiene semáforos, veredas desparejas y advertencias que empiezan antes de cruzar la puerta.",
      debateQuestions: [
        "¿Qué elementos del cuento tradicional reaparecen hoy en la ciudad cuando hablamos de horarios, ropa o «salir sola»? ¿Sobre quién recae la responsabilidad de cuidarse?",
        "¿De qué manera el miedo al espacio público funciona como una forma cotidiana de vigilancia y disciplinamiento, aun cuando no exista una prohibición escrita?"
      ],
      scenes: [
        {
          number: 1,
          title: "Prepararse para salir",
          caption: "Antes de cruzar la puerta: la campera roja, la hora y las advertencias.",
          fragment:
            "Son las siete y media de la tarde y ya cae el sol. Caperucita agarra su campera roja, las llaves y el celular para ir hasta lo de su abuela. En la entrada aparecen los avisos de siempre: «Mandame ubicación en tiempo real», «Con esa ropa no vuelvas sola», «Si ves a alguien raro, cruzá de vereda».",
          promptGuide:
            "Escribí una frase que responda Caperucita o un pensamiento suyo antes de cerrar la puerta.",
          placeholder:
            "Ej.: «Me cansa tener que pensar cada cuadra como si fuera una prueba de riesgo...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucita preparándose para salir de su casa al atardecer con su campera roja y su celular" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="a1-wall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#F8F1E4"/>
                  <stop offset="100%" stop-color="#EBDFC9"/>
                </linearGradient>
                <linearGradient id="a1-dusk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#284B63"/>
                  <stop offset="55%" stop-color="#53787D"/>
                  <stop offset="100%" stop-color="#D9A86C"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#a1-wall)"/>
              <!-- Suelo -->
              <rect x="0" y="322" width="560" height="78" fill="#D4C2A6"/>
              <line x1="0" y1="322" x2="560" y2="322" stroke="#B6A080" stroke-width="2"/>
              <!-- Ventana al atardecer urbano -->
              <rect x="44" y="54" width="156" height="176" rx="8" fill="url(#a1-dusk)" stroke="#1B4332" stroke-width="6"/>
              <g fill="#1B3A4B" opacity="0.88">
                <rect x="52" y="148" width="34" height="78"/>
                <rect x="92" y="120" width="40" height="106"/>
                <rect x="138" y="156" width="54" height="70"/>
              </g>
              <g fill="#FCE7B2" opacity="0.85">
                <rect x="102" y="134" width="8" height="10"/>
                <rect x="116" y="134" width="8" height="10"/>
                <rect x="102" y="154" width="8" height="10"/>
                <rect x="150" y="172" width="9" height="10"/>
                <rect x="168" y="172" width="9" height="10"/>
              </g>
              <line x1="122" y1="54" x2="122" y2="230" stroke="#1B4332" stroke-width="4"/>
              <line x1="44" y1="142" x2="200" y2="142" stroke="#1B4332" stroke-width="4"/>
              <!-- Puerta de salida -->
              <rect x="366" y="42" width="144" height="280" rx="6" fill="#1B4332"/>
              <rect x="382" y="60" width="112" height="104" rx="4" fill="#23533E"/>
              <rect x="382" y="182" width="112" height="118" rx="4" fill="#23533E"/>
              <circle cx="386" cy="186" r="6" fill="#E9C46A"/>
              <!-- Perchero con llaves -->
              <rect x="234" y="114" width="98" height="12" rx="4" fill="#7F5539"/>
              <circle cx="256" cy="120" r="4" fill="#FAF6F0"/>
              <circle cx="308" cy="120" r="4" fill="#FAF6F0"/>
              <!-- Llavero colgando -->
              <circle cx="308" cy="134" r="7" fill="none" stroke="#B91C1C" stroke-width="2.5"/>
              <path d="M308 141 L308 162 L316 162 M308 154 L314 154" stroke="#524B42" stroke-width="2.5" stroke-linecap="round"/>
              <!-- Espejo y figura de Caperucita contemporánea -->
              <g transform="translate(262, 168)">
                <ellipse cx="0" cy="162" rx="34" ry="8" fill="#1B4332" opacity="0.18"/>
                <!-- Pantalón y zapatillas -->
                <path d="M-15 102 L-18 152 L-4 152 L0 112 L4 152 L18 152 L15 102 Z" fill="#2B3A42"/>
                <rect x="-21" y="148" width="18" height="10" rx="4" fill="#FAF6F0" stroke="#1F1D1A" stroke-width="1.6"/>
                <rect x="3" y="148" width="18" height="10" rx="4" fill="#FAF6F0" stroke="#1F1D1A" stroke-width="1.6"/>
                <!-- Campera roja moderna -->
                <path d="M-24 38 C-26 24 26 24 24 38 L28 106 L-28 106 Z" fill="#B91C1C"/>
                <line x1="0" y1="36" x2="0" y2="106" stroke="#881313" stroke-width="2"/>
                <!-- Capucha caída -->
                <path d="M-20 32 Q0 48 20 32 Q14 18 0 18 Q-14 18 -20 32 Z" fill="#991B1B"/>
                <!-- Cabeza y pelo -->
                <circle cx="0" cy="6" r="18" fill="#F1C9A5"/>
                <path d="M-19 8 C-21 -14 20 -18 20 8 C12 -2 -10 -2 -19 8 Z" fill="#2A211C"/>
                <!-- Mano con celular iluminado -->
                <rect x="20" y="64" width="18" height="30" rx="3" fill="#1F1D1A"/>
                <rect x="22" y="68" width="14" height="22" rx="1.5" fill="#E7F3EC"/>
                <circle cx="29" cy="79" r="3.5" fill="#B91C1C"/>
              </g>
              <!-- Burbuja sutil de hora/notificación -->
              <g transform="translate(314, 70)">
                <rect x="0" y="0" width="96" height="32" rx="16" fill="#FFFDF9" stroke="#B91C1C" stroke-width="1.6"/>
                <circle cx="18" cy="16" r="4.5" fill="#B91C1C"/>
                <text x="30" y="21" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1F1D1A">19:35</text>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.78"/>
            </svg>
          `,
          choices: [
            {
              id: "a1-ropa",
              label: "Sostener su elección y salir igual con la ropa que eligió",
              hint: "Cuestionar que la seguridad dependa de esconderse.",
              draftText:
                "Antes de salir, Caperucita se plantó frente a los consejos de siempre: decidió no cambiar su ropa ni achicar sus horarios porque entendió que el problema nunca está en quién camina la ciudad."
            },
            {
              id: "a1-red",
              label: "Avisarle a una amiga y acordar un pacto de cuidado mutuo",
              hint: "Transformar la vigilancia en acompañamiento elegido.",
              draftText:
                "En lugar de obedecer desde el miedo, Caperucita eligió armar red: le mandó un mensaje a una amiga para acompañarse a la distancia, sabiendo que cuidarse entre pares no es lo mismo que sentirse vigilada."
            },
            {
              id: "a1-alerta",
              label: "Salir con las llaves entre los dedos y el recorrido calculado",
              hint: "Avanzar por la ciudad cargando una alerta permanente.",
              draftText:
                "Caperucita salió a la vereda con las llaves apretadas en la mano y el mapa de cuadras iluminadas en la cabeza, comprobando cómo el mandato del miedo se cuela incluso antes de dar el primer paso."
            }
          ]
        },
        {
          number: 2,
          title: "El trayecto urbano",
          caption: "El «lobo» actualizado: una cuadra oscura, miradas y espacio público en tensión.",
          fragment:
            "A tres cuadras de lo de la abuela se corta un farol. La calle queda casi desierta, un auto afloja la marcha al pasar y desde la esquina alguien larga un comentario que nadie pidió. El «lobo» de hoy no lleva colmillos: aparece como acoso callejero, vigilancia constante o miedo a quedar expuesta.",
          promptGuide:
            "Contá qué siente Caperucita en ese instante o qué le diría a quien la incomoda.",
          placeholder:
            "Ej.: «Acelero sin correr, con bronca de tener que medir cada paso...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Calle urbana nocturna con edificios oscuros, un farol encendido y Caperucita caminando con su campera roja" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="a2-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#162925"/>
                  <stop offset="65%" stop-color="#224236"/>
                  <stop offset="100%" stop-color="#355B4B"/>
                </linearGradient>
                <linearGradient id="a2-lamp" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stop-color="#FDF0C2" stop-opacity="0.72"/>
                  <stop offset="100%" stop-color="#FDF0C2" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#a2-sky)"/>
              <!-- Silueta de edificios como un bosque de cemento -->
              <g fill="#1B4332">
                <rect x="0" y="74" width="110" height="226"/>
                <rect x="116" y="42" width="102" height="258"/>
                <rect x="228" y="102" width="96" height="198"/>
                <rect x="334" y="58" width="112" height="242"/>
                <rect x="454" y="88" width="106" height="212"/>
              </g>
              <!-- Ventanas iluminadas -->
              <g fill="#F6E3B4" opacity="0.65">
                <rect x="24" y="104" width="16" height="22"/>
                <rect x="58" y="104" width="16" height="22"/>
                <rect x="138" y="76" width="18" height="24"/>
                <rect x="174" y="118" width="18" height="24"/>
                <rect x="360" y="92" width="18" height="24"/>
                <rect x="404" y="138" width="18" height="24"/>
                <rect x="480" y="122" width="16" height="22"/>
              </g>
              <!-- Calzada y vereda -->
              <rect x="0" y="290" width="560" height="110" fill="#2A2E2D"/>
              <polygon points="0,308 560,294 560,368 0,392" fill="#434947"/>
              <line x1="16" y1="354" x2="544" y2="334" stroke="#E2D9C9" stroke-width="3" stroke-dasharray="16 14" opacity="0.45"/>
              <!-- Farol encendido (izquierda) -->
              <rect x="138" y="130" width="7" height="178" fill="#14231D"/>
              <path d="M138 134 L172 134" stroke="#14231D" stroke-width="5" stroke-linecap="round"/>
              <circle cx="172" cy="140" r="8" fill="#FFF7D6"/>
              <polygon points="164,142 180,142 252,336 92,336" fill="url(#a2-lamp)"/>
              <!-- Farol apagado (derecha) -->
              <rect x="424" y="138" width="7" height="162" fill="#14231D"/>
              <path d="M424 142 L392 142" stroke="#14231D" stroke-width="5" stroke-linecap="round"/>
              <circle cx="392" cy="148" r="7" fill="#4A5853"/>
              <!-- Sombra alargada desde la esquina (el "lobo" simbólico) -->
              <polygon points="444,296 516,296 410,342 356,336" fill="#0F1916" opacity="0.62"/>
              <g transform="translate(466, 224)" fill="#101D18">
                <circle cx="0" cy="12" r="13"/>
                <path d="M-16 28 C-18 22 18 22 16 28 L20 74 L-20 74 Z"/>
              </g>
              <!-- Caperucita caminando bajo la luz del farol -->
              <g transform="translate(182, 228)">
                <ellipse cx="0" cy="96" rx="24" ry="6" fill="#0F1916" opacity="0.45"/>
                <path d="M-10 64 L-14 92 L-3 92 L1 68 L6 92 L16 92 L11 64 Z" fill="#1F2933"/>
                <path d="M-18 24 C-19 14 19 14 18 24 L22 68 L-22 68 Z" fill="#B91C1C"/>
                <circle cx="0" cy="6" r="13" fill="#F1C9A5"/>
                <path d="M-14 8 C-14 -10 15 -12 14 8 C7 0 -7 0 -14 8 Z" fill="#2A211C"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.45"/>
            </svg>
          `,
          choices: [
            {
              id: "a2-kiosco",
              label: "Cruzar hacia un kiosco iluminado para buscar presencia cercana",
              hint: "Apoyarse en el espacio comunitario en vez de quedar aislada.",
              draftText:
                "Al notar la sombra y el comentario desde la esquina, Caperucita cruzó hacia el kiosco iluminado de la cuadra: eligió no quedar sola en el tramo a oscuras y buscó refugio en la vida cotidiana del barrio."
            },
            {
              id: "a2-audio",
              label: "Poner en altavoz un audio de una amiga y seguir por la avenida",
              hint: "Hacer visible que no camina desprotegida ni en silencio.",
              draftText:
                "En medio de la cuadra oscura, Caperucita subió el volumen de un audio de su amiga y dobló hacia la avenida transitada, rompiendo el silencio incómodo que el acoso intenta imponer."
            },
            {
              id: "a2-limite",
              label: "Sostener la postura y marcar un límite claro con voz firme",
              hint: "Nombrar la situación para devolver la incomodidad a quien acosa.",
              draftText:
                "Sin bajar la mirada, Caperucita levantó la voz con firmeza para marcar un límite claro: dejó en evidencia que quien estaba fuera de lugar no era ella, sino quien invadía su paso."
            }
          ]
        },
        {
          number: 3,
          title: "La llegada y la reacción",
          caption: "Frente a la puerta de la abuela: transformar el susto en palabra y acción.",
          fragment:
            "Al fin llega al edificio y toca el portero. La abuela abre enseguida con el mate listo y nota que Caperucita todavía respira agitado. El peligro pasó, pero queda la pregunta abierta: ¿alcanza con encerrarse o hay que cambiar las reglas de la calle?",
          promptGuide:
            "Escribí una línea del diálogo con la abuela o la conclusión de tu historia.",
          placeholder:
            "Ej.: «Abuela, no quiero acostumbrarme a llegar a tu casa con el corazón en la boca...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucita llegando a la casa cálida e iluminada de su abuela con plantas en el balcón" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="a3-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FAF2E4"/>
                  <stop offset="100%" stop-color="#EFE2CC"/>
                </linearGradient>
                <radialGradient id="a3-lamp" cx="50%" cy="40%" r="55%">
                  <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.95"/>
                  <stop offset="100%" stop-color="#FFF9E6" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <rect width="560" height="400" fill="url(#a3-bg)"/>
              <circle cx="280" cy="148" r="175" fill="url(#a3-lamp)"/>
              <!-- Ventana nocturna tranquila -->
              <rect x="356" y="48" width="154" height="162" rx="8" fill="#1E3A34" stroke="#1B4332" stroke-width="5"/>
              <circle cx="468" cy="84" r="14" fill="#FAF6F0" opacity="0.9"/>
              <g fill="#2D6A4F">
                <rect x="364" y="144" width="38" height="62"/>
                <rect x="410" y="126" width="46" height="80"/>
                <rect x="464" y="150" width="40" height="56"/>
              </g>
              <!-- Plantas de interior -->
              <g fill="#2D6A4F">
                <path d="M72 246 Q56 196 86 176 Q104 206 90 246 Z"/>
                <path d="M88 246 Q104 186 126 194 Q122 224 102 246 Z"/>
                <path d="M82 246 Q78 182 60 198 Q62 224 76 246 Z"/>
              </g>
              <polygon points="62,244 114,244 106,292 70,292" fill="#B91C1C" opacity="0.88"/>
              <!-- Mesa y mate -->
              <rect x="136" y="274" width="288" height="18" rx="6" fill="#8C5E3C"/>
              <rect x="164" y="292" width="14" height="88" fill="#6F472B"/>
              <rect x="382" y="292" width="14" height="88" fill="#6F472B"/>
              <ellipse cx="280" cy="264" rx="14" ry="12" fill="#1B4332"/>
              <line x1="286" y1="254" x2="298" y2="236" stroke="#A6A6A6" stroke-width="3" stroke-linecap="round"/>
              <!-- Caperucita sentada (izquierda) -->
              <g transform="translate(208, 178)">
                <path d="M-24 44 C-24 28 24 28 24 44 L28 96 L-28 96 Z" fill="#B91C1C"/>
                <circle cx="0" cy="14" r="19" fill="#F1C9A5"/>
                <path d="M-20 16 C-20 -10 21 -12 20 16 C10 4 -10 4 -20 16 Z" fill="#2A211C"/>
              </g>
              <!-- Abuela sentada (derecha) -->
              <g transform="translate(348, 174)">
                <path d="M-25 48 C-25 32 25 32 25 48 L30 100 L-30 100 Z" fill="#1B4332"/>
                <circle cx="0" cy="16" r="19" fill="#EFC3A0"/>
                <circle cx="14" cy="2" r="9" fill="#D9D5CE"/>
                <path d="M-20 16 C-18 -8 20 -8 19 16 C10 4 -10 4 -20 16 Z" fill="#D9D5CE"/>
                <circle cx="-6" cy="17" r="4.5" fill="none" stroke="#524B42" stroke-width="1.6"/>
                <circle cx="6" cy="17" r="4.5" fill="none" stroke="#524B42" stroke-width="1.6"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.8"/>
            </svg>
          `,
          choices: [
            {
              id: "a3-hablar",
              label: "Contarle todo a la abuela sin naturalizar el miedo",
              hint: "Nombrar lo ocurrido para dejar de cargarlo en silencio.",
              draftText:
                "Al llegar, Caperucita eligió contar lo que pasó sin minimizarlo. Junto a su abuela pusieron en palabras algo esencial: acostumbrarse al miedo nunca debería ser el precio por caminar libre."
            },
            {
              id: "a3-reclamo",
              label: "Organizar con vecinas y amigas un reclamo por luminarias en el barrio",
              hint: "Convertir un susto individual en transformación colectiva.",
              draftText:
                "Después de tomar aire, Caperucita y su abuela escribieron al grupo del barrio para reclamar por los faroles rotos y pensar recorridos cuidados entre vecinas: el bosque de asfalto también puede cambiarse en comunidad."
            },
            {
              id: "a3-habitar",
              label: "Reafirmar su derecho a circular sin culpa ni restricciones",
              hint: "Correr el foco de la víctima hacia las reglas del espacio público.",
              draftText:
                "Frente a la ventana iluminada, Caperucita cerró la tarde con una certeza distinta: la ciudad le pertenece tanto como a cualquiera, y ninguna advertencia va a convencerla de que su lugar es el encierro."
            }
          ]
        }
      ]
    },

    B: {
      id: "B",
      code: "Ruta B",
      slug: "ruta-b-caperucito",
      title: "Caperucito",
      defaultDraftTitle: "Caperucito y el mandato de no temer",
      subtitle: "Inversión de género y mandatos de masculinidad",
      description:
        "El protagonista es un adolescente varón: qué permisos recibe en casa y qué mandatos pesan cuando aparece el miedo en el camino.",
      badge: "Ruta B · 3 escenas",
      openingLine:
        "Al invertir el género del protagonista, cambian las advertencias en la puerta pero aparecen otros mandatos silenciosos en el medio del bosque.",
      debateQuestions: [
        "Al cambiar el género del personaje, ¿qué controles desaparecen antes de salir de casa y qué nuevas exigencias de masculinidad aparecen frente al peligro?",
        "¿Por qué nuestra cultura suele leer el miedo como prudencia en las mujeres y como debilidad en los varones? ¿Cómo limitan ambos mandatos la libertad?"
      ],
      scenes: [
        {
          number: 1,
          title: "Lo que se dice (y calla) en casa",
          caption: "Buzo rojo, mochila al hombro y una despedida sin interrogatorios.",
          fragment:
            "Caperucito se calza el buzo rojo con capucha y guarda la vianda para la abuela en la mochila. Nadie le revisa la ropa ni le pregunta por qué vereda va a volver. Solo escucha un «andá tranquilo, ya sos grande para arreglarte solo» antes de cruzar el patio.",
          promptGuide:
            "Escribí qué piensa Caperucito sobre ese permiso automático o sobre tener que arreglárselas solo.",
          placeholder:
            "Ej.: «A mí nadie me pregunta a qué hora vuelvo, pero tampoco nadie me pregunta si tengo ganas de ir solo...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucito con buzo rojo y mochila saliendo de su casa hacia un sendero verde sin carteles de prohibición" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="b1-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#F6F0E4"/>
                  <stop offset="65%" stop-color="#E4EFE8"/>
                  <stop offset="100%" stop-color="#C8DEC9"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#b1-sky)"/>
              <circle cx="446" cy="86" r="42" fill="#FFF9E6"/>
              <!-- Casa a la izquierda -->
              <rect x="24" y="114" width="166" height="218" fill="#EFE4D2" stroke="#CBBBA0" stroke-width="2"/>
              <polygon points="10,122 108,54 206,122" fill="#1B4332"/>
              <rect x="114" y="190" width="56" height="142" rx="4" fill="#7F5539"/>
              <rect x="44" y="164" width="48" height="48" rx="4" fill="#DCEAE2" stroke="#1B4332" stroke-width="3"/>
              <!-- Árboles abiertos a la derecha -->
              <g fill="#2D6A4F">
                <circle cx="394" cy="196" r="56"/>
                <rect x="388" y="236" width="12" height="84"/>
                <circle cx="492" cy="176" r="64"/>
                <rect x="486" y="226" width="14" height="94"/>
              </g>
              <!-- Suelo y sendero amplio -->
              <rect x="0" y="310" width="560" height="90" fill="#234E3B"/>
              <polygon points="146,332 232,332 520,400 264,400" fill="#E3D2B4"/>
              <!-- Caperucito con buzo rojo y mochila -->
              <g transform="translate(274, 184)">
                <ellipse cx="0" cy="158" rx="28" ry="7" fill="#1B4332" opacity="0.25"/>
                <!-- Mochila -->
                <rect x="-32" y="42" width="24" height="46" rx="8" fill="#1B4332"/>
                <!-- Piernas -->
                <path d="M-13 96 L-17 148 L-4 148 L0 106 L5 148 L18 148 L13 96 Z" fill="#2E3F4B"/>
                <rect x="-20" y="144" width="18" height="10" rx="4" fill="#FAF6F0" stroke="#1F1D1A" stroke-width="1.6"/>
                <rect x="4" y="144" width="18" height="10" rx="4" fill="#FAF6F0" stroke="#1F1D1A" stroke-width="1.6"/>
                <!-- Buzo rojo -->
                <path d="M-22 38 C-24 24 24 24 22 38 L24 100 L-24 100 Z" fill="#B91C1C"/>
                <rect x="-12" y="72" width="24" height="16" rx="4" fill="#991B1B"/>
                <line x1="-5" y1="36" x2="-5" y2="54" stroke="#FAF6F0" stroke-width="2" stroke-linecap="round"/>
                <line x1="5" y1="36" x2="5" y2="54" stroke="#FAF6F0" stroke-width="2" stroke-linecap="round"/>
                <!-- Cabeza -->
                <circle cx="0" cy="10" r="18" fill="#F1C9A5"/>
                <path d="M-19 8 C-19 -14 21 -14 19 6 C8 -4 -8 -4 -19 8 Z" fill="#2A211C"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.78"/>
            </svg>
          `,
          choices: [
            {
              id: "b1-contraste",
              label: "Notar la desigualdad: a él casi no le ponen límites para salir",
              hint: "Registrar un privilegio que suele pasar inadvertido.",
              draftText:
                "Mientras cerraba la reja, Caperucito advirtió un contraste que rara vez se discutía en su casa: a él nadie le exigía avisar cada cuadra ni justificarse por salir al atardecer."
            },
            {
              id: "b1-confiado",
              label: "Salir convencido de que la calle y el bosque son suyos",
              hint: "Caminar sin pensar en el peligro hasta encontrarse con el límite.",
              draftText:
                "Acostumbrado a moverse sin advertencias, Caperucito emprendió la caminata confiado, dando por descontado que nada en el camino podía intimidarlo."
            },
            {
              id: "b1-peso",
              label: "Sentir la presión silenciosa de tener que demostrar autosuficiencia",
              hint: "Percibir que el «arreglate solo» también es una exigencia.",
              draftText:
                "Aunque disfrutaba la libertad de salir sin controles, a Caperucito le quedó dando vueltas la frase de despedida: detrás del «ya sos grande» también se escondía la orden de no pedir ayuda."
            }
          ]
        },
        {
          number: 2,
          title: "El encuentro y la prueba de valentía",
          caption: "Frente al lobo: cuando el mandato exige no mostrar miedo.",
          fragment:
            "En una curva cerrada del sendero aparece el lobo. Lo mira de arriba abajo con una sonrisa provocadora: «¿Qué pasa, campeón? ¿Te asusta el bosque?». A Caperucito se le acelera el pulso, pero enseguida aparece el mandato de masculinidad: hacerse el duro, no retroceder y jamás admitir que tiene miedo.",
          promptGuide:
            "Escribí qué le responde Caperucito al lobo o qué batalla interna atraviesa en ese momento.",
          placeholder:
            "Ej.: «No tengo ganas de probarle nada a nadie, solo quiero salir de acá entero...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucito con buzo rojo frente a la silueta del lobo en un sendero oscuro del bosque" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="b2-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#DCE7DF"/>
                  <stop offset="100%" stop-color="#A6C1B0"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#b2-sky)"/>
              <!-- Troncos densos -->
              <g fill="#2D6A4F">
                <rect x="44" y="0" width="24" height="310"/>
                <rect x="132" y="0" width="18" height="290"/>
                <rect x="384" y="0" width="22" height="300"/>
                <rect x="474" y="0" width="32" height="320"/>
              </g>
              <g fill="#1B4332">
                <path d="M0 0 L52 0 L42 400 L0 400 Z"/>
                <path d="M512 0 L560 0 L560 400 L522 400 Z"/>
                <rect x="0" y="268" width="560" height="132"/>
              </g>
              <!-- Sendero -->
              <polygon points="210,268 350,268 460,400 100,400" fill="#D5BE98"/>
              <!-- Silueta estilizada del lobo (derecha) -->
              <g transform="translate(382, 206)">
                <ellipse cx="0" cy="112" rx="46" ry="10" fill="#132A20" opacity="0.5"/>
                <path d="M-38 106 L-30 56 C-26 30 10 24 30 44 L44 106 Z" fill="#1F2421"/>
                <!-- Cabeza de lobo con orejas puntiagudas -->
                <polygon points="-24,38 -30,4 -4,24" fill="#1F2421"/>
                <polygon points="4,24 22,2 24,38" fill="#1F2421"/>
                <path d="M-28 36 C-28 16 24 16 24 38 L-4 58 L-34 52 Z" fill="#2A302C"/>
                <!-- Ojos brillantes -->
                <circle cx="-10" cy="34" r="3.4" fill="#FBBF24"/>
                <circle cx="6" cy="34" r="3.4" fill="#FBBF24"/>
              </g>
              <!-- Caperucito (izquierda) -->
              <g transform="translate(178, 214)">
                <ellipse cx="0" cy="110" rx="26" ry="7" fill="#132A20" opacity="0.4"/>
                <path d="M-11 66 L-14 106 L-3 106 L0 74 L4 106 L15 106 L11 66 Z" fill="#2E3F4B"/>
                <path d="M-20 26 C-21 14 21 14 20 26 L22 72 L-22 72 Z" fill="#B91C1C"/>
                <circle cx="0" cy="4" r="15" fill="#F1C9A5"/>
                <path d="M-16 4 C-16 -14 17 -14 16 3 C7 -5 -7 -5 -16 4 Z" fill="#2A211C"/>
              </g>
              <!-- Líneas de tensión entre ambos -->
              <line x1="234" y1="248" x2="314" y2="248" stroke="#B91C1C" stroke-width="2.2" stroke-dasharray="5 7" opacity="0.75"/>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.7"/>
            </svg>
          `,
          choices: [
            {
              id: "b2-valiente",
              label: "Hacerse el valiente y enfrentar al lobo para no parecer débil",
              hint: "Ceder al orgullo masculino incluso asumiendo un riesgo innecesario.",
              draftText:
                "Frente a la provocación del lobo, Caperucito sintió el peso de demostrar coraje: apretó los puños y sostuvo el desafío para no mostrar miedo, aun sabiendo que ese papel lo ponía en peligro."
            },
            {
              id: "b2-reconocer",
              label: "Aceptar que tiene miedo y priorizar ponerse a salvo sin vergüenza",
              hint: "Desactivar el mandato de dureza y elegir el cuidado propio.",
              draftText:
                "En lugar de entrar en la trampa de la provocación, Caperucito asumió que sentir miedo era una señal inteligente: decidió no demostrarle nada al lobo y tomó el atajo seguro hacia la casa."
            },
            {
              id: "b2-palabra",
              label: "Desarmar la provocación con calma y esquivar la pelea",
              hint: "Responder con astucia en lugar de fuerza física.",
              draftText:
                "Caperucito respiró hondo y descolocó al lobo con una respuesta serena: se negó a medir fuerzas en un juego armado por otro y aprovechó la sorpresa para alejarse."
            }
          ]
        },
        {
          number: 3,
          title: "Resolución en casa de la abuela",
          caption: "Detrás de la puerta segura: hablar del miedo sin disfraz de héroe.",
          fragment:
            "Ya dentro de la cabaña, el lobo queda afuera y la abuela le acerca una taza caliente. Ella nota las manos frías de Caperucito y le pregunta con suavidad cómo le fue en el camino. Por primera vez en la tarde, no tiene que actuar de invencible.",
          promptGuide:
            "Escribí cómo resuelve Caperucito la charla con su abuela o qué aprende de esta experiencia.",
          placeholder:
            "Ej.: «Tuve miedo, abuela, y me costó más admitirlo que cruzar el bosque...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucito y su abuela conversando tranquilos en la cabaña cálida mientras el bosque descansa detrás de la ventana" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="b3-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#F9F1E2"/>
                  <stop offset="100%" stop-color="#EADBC2"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#b3-bg)"/>
              <!-- Ventana de cabaña mirando al bosque -->
              <rect x="196" y="42" width="168" height="128" rx="8" fill="#D8E8DE" stroke="#7F5539" stroke-width="6"/>
              <polygon points="212,164 240,94 268,164" fill="#2D6A4F"/>
              <polygon points="282,164 314,84 346,164" fill="#1B4332"/>
              <line x1="280" y1="42" x2="280" y2="170" stroke="#7F5539" stroke-width="4"/>
              <line x1="196" y1="106" x2="364" y2="106" stroke="#7F5539" stroke-width="4"/>
              <!-- Mesa de madera -->
              <rect x="114" y="274" width="332" height="20" rx="6" fill="#8C5E3C"/>
              <rect x="148" y="294" width="16" height="86" fill="#6F472B"/>
              <rect x="396" y="294" width="16" height="86" fill="#6F472B"/>
              <!-- Dos tazas humeantes -->
              <rect x="234" y="250" width="22" height="24" rx="4" fill="#FAF6F0" stroke="#B91C1C" stroke-width="2"/>
              <rect x="304" y="250" width="22" height="24" rx="4" fill="#FAF6F0" stroke="#1B4332" stroke-width="2"/>
              <path d="M244 242 Q240 232 246 224" fill="none" stroke="#9C8E7C" stroke-width="2" stroke-linecap="round"/>
              <path d="M314 242 Q310 232 316 224" fill="none" stroke="#9C8E7C" stroke-width="2" stroke-linecap="round"/>
              <!-- Caperucito (izquierda) -->
              <g transform="translate(186, 178)">
                <path d="M-24 44 C-24 28 24 28 24 44 L28 96 L-28 96 Z" fill="#B91C1C"/>
                <circle cx="0" cy="14" r="19" fill="#F1C9A5"/>
                <path d="M-19 12 C-19 -12 20 -12 19 10 C8 0 -8 0 -19 12 Z" fill="#2A211C"/>
              </g>
              <!-- Abuela (derecha) -->
              <g transform="translate(372, 176)">
                <path d="M-25 46 C-25 30 25 30 25 46 L30 98 L-30 98 Z" fill="#1B4332"/>
                <circle cx="0" cy="14" r="19" fill="#EFC3A0"/>
                <circle cx="15" cy="2" r="9" fill="#D9D5CE"/>
                <path d="M-19 14 C-18 -8 20 -8 19 14 C10 2 -10 2 -19 14 Z" fill="#D9D5CE"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.8"/>
            </svg>
          `,
          choices: [
            {
              id: "b3-honesto",
              label: "Contar con sinceridad que tuvo miedo y agradecer el refugio",
              hint: "Habilitar la vulnerabilidad como parte legítima del cuidado.",
              draftText:
                "Con la taza entre las manos, Caperucito se animó a decir en voz alta que había tenido miedo. Descubrió que hablar de lo que siente no le quita valentía, sino que lo libera de actuar un papel."
            },
            {
              id: "b3-acompanar",
              label: "Acordar con la abuela volver acompañado antes de que oscurezca",
              hint: "Reemplazar el «arreglate solo» por el cuidado compartido.",
              draftText:
                "Entre los dos organizaron la vuelta sin apuros ni alardes: Caperucito entendió que pedir compañía no es una derrota, sino una forma más honesta de cuidarse."
            },
            {
              id: "b3-pregunta",
              label: "Cuestionar por qué a unos se los encierra y a otros se les prohíbe temer",
              hint: "Conectar los dos lados de los mandatos de género.",
              draftText:
                "En la sobremesa con la abuela, Caperucito armó una conclusión inesperada: mientras a las chicas se les enseña a temerle a todo, a los varones se les exige no temerle a nada, y ambos mandatos achican la libertad."
            }
          ]
        }
      ]
    },

    C: {
      id: "C",
      code: "Ruta C",
      slug: "ruta-c-sin-cazador",
      title: "Sin cazador",
      defaultDraftTitle: "Caperucita sin cazador",
      subtitle: "Final alternativo del cuento de los hermanos Grimm",
      description:
        "En la cabaña de la abuela no hay rescate externo: Caperucita y su abuela resuelven el peligro con astucia, cooperación y voz propia.",
      badge: "Ruta C · 3 escenas",
      openingLine:
        "En el umbral de la cabaña, esta versión retira la figura del cazador para abrir paso a la astucia, la palabra y la cooperación.",
      debateQuestions: [
        "¿Qué cambia en el sentido literario y filosófico del cuento cuando desaparece el cazador como figura externa de rescate y tutela?",
        "¿Qué noción de poder aparece cuando Caperucita y la abuela resuelven el peligro mediante la cooperación y el ingenio en lugar de la fuerza?"
      ],
      scenes: [
        {
          number: 1,
          title: "La llegada a la cabaña",
          caption: "La puerta entornada y una salida clásica que ya no está disponible.",
          fragment:
            "Caperucita llega a la cabaña entre los pinos, pero algo desentona: la puerta está apenas abierta, hay barro en el piso y desde adentro responde una voz demasiado ronca. En la versión tradicional, alguien esperaría que aparezca un cazador para salvarlas. En esta reescritura, esa opción quedó cerrada.",
          promptGuide:
            "Escribí qué detalle delata al lobo o qué piensa Caperucita al ver que nadie vendrá a rescatarlas.",
          placeholder:
            "Ej.: «Esa no es la voz de mi abuela, y no pienso quedarme de brazos cruzados...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucita llegando a la cabaña de la abuela en el bosque con la puerta entornada y sin ningún cazador cerca" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="c1-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#F4ECE0"/>
                  <stop offset="100%" stop-color="#CFE0D5"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#c1-sky)"/>
              <!-- Pinos de fondo -->
              <g fill="#2D6A4F">
                <polygon points="34,300 76,118 118,300"/>
                <polygon points="94,300 132,148 170,300"/>
                <polygon points="402,300 448,112 494,300"/>
                <polygon points="468,300 510,144 552,300"/>
              </g>
              <!-- Suelo -->
              <rect x="0" y="294" width="560" height="106" fill="#1B4332"/>
              <polygon points="210,294 316,294 374,400 136,400" fill="#DAC39D"/>
              <!-- Cabaña de la abuela -->
              <rect x="196" y="156" width="214" height="148" rx="4" fill="#FAF1E1" stroke="#8C6D46" stroke-width="3"/>
              <polygon points="174,164 303,78 432,164" fill="#881313"/>
              <!-- Puerta entornada con rendija oscura -->
              <rect x="234" y="206" width="54" height="98" fill="#1F2421"/>
              <polygon points="234,206 276,214 276,298 234,304" fill="#7F5539"/>
              <!-- Ventana con silueta sospechosa -->
              <rect x="318" y="198" width="64" height="54" rx="4" fill="#FCE7B2" stroke="#7F5539" stroke-width="4"/>
              <path d="M332 250 L338 220 L348 232 L358 218 L366 250 Z" fill="#2A2E2C" opacity="0.72"/>
              <!-- Caperucita observando atenta -->
              <g transform="translate(154, 246)">
                <ellipse cx="0" cy="96" rx="22" ry="6" fill="#132A20" opacity="0.4"/>
                <rect x="-8" y="76" width="6" height="18" rx="2" fill="#2A2420"/>
                <rect x="3" y="76" width="6" height="18" rx="2" fill="#2A2420"/>
                <path d="M0 18 C-16 24 -22 52 -22 78 Q0 86 22 78 C22 52 16 24 0 18 Z" fill="#B91C1C"/>
                <path d="M-11 16 C-12 0 12 0 11 16 C10 23 6 26 0 26 C-6 26 -10 23 -11 16 Z" fill="#B91C1C"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.75"/>
            </svg>
          `,
          choices: [
            {
              id: "c1-cazador",
              label: "Esperar a que venga el cazador",
              hint: "Bloqueada: en esta reescritura no hay rescate externo.",
              locked: true,
              draftText: ""
            },
            {
              id: "c1-ventana",
              label: "Rodear la cabaña en silencio y mirar por la ventana trasera",
              hint: "Reunir información antes de dar un paso en falso.",
              draftText:
                "Al descubrir que ningún cazador aparecería para resolver el conflicto, Caperucita rodeó la cabaña en silencio y espió por la ventana trasera hasta confirmar dónde estaba escondida su abuela."
            },
            {
              id: "c1-sena",
              label: "Hablar con calma desde la puerta para hacerle una seña a la abuela",
              hint: "Ganar tiempo y desorientar al lobo con serenidad.",
              draftText:
                "Sin esperar rescates externos, Caperucita mantuvo la calma en el umbral: le siguió el diálogo al lobo lo justo para ganar segundos y avisarle a su abuela que estaba lista para actuar."
            }
          ]
        },
        {
          number: 2,
          title: "Estrategia de astucia y cooperación",
          caption: "Dos cabezas y lo que hay en la cabaña: el plan se arma en equipo.",
          fragment:
            "La abuela se había ocultado a tiempo detrás de la alacena y se reúne con Caperucita en la cocina. Ninguna de las dos espera armas ni héroes: miran los objetos cotidianos de la casa y deciden qué plan poner en marcha juntas para sacar al lobo de juego.",
          promptGuide:
            "Sumá un detalle concreto del plan o una línea de complicidad entre Caperucita y la abuela.",
          placeholder:
            "Ej.: «Vos distraelo desde la puerta que yo preparo la señal desde la cocina...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucita y la abuela planeando una estrategia cooperativa en la cocina con una pava, una soga y utensilios" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="c2-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FAF3E6"/>
                  <stop offset="100%" stop-color="#EADCC5"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#c2-bg)"/>
              <!-- Estante de cocina con objetos del plan -->
              <rect x="64" y="72" width="432" height="14" rx="4" fill="#8C5E3C"/>
              <!-- Frasco de pimienta -->
              <rect x="116" y="34" width="28" height="38" rx="6" fill="#B91C1C"/>
              <rect x="120" y="26" width="20" height="10" rx="3" fill="#524B42"/>
              <!-- Pava / olla -->
              <ellipse cx="278" cy="54" rx="26" ry="18" fill="#1B4332"/>
              <path d="M256 44 Q278 20 300 44" fill="none" stroke="#1B4332" stroke-width="4"/>
              <!-- Rollo de soga -->
              <circle cx="424" cy="52" r="19" fill="none" stroke="#B5834B" stroke-width="8"/>
              <circle cx="424" cy="52" r="9" fill="none" stroke="#8C5E3C" stroke-width="4"/>
              <!-- Mesa de estrategia -->
              <rect x="98" y="276" width="364" height="20" rx="6" fill="#8C5E3C"/>
              <rect x="134" y="296" width="16" height="84" fill="#6F472B"/>
              <rect x="410" y="296" width="16" height="84" fill="#6F472B"/>
              <!-- Plano dibujado sobre la mesa -->
              <polygon points="224,276 336,276 350,256 238,256" fill="#FFFDF9" stroke="#C7B8A0" stroke-width="2"/>
              <path d="M248 268 Q284 258 326 268" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="4 4"/>
              <!-- Caperucita (izquierda, inclinada hacia la abuela) -->
              <g transform="translate(194, 174)">
                <path d="M-24 46 C-24 28 24 28 24 46 L28 102 L-28 102 Z" fill="#B91C1C"/>
                <circle cx="4" cy="14" r="18" fill="#F1C9A5"/>
                <path d="M-16 14 C-16 -10 24 -10 22 14 C12 2 -6 2 -16 14 Z" fill="#2A211C"/>
              </g>
              <!-- Abuela (derecha, cómplice) -->
              <g transform="translate(362, 174)">
                <path d="M-24 46 C-24 28 24 28 24 46 L28 102 L-28 102 Z" fill="#1B4332"/>
                <circle cx="-4" cy="14" r="18" fill="#EFC3A0"/>
                <circle cx="12" cy="2" r="9" fill="#D9D5CE"/>
                <path d="M-22 14 C-20 -8 18 -8 16 14 C6 2 -12 2 -22 14 Z" fill="#D9D5CE"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.8"/>
            </svg>
          `,
          choices: [
            {
              id: "c2-pimienta",
              label: "El plan de la sopa con pimienta y el mantel resbaladizo",
              hint: "Tentar al lobo con un plato trampa para hacerlo salir corriendo.",
              draftText:
                "En perfecta sincronía, Caperucita y la abuela prepararon una sopa cargada de pimienta y dejaron el mantel listo como trampa: al primer bocado, el lobo salió estornudando sin mirar atrás."
            },
            {
              id: "c2-soga",
              label: "El plan de la soga de lana y la puerta del depósito trabada",
              hint: "Coordinar una maniobra entre las dos para inmovilizar la amenaza.",
              draftText:
                "Trabajando en equipo, atrajeron al lobo hacia el depósito de leña usando la soga de lana y trabaron la puerta desde afuera con una viga, neutralizando el peligro con puro ingenio."
            },
            {
              id: "c2-ruido",
              label: "El plan de las ollas y las sombras en la ventana",
              hint: "Hacerle creer al lobo que toda la comunidad rodea la cabaña.",
              draftText:
                "Con ollas, faroles y sombras proyectadas contra las cortinas, Caperucita y la abuela simularon la llegada de todo el vecindario hasta que el lobo huyó convencido de que había perdido la ventaja."
            }
          ]
        },
        {
          number: 3,
          title: "Desenlace sin rescate externo",
          caption: "Amanecer despejado: el final del cuento ahora les pertenece.",
          fragment:
            "El plan funciona y la cabaña vuelve a estar en calma. Nadie tuvo que derribar la puerta ni empuñar un arma para salvarlas: la salida nació de la lucidez y el trabajo compartido. Elegí el tono del cierre y escribí tu propio desenlace.",
          promptGuide:
            "Escribí tu propio final (2 o 3 oraciones) sin rescate externo ni cazador.",
          placeholder:
            "Ej.: «Desde ese día, Caperucita y su abuela cambiaron los carteles del sendero...»",
          svg: `
            <svg class="scene-svg" viewBox="0 0 560 400" role="img" aria-label="Caperucita y la abuela de pie juntas frente a la cabaña al amanecer mientras el bosque se ilumina en calma" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="c3-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FCEFD7"/>
                  <stop offset="60%" stop-color="#E9F2EC"/>
                  <stop offset="100%" stop-color="#C8DFD0"/>
                </linearGradient>
              </defs>
              <rect width="560" height="400" fill="url(#c3-sky)"/>
              <circle cx="280" cy="126" r="56" fill="#FFF8DC"/>
              <!-- Colinas y pinos -->
              <path d="M0 278 Q140 236 280 264 T560 256 L560 400 L0 400 Z" fill="#2D6A4F"/>
              <g fill="#1B4332">
                <polygon points="32,292 68,158 104,292"/>
                <polygon points="88,296 122,184 156,296"/>
                <polygon points="418,294 456,154 494,294"/>
                <polygon points="476,298 512,186 548,298"/>
                <rect x="0" y="294" width="560" height="106"/>
              </g>
              <!-- Sendero abierto hacia el bosque -->
              <polygon points="248,294 312,294 396,400 164,400" fill="#E6D4B7"/>
              <!-- Caperucita y abuela juntas en el centro -->
              <g transform="translate(248, 226)">
                <ellipse cx="0" cy="108" rx="22" ry="6" fill="#132A20" opacity="0.35"/>
                <rect x="-7" y="88" width="5.5" height="18" rx="2" fill="#2A2420"/>
                <rect x="2.5" y="88" width="5.5" height="18" rx="2" fill="#2A2420"/>
                <path d="M0 20 C-16 26 -22 56 -22 86 Q0 94 22 86 C22 56 16 26 0 20 Z" fill="#B91C1C"/>
                <circle cx="0" cy="8" r="13" fill="#F1C9A5"/>
                <path d="M-14 8 C-14 -8 15 -8 14 8 C6 0 -6 0 -14 8 Z" fill="#2A211C"/>
              </g>
              <g transform="translate(310, 218)">
                <ellipse cx="0" cy="116" rx="24" ry="6" fill="#132A20" opacity="0.35"/>
                <rect x="-8" y="96" width="6" height="18" rx="2" fill="#2A2420"/>
                <rect x="3" y="96" width="6" height="18" rx="2" fill="#2A2420"/>
                <path d="M0 24 C-18 30 -24 62 -24 94 Q0 102 24 94 C24 62 18 30 0 24 Z" fill="#1B4332"/>
                <circle cx="0" cy="10" r="14" fill="#EFC3A0"/>
                <circle cx="12" cy="1" r="7" fill="#D9D5CE"/>
                <path d="M-14 10 C-14 -6 15 -6 14 10 C6 2 -6 2 -14 10 Z" fill="#D9D5CE"/>
              </g>
              <!-- Flores -->
              <g fill="#FAF6F0">
                <circle cx="118" cy="348" r="3.5"/>
                <circle cx="144" cy="364" r="3"/>
                <circle cx="424" cy="350" r="3.5"/>
                <circle cx="456" cy="368" r="3"/>
              </g>
              <rect x="10" y="10" width="540" height="380" rx="12" fill="none" stroke="#FAF6F0" stroke-width="2" opacity="0.78"/>
            </svg>
          `,
          choices: [
            {
              id: "c3-humor",
              label: "Cerrar con humor: merendar tranquilas y cambiar los carteles del bosque",
              hint: "Desactivar el tono de amenaza con ironía y disfrute.",
              draftText:
                "Cuando el silencio volvió al sendero, Caperucita y su abuela prepararon la merienda entre risas y colgaron un cartel nuevo en la entrada: «Prohibido subestimar a quienes viven acá»."
            },
            {
              id: "c3-moraleja",
              label: "Cerrar con una nueva moraleja escrita por las dos",
              hint: "Reemplazar la advertencia clásica por una idea de autonomía.",
              draftText:
                "Antes de despedirse, anotaron en el cuaderno de la abuela otra moraleja posible: nadie necesita esperar un rescate ajeno cuando aprende a pensar, cooperar y confiar en su propia voz."
            },
            {
              id: "c3-caminar",
              label: "Cerrar saliendo juntas a recorrer los caminos antes prohibidos",
              hint: "Abrir el bosque como territorio habitable y compartido.",
              draftText:
                "Con la mañana despejada, salieron juntas a caminar por los senderos que el cuento tradicional había marcado como prohibidos, demostrando que el bosque también les pertenece."
            }
          ]
        }
      ]
    }
  };

  const MODO_DOCENTE = {
    generalObjective:
      "Propuesta interdisciplinaria para escuela secundaria (Lengua y Literatura + Filosofía). Parte de la pregunta disparadora sobre el cuento tradicional para trabajar lectura crítica, desnaturalización de mandatos de género y reescritura hipertextual como práctica de autonomía.",
    screens: {
      cover: {
        label: "Pantalla actual · Portada",
        focus:
          "Introduce el conflicto central mediante una pregunta filosófica disparadora («¿Por qué el bosque es peligroso solo para Caperucita?»), desplazando el foco desde el «peligro natural» hacia las normas culturales que regulan quién puede habitar el espacio."
      },
      prologue: {
        label: "Pantalla actual · Prólogo (El camino del mandato)",
        focus:
          "Pone en acto el dispositivo disciplinario del cuento de los hermanos Grimm: las dos alertas que frenan el desvío hacen visible cómo la vigilancia externa («¿qué van a decir?») y el premio a la obediencia moldean conductas antes de que aparezca cualquier castigo."
      },
      routes: {
        label: "Pantalla actual · Selector de Rutas",
        focus:
          "Ofrece tres operaciones de reescritura (transposición contemporánea, inversión de género y ruptura del desenlace clásico) para que el estudiantado intervenga el relato desde preguntas filosóficas concretas."
      },
      routeA: {
        label: "Pantalla actual · Ruta A (El bosque de asfalto)",
        focus:
          "Actualiza el bosque como espacio urbano regulado por el miedo. Permite analizar cómo la vigilancia internalizada (Foucault) y la educación diferenciada en el temor (Beauvoir) restringen la circulación cotidiana de mujeres y jóvenes."
      },
      routeB: {
        label: "Pantalla actual · Ruta B (Caperucito)",
        focus:
          "Mediante la inversión de género, visibiliza que los mandatos son relacionales: menos control sobre el cuerpo y el horario, pero fuerte presión hacia una masculinidad que prohíbe mostrar miedo o pedir ayuda."
      },
      routeC: {
        label: "Pantalla actual · Ruta C (Sin cazador)",
        focus:
          "Bloquear la opción del cazador con un candado interrumpe el esquema clásico de pasividad femenina y tutelaje masculino, abriendo la producción de un desenlace basado en la agencia, la astucia y la cooperación."
      },
      summary: {
        label: "Pantalla actual · Tu borrador de reescritura",
        focus:
          "Consolida la producción escrita como borrador editable para la revisión entre pares y el debate áulico: transforma la crítica filosófica en toma de posición autoral."
      }
    },
    frameworks: [
      {
        author: "Michel Foucault",
        work: "Vigilar y castigar (1975)",
        points: [
          "El bosque y la ciudad como espacios disciplinarios que trazan «caminos rectos» y señalan qué cuerpos pueden circular sin sospecha.",
          "Vigilancia internalizada (efecto panóptico): las alertas del prólogo y las advertencias cotidianas hacen que el propio sujeto se autocontrole por miedo a la mirada ajena.",
          "En el cierre de los hermanos Grimm, la obediencia evita el castigo: la moraleja produce cuerpos dóciles que no cuestionan el límite impuesto."
        ]
      },
      {
        author: "Simone de Beauvoir",
        work: "El segundo sexo (1949)",
        points: [
          "Construcción cultural del género («no se nace mujer, se llega a serlo»): los relatos infantiles participan en la socialización que asigna pasividad, cautela o audacia según el género.",
          "Asimetría del miedo: mientras la Ruta A expone la restricción del espacio público para las mujeres, la Ruta B muestra su contracara en los mandatos de dureza masculina.",
          "Ruptura del tutelaje masculino: en la Ruta C («Sin cazador»), Caperucita y su abuela dejan el lugar de «alteridad» tutelada y se constituyen en sujetos activos de su propia historia."
        ]
      }
    ]
  };

  window.HISTORIAS = HISTORIAS;
  window.MODO_DOCENTE = MODO_DOCENTE;
})();
