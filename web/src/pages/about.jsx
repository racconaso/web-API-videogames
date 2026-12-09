const AboutPage = () => {
  return (
    <section>
      <h1>Acerca de</h1>
      <p>
        Esta web api muestra personajes de franquisias de videojuegos con datos y portadas servidas por la API local.
      </p>
      <p>
        Las portadas son ilustraciones de los mismos juegos. Pero si agregas imágenes propias
        en la carpeta <code>images/</code> de la API con el nombre <code>&lt;id&gt;.png</code>,
        se mostrarán en lugar de las generadas.
      </p>
    </section>
  )
}

export default AboutPage
