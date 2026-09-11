/* ==========================================================================
   SITE_DATA
   ----------------------------------------------------------------------
   Única fuente de verdad del contenido. Estructura:

   [
     {
       id: "slug-tema",           // único, se usa para anclas
       titulo: "Nombre del tema",
       descripcion: "opcional",
       subtemas: [
         {
           id: "slug-subtema",    // único dentro del tema
           titulo: "Nombre del subtema",

           // Formato simple (compatibilidad):
           parrafos: ["texto...", "texto..."],

           // Formato completo:
           bloques: [
             { tipo: "texto", texto: "..." },
             { tipo: "codigo", lenguaje: "python", codigo: "..." },
             { tipo: "formula", formula: "E = mc^2" },
             { tipo: "imagen", src: "url", alt: "...", pie: "opcional" },
             { tipo: "video", youtubeId: "XXXXXXXXXXX" },
             { tipo: "destacado", variante: "importante|definicion|ejemplo|atencion", titulo: "opcional", texto: "..." },
             { tipo: "tabla", encabezados: ["A","B"], filas: [["1","2"]] },
           ]
         }
       ]
     }
   ]
   ========================================================================== */

const SITE_DATA = [
  {
    id: "bienvenida",
    titulo: "Bienvenida",
    descripcion: "Tu punto de partida en el curso de guitarra para principiantes.",
    subtemas: [
      {
        id: "hola",
        titulo: "Bienvenido/a a tu curso de guitarra 🎸",
        parrafos: [
          "¡Bienvenido/a a tu curso de guitarra para principiantes! Este es tu archivo de estudio personal, donde vas a encontrar toda la teoría, ejercicios y videos organizados a medida que avanzás.",
          "No hace falta ningún conocimiento previo: vamos a ir paso a paso, desde conocer el instrumento hasta tocar tus primeras canciones. Usá el menú lateral para navegar entre los módulos y temas."
        ]
      }
    ]
  },
  {
    id: "modulo-1-fundamentos-y-preparacion",
    titulo: "Módulo 1: Fundamentos y Preparación",
    descripcion: "Conociendo el terreno.",
    subtemas: [
      {
        id: "conocimiento-del-instrumento",
        titulo: "Conocimiento del instrumento",
        bloques: [
          {
            tipo: "texto",
            texto: "Antes de intentar tocar tu primera canción o hacer sonar un acorde, es fundamental que te familiarices con tu nueva compañera: la guitarra. No necesitas saber de música todavía; solo necesitas entender cómo funciona la herramienta que tienes en las manos."
          },
          {
            tipo: "texto",
            texto: "Para hacerlo muy sencillo, imagina que la guitarra se divide igual que el cuerpo humano en tres partes principales:<br><br><strong>La Cabeza (o Clavijero):</strong> Es la parte superior. Aquí se enrollan las cuerdas y se encuentran las \"clavijas\", que son esas pequeñas perillas que giraremos más adelante para afinar el instrumento.<br><br><strong>El Cuello (o Mástil):</strong> Es la parte larga y delgada por donde paseará tu mano. Si te fijas bien, está dividido por unas barritas de metal llamadas trastes. Piensa en los trastes como si fueran los escalones de una escalera: cada vez que pisas la cuerda en un \"escalón\" diferente, el sonido cambia.<br><br><strong>El Cuerpo:</strong> Es la parte más grande. En una guitarra acústica, es una caja hueca de madera que sirve para atrapar el sonido de las cuerdas y hacerlo sonar fuerte (como un altavoz natural). En una guitarra eléctrica, el cuerpo es sólido y usa pastillas magnéticas (que funcionan como pequeños micrófonos) para enviar el sonido a un amplificador."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "La regla de oro: tu postura",
            texto: "Conocer las partes es importante, pero el secreto para avanzar rápido y no abandonar en el intento es la <strong>ergonomía</strong>. Sostener la guitarra correctamente desde el primer minuto evita que te duelan la espalda, los hombros y las muñecas. La regla de oro es la relajación: la guitarra debe acomodarse de forma natural a tu cuerpo cuando te sientas, no debes encorvarte tú sobre ella. Si sientes tensión, estás haciendo un esfuerzo innecesario que frenará tu agilidad."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Tus Clases De Guitarra: \"Conoce tu guitarra: Postura y Anatomía\". Explica de manera detallada y visual la ergonomía correcta y cada componente esencial para evitar tensiones musculares desde el primer día."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "RH0UsIsUuFE"
          }
        ]
      },
      {
        id: "afinacion",
        titulo: "Afinación",
        bloques: [
          {
            tipo: "texto",
            texto: "Afinar tu guitarra es el paso más crítico antes de empezar a tocar, incluso más que saber poner los dedos. Imagina que las cuerdas son como cantantes en un coro; si una sola persona está desafinada, arruinará toda la canción por más que el resto lo haga perfecto."
          },
          {
            tipo: "texto",
            texto: "La guitarra tiene seis cuerdas. Desde la más gruesa (la que queda arriba cuando te la cuelgas) hasta la más fina (la de abajo), cada una debe producir una nota exacta al tocarla \"al aire\" (sin pisar ningún traste).<br><br>En esta etapa de formación, aprenderás dos métodos que se complementan perfectamente: cómo afinar de oído usando la relación entre las cuerdas y cómo usar un afinador digital."
          },
          {
            tipo: "texto",
            texto: "<strong>El afinador digital (o App):</strong> Es la mejor herramienta para un principiante. El afinador escucha el sonido de tu cuerda y, a través de una aguja o luces en la pantalla, te dice si el sonido está muy grave (flojo) o muy agudo (tenso). Tu trabajo es simplemente girar la clavija correspondiente poco a poco hasta que el indicador se ponga en el centro o en color verde.<br><br><strong>Afinación de oído:</strong> Este método es vital para desarrollar tu oído musical a largo plazo. Consiste en pisar una cuerda en un traste específico (generalmente el traste 5) para que suene exactamente igual que la cuerda que está justo debajo. Al comparar ambos sonidos, puedes ajustar la tensión de la cuerda libre hasta que las dos notas sean idénticas."
          },
          {
            tipo: "destacado",
            variante: "ejemplo",
            titulo: "Recomendación",
            texto: "Afiná siempre con tu aplicación o afinador digital primero, y luego hacé el ejercicio de oído para ir entrenando tu mente."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Guitarraviva: \"Cómo afinar una guitarra perfectamente (Afinar de oído y con app)\". Ofrece un método dual que enseña a desarrollar el oído musical sin descartar la precisión necesaria del afinador digital, mostrando la pantalla paso a paso."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "zESwtSXND6k"
          }
        ]
      },
      {
        id: "lectura-basica",
        titulo: "Lectura básica",
        bloques: [
          {
            tipo: "texto",
            texto: "Cuando empezamos a tocar un instrumento, la idea de \"leer música\" puede asustar un poco. Solemos imaginar pentagramas complejos llenos de notas musicales que parecen un idioma alienígena. ¡Pero no te preocupes! En la guitarra moderna no necesitas leer partituras clásicas para aprender a tocar tus canciones favoritas."
          },
          {
            tipo: "texto",
            texto: "Existen dos herramientas visuales extremadamente fáciles que fueron creadas específicamente para la guitarra: los diagramas de acordes (chord boxes) y las tablaturas (TAB). Al aprender a interpretarlas, tendrás la capacidad de aprender canciones por tu cuenta propia."
          },
          {
            tipo: "texto",
            texto: "<strong>1. Los Diagramas de Acordes (Chord Boxes):</strong><br><br>Imagina que tomas tu guitarra y la pones frente a ti, mirando el mástil de frente. Un diagrama de acordes es exactamente eso: un dibujo o fotografía en papel de esa sección del mástil.<br><br>Las líneas verticales representan las 6 cuerdas de la guitarra. Las líneas horizontales representan los trastes (los espacios de metal). En este \"mapa\", verás puntos negros que te indican exactamente dónde debes poner tus dedos para hacer sonar un acorde. A menudo, estos puntos tienen números adentro para decirte qué dedo de la mano usar (1 para el índice, 2 para el medio, etc.)."
          },
          {
            tipo: "texto",
            texto: "<strong>2. Las Tablaturas (TAB):</strong><br><br>Si el diagrama de acordes es para posiciones fijas, la tablatura es para saber qué notas tocar de forma individual a lo largo del tiempo (como leer un libro de izquierda a derecha).<br><br>Verás 6 líneas horizontales que representan tus cuerdas. La línea de arriba es la cuerda más fina de tu guitarra, y la línea de abajo es la cuerda más gruesa. En lugar de notas musicales, sobre estas líneas verás números. Si ves un \"3\" en la línea superior, simplemente significa: \"pisa el traste número 3 en la cuerda más fina y tócala\". Así de simple."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong>"
          },
          {
            tipo: "texto",
            texto: "Cómo leer tablaturas TAB — canal Tus Clases De Guitarra."
          },
          {
            tipo: "video",
            etiqueta: "Video complementario",
            youtubeId: "-tzSYdg7Ns8"
          },
          {
            tipo: "texto",
            texto: "Leer acordes y TABs fácilmente — canal Chachi Guitar. Su enfoque gráfico es ideal para principiantes absolutos, ayudando a visualizar rápidamente la relación espacial entre el papel y el mástil."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "4jZtdYVU6T8"
          },
          {
            tipo: "texto",
            texto: "Cómo leer diagramas de acordes — canal Guitarraviva."
          },
          {
            tipo: "video",
            etiqueta: "Video complementario",
            youtubeId: "Da_Ym1VvSH4"
          }
        ]
      }
    ]
  },
    {
    id: "modulo-2-independencia-y-destreza",
    titulo: "Módulo 2: Independencia y Destreza",
    descripcion: "Soltando las manos.",
    subtemas: [
      {
        id: "mano-izquierda-trastes",
        titulo: "Mano izquierda (Trastes)",
        bloques: [
          {
            tipo: "texto",
            texto: "Al principio, tus dedos de la mano izquierda se sentirán torpes, unidos como si estuvieran pegados con pegamento y probablemente se cansarán rápido. Esto es completamente normal. Para tocar la guitarra, necesitamos entrenar una habilidad física nueva: la <strong>independencia de los dedos</strong>."
          },
          {
            tipo: "texto",
            texto: "Para lograrlo, el estándar de oro es el llamado \"ejercicio de la araña\". Consiste en asignar un dedo para cada traste contiguo en una sola cuerda (dedo índice en el traste 1, medio en el 2, anular en el 3 y meñique en el 4) e ir avanzando despacio. Este movimiento imita las patas de una araña al caminar y obliga a tus tendones a ganar flexibilidad, fuerza y precisión. Es el equivalente a ir al gimnasio, pero exclusivamente para los músculos de tu mano."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Chachi Guitar: \"El mejor ejercicio para estirar e independizar los dedos\". Excelente clase gráfica que muestra cómo realizar variaciones del ejercicio de la araña previniendo que los dedos se bloqueen por la tensión."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "kGjYpbMT7ik"
          }
        ]
      },
      {
        id: "mano-derecha-pua-dedos",
        titulo: "Mano derecha (Púa/Dedos)",
        bloques: [
          {
            tipo: "texto",
            texto: "Tu mano izquierda elige las notas, pero tu mano derecha es el motor que las hace sonar. Si decides usar una <strong>púa</strong> (o plumilla), el primer paso es aprender a sostenerla correctamente: se toma como si fuera una llave para abrir una puerta, sujetándola suavemente entre el pulgar y el costado del dedo índice, dejando la punta libre para atacar las cuerdas. No la aprietes demasiado o tu brazo se tensará."
          },
          {
            tipo: "texto",
            texto: "La técnica fundamental aquí se llama <strong>\"púa alternada\"</strong> (o alternate picking). El error clásico del principiante es golpear las cuerdas siempre hacia abajo. La púa alternada te enseña a dar un golpe hacia abajo e, inmediatamente, aprovechar el movimiento de regreso para dar un golpe hacia arriba. Este movimiento de péndulo en tu muñeca es el gran secreto que, a futuro, te permitirá tocar muy rápido con el mínimo esfuerzo."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Sebastián Salinas: \"Técnica de púa alternada y rutina de práctica\". Muestra en primer plano el movimiento relajado de la muñeca y el agarre correcto, fundamental para lograr la mecánica de \"abajo/arriba\" sin engancharse en las cuerdas."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "_2QiO9I2TcY"
          }
        ]
      },
      {
        id: "coordinacion",
        titulo: "Coordinación",
        bloques: [
          {
            tipo: "texto",
            texto: "Ahora que tu mano izquierda sabe qué pisar y tu derecha sabe cómo golpear, el reto final de este módulo es que <strong>trabajen en equipo</strong>."
          },
          {
            tipo: "texto",
            texto: "La coordinación perfecta ocurre cuando el instante exacto en el que tu dedo izquierdo aprieta la cuerda contra el metal del traste, coincide con el impacto de la púa. Si aprietas antes de tiempo, la nota no sonará; si aprietas después, sonará un zumbido metálico (trasteo)."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "Regla inquebrantable",
            texto: "Usá un metrónomo a una velocidad muy lenta. La memoria muscular se construye tocando lento y muy limpio, la velocidad llegará sola con los días."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Tus Clases De Guitarra / Mario Freiria: \"Ejercicios de digitación y coordinación básicos\". Un tutorial fantástico paso a paso que conecta el trabajo de los dedos índice y medio (mano izquierda) con los golpes precisos de la púa (mano derecha)."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "CUxLU2meHQI"
          }
        ]
      }
    ]
  },
  {
    id: "modulo-3-el-vocabulario-basico",
    titulo: "Módulo 3: El Vocabulario Básico",
    descripcion: "Primeros acordes.",
    subtemas: [
      {
        id: "acordes-abiertos-mayores-y-menores",
        titulo: "Acordes abiertos mayores y menores",
        bloques: [
          {
            tipo: "texto",
            texto: "Ya conoces tu guitarra, ya sabes afinarla y ya puedes leer un diagrama de acordes. Ahora llega el momento que estabas esperando: hacer sonar tu primer acorde completo. Un acorde no es más que varias notas sonando al mismo tiempo, de forma agradable al oído, y todo lo que vas a tocar de aquí en adelante —desde una balada tranquila hasta una canción de rock— se construye combinando un puñado de estos \"ladrillos\"."
          },
          {
            tipo: "texto",
            texto: "La buena noticia es que no necesitas aprender cientos de acordes para empezar a tocar canciones reales. Con solo ocho acordes abiertos (los llamamos \"abiertos\" porque incluyen al menos una cuerda sonando libre, sin pisar ningún traste) vas a poder acompañar una cantidad enorme de música. Estos son: <strong>A, D, E, C, G</strong> (los mayores) y <strong>Am, Dm, Em</strong> (los menores)."
          },
          {
            tipo: "texto",
            texto: "La diferencia entre un acorde mayor y uno menor no está en la dificultad para tocarlo, sino en el \"color\" emocional del sonido: los mayores suelen sonar más alegres o brillantes, mientras que los menores tienen un carácter más melancólico o serio. Fíjate que varios comparten casi la misma forma (por ejemplo, E y Em, o A y Am), así que aprenderlos de a pares te va a ahorrar mucho tiempo."
          },
          {
            tipo: "texto",
            texto: "Al principio, es normal que las yemas de los dedos duelan un poco y que el acorde no suene del todo limpio —seguramente escuches alguna cuerda apagada o un zumbido. Esto casi siempre se soluciona con dos ajustes: presionar justo detrás del traste (no encima) y arquear bien los dedos para que no rocen sin querer las cuerdas vecinas."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "Practicá acorde por acorde",
            texto: "No intentes aprender los ocho acordes en un solo día. Elegí uno, armalo, soltalo, y volvé a armarlo desde cero mirando tus dedos las veces que haga falta. Repetir ese proceso de \"armar y soltar\" entrena tu memoria muscular mucho mejor que mantener el acorde apretado todo el tiempo."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong>"
          },
          {
            tipo: "texto",
            texto: "Acordes mayores G, C, D y Em explicados paso a paso, en un tutorial rápido pensado para quienes recién empiezan."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "T7dbVQ0n_oY"
          },
          {
            tipo: "texto",
            texto: "Acordes menores básicos (Am, Dm, Em y otros), comparados visualmente con sus versiones mayores para entender mejor la diferencia."
          },
          {
            tipo: "video",
            etiqueta: "Video complementario",
            youtubeId: "3GkXR_lOac0"
          }
        ]
      },
      {
        id: "transiciones-limpias",
        titulo: "Transiciones limpias",
        bloques: [
          {
            tipo: "texto",
            texto: "Saber armar un acorde es solo la mitad del trabajo; la otra mitad —y la que realmente te permite tocar canciones— es poder pasar de un acorde a otro sin que se corte el ritmo. Al principio esto se siente como el mayor obstáculo del aprendizaje: recién lograste armar bien un acorde, y ya tenés que desarmarlo por completo para formar el siguiente."
          },
          {
            tipo: "texto",
            texto: "El secreto para transiciones rápidas se llama <strong>\"dedos pivote\" o \"dedos guía\"</strong>. Muchos pares de acordes comparten un dedo que se queda fijo en la misma cuerda y el mismo traste al cambiar de uno a otro (por ejemplo, al pasar de Em a Am, uno de los dedos casi no se mueve). Si identificas ese dedo ancla antes de intentar el cambio, tu mano ya tiene una referencia fija y el resto de los dedos solo necesita acomodarse a su alrededor, en lugar de reconstruir el acorde entero desde cero."
          },
          {
            tipo: "texto",
            texto: "Otro truco fundamental es practicar el cambio \"en el aire\", es decir, sin rasguear: arma el primer acorde, mira bien dónde tiene que caer cada dedo del segundo, y salta directamente a esa posición varias veces seguidas, cada vez un poco más rápido. Solo cuando el salto se sienta natural agregás el rasgueo."
          },
          {
            tipo: "destacado",
            variante: "ejemplo",
            titulo: "La regla del metrónomo lento",
            texto: "Elegí dos acordes (por ejemplo C y G) y cambiá entre ellos al ritmo de un metrónomo bien lento, un golpe por acorde. Cuando puedas hacerlo diez veces seguidas sin mirar la mano y sin que se corte el sonido, subí un poco la velocidad. Es un ejercicio simple, pero es el que más rápido mejora tus transiciones."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Chachi Guitar: \"Cómo Cambiar de Acordes Sin Mover la Mano Fácil Rápido\". Se enfoca específicamente en el truco de no mover la mano de más al cambiar de acorde, ideal para quienes recién están armando sus primeras canciones."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "4GEAuaKM6PY"
          }
        ]
      }
    ]
  },
  {
    id: "modulo-4-ritmo-y-rasgueos",
    titulo: "Módulo 4: Ritmo y Rasgueos",
    descripcion: "El motor de la guitarra.",
    subtemas: [
      {
        id: "mecanica-del-rasgueo",
        titulo: "Mecánica del rasgueo",
        bloques: [
          {
            tipo: "texto",
            texto: "Hasta ahora tu mano derecha solo tocó una cuerda a la vez para practicar acordes o ejercicios de coordinación. Pero la mayoría de las canciones que escuchás en la radio usan <strong>rasgueos</strong>: golpes rítmicos que hacen sonar varias o todas las cuerdas del acorde al mismo tiempo, marcando el pulso de la canción como si fuera una batería."
          },
          {
            tipo: "texto",
            texto: "El movimiento del rasgueo no nace en el codo ni en el hombro, sino en la <strong>muñeca</strong>, con un giro relajado similar al que harías para sacudir una gota de agua de la mano. Los dos golpes básicos son el <strong>golpe hacia abajo</strong> (down strum), que se anota con el símbolo ↓, y el <strong>golpe hacia arriba</strong> (up strum), que se anota con ↑. Casi todos los patrones de rasgueo que vas a aprender de acá en adelante son simplemente combinaciones de estos dos movimientos en distintos órdenes y velocidades."
          },
          {
            tipo: "texto",
            texto: "Un error muy común de principiante es tensar el brazo y golpear las cuerdas con fuerza excesiva, pensando que así sonará \"mejor\". En realidad, un rasgueo relajado y constante suena mucho más prolijo que uno forzado, y además evita que te canses o te lastimes la muñeca. Otro punto clave es que, aunque el patrón tenga \"silencios\" (golpes que no tocás), tu mano sigue moviéndose de arriba a abajo sin parar, como un péndulo: solo dejás de tocar las cuerdas en ese instante, pero el movimiento nunca se detiene."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "El péndulo no se detiene",
            texto: "Aunque tu patrón de rasgueo tenga un golpe que \"no suena\" (un silencio), la mano sigue moviéndose para abajo y para arriba igual, sin cortar el vaivén. Frenar la mano para \"esperar\" el próximo golpe es el error número uno que rompe el ritmo de un principiante."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Guitarraviva: \"Aprende Cualquier Rasgueo de Guitarra Fácil y Rápido\". Enseña a construir patrones de rasgueo propios entendiendo primero la mecánica del movimiento de muñeca, en lugar de memorizar patrones sin entenderlos."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "Tc2dx4lZ2kg"
          }
        ]
      },
      {
        id: "sentido-del-ritmo",
        titulo: "Sentido del ritmo",
        bloques: [
          {
            tipo: "texto",
            texto: "Tocar las notas o los acordes correctos es solo una parte de sonar bien: la otra, igual de importante, es tocarlos <strong>en el momento correcto</strong>. Podés tener una técnica impecable con los dedos, pero si el ritmo se acelera o se atrasa sin querer, la canción va a sonar incómoda al oído de cualquiera que la escuche."
          },
          {
            tipo: "texto",
            texto: "Acá es donde entra el <strong>metrónomo</strong>, un aparato (hoy en día casi siempre una app del celular) que emite un pulso constante y parejo, como el tic-tac de un reloj, marcando el tempo exacto en el que deberías tocar. Trabajar con metrónomo desde el principio es como aprender a caminar con un paso firme antes de intentar correr: te obliga a ser honesto con tu propio ritmo, porque expone inmediatamente cualquier apuro o atraso que tu oído todavía no detecta por sí solo."
          },
          {
            tipo: "texto",
            texto: "Dos conceptos son clave para entender el ritmo: los <strong>acentos</strong> (los golpes que se marcan un poco más fuerte, generalmente el primero de cada grupo, y que le dan estructura a la música) y los <strong>silencios</strong> (momentos en los que, aunque no toques ninguna nota, el tiempo sigue corriendo igual). Aprender a \"sentir\" el silencio sin perder la cuenta es una de las habilidades más valiosas que vas a desarrollar en todo el curso."
          },
          {
            tipo: "destacado",
            variante: "ejemplo",
            titulo: "Empezá siempre más lento de lo que creés necesario",
            texto: "Si un ejercicio te resulta difícil con el metrónomo, la solución casi nunca es \"practicar más rápido para acostumbrarse\": es bajar la velocidad hasta que puedas tocarlo con total comodidad, y desde ahí subir de a poco, golpe por golpe."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial pensado específicamente para quienes nunca usaron un metrónomo, con ejercicios progresivos para aprender a mantener el tiempo de forma correcta."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "9OcwSvqTKf4"
          }
        ]
      },
      {
        id: "introduccion-al-fingerpicking",
        titulo: "Introducción al Fingerpicking",
        bloques: [
          {
            tipo: "texto",
            texto: "Hasta ahora usamos la púa (o los golpes de rasgueo) para hacer sonar las cuerdas, pero existe otra forma de tocar, mucho más suave e íntima, llamada <strong>fingerpicking</strong> (o \"punteo con los dedos\"). En lugar de golpear todas las cuerdas juntas, cada dedo de tu mano derecha se encarga de una o varias cuerdas específicas, tocándolas de forma individual y ordenada para crear un sonido más delicado, ideal para baladas, arpegios y canciones acústicas íntimas."
          },
          {
            tipo: "texto",
            texto: "La asignación más habitual es la siguiente: el <strong>pulgar</strong> se ocupa de las cuerdas graves (la 6ª, 5ª y 4ª, según el acorde), mientras que el <strong>índice, medio y anular</strong> tocan generalmente la 3ª, 2ª y 1ª cuerda respectivamente, casi siempre en ese mismo orden fijo. Esta asignación fija es lo que te permite, con la práctica, tocar patrones de fingerpicking casi de memoria, sin tener que pensar conscientemente en cada dedo."
          },
          {
            tipo: "texto",
            texto: "El primer patrón que conviene aprender es simplemente pulgar-índice-medio-anular tocando las cuerdas correspondientes de un acorde ya conocido (por ejemplo, Em o Am), una nota detrás de la otra, de forma lenta y pareja. A diferencia del rasgueo, acá la precisión y la limpieza de cada nota individual importan mucho más que la velocidad: es preferible tocar pocas notas pero que se escuchen todas con claridad, antes que muchas notas apuradas y confusas."
          },
          {
            tipo: "destacado",
            variante: "definicion",
            titulo: "Fingerpicking vs. rasgueo",
            texto: "El rasgueo hace sonar varias cuerdas juntas, de forma percusiva y rítmica; el fingerpicking hace sonar las cuerdas una por una (o en pequeños grupos), de forma más melódica y delicada. No son técnicas opuestas: muchos guitarristas combinan ambas según lo que pida cada canción."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — una introducción pensada para quienes nunca tocaron con los dedos, mostrando la posición correcta de la mano y el primer patrón básico paso a paso."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "sKWwvbXNMiw"
          }
        ]
      }
    ]
  },
  {
    id: "modulo-5-escalas-y-melodia",
    titulo: "Módulo 5: Escalas y Melodía",
    descripcion: "Empezando a puntear.",
    subtemas: [
      {
        id: "la-escala-pentatonica",
        titulo: "La Escala Pentatónica",
        bloques: [
          {
            tipo: "texto",
            texto: "Hasta ahora tocaste acordes, es decir, varias notas juntas que acompañan una canción. Pero cuando escuchás un solo de guitarra, o una melodía que se toca nota por nota a lo largo del mástil, lo que estás escuchando casi siempre nace de una <strong>escala</strong>: una secuencia ordenada de notas que \"suenan bien\" combinadas entre sí, siguiendo una fórmula matemática precisa de distancias entre ellas."
          },
          {
            tipo: "texto",
            texto: "La escala más usada en la guitarra popular —rock, blues, pop, country— es la <strong>escala pentatónica</strong> (\"penta\" de cinco, porque usa solo cinco notas distintas, en lugar de las siete de una escala mayor tradicional). Esta simpleza es justamente su fortaleza: al tener menos notas, es matemáticamente casi imposible tocar una nota \"que suene mal\" dentro de ella, lo que la convierte en la escala ideal para dar tus primeros pasos en la improvisación sin miedo a equivocarte."
          },
          {
            tipo: "texto",
            texto: "Existen dos versiones hermanas: la <strong>pentatónica menor</strong>, de sonido más oscuro y muy asociada al blues y al rock, y la <strong>pentatónica mayor</strong>, de sonido más brillante y alegre, muy usada en el country y el pop. Lo interesante es que ambas comparten exactamente las mismas notas y la misma forma en el mástil; lo único que cambia es desde qué nota decidís empezar y terminar tu frase musical."
          },
          {
            tipo: "texto",
            texto: "Vas a aprender primero el <strong>\"Patrón 1\"</strong>, la forma más básica y usada de la pentatónica, que se toca dentro de un bloque de apenas cuatro trastes consecutivos. Practicalo subiendo y bajando nota por nota, siempre con metrónomo y de forma lenta, hasta que tu mano memorice la forma sin que tengas que pensar conscientemente en cada dedo."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "Una forma, dos escalas",
            texto: "El Patrón 1 de la pentatónica menor y el Patrón 1 de la pentatónica mayor usan exactamente la misma forma de dedos en el mástil; solo cambia la nota desde la que la ubicás. Aprender esto te ahorra tener que memorizar el doble de formas."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial que explica cómo improvisar usando ambas versiones de la pentatónica (mayor y menor) partiendo del mismo patrón de dedos."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "DEjDVh8REb0"
          }
        ]
      },
      {
        id: "riffs-e-improvisacion",
        titulo: "Riffs e improvisación",
        bloques: [
          {
            tipo: "texto",
            texto: "Un <strong>riff</strong> es una frase musical corta, pegadiza y repetitiva, generalmente tocada nota por nota (no con acordes rasgueados), que muchas veces se convierte en la parte más reconocible de una canción entera —esa melodía que tarareás sin pensar apenas escuchás las primeras notas de un tema conocido. Aprender riffs sencillos es una manera excelente de poner en práctica la escala pentatónica que acabás de aprender, sin todavía enfrentarte a la presión de \"crear algo propio\"."
          },
          {
            tipo: "texto",
            texto: "Una vez que tengas algunos riffs bajo tus dedos y te sientas cómodo moviéndote dentro del Patrón 1 de la pentatónica, podés dar el siguiente paso: la <strong>improvisación</strong>, es decir, crear melodías propias en el momento, sin partitura ni guía previa. Suena intimidante, pero existe una técnica muy simple para empezar, llamada <strong>\"pregunta y respuesta\"</strong>: tocás una frase corta (la \"pregunta\"), dejás un pequeño silencio, y después tocás otra frase corta que la complementa o le \"responde\", como si fuera una conversación musical."
          },
          {
            tipo: "texto",
            texto: "No hace falta tocar rápido ni usar muchas notas para que una improvisación suene bien; de hecho, los mejores solistas suelen usar el silencio y el espacio entre notas tanto como las notas mismas. Empezá con frases de solo dos o tres notas dentro del Patrón 1, sobre una base grabada o un loop simple, y dejá que tu oído (no tus dedos) sea el que decida hacia dónde ir."
          },
          {
            tipo: "destacado",
            variante: "ejemplo",
            titulo: "Grabate mientras improvisás",
            texto: "Grabar tus propias improvisaciones con el celular y volver a escucharlas te muestra, sin filtros, qué frases te gustaron y cuáles no funcionaron. Es una de las formas más rápidas de desarrollar buen criterio musical."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — una selección de melodías y pequeñas piezas fáciles pensadas para principiantes, ideales para practicar precisión y limpieza al puntear nota por nota."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "IIYFXt1ZVcg"
          }
        ]
      }
    ]
  },
  {
    id: "modulo-6-el-puente-al-nivel-intermedio",
    titulo: "Módulo 6: El Puente al Nivel Intermedio",
    descripcion: "Power Chords y Blues.",
    subtemas: [
      {
        id: "acordes-de-quinta-power-chords",
        titulo: "Acordes de quinta (Power Chords)",
        bloques: [
          {
            tipo: "texto",
            texto: "Los <strong>power chords</strong> (o acordes de quinta) son, probablemente, la forma de acorde más usada en el rock, el punk y el metal, y tienen una ventaja enorme para vos en este punto del curso: se tocan usando solo dos dedos y dos o tres cuerdas, lo que los hace mucho más simples de armar que un acorde abierto completo. Se llaman \"de quinta\" porque técnicamente están formados por solo dos notas —la nota raíz y su quinta— en lugar de las tres o más notas de un acorde mayor o menor tradicional."
          },
          {
            tipo: "texto",
            texto: "Lo que hace especiales a los power chords es que son <strong>acordes móviles</strong>: a diferencia de los acordes abiertos que aprendiste en el Módulo 3 (que tienen una forma fija, pegada a las primeras cuerdas al aire), la forma de un power chord se puede deslizar entera a lo largo del mástil, cambiando de nota simplemente moviendo la misma mano a otro traste, sin cambiar los dedos de posición entre sí. Esto te permite tocar decenas de acordes distintos aprendiendo una única forma de mano."
          },
          {
            tipo: "texto",
            texto: "Los power chords tienen su raíz principalmente en dos cuerdas: la <strong>sexta cuerda</strong> (la más gruesa) o la <strong>quinta cuerda</strong>, según en qué zona del mástil quieras tocar. Practicá primero identificando las notas naturales en esas dos cuerdas (E, F, G, A, etc.), porque una vez que sepas dónde está cada nota raíz, vas a poder armar cualquier power chord con solo apoyar la misma forma de dedos encima."
          },
          {
            tipo: "destacado",
            variante: "definicion",
            titulo: "Por qué no son \"mayores\" ni \"menores\"",
            texto: "Al tener solo dos notas distintas, un power chord no define si es mayor o menor: ese carácter \"neutro\" es justamente lo que lo hace tan versátil y tan usado en géneros con distorsión, donde un acorde de tres notas completas sonaría saturado o confuso."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial centrado en guitarra eléctrica que muestra la formación básica de los power chords y cómo desplazarlos por el mástil."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "vIZSTyFm-tc"
          }
        ]
      },
      {
        id: "tecnicas-de-expresion-palm-muting",
        titulo: "Técnicas de expresión (Palm Muting)",
        bloques: [
          {
            tipo: "texto",
            texto: "El <strong>palm muting</strong> (o \"apagado con la palma\") es una técnica que consiste en apoyar suavemente el borde exterior de la palma de tu mano derecha sobre las cuerdas, justo donde terminan y se apoyan en el puente de la guitarra, mientras seguís tocando con la púa o los dedos normalmente. El resultado es un sonido más corto, apagado y percusivo —mucho menos \"campanudo\" que una nota tocada al aire libre—, muy característico del rock y del metal."
          },
          {
            tipo: "texto",
            texto: "La clave de esta técnica está en la palabra \"suavemente\": si apoyás demasiada presión, las cuerdas van a sonar completamente muertas, como un golpe seco sin ninguna nota reconocible; si apoyás muy poco, casi no vas a notar diferencia con tocar sin apagar nada. El punto justo está en el medio, y solo lo vas a encontrar practicando y ajustando la presión de tu mano mientras escuchás atentamente el resultado."
          },
          {
            tipo: "texto",
            texto: "El palm muting se usa muchísimo junto con los power chords que acabás de aprender: es una combinación clásica que le da a los riffs de rock ese carácter \"chugueante\" y rítmico tan reconocible. También podés usarlo con notas individuales, para darle más definición rítmica a un riff o una melodía."
          },
          {
            tipo: "destacado",
            variante: "atencion",
            titulo: "Buscá el punto justo de presión",
            texto: "Practicá tocando la misma nota varias veces, moviendo la palma un poquito más adelante o más atrás cada vez sobre las cuerdas, hasta encontrar el lugar exacto donde el sonido queda apagado pero la nota todavía se distingue con claridad."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial claro sobre qué es y cómo se hace correctamente el palm mute, con ejemplos de la posición correcta de la mano."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "ougdTnTpDPk"
          }
        ]
      },
      {
        id: "fundamentos-del-blues",
        titulo: "Fundamentos del Blues",
        bloques: [
          {
            tipo: "texto",
            texto: "El <strong>blues</strong> no es solo un género musical: es, en gran parte, la base rítmica y armónica sobre la que se construyó buena parte de la música popular moderna, desde el rock hasta el jazz y el pop. Entender su estructura básica te da una herramienta enorme, porque una vez que la conozcas vas a empezar a reconocerla (y a poder tocarla) en muchísimas canciones que ya escuchaste toda tu vida sin darte cuenta."
          },
          {
            tipo: "texto",
            texto: "La forma más clásica y estudiada se llama <strong>blues de 12 compases</strong> (12-bar blues): una estructura que se repite una y otra vez a lo largo de la canción, usando generalmente solo tres acordes (por ejemplo, si tocás en la tonalidad de A, usarías A, D y E). Lo particular no es tanto qué acordes se usan, sino en qué momento exacto de esos 12 compases cambia cada uno: hay una secuencia fija y predecible que, una vez que la interiorizás, te permite improvisar o acompañar un blues casi de oído, sin necesitar partitura."
          },
          {
            tipo: "texto",
            texto: "Podés combinar todo lo aprendido hasta ahora en este módulo: tocá la base del blues usando power chords con palm muting para la parte rítmica, y cuando te sientas cómodo, animate a improvisar por encima usando la escala pentatónica menor del Módulo 5 —de hecho, esa escala nació prácticamente pegada a este género, así que combinan naturalmente."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "El blues como campo de práctica",
            texto: "El blues de 12 compases es, quizás, el mejor \"patio de juegos\" para practicar improvisación por primera vez: su estructura es simple y predecible, lo que te deja toda la atención libre para concentrarte en las notas que estás tocando, en lugar de en qué acorde viene después."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial enfocado en principiantes que muestra cómo tocar la base rítmica de un blues de 12 compases desde cero."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "re8IksQa3jo"
          }
        ]
      }
    ]
  },
  {
    id: "modulo-7-el-desafio-final-acordes-con-cejilla",
    titulo: "Módulo 7: El Desafío Final",
    descripcion: "Acordes con cejilla.",
    subtemas: [
      {
        id: "preparacion-para-la-cejilla",
        titulo: "Preparación para la cejilla",
        bloques: [
          {
            tipo: "texto",
            texto: "Llegaste al desafío técnico más grande de todo el curso, y también al que más frustra a los principiantes: la <strong>cejilla</strong> (barre, en inglés). Consiste en usar un solo dedo —casi siempre el índice— para presionar varias cuerdas a la vez sobre el mismo traste, como si fuera un capo humano, mientras el resto de los dedos arman el resto del acorde por encima. La razón por la que cuesta tanto no es falta de técnica, sino pura fuerza y resistencia: tu dedo índice todavía no está acostumbrado a sostener esa presión distribuida en varias cuerdas al mismo tiempo."
          },
          {
            tipo: "texto",
            texto: "La buena noticia es que la cejilla es, ante todo, una cuestión de <strong>entrenamiento físico progresivo</strong>, no de talento. Al igual que nadie levanta el peso máximo en el gimnasio en su primer día, tu dedo índice necesita ejercitarse gradualmente antes de sostener una cejilla completa de las seis cuerdas de forma limpia y sin buzzidos."
          },
          {
            tipo: "texto",
            texto: "Un excelente punto de partida son las <strong>cejillas parciales</strong>: en lugar de presionar las seis cuerdas de una vez, empezás presionando solo dos o tres cuerdas vecinas con tu dedo índice (muchos acordes reales, de hecho, solo necesitan una cejilla parcial). Practicar estas versiones reducidas te permite ganar fuerza y sensibilidad en el dedo sin la frustración inicial de intentar la cejilla completa desde el primer día."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "La posición del pulgar es clave",
            texto: "Gran parte de la fuerza de una buena cejilla no viene del dedo índice en sí, sino de dónde apoyás el pulgar de esa misma mano, detrás del mástil. Un pulgar bien ubicado, haciendo un poco de contrapresión, hace que el índice necesite mucha menos fuerza de la que crees."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un tutorial con consejos prácticos para principiantes que recién empiezan a lidiar con la cejilla, incluyendo ejercicios de fortalecimiento del dedo índice."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "u3hKqbAQDVw"
          }
        ]
      },
      {
        id: "acordes-de-cejilla-completos-barre-chords",
        titulo: "Acordes de cejilla completos (Barre chords)",
        bloques: [
          {
            tipo: "texto",
            texto: "Una vez que tu dedo índice ganó algo de fuerza con las cejillas parciales, es momento de dar el salto a los <strong>acordes de cejilla completos</strong>, también llamados barre chords. Estos acordes usan tu dedo índice haciendo cejilla sobre las seis cuerdas, mientras el resto de tus dedos arman, por encima, una forma que probablemente ya conocés: la de un acorde abierto de E o de A, pero \"elevada\" y sin usar las cuerdas al aire."
          },
          {
            tipo: "texto",
            texto: "Esta es la magia de los barre chords: como no dependen de ninguna cuerda al aire, la forma completa es <strong>móvil</strong>, igual que aprendiste con los power chords del Módulo 6. Moviendo exactamente la misma forma de mano por distintos trastes del mástil, podés tocar cualquier acorde mayor o menor que existe, sin importar que no tenga una versión \"abierta\" cómoda (como el temido acorde de F, que en su forma de cejilla no es más que un E mayor desplazado un traste hacia arriba)."
          },
          {
            tipo: "texto",
            texto: "Al principio, es completamente normal que solo una o dos cuerdas suenen apagadas dentro del acorde completo. En lugar de frustrarte, tocá cuerda por cuerda, muy lento, identificando exactamente cuál no suena limpia, y ajustá la presión o la posición de ese dedo específico. Con la práctica constante (más que con la fuerza bruta), tu mano va a aprender exactamente cuánta presión necesita cada dedo, y vas a poder tocar acordes de cejilla limpios sin que se te canse la mano."
          },
          {
            tipo: "destacado",
            variante: "definicion",
            titulo: "Dos formas madre",
            texto: "Casi todos los acordes de cejilla que vas a necesitar derivan de solo dos formas: la forma basada en E (con la raíz en la sexta cuerda) y la forma basada en A (con la raíz en la quinta cuerda). Dominar estas dos formas te da acceso práctico a los doce acordes mayores y los doce menores que existen."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — un repaso completo de los acordes de cejilla más importantes, mostrando cómo una misma forma de mano se traslada a distintos trastes para formar acordes diferentes."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "qMGpTnNm1gw"
          }
        ]
      }
    ]
  },
];

/* ==========================================================================
   Utilidades
   ========================================================================== */

function slugify(str) {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const DESTACADO_META = {
  importante: { label: "Importante", icono: "!" },
  definicion: { label: "Definición", icono: "D" },
  ejemplo: { label: "Ejemplo", icono: "E" },
  atencion: { label: "Atención", icono: "!" },
};

/* ==========================================================================
   Render: bloques individuales
   ========================================================================== */

function renderTexto(bloque) {
  // Permite fórmulas inline dentro del texto usando $...$ (las procesa KaTeX auto-render después)
  return `<div class="bloque bloque-texto"><p>${bloque.texto}</p></div>`;
}

function renderCodigo(bloque) {
  const lenguaje = bloque.lenguaje || "text";
  const codigoEscapado = escapeHtml(bloque.codigo || "");
  return `
    <div class="bloque bloque-codigo">
      <div class="codigo-header">${escapeHtml(lenguaje)}</div>
      <pre><code class="language-${escapeHtml(lenguaje)}">${codigoEscapado}</code></pre>
    </div>`;
}

function renderFormula(bloque) {
  // El contenido real lo pinta KaTeX después de insertar el HTML (ver renderMath)
  return `<div class="bloque bloque-formula" data-formula="${escapeHtml(bloque.formula || "")}"></div>`;
}

function renderImagen(bloque) {
  const pie = bloque.pie
    ? `<figcaption>${escapeHtml(bloque.pie)}</figcaption>`
    : "";
  return `
    <div class="bloque bloque-imagen">
      <figure>
        <img src="${escapeHtml(bloque.src)}" alt="${escapeHtml(bloque.alt || "")}" loading="lazy" />
        ${pie}
      </figure>
    </div>`;
}

function renderVideo(bloque) {
  const id = escapeHtml(bloque.youtubeId || "");
  const etiqueta = bloque.etiqueta
    ? `<div class="video-tag">${escapeHtml(bloque.etiqueta)}</div>`
    : "";
  return `
    <div class="bloque bloque-video">
      ${etiqueta}
      <div class="video-wrap">
        <iframe
          src="https://www.youtube.com/embed/${id}"
          title="Video de YouTube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </div>`;
}

function renderDestacado(bloque) {
  const variante = bloque.variante && DESTACADO_META[bloque.variante] ? bloque.variante : "importante";
  const meta = DESTACADO_META[variante];
  const label = bloque.titulo ? escapeHtml(bloque.titulo) : meta.label;
  return `
    <div class="bloque bloque-destacado variante-${variante}">
      <div class="destacado-icono">${meta.icono}</div>
      <div class="destacado-cuerpo">
        <span class="destacado-label">${label}</span>
        <div class="destacado-texto">${bloque.texto}</div>
      </div>
    </div>`;
}

function renderTabla(bloque) {
  const encabezados = (bloque.encabezados || [])
    .map((h) => `<th>${escapeHtml(h)}</th>`)
    .join("");
  const filas = (bloque.filas || [])
    .map((fila) => `<tr>${fila.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
    .join("");
  return `
    <div class="bloque bloque-tabla">
      <table class="tabla-datos">
        <thead><tr>${encabezados}</tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>`;
}

const RENDERERS = {
  texto: renderTexto,
  codigo: renderCodigo,
  formula: renderFormula,
  imagen: renderImagen,
  video: renderVideo,
  destacado: renderDestacado,
  tabla: renderTabla,
};

function renderBloque(bloque) {
  const fn = RENDERERS[bloque.tipo];
  if (!fn) {
    console.warn(`Tipo de bloque no soportado todavía: "${bloque.tipo}"`);
    return "";
  }
  return fn(bloque);
}

/* ==========================================================================
   Render: subtema / tema / página completa
   ========================================================================== */

function renderSubtema(subtema) {
  let bloquesHtml = "";

  if (Array.isArray(subtema.bloques) && subtema.bloques.length) {
    bloquesHtml = subtema.bloques.map(renderBloque).join("");
  } else if (Array.isArray(subtema.parrafos) && subtema.parrafos.length) {
    bloquesHtml = subtema.parrafos
      .map((p) => renderTexto({ texto: p }))
      .join("");
  }

  return `
    <section class="subtema" id="${subtema.id}">
      <h3 class="subtema-title">${escapeHtml(subtema.titulo)}</h3>
      ${bloquesHtml}
    </section>`;
}

function renderTema(tema) {
  const desc = tema.descripcion
    ? `<p class="tema-desc">${escapeHtml(tema.descripcion)}</p>`
    : "";
  const subtemasHtml = (tema.subtemas || []).map(renderSubtema).join("");

  return `
    <article class="tema-block" id="${tema.id}">
      <h2 class="tema-title">${escapeHtml(tema.titulo)}</h2>
      ${desc}
      ${subtemasHtml}
    </article>`;
}

function renderContent() {
  const content = document.getElementById("content");

  if (!SITE_DATA.length) {
    content.innerHTML = `<p class="empty-state">Todavía no hay contenido cargado.</p>`;
    return;
  }

  content.innerHTML = SITE_DATA.map(renderTema).join("");
}

/* ==========================================================================
   Render: sidebar (100% generado desde SITE_DATA)
   ========================================================================== */

function renderSidebar() {
  const brand = document.getElementById("sidebar-brand");
  brand.textContent = "Curso de Guitarra";

  const nav = document.getElementById("sidebar-nav");

  if (!SITE_DATA.length) {
    nav.innerHTML = `<p class="empty-state" style="font-size:0.95rem;">Sin temas todavía.</p>`;
    return;
  }

  nav.innerHTML = SITE_DATA.map((tema, i) => {
    const subtemasHtml = (tema.subtemas || [])
      .map(
        (sub) => `
        <li>
          <a class="nav-subtema-link" href="#${sub.id}" data-target="${sub.id}">
            ${escapeHtml(sub.titulo)}
          </a>
        </li>`
      )
      .join("");

    return `
      <div class="nav-tema ${i === 0 ? "is-open" : ""}" data-tema-id="${tema.id}">
        <button class="nav-tema-btn" type="button">
          <span>${escapeHtml(tema.titulo)}</span>
          <span class="chevron"></span>
        </button>
        <ul class="nav-subtemas">${subtemasHtml}</ul>
      </div>`;
  }).join("");

  // Toggle de cada tema (acordeón)
  nav.querySelectorAll(".nav-tema-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".nav-tema").classList.toggle("is-open");
    });
  });

  // Navegación + resaltado de link activo + cierre en mobile
  nav.querySelectorAll(".nav-subtema-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.querySelectorAll(".nav-subtema-link").forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      closeMobileSidebar();
    });
  });
}

/* ==========================================================================
   Menú mobile (hamburguesa)
   ========================================================================== */

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  function openSidebar() {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-visible");
    toggle.setAttribute("aria-expanded", "true");
  }

  window.closeMobileSidebar = function closeMobileSidebar() {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.contains("is-open");
    isOpen ? closeMobileSidebar() : openSidebar();
  });

  overlay.addEventListener("click", closeMobileSidebar);
}

// Se define fuera por si initMobileMenu corre después de renderSidebar
function closeMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const toggle = document.getElementById("menu-toggle");
  sidebar.classList.remove("is-open");
  overlay.classList.remove("is-visible");
  toggle.setAttribute("aria-expanded", "false");
}

/* ==========================================================================
   Integraciones: highlight.js + KaTeX
   ========================================================================== */

function highlightCode() {
  if (window.hljs) {
    document.querySelectorAll(".bloque-codigo code").forEach((block) => {
      hljs.highlightElement(block);
    });
  }
}

function renderMath() {
  if (!window.katex) return;

  // Bloques de fórmula dedicados
  document.querySelectorAll(".bloque-formula").forEach((el) => {
    const formula = el.getAttribute("data-formula");
    try {
      katex.render(formula, el, { throwOnError: false, displayMode: true });
    } catch (e) {
      el.textContent = formula;
    }
  });

  // Fórmulas inline dentro de texto (delimitadas con $...$ o $$...$$)
  if (window.renderMathInElement) {
    document.querySelectorAll(".bloque-texto").forEach((el) => {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    });
  }
}

/* ==========================================================================
   Init
   ========================================================================== */

function init() {
  renderSidebar();
  renderContent();
  initMobileMenu();
  highlightCode();
  renderMath();
}

document.addEventListener("DOMContentLoaded", init);
