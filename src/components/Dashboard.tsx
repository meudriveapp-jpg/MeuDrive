import { motion } from 'framer-motion';
import { Target, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface DashboardProps {
  metaDiaria: number;
  ganhosDia: number;
  despesasDia: number;
  lucroLiquido: number;
}

export default function Dashboard({
  metaDiaria,
  ganhosDia,
  despesasDia,
  lucroLiquido,
}: DashboardProps) {
  const progressoMeta = (ganhosDia / metaDiaria) * 100;
  const metaAtingida = ganhosDia >= metaDiaria;

  const cards = [
    {
      title: 'Meta Diária',
      value: metaDiaria,
      icon: Target,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Ganhos do Dia',
      value: ganhosDia,
      icon: TrendingUp,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Despesas do Dia',
      value: despesasDia,
      icon: TrendingDown,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Lucro Líquido',
      value: lucroLiquido,
      icon: DollarSign,
      color: lucroLiquido >= 0 ? 'bg-green-500' : 'bg-red-500',
      bgColor: lucroLiquido >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${card.bgColor} rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">{card.title}</h3>
              <div className={`${card.color} p-2 rounded-lg`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              R$ {card.value.toFixed(2)}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">
            Progresso da Meta
          </h3>
          <span className={`text-sm font-bold ${metaAtingida ? 'text-green-600' : 'text-gray-600'}`}>
            {progressoMeta.toFixed(0)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progressoMeta, 100)}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full rounded-full ${
              metaAtingida ? 'bg-green-500' : 'bg-blue-500'
            }`}
          />
        </div>
        {metaAtingida && (
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 text-green-600 font-semibold text-center text-lg"
          >
            🎉 Meta atingida! Parabéns!
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
