import { motion } from 'framer-motion';
import { Clock, Sun, Moon, Coffee } from 'lucide-react';

export default function RotinaMotorista() {
  const rotina = [
    {
      turno: 'Manhã',
      horario: '04:30 - 14:00',
      meta: 370,
      icon: Sun,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
    },
    {
      turno: 'Descanso',
      horario: '14:00 - 19:00',
      meta: null,
      icon: Coffee,
      color: 'bg-gray-500',
      bgColor: 'bg-gray-50',
    },
    {
      turno: 'Noite',
      horario: '19:00 - 22:00',
      meta: 160,
      icon: Moon,
      color: 'bg-indigo-600',
      bgColor: 'bg-indigo-50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Clock className="w-6 h-6 text-blue-600" />
        Rotina do Motorista
      </h2>

      <div className="space-y-4">
        {rotina.map((item, index) => (
          <motion.div
            key={item.turno}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className={`${item.bgColor} rounded-xl p-4 flex items-center justify-between`}
          >
            <div className="flex items-center gap-4">
              <div className={`${item.color} p-3 rounded-lg`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{item.turno}</h3>
                <p className="text-gray-600 text-sm">{item.horario}</p>
              </div>
            </div>
            {item.meta && (
              <div className="text-right">
                <p className="text-sm text-gray-600">Meta sugerida</p>
                <p className="text-xl font-bold text-gray-900">
                  R$ {item.meta.toFixed(2)}
                </p>
              </div>
            )}
            {!item.meta && (
              <div className="text-right">
                <p className="text-sm text-gray-500 italic">Descanso</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
