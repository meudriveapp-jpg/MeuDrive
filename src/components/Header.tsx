import { Car, Calendar, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  dataAtual: string;
  totalMes: number;
}

export default function Header({ dataAtual, totalMes }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Painel do Motorista
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">{dataAtual}</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <DollarSign className="w-5 h-5 text-blue-600" />
              <div className="text-left">
                <p className="text-xs text-gray-600">Total do Mês</p>
                <p className="font-bold text-blue-600">
                  R$ {totalMes.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
