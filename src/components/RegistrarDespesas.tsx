import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Fuel, Home, ShoppingBag } from 'lucide-react';

interface RegistrarDespesasProps {
  onAdicionarDespesa: (combustivel: number, aluguel: number, outras: number) => void;
}

export default function RegistrarDespesas({ onAdicionarDespesa }: RegistrarDespesasProps) {
  const [combustivel, setCombustivel] = useState('');
  const [aluguel, setAluguel] = useState('');
  const [outras, setOutras] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const combustivelNum = parseFloat(combustivel) || 0;
    const aluguelNum = parseFloat(aluguel) || 0;
    const outrasNum = parseFloat(outras) || 0;

    if (combustivelNum > 0 || aluguelNum > 0 || outrasNum > 0) {
      onAdicionarDespesa(combustivelNum, aluguelNum, outrasNum);
      setCombustivel('');
      setAluguel('');
      setOutras('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Minus className="w-6 h-6 text-orange-600" />
        Registrar Despesas
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Fuel className="w-4 h-4 text-orange-600" />
            Combustível
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={combustivel}
              onChange={(e) => setCombustivel(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Home className="w-4 h-4 text-orange-600" />
            Aluguel
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={aluguel}
              onChange={(e) => setAluguel(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-orange-600" />
            Outras Despesas
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={outras}
              onChange={(e) => setOutras(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="0.00"
            />
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Minus className="w-5 h-5" />
          Adicionar Despesa
        </motion.button>
      </form>
    </motion.div>
  );
}
