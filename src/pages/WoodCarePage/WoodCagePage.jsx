import React from "react";
import { motion } from "framer-motion";
import Navbar from "../../components/layouts/Header/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import PageTitle from "../../components/shared/PageTitle/PageTitle";
import { Grid } from "@mui/material";
import WoodCareImg from "../../../public/assets/imgs/mamut-ymago-2-scaled.jpg";

const WoodCagePage = () => {
  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar variant={"perfil"} />
      <PageTitle title={"Cuidado de la madera"}></PageTitle>
      <section>
        <article className="container mx-auto  md:px-50">
          {" "}
          <p className="mb-5">
            Piensa que el mantenimiento de la madera y la chapa de madera es
            como un corte de pelo. Con una rápida visita al salón de belleza y
            un poco de apapacho, la salud de tu cabello mejora, este luce más
            hermoso y se facilita su cuidado. Por otra parte, ¿qué sucede si te
            saltas la cita? ¿Tu cabello tiene puntas abiertas? ¿Luce apagado y
            sin brillo?
          </p>
          <p className="mb-5">
            Más del 98% de nuestros diseños en madera se siguen fabricando en
            nuestra propia fábrica en Dinamarca.. Esto garantiza productos de
            calidad que están diseñadas para durar. Queremos que tus muebles de
            madera maciza y de chapa de madera de alta calidad sigan siendo tan
            hermosos como el primer día. Con sólo un poco de cariño y atención,
            tus piezas de diseño pueden mantenerse bellas por siempre
          </p>
        </article>
        <article className="container mx-auto  md:px-50">
          <h3 className="text-5xl mb-5 fond-bold">Muebles de madera</h3>
          <p className="mb-5">
            Utilizamos chapas de madera de alta calidad en las superficies de
            los muebles BoConcept. La chapa de madera se produce a partir de
            árboles cultivados en plantaciones, ubicadas principalmente en
            Norteamérica.
          </p>
          <p className="mb-5">
            La madera y la chapa de madera son materiales naturales y, por lo
            tanto, su veta y color mostrarán variaciones naturales. Sus
            superficies se ven afectadas por la luz y, con el tiempo, su
            carácter y color cambiarán.
          </p>
          <p className="mb-5">
            Antes del montaje, comprueba que el mueble no presente defectos ni
            errores. Verifica también que se hayan suministrado todas las cajas
            del equipo y que todas las piezas estén incluidas en el embalaje de
            acuerdo con las instrucciones de montaje.
          </p>
        </article>
        <article className="lg:py-20 py-5 container mx-auto  ">
          <Grid container spacing={6}>
            <Grid item xs={12} lg={6} className="grid place-content-center ">
              <h3 className="text-5xl mb-5 lg:mb-2 fond-bold items-center ">
                La luz afecta la madera y el chapado
              </h3>
              <p className="mb-5">
                Durante las primeras 6-8 semanas, cuando el artículo está
                absorbiendo por primera vez la luz circundante, evita colocar
                objetos en las superficies para que no queden marcas o círculos
                permanentes. Al principio, los muebles nuevos necesitarán algún
                tiempo para absorber la luz antes de adaptarse al tono de tus
                otros muebles
              </p>
            </Grid>
            <Grid item xs={12} lg={6}>
              <div className="h-[550px] overflow-hidden object-center object-contain">
                <img src={WoodCareImg} alt="" />
              </div>
            </Grid>
          </Grid>
        </article>
        <article className="container mx-auto  md:px-50">
          <h3 className="text-5xl  mb-5 fond-bold">Atención</h3>
          <p className="mb-5">
            Aunque nuestras piezas confeccionadas en madera no requieren ningún
            tratamiento de inicio, ten en mente en dónde las colocarás con
            respecto de sistemas de climatización y fuentes de calor de tu
            hogar. Estas condiciones adversas pueden causar deformaciones,
            decoloraciones y/o grietas
          </p>
        </article>
        <article className="container mx-auto  md:px-50">
          <h3 className="text-5xl  mb-5 fond-bold">
            Mantener la limpieza es básico
          </h3>
          <p className="mb-5">
            Conoce la microfibra, el nuevo mejor amigo de tus muebles. Este paño
            más suave es ideal para limpiar el polvo y la suciedad, sin riesgos
            de daños. Esos días en que pasar el sacudidor no es suficiente,
            humedece el paño en agua templada con un poco de detergente con pH
            neutro y pásalo rápidamente por toda la superficie antes de darle el
            acabado con un paño seco.
          </p>
        </article>
        <article className="mb-40 container mx-auto  md:px-50">
          <h3 className="text-5xl mb-5 fond-bold">Protege con estilo</h3>
          <p className="mb-5">
            Quieres proteger la superficie de objetos calientes y/o húmedos,
            pero nunca uses una revista o un papel como barrera. La tinta puede
            manchar fácilmente o actuar como adhesivo bajo el calor. En vez de
            eso, puedes usar un juego de protectores o manteles individuales. No
            sólo serán útiles para proteger tus muebles: también son ideales
            para infundir un poco de personalidad a tu decoración.
          </p>
          <p className="mb-5">
            La madera y la chapa son muy sensibles a los líquidos. Limpia
            inmediatamente los líquidos derramados.
          </p>
        </article>
      </section>
      <Footer></Footer>
    </motion.div>
  );
};

export default WoodCagePage;
