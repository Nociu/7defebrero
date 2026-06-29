import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, FileText, CheckCircle } from 'lucide-react';
import { Input, Textarea, Select } from '../components/UI/Input';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { submitVolunteer } from '../data/mockData';

export const VoluntariadoPage: React.FC = () => {
  const [form, setForm] = useState({
    nombre: '',
    profesion: '',
    telefono: '',
    correo: '',
    disponibilidad: 'martes-jueves',
    motivacion: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!form.profesion.trim()) newErrors.profesion = 'La profesión u ocupación es obligatoria.';
    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio.';
    if (!form.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(form.correo)) {
      newErrors.correo = 'El correo no es válido.';
    }
    if (!form.motivacion.trim()) newErrors.motivacion = 'Por favor escribe tu motivación.';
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
      const res = await submitVolunteer(form);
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
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-12 pb-20">
      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Voluntariado
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Súmate a Pequeños Ciudadanos
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Buscamos educadoras de párvulos, técnicos en educación, educadores diferenciales y otros profesionales interesados en contribuir al desarrollo de la primera infancia.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Info Left */}
        <div className="md:col-span-5 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-brand-green" /> ¿Por qué ser voluntario?
            </h3>
            <ul className="text-xs text-gray-550 dark:text-gray-400 space-y-3 leading-relaxed list-disc pl-4">
              <li><strong>Impacto Directo:</strong> Apoyarás a párvulos de 1 a 5 años en un entorno de aprendizaje libre y seguro.</li>
              <li><strong>Experiencia Pedagógica:</strong> Pon en práctica enfoques innovadores basados en Montessori y Reggio Emilia.</li>
              <li><strong>Vínculo Comunitario:</strong> Sé parte activa del desarrollo social de la Población Siete de Febrero.</li>
              <li><strong>Capacitación Continua:</strong> Recibe guías de aprendizaje y talleres antes de incorporarte.</li>
            </ul>
          </Card>

          <Card hoverEffect={false} className="space-y-3 bg-brand-sky-soft/40 dark:bg-zinc-900 border-brand-sky-medium/20">
            <h4 className="font-bold text-xs text-brand-sky-dark dark:text-brand-sky">
              Perfil Requerido
            </h4>
            <p className="text-[10px] text-gray-550 dark:text-gray-400 leading-relaxed">
              Buscamos personas comprometidas, respetuosas de la infancia, con habilidades de trabajo colaborativo y empatía comunitaria. El equipo coordinador evalúa cada postulación de acuerdo con los lineamientos del programa.
            </p>
          </Card>
        </div>

        {/* Form Right */}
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
                  ¡Postulación Recibida!
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                  Tu postulación ha sido enviada correctamente. El equipo coordinador (Katerin, Javiera o Vanessa) revisará tus antecedentes y te contactará a la brevedad.
                </p>
                <div className="pt-2">
                  <Button variant="outline" size="sm" onClick={() => setSuccess(false)}>
                    Enviar otro formulario
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-zinc-850 pb-3">
                  <FileText className="w-5 h-5 text-brand-green" /> Formulario de Postulación
                </h3>

                <Input
                  label="Nombre Completo"
                  id="nombre"
                  placeholder="Ej: Katerin Estrada"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  error={errors.nombre}
                />

                <Input
                  label="Profesión / Oficio / Ocupación"
                  id="profesion"
                  placeholder="Ej: Educadora de Párvulos"
                  value={form.profesion}
                  onChange={(e) => setForm({ ...form, profesion: e.target.value })}
                  error={errors.profesion}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Teléfono de Contacto"
                    id="telefono"
                    placeholder="Ej: +56 9 1234 5678"
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    error={errors.telefono}
                  />

                  <Input
                    label="Correo Electrónico"
                    id="correo"
                    type="email"
                    placeholder="Ej: correo@ejemplo.com"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    error={errors.correo}
                  />
                </div>

                <Select
                  label="Disponibilidad Horaria"
                  id="disponibilidad"
                  options={[
                    { value: 'martes-jueves', label: 'Martes y Jueves (16:00 - 18:00)' },
                    { value: 'sabado', label: 'Sábado (11:00 - 13:00)' },
                    { value: 'completa', label: 'Todos los encuentros' }
                  ]}
                  value={form.disponibilidad}
                  onChange={(e) => setForm({ ...form, disponibilidad: e.target.value })}
                />

                <Textarea
                  label="Cuéntanos sobre tu motivación y experiencia previa con niños"
                  id="motivacion"
                  placeholder="Escribe aquí tu motivación para ser parte del voluntariado..."
                  value={form.motivacion}
                  onChange={(e) => setForm({ ...form, motivacion: e.target.value })}
                  error={errors.motivacion}
                />

                <div className="pt-2">
                  <Button variant="primary" size="md" className="w-full" type="submit" disabled={loading}>
                    {loading ? 'Enviando postulación...' : 'Enviar Postulación'}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
export default VoluntariadoPage;
