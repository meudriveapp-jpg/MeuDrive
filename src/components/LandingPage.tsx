import { motion } from 'framer-motion';
import { Car, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-blue-600 rounded-full mb-6"
          >
            <Car className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            Painel do Motorista
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 mb-8"
          >
            Seu controle financeiro diário, simples e inteligente.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-700 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Acompanhe seus ganhos, despesas e metas diárias.
            <br />
            Ideal para motoristas de app que querem lucro e organização.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnter}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Acessar Painel
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full mb-4">
              <DollarSign className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Controle de Ganhos</h3>
            <p className="text-gray-600 text-sm">Registre seus ganhos por turno e acompanhe em tempo real</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
              <TrendingUp className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Metas Diárias</h3>
            <p className="text-gray-600 text-sm">Defina e acompanhe suas metas de faturamento</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 rounded-full mb-4">
              <Car className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Gestão de Despesas</h3>
            <p className="text-gray-600 text-sm">Controle combustível, aluguel e outras despesas</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
