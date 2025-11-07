import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DadosDiarios } from '../types';

interface GraficoDesempenhoProps {
  dados: DadosDiarios[];
}

export default function GraficoDesempenho({ dados }: GraficoDesempenhoProps) {
  const dadosGrafico = dados.slice(-7);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Desempenho dos Últimos 7 Dias
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={dadosGrafico}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="dia" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
            formatter={(value: number) => `R$ ${value.toFixed(2)}`}
          />
          <Legend />
          <Bar dataKey="ganhos" fill="#10b981" name="Ganhos" radius={[8, 8, 0, 0]} />
          <Bar dataKey="despesas" fill="#f59e0b" name="Despesas" radius={[8, 8, 0, 0]} />
          <Bar dataKey="lucro" fill="#3b82f6" name="Lucro Líquido" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
