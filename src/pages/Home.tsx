import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, BookOpen, Heart, Users, ArrowRight, HeartHandshake, Smile, School, Palette, Trees, MapPin } from 'lucide-react';
import PassportWidget from '../components/Shared/PassportWidget';
import Timeline from '../components/Shared/Timeline';
import { newsData } from '../data/mockData';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import kidsPlayingGarden from '../assets/kids_playing_garden.png';
import kidsPlayingSports from '../assets/kids_playing_sports.png';
import kidsPainting from '../assets/kids_painting.png';
import kidsEcological from '../assets/kids_ecological.png';

export const Home: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        {/* Blurry decorative background blobs */}
        <div className="absolute top-10 left-10 w-80 h-80 bg-brand-green-soft/30 rounded-full filter blur-3xl pointer-events-none -z-10 animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-sky-soft/40 rounded-full filter blur-3xl pointer-events-none -z-10 animate-float-reverse" />
        
        {/* Floating Playful Emojis */}
        <div className="absolute top-16 left-[5%] text-2xl opacity-10 select-none animate-float-slow">🌿</div>
        <div className="absolute bottom-[20%] left-[8%] text-3xl opacity-10 select-none animate-float-reverse">🌼</div>
        <div className="absolute top-12 right-[35%] text-2xl opacity-10 select-none animate-float-slow">☁️</div>
        <div className="absolute bottom-[10%] right-[40%] text-3xl opacity-15 select-none animate-float-reverse">🍃</div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green-soft border border-brand-green/20">
              🌱 PROGRAMA EDUCATIVO NO FORMAL
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-green-dark leading-tight">
              Pequeños<br />Ciudadanos
            </h1>
            <p className="text-lg md:text-xl font-bold text-brand-orange-sub tracking-wide">
              Aprendiendo y creciendo en comunidad
            </p>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-xl">
              Un espacio de juego, exploración y aprendizaje para niños y niñas de 1 a 5 años en la Población Siete de Febrero, Recoleta. Transformamos el espacio público en oportunidades para crecer.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/inscripcion">
                <Button variant="primary" size="lg">
                  Inscribir a mi hijo(a)
                </Button>
              </Link>
              <Link to="/voluntariado">
                <Button variant="outline" size="lg">
                  Quiero ser voluntario
                </Button>
              </Link>
            </div>

            {/* Inlined circular stats from style guide */}
            <div className="grid grid-cols-4 gap-4 pt-6 border-t border-brand-green-soft/80">
              <div className="flex flex-col items-start gap-1">
                <span className="p-2 rounded-full bg-brand-green-soft text-brand-green-dark border border-brand-green/20">
                  <Smile className="w-4 h-4" />
                </span>
                <span className="text-lg font-bold text-brand-green-dark leading-none mt-1">+120</span>
                <span className="text-[9px] text-gray-500 font-medium">Niños</span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="p-2 rounded-full bg-brand-sky-soft text-brand-sky-dark border border-brand-sky/20">
                  <Users className="w-4 h-4" />
                </span>
                <span className="text-lg font-bold text-brand-green-dark leading-none mt-1">+35</span>
                <span className="text-[9px] text-gray-500 font-medium">Familias</span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="p-2 rounded-full bg-brand-pink-soft text-brand-pink-dark border border-brand-pink/20">
                  <HeartHandshake className="w-4 h-4" />
                </span>
                <span className="text-lg font-bold text-brand-green-dark leading-none mt-1">+18</span>
                <span className="text-[9px] text-gray-500 font-medium">Voluntarios</span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="p-2 rounded-full bg-brand-yellow-soft text-brand-yellow-dark border border-brand-yellow/20">
                  <School className="w-4 h-4" />
                </span>
                <span className="text-lg font-bold text-brand-green-dark leading-none mt-1">+5</span>
                <span className="text-[9px] text-gray-500 font-medium">Aliados</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
            className="relative"
          >
            {/* Organic wavy container for Hero image */}
            <div className="relative rounded-[2rem_7rem_3rem_6rem] overflow-hidden shadow-premium border border-white aspect-[4/3] transform hover:rotate-1 transition-transform duration-700">
              <img
                src={kidsPlayingGarden}
                alt="Niños jugando en la naturaleza"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
            
            {/* Plaza label card from mockup */}
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-premium border border-brand-green-soft/40 flex items-center gap-2.5">
              <span className="p-2 bg-brand-green-soft rounded-xl text-brand-green">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-brand-green-dark font-extrabold uppercase tracking-wide">Plaza Rómulo Gallegos</span>
                <span className="text-[10px] text-gray-500 leading-none">Recoleta</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            ¿Por qué elegir Pequeños Ciudadanos?
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Complementamos la educación formal con bases metodológicas sólidas y un enfoque social y participativo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="flex flex-col items-start gap-4">
            <span className="p-3 bg-brand-green-soft dark:bg-brand-green-dark/20 text-brand-green dark:text-brand-green rounded-2xl">
              <Compass className="w-6 h-6" />
            </span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Aprendizaje por el Juego
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              El juego es el motor del desarrollo cognitivo y social. Promovemos actividades lúdicas autodirigidas por el párvulo.
            </p>
          </Card>

          <Card className="flex flex-col items-start gap-4">
            <span className="p-3 bg-brand-sky-soft dark:bg-brand-sky-dark/20 text-brand-sky-dark dark:text-brand-sky rounded-2xl">
              <Users className="w-6 h-6" />
            </span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Participación Familiar
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Las familias participan activamente en las jornadas, fortaleciendo el núcleo social y la crianza respetuosa.
            </p>
          </Card>

          <Card className="flex flex-col items-start gap-4">
            <span className="p-3 bg-brand-yellow-soft dark:bg-brand-yellow/10 text-amber-600 dark:text-brand-yellow rounded-2xl">
              <BookOpen className="w-6 h-6" />
            </span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Educación Comunitaria
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Convertimos la Plaza Rómulo Gallegos en una gran aula abierta, construyendo pertenencia e identidad territorial.
            </p>
          </Card>

          <Card className="flex flex-col items-start gap-4">
            <span className="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-2xl">
              <Heart className="w-6 h-6" />
            </span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Desarrollo Integral
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Fomentamos la autonomía, la ciudadanía, el movimiento libre, las artes y la expresión emocional de los párvulos.
            </p>
          </Card>
        </div>
      </section>

      {/* Alternating Big Image sections (Directrix 3 & 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {/* Row 1: Text Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="p-3 bg-brand-green-soft text-brand-green-dark rounded-2xl inline-block shadow-premium">
              <Trees className="w-6 h-6" />
            </span>
            <h2 className="text-3xl font-extrabold text-brand-green-dark leading-tight">
              Aprendizaje en la Naturaleza
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Creemos en la Plaza Rómulo Gallegos como un ambiente preparado donde cada rincón se transforma en un aula abierta. Los niños exploran la tierra, plantan semillas y descubren la ecología a través del contacto directo con los seres vivos.
            </p>
          </div>
          <div className="relative animate-float-slow">
            <div className="rounded-[3rem_2rem_6rem_2rem] overflow-hidden shadow-premium border border-white aspect-[4/3]">
              <img
                src={kidsEcological}
                alt="Niños plantando y cuidando la plaza"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-green-soft/40 rounded-full filter blur-xl -z-10" />
          </div>
        </div>

        {/* Row 2: Image Left, Text Right */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative order-last md:order-first animate-float-reverse">
            <div className="rounded-[2rem_5rem_2rem_6rem] overflow-hidden shadow-premium border border-white aspect-[4/3]">
              <img
                src={kidsPlayingSports}
                alt="Juegos cooperativos en la cancha"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-sky-soft/60 rounded-full filter blur-xl -z-10" />
          </div>
          <div className="space-y-6">
            <span className="p-3 bg-brand-sky-soft text-brand-sky-dark rounded-2xl inline-block shadow-premium">
              <Compass className="w-6 h-6" />
            </span>
            <h2 className="text-3xl font-extrabold text-brand-green-dark leading-tight">
              Corporalidad y Movimiento Libre
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              La Cancha Municipal contigua es el espacio ideal para el desarrollo motor. Guiados por nuestro equipo y con el apoyo del Club Deportivo El Veloz, organizamos circuitos motrices, dinámicas de equilibrio y juegos que fomentan el trabajo en equipo y la autoconfianza.
            </p>
          </div>
        </div>

        {/* Row 3: Text Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="p-3 bg-brand-pink-soft text-brand-pink-dark rounded-2xl inline-block shadow-premium">
              <Palette className="w-6 h-6" />
            </span>
            <h2 className="text-3xl font-extrabold text-brand-green-dark leading-tight">
              Talleres de Arte y Expresión Plástica
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              El arte es uno de los cien lenguajes del niño. Con el patrocinio de colaboradores como Lápiz López, los párvulos expresan sus historias e identidad pintando con tizas de colores sobre el pavimento, modelando plasticina o haciendo murales colectivos.
            </p>
          </div>
          <div className="relative animate-float-slow">
            <div className="rounded-[4rem_2rem_3rem_6rem] overflow-hidden shadow-premium border border-white aspect-[4/3]">
              <img
                src={kidsPainting}
                alt="Niños pintando y coloreando al aire libre"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-pink-soft/40 rounded-full filter blur-xl -z-10" />
          </div>
        </div>
      </section>

      {/* Passport Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PassportWidget />
      </section>

      {/* Two columns: Timeline & News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Timeline Column */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                Próximas Actividades
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Acompáñanos en las jornadas de aprendizaje al aire libre en Recoleta.
              </p>
            </div>
            <Timeline limit={4} />
            <div className="pt-2">
              <Link to="/actividades" className="text-xs font-bold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1">
                Ver calendario completo <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* News Column */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                Últimas Novedades
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Infórmate sobre el impacto y las noticias de nuestra comunidad.
              </p>
            </div>

            <div className="space-y-4">
              {newsData.slice(0, 2).map((news) => (
                <div
                  key={news.id}
                  className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden flex flex-col sm:flex-row gap-4 p-4 shadow-sm hover:shadow-md smooth-transition"
                >
                  <div className="w-full sm:w-1/3 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden shrink-0">
                    <img
                      src={news.imageUrl}
                      alt={news.title}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark">
                        {news.category}
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-1 leading-snug">
                        {news.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                        {news.summary}
                      </p>
                    </div>
                    <span className="text-[10px] text-gray-400 dark:text-zinc-500 mt-3 block">
                      {news.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/actividades" className="text-xs font-bold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1">
                Ver todas las noticias <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
