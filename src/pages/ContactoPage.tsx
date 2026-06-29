import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronDown, ChevronUp, Send, CheckCircle } from 'lucide-react';
import { faqData, submitContact } from '../data/mockData';
import { Input, Textarea } from '../components/UI/Input';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

export const ContactoPage: React.FC = () => {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    asunto: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!form.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(form.correo)) {
      newErrors.correo = 'El correo no es válido.';
    }
    if (!form.asunto.trim()) newErrors.asunto = 'El asunto es obligatorio.';
    if (!form.mensaje.trim()) newErrors.mensaje = 'El mensaje no puede estar vacío.';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await submitContact(form);
      if (res.success) {
        setSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 space-y-16 pb-20">
      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Contacto y Ayuda
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Escríbenos o Encuéntranos
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          ¿Tienes consultas sobre las inscripciones, el voluntariado o el funcionamiento pedagógico? Estamos para ayudarte.
        </p>
      </motion.div>

      {/* Forms & Contact Info split */}
      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Contact Info Left */}
        <div className="md:col-span-5 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">
              Canales de Atención
            </h3>
            <div className="space-y-4 text-xs text-gray-550 dark:text-gray-400">
              <div className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-200">Ubicación de Actividades</p>
                  <p className="mt-0.5">Plaza Rómulo Gallegos y Cancha Municipal, Población Siete de Febrero, Recoleta.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Mail className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-200">Correo Electrónico</p>
                  <p className="mt-0.5">contacto@pequenosciudadanos.cl</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Phone className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-200">Teléfono Coordinación</p>
                  <p className="mt-0.5">+56 9 1234 5678</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Social icons if needed */}
          <Card hoverEffect={false} className="p-4 bg-brand-green-soft/30 dark:bg-zinc-900 border-brand-green/10 text-center">
            <p className="text-[10px] text-gray-500 dark:text-gray-400">
              Encuentros de juego y aprendizaje coordinados por profesionales calificados en el sector norte de Santiago de Chile.
            </p>
          </Card>
        </div>

        {/* Contact Form Right */}
        <div className="md:col-span-7">
          <Card hoverEffect={false} className="p-6 md:p-8 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="flex justify-center">
                  <CheckCircle className="w-12 h-12 text-brand-green" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  ¡Mensaje Enviado!
                </h3>
                <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                  Tu mensaje ha sido recibido de forma correcta. Nos pondremos en contacto contigo a la brevedad.
                </p>
                <div className="pt-2">
                  <Button variant="outline" size="sm" onClick={() => setSuccess(false)}>
                    Enviar otro mensaje
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-zinc-850 pb-3">
                  <Send className="w-5 h-5 text-brand-green" /> Envíanos tu Consulta
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Nombre Completo"
                    id="nombre"
                    placeholder="Tu nombre"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    error={errors.nombre}
                  />

                  <Input
                    label="Correo Electrónico"
                    id="correo"
                    type="email"
                    placeholder="tucorreo@ejemplo.com"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    error={errors.correo}
                  />
                </div>

                <Input
                  label="Asunto"
                  id="asunto"
                  placeholder="Ej: Consulta sobre cupos"
                  value={form.asunto}
                  onChange={(e) => setForm({ ...form, asunto: e.target.value })}
                  error={errors.asunto}
                />

                <Textarea
                  label="Mensaje"
                  id="mensaje"
                  placeholder="Escribe aquí tu consulta..."
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  error={errors.mensaje}
                />

                <div className="pt-2">
                  <Button variant="primary" size="md" className="w-full" type="submit" disabled={loading}>
                    {loading ? 'Enviando...' : 'Enviar Mensaje'}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>

      {/* Google Maps Real Iframe */}
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
          Ubicación en el Mapa
        </h3>
        <p className="text-center text-xs text-gray-550 dark:text-gray-400 max-w-lg mx-auto">
          Nos ubicamos en la Plaza Rómulo Gallegos de Recoleta, a un costado de la Cancha Municipal. Obtén indicaciones en tiempo real.
        </p>
        <div className="rounded-3xl overflow-hidden border border-gray-150 dark:border-zinc-800 shadow-md h-96 w-full relative bg-gray-50 dark:bg-zinc-900">
          <iframe
            src="https://maps.google.com/maps?q=Plaza%20R%C3%B3mulo%20Gallegos,%20Recoleta,%20Chile&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-none"
            allowFullScreen
            loading="lazy"
            title="Google Maps Plaza Rómulo Gallegos Recoleta"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* FAQs Section */}
      <section className="space-y-6 max-w-3xl mx-auto pt-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
          Preguntas Frecuentes
        </h3>
        <p className="text-center text-xs text-gray-550 dark:text-gray-400 max-w-md mx-auto">
          Encuentra respuestas rápidas a las inquietudes más comunes de los apoderados.
        </p>

        <div className="space-y-3 pt-4">
          {faqData.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-2xl overflow-hidden smooth-transition"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-4 text-left font-bold text-xs md:text-sm text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-zinc-850 smooth-transition focus:outline-none"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-brand-green" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-4 pb-4 pt-1 text-xs text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-zinc-850">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
export default ContactoPage;
