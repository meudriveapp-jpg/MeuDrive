import { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Ganho, Despesa, Config, DadosDiarios } from './types';
import LandingPage from './components/LandingPage';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RegistrarGanhos from './components/RegistrarGanhos';
import RegistrarDespesas from './components/RegistrarDespesas';
import GraficoDesempenho from './components/GraficoDesempenho';
import RotinaMotorista from './components/RotinaMotorista';
import Configuracoes from './components/Configuracoes';
import RelatorioMensal from './components/RelatorioMensal';

function App() {
  const [mostrarPainel, setMostrarPainel] = useState(false);
  const [ganhos, setGanhos] = useLocalStorage<Ganho[]>('ganhos', []);
  const [despesas, setDespesas] = useLocalStorage<Despesa[]>('despesas', []);
  const [config, setConfig] = useLocalStorage<Config>('config', {
    metaDiaria: 530,
    combustivelMedio: 200,
    aluguelSemanal: 1250,
  });

  const dataAtual = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const hoje = new Date().toISOString().split('T')[0];

  const ganhosHoje = ganhos
    .filter(g => g.data === hoje)
    .reduce((acc, g) => acc + g.valor, 0);

  const despesasHoje = despesas
    .filter(d => d.data === hoje)
    .reduce((acc, d) => acc + d.combustivel + d.aluguel + d.outras, 0);

  const lucroLiquido = ganhosHoje - despesasHoje;

  const mesAtual = new Date().toISOString().slice(0, 7);
  const totalMes = ganhos
    .filter(g => g.data.startsWith(mesAtual))
    .reduce((acc, g) => acc + g.valor, 0);

  const adicionarGanho = (valor: number, turno: 'Manhã' | 'Noite') => {
    const novoGanho: Ganho = {
      id: Date.now().toString(),
      valor,
      turno,
      data: hoje,
    };
    setGanhos([...ganhos, novoGanho]);
  };

  const adicionarDespesa = (combustivel: number, aluguel: number, outras: number) => {
    const novaDespesa: Despesa = {
      id: Date.now().toString(),
      combustivel,
      aluguel,
      outras,
      data: hoje,
    };
    setDespesas([...despesas, novaDespesa]);
  };

  const salvarConfig = (novaConfig: Config) => {
    setConfig(novaConfig);
  };

  const dadosDiarios: DadosDiarios[] = (() => {
    const diasUnicos = new Set([
      ...ganhos.map(g => g.data),
      ...despesas.map(d => d.data),
    ]);

    return Array.from(diasUnicos)
      .sort()
      .map(dia => {
        const ganhoDia = ganhos
          .filter(g => g.data === dia)
          .reduce((acc, g) => acc + g.valor, 0);

        const despesaDia = despesas
          .filter(d => d.data === dia)
          .reduce((acc, d) => acc + d.combustivel + d.aluguel + d.outras, 0);

        const lucro = ganhoDia - despesaDia;
        const metaAtingida = ganhoDia >= config.metaDiaria;

        return {
          dia: new Date(dia + 'T00:00:00').toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
          }),
          ganhos: ganhoDia,
          despesas: despesaDia,
          lucro,
          metaAtingida,
        };
      });
  })();

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }
  }, []);

  if (!mostrarPainel) {
    return <LandingPage onEnter={() => setMostrarPainel(true)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header dataAtual={dataAtual} totalMes={totalMes} />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <Dashboard
          metaDiaria={config.metaDiaria}
          ganhosDia={ganhosHoje}
          despesasDia={despesasHoje}
          lucroLiquido={lucroLiquido}
        />

        <div className="grid md:grid-cols-2 gap-6">
          <RegistrarGanhos onAdicionarGanho={adicionarGanho} />
          <RegistrarDespesas onAdicionarDespesa={adicionarDespesa} />
        </div>

        <GraficoDesempenho dados={dadosDiarios} />

        <div className="grid md:grid-cols-2 gap-6">
          <RotinaMotorista />
          <Configuracoes config={config} onSalvarConfig={salvarConfig} />
        </div>

        <RelatorioMensal dados={dadosDiarios} />
      </main>
    </div>
  );
}

export default App;
