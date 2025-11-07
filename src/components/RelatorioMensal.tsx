import { motion } from 'framer-motion';
import { FileText, Download, CheckCircle, XCircle } from 'lucide-react';
import { DadosDiarios } from '../types';

interface RelatorioMensalProps {
  dados: DadosDiarios[];
}

export default function RelatorioMensal({ dados }: RelatorioMensalProps) {
  const exportarCSV = () => {
    const headers = ['Dia', 'Ganhos', 'Despesas', 'Lucro Líquido', 'Meta Atingida'];
    const rows = dados.map(d => [
      d.dia,
      d.ganhos.toFixed(2),
      d.despesas.toFixed(2),
      d.lucro.toFixed(2),
      d.metaAtingida ? 'Sim' : 'Não'
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-mensal-${new Date().toISOString().slice(0, 7)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <FileText className="w-6 h-6 text-blue-600" />
          Relatório Mensal
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportarCSV}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          Exportar CSV
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Dia</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Ganhos</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Despesas</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Lucro</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {dados.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">
                  Nenhum dado registrado ainda
                </td>
              </tr>
            ) : (
              dados.map((dado, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-gray-900">{dado.dia}</td>
                  <td className="py-3 px-4 text-right text-green-600 font-medium">
                    R$ {dado.ganhos.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right text-orange-600 font-medium">
                    R$ {dado.despesas.toFixed(2)}
                  </td>
                  <td className={`py-3 px-4 text-right font-bold ${
                    dado.lucro >= 0 ? 'text-blue-600' : 'text-red-600'
                  }`}>
                    R$ {dado.lucro.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {dado.metaAtingida ? (
                      <CheckCircle className="w-5 h-5 text-green-600 inline-block" />
                    ) : (
                      <XCircle className="w-5 h-5 text-gray-400 inline-block" />
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
