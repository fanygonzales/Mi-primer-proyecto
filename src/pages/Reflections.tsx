import { useState } from "react";

const reflections = [
  {
    title: "Un Nuevo Comienzo",
    content:
      "Cada amanecer es una oportunidad que Dios te regala para empezar de nuevo. No importa cómo fue tu ayer, hoy puedes elegir caminar en su luz. Lamentaciones 3:22-23 nos recuerda que 'su misericordia nunca termina, cada mañana se renueva'. Deja atrás lo que te detiene y avanza con fe.",
  },
  {
    title: "Eres Suficiente en Cristo",
    content:
      "El mundo te dice que necesitas ser más, tener más, lograr más. Pero Dios te acepta tal como eres. No necesitas ganarte su amor, ya lo tienes. Efesios 2:8-9 nos enseña que somos salvos por gracia mediante la fe. Descansa en saber que eres suficiente porque Él te completa.",
  },
  {
    title: "El Poder de tus Palabras",
    content:
      "Tus palabras tienen poder. Con ellas puedes edificar o destruir. Proverbios 18:21 dice que 'la lengua tiene poder para dar vida y para quitarla'. Como jóvenes, debemos aprender a usar nuestras palabras para bendecir, animar y hablar vida sobre los demás y sobre nosotros mismos.",
  },
  {
    title: "No Estás Solo",
    content:
      "A veces la vida se siente pesada y piensas que nadie entiende lo que pasas. Pero Dios siempre está contigo. Él conoce cada lucha, cada lágrima, cada corazón roto. Salmos 34:18 nos asegura que 'el Señor está cerca de los que tienen el corazón hecho pedazos'. No estás solo, nunca lo has estado.",
  },
  {
    title: "Esperanza en Medio de la Tormenta",
    content:
      "Las tormentas de la vida son temporales. Puede que ahora todo se vea oscuro, pero recuerda que Jesús calmó la tormenta. Marcos 4:39 nos enseña que Él tiene poder sobre cualquier situación. Confía en que después de la lluvia sale el sol, y Dios tiene un propósito en medio de tu prueba.",
  },
  {
    title: "Vive con Propósito",
    content:
      "No fuiste creado por accidente. Dios te diseñó con un propósito específico. Efesios 2:10 dice que 'somos hechura de Dios, creados en Cristo Jesús para buenas obras'. Descubre los talentos y dones que Dios te dio y úsalos para bendecir a otros y glorificar su nombre.",
  },
  {
    title: "El Valor del Silencio",
    content:
      "En un mundo lleno de ruido, aprender a estar en silencio ante Dios es un regalo. Salmos 46:10 nos dice 'Quédense quietos, reconozcan que yo soy Dios'. No se trata solo de dejar de hablar, sino de aquietar tu corazón para escuchar la voz suave de Dios que guía y consuela.",
  },
  {
    title: "Perdonarse a Uno Mismo",
    content:
      "Dios te ha perdonado, pero a veces el más difícil de perdonar eres tú mismo. Romanos 8:1 declara que 'ya no hay condenación para los que están en Cristo Jesús'. Si Dios ya olvidó tu error, ¿por qué tú lo sigues recordando? Libérate y acéptate perdonado.",
  },
  {
    title: "Amistades que Edifican",
    content:
      "Las amistades tienen un gran impacto en tu vida espiritual. Proverbios 13:20 dice 'El que anda con sabios, sabio se vuelve'. Rodéate de amigos que te acerquen a Dios, que te animen a crecer y que caminen contigo en fe. Una amistad verdadera es un regalo divino.",
  },
  {
    title: "Confianza en Tiempos de Incertidumbre",
    content:
      "Cuando no entiendes lo que está pasando, confía en el que sí lo entiende todo. Proverbios 3:5-6 nos invita a 'confiar en el Señor de todo corazón y no apoyarnos en nuestra propia prudencia'. Rendir el control a Dios es liberador, porque Él ve lo que tú no ves.",
  },
  {
    title: "Tu Valor No Está en las Redes Sociales",
    content:
      "Los likes, seguidores y comentarios no definen tu valor. Salmos 139:14 dice que fuiste 'formado de manera impresionante y maravillosa'. Tu identidad está en Dios, no en una pantalla. Desconéctate del ruido digital y conéctate con el que te creó.",
  },
  {
    title: "Cantar en la Adversidad",
    content:
      "Pablo y Silas cantaban himnos en la cárcel, y Dios los liberó (Hechos 16:25-26). La alabanza no solo cambia tu perspectiva, también mueve el cielo. Cuando todo está mal, alabar a Dios es un acto de fe que abre puertas y rompe cadenas.",
  },
];

export default function Reflections() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="page-container">
      <h1 className="page-title">Reflexiones</h1>
      <p className="page-subtitle">Toma un momento para meditar y conectar con Dios</p>
      <div className="reflections-list">
        {reflections.map((r, i) => (
          <div
            key={i}
            className={`reflection-card ${openIndex === i ? "open" : ""}`}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <div className="reflection-header">
              <h2>{r.title}</h2>
              <span className="reflection-icon">{openIndex === i ? "▲" : "▼"}</span>
            </div>
            {openIndex === i && (
              <div className="reflection-body">
                <p>{r.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
