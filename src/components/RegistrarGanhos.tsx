import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sun, Moon } from 'lucide-react';

interface RegistrarGanhosProps {
  onAdicionarGanho: (valor: number, turno: 'Manhã' | 'Noite') => void;
}

export default function RegistrarGanhos({ onAdicionarGanho }: RegistrarGanhosProps) {
  const [valor, setValor] = useState('');
  const [turno, setTurno] = useState<'Manhã' | 'Noite'>('Manhã');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valorNum = parseFloat(valor);
    if (valorNum > 0) {
      onAdicionarGanho(valorNum, turno);
      setValor('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Plus className="w-6 h-6 text-green-600" />
        Registrar Ganhos
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valor Ganho
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-lg"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Turno
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setTurno('Manhã')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
                turno === 'Manhã'
                  ? 'bg-yellow-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Sun className="w-5 h-5" />
              Manhã
            </button>
            <button
              type="button"
              onClick={() => setTurno('Noite')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
                turno === 'Noite'
                  ? 'bg-indigo-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Moon className="w-5 h-5" />
              Noite
            </button>
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Adicionar Ganho
        </motion.button>
      </form>
    </motion.div>
  );
}
