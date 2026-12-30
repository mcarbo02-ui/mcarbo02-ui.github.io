const SECTION_TITLES = ["Experiencia", "Aplicación en el aula", "Reflexión"];

const EXAMPLE_SECTION = {
  paragraphs: [
    "Este es un bloque de ejemplo para visualizar cómo se mostrará el contenido de cada sección al pulsar sobre su título.",
    "Aquí podrás incluir tus textos, reflexiones y fotografías correspondientes a la experiencia, la aplicación en el aula o la reflexión de cada cuadro."
  ],
  image: "src/img/Cap1_1.jpeg",
  caption: "Ejemplo de imagen y pie de foto dentro de la sección."
};

const MILESTONES = [
  {
    label: "Cuadro 1",
    title: "Relieves de la naturaleza",
    description:
      "“Todo el mundo tiene tanto miedo a equivocarse, pero, siendo honesta, yo estoy lista para fallar.” <br>- Rosalía, 2025",
    image: "src/img/Capitulo1.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Nunca había probado esta técnica de relieves con yeso. Sí que había trabajado antes con la arcilla, pero me ha parecido muy interesante ver cómo interactúan ambos materiales, sus distintos tiempos de secado y la diferencia de acabados. Algo clave que descubrí es la importancia de que los moldes tengan suficiente grosor para que la pieza no se estropee; de hecho, necesité varios intentos hasta lograr que una figura saliera entera sin romperse. Por otro lado, me llamó mucho la atención que no todos los elementos de la naturaleza se plasmaban igual: si querías un resultado más marcado, convenía elegir piezas con texturas pronunciadas, puntas o semillas, y comprobar esa diferencia me resultó muy interesante. Otra cosa que me encantó fue que después cada uno pintara sus figuras como quisiera, lo que hizo que surgieran combinaciones muy variadas y algunas que nunca hubiera imaginado. Considero que esta técnica tiene algo muy especial, no solo por todo lo que aprendes durante el proceso, sino también porque el resultado final refleja tanto la diversidad de la naturaleza que rodea nuestra facultad como la variedad de personalidades de nuestra clase."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Creo que es una técnica ideal para llevar al aula, ya que permite que el alumnado disfrute y aprenda a través del arte, explore su entorno, pierda el miedo a equivocarse y sepa gestionar la frustración cuando algo no sale a la primera. Además, el resultado es muy vistoso y permite trabajar contenidos de muchas otras áreas."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla."
      },
      "Reflexión": {
        paragraphs: [
          "No todo sale bien al principio, y menos aún cuando probamos algo por primera vez. Considero que estos relieves no solo plasman la naturaleza que rodea a la universidad, sino también una lección esencial que muchas veces nos cuesta asimilar: no rendirse ni venirse abajo ante el fracaso, porque lo verdaderamente importante es aprender de nuestros errores. De hecho, creo que equivocarse es fundamental; no solo nos deja una enseñanza, sino que me gusta pensar que el fracaso es el motor que a veces podemos llegar a necesitar para motivarnos y sacar nuestra mejor versión."
        ],
        images: [
          "src/img/Cap1_1.jpeg",
          "src/img/Cap1_2.jpeg",
          "src/img/Cap1_3.jpeg"
        ],
        groupCaption: "Materiales: Yeso y arcilla."
      }
    }
  },
  {
    label: "Cuadro 2",
    title: "El arte en las celebraciones",
    description:
      "“Grief is all the unexpressed love that remains for us to give, a beautiful pain that I prefer to keep as proof of how much I loved her.” - Andrew Garfield (2021)",
    image: "src/img/Capitulo2.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "La profesora nos permitió que trabajásemos distintas técnicas siempre y cuando nos ciñéramos a la temática. Yo decidí trabajar con la arcilla. Lo que me sorprendió de mi trabajo fue que no me costara hacer la pieza, sino pintarla; eso fue porque en mi cabeza tenía visualizado un resultado y, a medida que iba pintándola, mis expectativas no se iban cumpliendo. Para intentar frenar los pensamientos negativos, me tomé un momento de descanso e hice otra cosa. Para mi sorpresa, cuando volví a coger la pieza, me gustó cada vez más. La actividad finalizó con una merienda y ofrenda en la que cada uno explicó a quién dedicaba su trabajo, lo que hizo que nos conociéramos un poco más y conectáramos como grupo."
        ],
        images: [
          "src/img/Cap2_1.jpeg",
          "src/img/Cap2_2.jpeg",
          "src/img/Cap2_3.jpeg"
        ],
        groupCaption: "Materiales: Arcilla y témpera."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Me parece fundamental llevar las celebraciones a los colegios, no solo las de nuestro país, sino también enseñarles el mundo. Sinceramente, no encuentro mejor manera de hacerlo que a través del arte. Lo más importante de llevar esta técnica al aula no son solo los valores que hay detrás de cada celebración, sino el enfoque que le hemos dado en clase, es decir, cómo la hemos llevado a cabo. Hemos trabajo en equipo y cada uno ha tenido su propio papel. Opino que si cada alumn@ puede elegir lo que quieren hacer genera que trabajen con más ganas y que, al juntarlo todo, quede un resultado mucho más completo. Personalmente considero que fomentar esta autonomía es fundamental, puesto que todos hemos colaborado hacia un objetivo común, pero aportando cada uno desde su propia perspectiva, y es precisamente de ahí de donde nacen las diferentes opiniones que nos enriquecen. Además, celebrar este tipo de actividades en clase genera una ilusión especial y hace que los niños y niñas disfruten mucho más del aprendizaje."
        ],
        images: [
          "src/img/Cap2_1.jpeg",
          "src/img/Cap2_2.jpeg",
          "src/img/Cap2_3.jpeg"
        ],
        groupCaption: "Materiales: Arcilla y témpera."
      },
      "Reflexión": {
        paragraphs: [
          "Una de las cosas que me ha enseñado este trabajo es cómo a veces nos ponemos piedras a nosotros mismos, y creo que muchas veces somos nosotros los que nos complicamos las cosas. Me ha encantado el cierre que ha tenido esta actividad ya que ha sido una celebración en la que hemos compartido y pensado en los demás. Me parece fundamental abordar estos temas en la escuela por todo lo que implican, y tengo claro que, en mi futuro como docente, lo llevaré a cabo. Además, nunca antes me había planteado que el tema de la muerte pudiera tratarse y enseñarse en clase. Aunque considero que es un asunto delicado, creo que, como todo, depende del enfoque que se le dé, por lo que no hay que darle la espalda a esas conversaciones que nos pueden producir incomodidad ya que son esenciales para entendernos mejor."
        ],
        images: [
          "src/img/Cap2_1.jpeg",
          "src/img/Cap2_2.jpeg",
          "src/img/Cap2_3.jpeg"
        ],
        groupCaption: "Materiales: Arcilla y témpera."
      }
    }
  },
  {
    label: "Cuadro 3",
    title: "La instalación artística",
    description:
      "“What is the Earth without Art? Just a rock” - Meryl Streep (2017)",
    image: "src/img/Capitulo3.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Enfrentarnos por primera vez a una instalación artística supuso todo un reto, ya que es un formato tan amplio y abierto que al principio no sabíamos ni por dónde empezar. Tras darle varias vueltas y explorar distintas posibilidades, decidimos centrarnos en el juego con la luz y tomar como punto de partida el universo de Miró. Personalmente, lo que más me gustó de esta experiencia fue la cantidad de capas por las que fue pasando nuestro proyecto. Al principio sentíamos que lo que hacíamos no terminaba de tener sentido y nos encontramos con fallos y cambios de rumbo, pero poco a poco nuestra propuesta fue ganando forma, significado y profundidad. De hecho, pasamos de trabajar únicamente la luz y el estilo de Miró hasta involucrar los cinco sentidos e inspirarnos en distintos referentes artísticos que se centraban en las instalaciones. Para darle vida utilizamos cartulinas negras y papel celofán, logrando que, al proyectar la luz, los colores se reflejaran y transformaran las paredes del aula. Así, nuestros compañeros pudieron sumergirse en la instalación y formar parte de ella pintando sobre las sombras de colores que se proyectaban. Lo más importante de este trabajo ha sido el trabajamos en equipo y cómo hemos aprendimos a respetar que cada una tuviera un ritmo distinto, ya que teníamos tiempo y estábamos todas con un mismo objetivo. Sin embargo, lo más gratificante fue ver el resultado final y sentir la satisfacción de que nuestros compañeros pudieran realmente disfrutaran de la instalación."
        ],
        images: [
          "src/img/Cap3_1.jpeg",
          "src/img/Cap3_2.jpeg",
          "src/img/Cap3_3.jpeg"
        ],
        groupCaption: "Materiales: Cartulina negra, papel celofán, papel continuo, témperas sólidas y proyector de luz."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Me parece muy interesante que los niños y niñas realicen alguna instalación en el aula, ya que permite partir de sus propios intereses y, gracias a su flexibilidad, ofrece la posibilidad de trabajar cualquier tema. Asimismo, requiere que todos participen y propongan ideas, lo que fomenta el trabajo en equipo. Esto, a su vez, hace que acaben formando parte de la propia instalación y transformándola a su medida, de modo que aprenden combinando un enfoque individual con otro grupal. Por otro lado, este formato permite que cada niño y niña siga su propio ritmo mientras aprende, imagina y crea, algo fundamental tanto en esta etapa como en todas las demás."
        ],
        images: [
          "src/img/Cap3_1.jpeg",
          "src/img/Cap3_2.jpeg",
          "src/img/Cap3_3.jpeg"
        ],
        groupCaption: "Materiales: Cartulina negra, papel celofán, papel continuo, témperas sólidas y proyector de luz."
      },
      "Reflexión": {
        paragraphs: [
          "Con este trabajo he disfrutado muchísimo, ya que no solo me ha permitido aprender desde la práctica, sino también conocer mejor a mis compañeras y reírme durante todo el proceso. Al mismo tiempo, me ha hecho sentir cierta incertidumbre, y creo que esa antítesis refleja a la perfección lo que significa el arte: disfrutar del proceso mientras vives en la incertidumbre de no saber cuál va a ser el resultado final. Puedes crear tus bocetos y hacerte una idea previa, pero el resultado siempre acaba sorprendiéndote. Además, pienso que haberle podido dedicar varias sesiones ha sido clave para disfrutarlo aún más, porque el arte requiere tiempo para probar y experimentar sin prisas. Por último, me encantó el momento de exponer nuestro proyecto, ver cómo mis compañeras italianas se desenvolvían con tanta soltura en un idioma que no es el suyo y poder comunicarme y conectar con ellas durante todo el proceso. Para mí este trabajo ha sido todo un reto, y creo que juntas hemos sabido superarlo y disfrutarlo."
        ],
        images: [
          "src/img/Cap3_1.jpeg",
          "src/img/Cap3_2.jpeg",
          "src/img/Cap3_3.jpeg"
        ],
        groupCaption: "Materiales: Cartulina negra, papel celofán, papel continuo, témperas sólidas y proyector de luz."
      }
    }
  },
  {
    label: "Cuadro 4",
    title: "Bordando el impacto",
    description:
      "“When I realized that not all people in the world have the same opportunities that I do, I made a vow to help change that.” - Angelina Jolie (2013)",
    image: "src/img/Capitulo4.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Cuando llevé mi imagen no creí que este taller pudiera llegar a un plano que me hiciera sentir nostalgia. No solo aprendimos nuevas puntadas con la aguja, sino que también tuvimos una charla muy interesante con Tamara. Me encantó cómo nos habló de sus proyectos y me impactó especialmente lo que nos contó sobre todos los niños y niñas que logran expresar sus situaciones difíciles a través del arte. Otra cosa que me pareció muy significativa fue el clima que se generó en el aula: lo concentradas que estábamos y la tranquilidad que se respiraba en el ambiente. Yo conseguí teletransportarme a mi infancia y echar la vista atrás. Creo que todas nos volvimos un poco vulnerables al compartir recuerdos que tenían importancia para nosotras y, sin pretenderlo, la clase se convirtió en un espacio seguro. Me ha encantado descubrir esta técnica, ver cómo la imagen se va transformando poco a poco y notar que, al pasar la aguja por la foto y la cartulina, el mayor grosor exigía más cuidado para que no se rompiera. Me parece una gran metáfora: cuanto más te acercas al centro de algo que ha tenido un impacto en ti, con más cuidado lo tratas. Nunca había probado algo así y el resultado me ha parecido un gran descubrimiento."
        ],
        images: [
          "src/img/Capitulo4.jpeg"
        ],
        groupCaption: "Materiales: Fotografía (impresa o en papel de foto), cartulina (opcional), hilo de color y aguja."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Llevar el bordado a las aulas me parece una técnica muy interesante para las alumnas y alumnos, ya que les ayuda a desarrollar su motricidad fina. Independientemente de esto, creo que la idea de bordar una foto suya les puede gustar mucho. Aunque probablemente no lo vivan en un plano tan profundo a nivel emocional porque aún no tienen esa misma conciencia, sí que me parece una iniciativa muy atractiva al verse representados en la imagen. Además, resulta una actividad muy relajante con la que se puede crear un clima de aula muy especial."
        ],
        images: [
          "src/img/Capitulo4.jpeg"
        ],
        groupCaption: "Materiales: Fotografía (impresa o en papel de foto), cartulina (opcional), hilo de color y aguja."
      },
      "Reflexión": {
        paragraphs: [
          "Lo que más me impactó durante esta experiencia fueron las anécdotas que nos contó Tamara sobre cómo los niños y niñas son capaces de expresar con el arte todo lo que les cuesta decir con palabras, y, de esta forma nos dejan echarle un ojo a esas mochilas invisibles que cargan con sus problemas. Nunca me hubiera imaginado la cantidad de niños y niñas que sufren; creo que muchas veces vivimos en una burbuja donde ni siquiera nos llegamos a imaginar esas realidades, y sentí mucha impotencia cuando Tamara nos lo contó. Esto me hace pensar en el futuro, en mi próximo alumnado, en cómo podría ayudarles y en el miedo que me da no saber cómo hacerlo. Pero, sobre todo, me hace reflexionar sobre lo importante que es nuestro papel como maestras ya que no solo vamos a enseñarles, sino a crear un espacio seguro donde se puedan sentir acompañados."
        ],
        images: [
          "src/img/Capitulo4.jpeg"
        ],
        groupCaption: "Materiales: Fotografía (impresa o en papel de foto), cartulina (opcional), hilo de color y aguja."
      }
    }
  },
  {
    label: "Cuadro 5",
    title: "Máscaras en la Educación Infantil",
    description:
      "“Los niños no son el futuro, son el presente, y si queremos cambiar el mundo debemos empezar por escucharlos.” -César Bona (2015)",
    image: "src/img/Capitulo5.jpeg",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Surgió la oportunidad de trabajar haciendo máscaras, ya que en el “proyecto de maestras” nos quedamos con ganas de probar esta técnica. Me gustó mucho que al principio fuera un salto al vacío porque nunca lo habíamos probado y, sin dudarlo, decidimos intentarlo. Probamos a hacer una máscara para comprobar que la vaselina hacía que se pudiera quitar el yeso con facilidad, ver el tiempo de secado y hacernos una idea del resultado final. Lo que más nos llamó la atención fue que, mientras íbamos colocando las vendas de yeso, a mi compañera le pareció una experiencia relajante, algo que no sabíamos que podía llegar a suceder. Nos dimos cuenta de que la propuesta podía ser un éxito, y, como la íbamos a llevar a una clase de 5 años, nos pusimos a prepararlo todo: cortamos en pequeñas tiras las vendas de yeso para facilitarle ya el material al alumnado y también decoramos la máscara a nuestro gusto. Finalmente, estuve pensando en cómo podíamos introducir la actividad. Se me ocurrió que, ya que contábamos con una compañera italiana, podíamos aprovechar esa faceta tan original para sorprender a los niños y niñas con un diálogo en el que ella tuviera que hablar en italiano."
        ],
        images: [
          "src/img/Cap5_1.jpeg",
          "src/img/Cap5_2.jpeg",
          "src/img/Cap5_3.jpeg"
        ],
        groupCaption: "Materiales: Vaselina pura, bandas de yeso y témperas."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Tuvimos la oportunidad de llevar nuestra propuesta a un colegio y el resultado nos sorprendió gratamente. Con la pequeña introducción que hicimos con mi compañera hablando italiano despertamos la curiosidad de los niños y niñas y creamos un pequeño ambiente de magia en el que, gracias a nuestra máscara, teníamos el poder de entender lo que decía; esto hizo que el alumnado se metiera en la historia de lleno. Conseguimos que cooperaran, trabajaran juntos para ponerse las vendas de yeso y también trabajamos otros aspectos que no habíamos previsto, como es el caso de la paciencia, ya que todos querían ser los primeros en tener las suyas. Participaron con mucho entusiasmo y me sorprendió ver la concentración que tenían. Después, cada alumno y alumna personalizó su máscara a su gusto y me asombró lo pequeños que son y el talento artístico tan grande que tienen. Fue una experiencia en la que aprendimos mucho; sobre todo, me quedo con lo que nos dijo la profesora: que hasta la niña con dificultades de aprendizaje participó como una más y que no hubo ningún momento de alboroto porque estaban todos muy concentrados."
        ],
        images: [
          "src/img/Cap5_1.jpeg",
          "src/img/Cap5_2.jpeg",
          "src/img/Cap5_3.jpeg"
        ],
        groupCaption: "Materiales: Vaselina pura, bandas de yeso y témperas."
      },
      "Reflexión": {
        paragraphs: [
          "Esta experiencia me ha hecho reflexionar sobre el tipo de actividades que llevamos al aula. Creo que muchas veces, por miedo a asumir riesgos, dejamos de proponer dinámicas que los niños y niñas son perfectamente capaces de realizar sin dificultad. De hecho, la profesora de la clase nos confesó que al principio no confiaba mucho en que nuestra propuesta saliera bien, por lo que se quedó muy contenta con el resultado. Asimismo, me ha servido para comprobar lo importante que es probar las actividades antes de llevarlas al aula, ya que permite hacerse una idea más cercana a la realidad sobre cómo van a funcionar. En definitiva, esta vivencia me demuestra que merece la pena arriesgarse, porque los alumnos y alumnas aprenden significativamente cuando lo hacen disfrutando de lo que están haciendo."
        ],
        images: [
          "src/img/Cap5_1.jpeg",
          "src/img/Cap5_2.jpeg",
          "src/img/Cap5_3.jpeg"
        ],
        groupCaption: "Materiales: Vaselina pura, bandas de yeso y témperas."
      }
    }
  },
  {
    label: "Cuadro 6",
    title: "La performance",
    description:
      "“There’s nothing significant in life that can be accomplished as an individual; it is always about the team.”  - Tom Brady (2023)",
    image: "src/img/Capitulo6.png",
    sections: {
      "Experiencia": {
        paragraphs: [
          "Al llegar a clase me encontré con mis compañeros haciendo un ejercicio de confianza en el que debían darse las manos e inclinarse hacia atrás. Desde fuera se notaban las miradas de complicidad de cada pareja y cómo todos estaban metidos en su propia burbuja. Me pareció muy interesante observarlo, aunque no entendí la complejidad de esa dinámica hasta que la probé. Después formamos un círculo para pasar un palo de escoba sin decir el nombre de quien lo recibía, comunicándonos solo con la mirada. Si el palo se caía, todos teníamos que dar un salto sincronizado. Esta actividad nos mantuvo atentos y concentrados, y creó un sentimiento de equipo muy especial. A continuación, hicimos otra dinámica en la que una persona empezaba con un movimiento estático y el resto se iba sumando con el gesto o la postura que quisiera, hasta formar parte de un todo. Fue una jornada muy enriquecedora porque pasamos por distintas fases: primero soltamos tensiones y confiamos en los demás, después nació el espíritu de equipo y al final acabamos actuando como un conjunto. Lo que más me llamó la atención fue el cambio entre cómo entró la clase y cómo salió: todos terminamos con una sonrisa, nos habíamos permitido disfrutar y dejarnos llevar, gracias al espacio seguro que construimos con estas dinámicas."
        ],
        images: [
          "src/img/Cap6_1.jpeg",
          "src/img/Cap6_2.jpeg",
          "src/img/Cap6_3.jpeg"
        ],
        groupCaption: "Materiales: Personas abiertas a expresarse libremente y sin prejuicios."
      },
      "Aplicación en el aula": {
        paragraphs: [
          "Nunca me había planteado trabajar la performance en Educación Infantil, pero tras probarlo me he dado cuenta de que funcionaría muy bien ya que los niños y niñas la disfrutan y la comprenden incluso mejor que los adultos, ya que sus mentes no están limitadas por prejuicios ni por el qué dirán. Asimismo, permite fomentar valores como la cooperación y la confianza mutua, creando un gran sentimiento de equipo que me parece fundamental para la clase y que ellos y ellas se puedan ayudar cuando lo necesiten. Por último, también comprobé que favorece la relajación y ayuda a establecer un clima de aula excelente, por lo que considero que es una herramienta imprescindible para llevar a cabo en el colegio."
        ],
        images: [
          "src/img/Cap6_1.jpeg",
          "src/img/Cap6_2.jpeg",
          "src/img/Cap6_3.jpeg"
        ],
        groupCaption: "Materiales: Personas abiertas a expresarse libremente y sin prejuicios."
      },
      "Reflexión": {
        paragraphs: [
          "Durante estos cuatro años que llevo de carrera me ha parecido difícil interactuar con compañeros que no iban a mi mismo grupo o no pertenecían a mi grupo de amigos, y esta práctica me ha hecho ver que a veces no hace falta forzar interacciones, y que con un clima adecuado estas interacciones salen naturales y se puede sentir una conexión con una persona con la que no hablas mucho. Por ello me parece fundamental la tarea del profesorado, ya que no solo tienen que enseñar, sino ofrecer herramientas que no solo favorezcan la integración, sino que vayan más allá y se establezca un sentimiento de confianza. Además, considero que esta práctica te deja ser tú mismo sin que otros te puedan juzgar; cada uno puede hacer el gesto o sonido que quiera y todos son válidos (es más, cuanto más original mejor), así que se fomenta la imaginación y creatividad, fundamentales para resolver problemas y dar sentido a nuestra vida y humanidad."
        ],
        images: [
          "src/img/Cap6_1.jpeg",
          "src/img/Cap6_2.jpeg",
          "src/img/Cap6_3.jpeg"
        ],
        groupCaption: "Materiales: Personas abiertas a expresarse libremente y sin prejuicios."
      }
    }
  }
];

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
      <rect width="800" height="560" fill="#f4f4f5"/>
      <circle cx="400" cy="280" r="96" fill="none" stroke="#d4d4d8" stroke-width="1.5"/>
      <line x1="240" y1="280" x2="560" y2="280" stroke="#e4e4e7" stroke-width="1.5"/>
    </svg>`
  );

const viewport = document.getElementById("timeline-viewport");
const itemsContainer = document.getElementById("timeline-items");
const progressBar = document.getElementById("progress-bar");
const currentYearEl = document.getElementById("current-year");
const counterTextEl = document.getElementById("counter-text");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalCard = document.getElementById("modal-card");
const modalClose = document.getElementById("modal-close");
const modalPlacardView = document.getElementById("modal-placard-view");
const modalPlacardLabel = document.getElementById("modal-placard-label");
const modalPlacardTitle = document.getElementById("modal-placard-title");
const modalPlacardDesc = document.getElementById("modal-placard-desc");
const modalMenuView = document.getElementById("modal-menu-view");
const modalSections = document.getElementById("modal-sections");
const modalYear = document.getElementById("modal-year");
const modalTitle = document.getElementById("modal-title");
const modalDetailView = document.getElementById("modal-detail-view");
const modalBack = document.getElementById("modal-back");
const modalDetailKicker = document.getElementById("modal-detail-kicker");
const modalDetailTitle = document.getElementById("modal-detail-title");
const modalDetailDesc = document.getElementById("modal-detail-desc");
const modalDetailMedia = document.getElementById("modal-detail-media");

let cardElements = [];
let cardCenters = [];
let scrollTicking = false;

/**
 * Construye cada capítulo como un cuadro enmarcado con su cartel debajo.
 */
function renderTimeline() {
  const fragment = document.createDocumentFragment();

  MILESTONES.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "timeline-item";
    article.dataset.index = String(index);
    article.dataset.label = item.label;

    const card = document.createElement("div");
    card.className = "timeline-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${item.label}: ${item.title}`);

    const frame = document.createElement("div");
    frame.className = "card-frame";

    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.draggable = false;
    img.addEventListener("error", () => {
      img.src = FALLBACK_SVG;
    });
    const frameOverlay = document.createElement("img");
    frameOverlay.className = "frame-overlay";
    frameOverlay.src = "src/img/MarcoCuadro.jpeg";
    frameOverlay.alt = "";
    frameOverlay.setAttribute("aria-hidden", "true");
    frameOverlay.decoding = "async";
    frameOverlay.draggable = false;

    media.appendChild(img);
    frame.appendChild(media);
    frame.appendChild(frameOverlay);

    const content = document.createElement("div");
    content.className = "card-content";
    content.innerHTML = `
      <div class="card-meta">
        <span class="card-year">${item.label}</span>
      </div>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-desc">${item.description}</p>
    `;

    content.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!dragState.moved) openPlacardModal(item, content);
    });

    card.appendChild(frame);
    card.appendChild(content);

    card.addEventListener("click", () => {
      if (!dragState.moved) openModal(item, frame);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item, frame);
      }
    });

    article.appendChild(card);
    fragment.appendChild(article);
  });

  itemsContainer.appendChild(fragment);
  cardElements = Array.from(itemsContainer.querySelectorAll(".timeline-item"));
  cacheCardCenters();
  updateCounter(0);
}

function cacheCardCenters() {
  const containerOffset = itemsContainer.offsetLeft;
  cardCenters = cardElements.map((el) => containerOffset + el.offsetLeft + el.offsetWidth / 2);
}

/**
 * Revela los hitos conforme entran en el viewport horizontal.
 */
function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { root: viewport, threshold: 0.15 }
  );

  cardElements.forEach((el) => observer.observe(el));
}

/**
 * Actualiza barra de progreso, año activo y contador.
 */
function updateProgress() {
  scrollTicking = false;
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  const pct = maxScroll > 0 ? (viewport.scrollLeft / maxScroll) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

  const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
  let closestIdx = 0;
  let minDistance = Infinity;

  for (let i = 0; i < cardCenters.length; i++) {
    const dist = Math.abs(cardCenters[i] - viewportCenter);
    if (dist < minDistance) {
      minDistance = dist;
      closestIdx = i;
    }
  }

  updateCounter(closestIdx);
}

function onViewportScroll() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateProgress);
  }
}

function updateCounter(index) {
  const active = MILESTONES[index];
  if (!active) return;
  currentYearEl.textContent = active.label;
  const currentStr = String(index + 1).padStart(2, "0");
  const totalStr = String(MILESTONES.length).padStart(2, "0");
  counterTextEl.textContent = `${currentStr} / ${totalStr}`;
}

/**
 * Convierte el scroll vertical de la rueda del ratón en cambio de cuadro (uno por vez).
 */
let wheelLocked = false;

viewport.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      if (wheelLocked || Math.abs(e.deltaY) < 4) return;
      wheelLocked = true;
      scrollByStep(e.deltaY > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLocked = false;
      }, 360);
    }
  },
  { passive: false }
);

viewport.addEventListener("scroll", onViewportScroll, { passive: true });
window.addEventListener("resize", () => {
  cacheCardCenters();
  onViewportScroll();
  if (!modalDetailView.hidden) fitDetailText();
});

/**
 * Soporte para arrastrar con el ratón (drag-to-scroll).
 */
const dragState = {
  active: false,
  moved: false,
  startX: 0,
  scrollStart: 0
};

viewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  dragState.active = true;
  dragState.moved = false;
  dragState.startX = e.clientX;
  dragState.scrollStart = viewport.scrollLeft;
  viewport.classList.add("is-dragging");
});

window.addEventListener("pointermove", (e) => {
  if (!dragState.active) return;
  const delta = e.clientX - dragState.startX;
  if (Math.abs(delta) > 5) dragState.moved = true;
  viewport.scrollLeft = dragState.scrollStart - delta;
});

window.addEventListener("pointerup", () => {
  if (!dragState.active) return;
  dragState.active = false;
  viewport.classList.remove("is-dragging");
  setTimeout(() => {
    dragState.moved = false;
  }, 50);
});

/**
 * Botones y teclado para navegar paso a paso.
 */
function scrollByStep(direction) {
  const step = viewport.clientWidth;
  viewport.scrollBy({ left: direction * step, behavior: "smooth" });
}

btnPrev.addEventListener("click", () => scrollByStep(-1));
btnNext.addEventListener("click", () => scrollByStep(1));

window.addEventListener("keydown", (e) => {
  if (modalBackdrop.classList.contains("is-open")) {
    if (e.key === "Escape") {
      if (!modalDetailView.hidden) {
        showMenuView();
      } else {
        closeModal();
      }
    }
    return;
  }
  if (e.key === "ArrowRight") scrollByStep(1);
  if (e.key === "ArrowLeft") scrollByStep(-1);
});

/**
 * Modal de detalle: muestra las 3 secciones y abre el bloque de ejemplo al pulsar.
 */
function showMenuView() {
  modalCard.classList.remove("modal-card--detail");
  modalPlacardView.hidden = true;
  modalDetailView.hidden = true;
  modalMenuView.hidden = false;
}

function setModalOrigin(item, sourceEl) {
  modalBackdrop.style.setProperty("--painting-bg", `url("${item.image}")`);

  if (sourceEl) {
    const rect = sourceEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cx - window.innerWidth / 2;
    const dy = cy - window.innerHeight / 2;

    modalCard.style.setProperty("--origin-x", `${dx}px`);
    modalCard.style.setProperty("--origin-y", `${dy}px`);
    modalCard.style.setProperty("--origin-scale", "0.24");
    document.body.style.setProperty("--zoom-origin", `${cx}px ${cy}px`);
  } else {
    modalCard.style.setProperty("--origin-x", "0px");
    modalCard.style.setProperty("--origin-y", "0px");
    modalCard.style.setProperty("--origin-scale", "0.92");
    document.body.style.setProperty("--zoom-origin", "50% 50%");
  }
}

function openPlacardModal(item, sourceEl) {
  modalCard.classList.remove("modal-card--detail");
  modalMenuView.hidden = true;
  modalDetailView.hidden = true;
  modalPlacardView.hidden = false;

  modalPlacardLabel.textContent = item.label;
  modalPlacardTitle.textContent = item.title;
  modalPlacardDesc.innerHTML = item.description;

  setModalOrigin(item, sourceEl);

  void modalCard.offsetWidth;
  document.body.classList.add("is-modal-open");
  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

const modalDetailBody = modalDetailView.querySelector(".modal-detail-body");

function fitDetailText() {
  let size = 18.5;
  let line = 1.76;
  modalDetailDesc.style.fontSize = `${size}px`;
  modalDetailDesc.style.lineHeight = String(line);

  while (modalDetailBody.scrollHeight > modalDetailBody.clientHeight && size > 14.5) {
    size -= 0.5;
    line = Math.max(1.56, line - 0.02);
    modalDetailDesc.style.fontSize = `${size}px`;
    modalDetailDesc.style.lineHeight = line.toFixed(2);
  }
}

function openSectionDetail(item, sectionTitle) {
  const data = (item.sections && item.sections[sectionTitle]) || EXAMPLE_SECTION;

  modalDetailKicker.textContent = `${item.label} · ${item.title}`;
  modalDetailTitle.textContent = sectionTitle;
  modalDetailDesc.innerHTML = "";
  modalDetailMedia.innerHTML = "";
  modalDetailBody.scrollTop = 0;

  data.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    modalDetailDesc.appendChild(p);
  });

  const galleryItems = data.images
    ? data.images
    : [{ src: data.image, caption: data.caption }];

  galleryItems.forEach((entry, index) => {
    const src = typeof entry === "string" ? entry : entry.src;
    const caption = typeof entry === "string" ? "" : entry.caption;

    const fig = document.createElement("figure");
    fig.className = "modal-detail-figure";

    const frame = document.createElement("div");
    frame.className = "modal-detail-frame";

    const img = document.createElement("img");
    img.src = src;
    img.alt = `${item.title} — ${sectionTitle} (${index + 1})`;
    img.decoding = "async";
    img.onerror = () => {
      img.src = FALLBACK_SVG;
    };
    frame.appendChild(img);
    fig.appendChild(frame);

    if (caption) {
      const cap = document.createElement("figcaption");
      cap.className = "modal-detail-caption";
      cap.textContent = caption;
      fig.appendChild(cap);
    }

    modalDetailMedia.appendChild(fig);
  });

  if (data.groupCaption) {
    const groupCap = document.createElement("p");
    groupCap.className = "modal-detail-group-caption";
    groupCap.textContent = data.groupCaption;
    modalDetailMedia.appendChild(groupCap);
  }
  modalMenuView.hidden = true;
  modalDetailView.hidden = false;
  modalCard.classList.add("modal-card--detail");
  requestAnimationFrame(fitDetailText);
}

function openModal(item, sourceEl) {
  modalYear.textContent = item.label;
  modalTitle.textContent = item.title;
  modalSections.innerHTML = "";
  showMenuView();

  SECTION_TITLES.forEach((sectionTitle, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "modal-section-btn";
    btn.innerHTML = `
      <span class="modal-section-left">
        <span class="modal-section-num">0${idx + 1}</span>
        <span class="modal-section-name">${sectionTitle}</span>
      </span>
      <span class="modal-section-arrow" aria-hidden="true">→</span>
    `;
    btn.addEventListener("click", () => openSectionDetail(item, sectionTitle));
    modalSections.appendChild(btn);
  });

  setModalOrigin(item, sourceEl);

  void modalCard.offsetWidth;
  document.body.classList.add("is-modal-open");
  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

modalBack.addEventListener("click", showMenuView);

function closeModal() {
  document.body.classList.remove("is-modal-open");
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Inicialización
renderTimeline();
setupRevealObserver();
updateProgress();
