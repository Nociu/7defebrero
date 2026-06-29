import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Info, CheckCircle } from 'lucide-react';
import { Input, Textarea, Select } from '../components/UI/Input';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { submitEnrollment } from '../data/mockData';

export const InscripcionPage: React.FC = () => {
  const [form, setForm] = useState({
    nombreNino: '',
    edad: '3',
    nombreApoderado: '',
    telefono: '',
    correo: '',
    observaciones: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nombreNino.trim()) newErrors.nombreNino = 'El nombre del niño/a es obligatorio.';
    if (!form.nombreApoderado.trim()) newErrors.nombreApoderado = 'El nombre del apoderado es obligatorio.';
    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio.';
    if (!form.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(form.correo)) {
      newErrors.correo = 'El correo no es válido.';
    }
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
      const res = await submitEnrollment(form);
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
          Matrículas Abiertas
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Inscribe a tu Hijo o Hija
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          El programa está dirigido a todos los niños y niñas de entre 1 y 5 años que residan en la Población Siete de Febrero, Recoleta.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Left: General requirements */}
        <div className="md:col-span-5 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-2">
              <Info className="w-5 h-5 text-brand-green" /> Información Importante
            </h3>
            <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-3 leading-relaxed list-disc pl-4">
              <li><strong>Carácter Gratuito:</strong> No existe cobro de matrícula ni mensualidad.</li>
              <li><strong>Participación Familiar:</strong> El apoderado o tutor debe acompañar y participar activamente del encuentro pedagógico.</li>
              <li><strong>Flexibilidad Pedagógica:</strong> Las inasistencias justificadas son comprensibles. Nos enfocamos en la calidad de la experiencia.</li>
              <li><strong>Pasaporte de Sellos:</strong> Al incorporarse, cada niño recibe su propio Pasaporte para registrar sus aprendizajes.</li>
            </ul>
          </Card>

          <Card hoverEffect={false} className="bg-brand-yellow-soft/50 dark:bg-zinc-900 border-brand-yellow-dark/20 p-4">
            <h4 className="font-bold text-xs text-amber-800 dark:text-brand-yellow">
              ¿Vives en otro sector de Recoleta?
            </h4>
            <p className="text-[10px] text-gray-555 dark:text-gray-405 leading-relaxed mt-1">
              La prioridad de matrícula es para residentes de la Población Siete de Febrero (Nueva Guanaco). Si perteneces a otro sector, completa la ficha e indica tu dirección en las observaciones para ingresar a la lista de espera.
            </p>
          </Card>
        </div>

        {/* Right: Registration Form */}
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
                  ¡Inscripción Exitosa!
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                  La inscripción de <strong>{form.nombreNino}</strong> se ha registrado correctamente en nuestro sistema. El equipo de coordinación se comunicará contigo vía telefónica o correo para confirmar el inicio de las actividades.
                </p>
                <div className="pt-2">
                  <Button variant="outline" size="sm" onClick={() => setSuccess(false)}>
                    Inscribir a otro niño/a
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-zinc-850 pb-3">
                  <UserPlus className="w-5 h-5 text-brand-green" /> Ficha de Inscripción Oficial
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Input
                      label="Nombre Completo del Niño o Niña"
                      id="nombreNino"
                      placeholder="Ej: Sofía Pérez"
                      value={form.nombreNino}
                      onChange={(e) => setForm({ ...form, nombreNino: e.target.value })}
                      error={errors.nombreNino}
                    />
                  </div>
                  <Select
                    label="Edad (Años)"
                    id="edad"
                    options={[
                      { value: '1', label: '1 Año' },
                      { value: '2', label: '2 Años' },
                      { value: '3', label: '3 Años' },
                      { value: '4', label: '4 Años' },
                      { value: '5', label: '5 Años' }
                    ]}
                    value={form.edad}
                    onChange={(e) => setForm({ ...form, edad: e.target.value })}
                  />
                </div>

                <Input
                  label="Nombre Completo del Apoderado / Tutor"
                  id="nombreApoderado"
                  placeholder="Ej: Jocelyn Uribe"
                  value={form.nombreApoderado}
                  onChange={(e) => setForm({ ...form, nombreApoderado: e.target.value })}
                  error={errors.nombreApoderado}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Teléfono de Contacto"
                    id="telefono"
                    placeholder="Ej: +56 9 8765 4321"
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    error={errors.telefono}
                  />

                  <Input
                    label="Correo Electrónico"
                    id="correo"
                    type="email"
                    placeholder="Ej: tutor@ejemplo.com"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    error={errors.correo}
                  />
                </div>

                <Textarea
                  label="Observaciones y Antecedentes (Alergias, condiciones o requerimientos de apoyo)"
                  id="observaciones"
                  placeholder="Escribe aquí si tu hijo o hija posee alguna alergia, requiere apoyo de educación diferencial, o si vives fuera del sector..."
                  value={form.observaciones}
                  onChange={(e) => setForm({ ...form, observaciones: e.target.value })}
                />

                <div className="pt-2">
                  <Button variant="primary" size="md" className="w-full" type="submit" disabled={loading}>
                    {loading ? 'Procesando inscripción...' : 'Registrar Matrícula'}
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
export default InscripcionPage;
