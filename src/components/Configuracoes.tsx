import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Save } from 'lucide-react';
import { Config } from '../types';

interface ConfiguracoesProps {
  config: Config;
  onSalvarConfig: (config: Config) => void;
}

export default function Configuracoes({ config, onSalvarConfig }: ConfiguracoesProps) {
  const [metaDiaria, setMetaDiaria] = useState(config.metaDiaria.toString());
  const [combustivelMedio, setCombustivelMedio] = useState(config.combustivelMedio.toString());
  const [aluguelSemanal, setAluguelSemanal] = useState(config.aluguelSemanal.toString());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSalvarConfig({
      metaDiaria: parseFloat(metaDiaria),
      combustivelMedio: parseFloat(combustivelMedio),
      aluguelSemanal: parseFloat(aluguelSemanal),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Settings className="w-6 h-6 text-gray-700" />
        Configurações Rápidas
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Meta Diária
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={metaDiaria}
              onChange={(e) => setMetaDiaria(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gasto Médio com Combustível (diário)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={combustivelMedio}
              onChange={(e) => setCombustivelMedio(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Aluguel Semanal
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              R$
            </span>
            <input
              type="number"
              step="0.01"
              value={aluguelSemanal}
              onChange={(e) => setAluguelSemanal(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              required
            />
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Salvar Configurações
        </motion.button>
      </form>
    </motion.div>
  );
}
