import React from 'react';

const InfoSection: React.FC = () => {
  return (
    <div className="mt-12 space-y-8 text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Qual é a fórmula e como se calculam os juros compostos?</h2>
        <p className="mb-4">
          A fórmula dos juros compostos é:
        </p>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 inline-block mb-4 font-mono font-bold text-lg text-emerald-700">
          M = C (1+i)^t
        </div>
        <p className="mb-4">Na equação, cada letra se refere a um valor, onde:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>M</strong> é o valor final da transação, o montante acumulado.</li>
          <li><strong>C</strong> é o capital investido.</li>
          <li><strong>i</strong> é a taxa de juros.</li>
          <li><strong>t</strong> é o tempo em que o capital ficará aplicado ou sob empréstimo.</li>
        </ul>
        <p>
          Sem a ajuda de uma calculadora de juros compostos, fica um pouco mais complicado fazer as contas, mas não é impossível. Para que a equação faça sentido, é preciso selecionar um período de tempo e taxa de juros equivalentes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Diferenças entre juros simples e compostos</h2>
        <p className="mb-4">
          Os juros simples e compostos são tipos de juros cobrados em empréstimos ou investimentos. No entanto, os dois funcionam de formas diferentes.
        </p>
        <p className="mb-4">
          A principal diferença entre eles é que os <strong>juros simples</strong> incidem apenas em cima do capital inicial. Em outras palavras, os juros são calculados somente sob a quantia investida ou emprestada inicialmente.
        </p>
        <p className="mb-4">
          Por outro lado, os <strong>juros compostos</strong> incidem sobre o montante total. Ou seja, o juros é calculado não apenas em cima do capital inicial, mas também em cima dos juros que a aplicação já rendeu até então. É por isso que ele é chamado de juros sobre juros.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-xl font-bold text-blue-800 mb-3">Juros Simples</h3>
            <ul className="list-disc pl-5 space-y-2 text-blue-900">
              <li>Formam uma reta linear (ex.: 100, 110, 120...);</li>
              <li>Calculados apenas sobre o valor principal;</li>
              <li>São iguais ao longo do tempo (em valor nominal);</li>
              <li>Crescimento constante e mais lento.</li>
            </ul>
          </div>
          <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">Juros Compostos</h3>
            <ul className="list-disc pl-5 space-y-2 text-emerald-900">
              <li>Formam uma curva ascendente exponencial;</li>
              <li>Calculados sobre o valor principal + juros acumulados;</li>
              <li>Crescentes em termos reais e nominais;</li>
              <li>O famoso "efeito bola de neve" a seu favor.</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">O poder do tempo</h2>
        <p className="mb-4">
          Para exemplificar a diferença, vamos considerar um investimento de R$ 5.000 com juros de 1% ao mês, em diferentes prazos:
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left font-semibold text-gray-600">Prazo</th>
                <th className="py-3 px-4 text-left font-semibold text-gray-600">Juros Simples</th>
                <th className="py-3 px-4 text-left font-semibold text-gray-600">Juros Compostos</th>
                <th className="py-3 px-4 text-left font-semibold text-emerald-600">Diferença</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="py-3 px-4">5 anos</td>
                <td className="py-3 px-4">R$ 8.000,00</td>
                <td className="py-3 px-4 font-semibold">R$ 9.083,48</td>
                <td className="py-3 px-4 text-emerald-600">+ R$ 1.083,48</td>
              </tr>
              <tr>
                <td className="py-3 px-4">10 anos</td>
                <td className="py-3 px-4">R$ 11.000,00</td>
                <td className="py-3 px-4 font-semibold">R$ 16.501,93</td>
                <td className="py-3 px-4 text-emerald-600">+ R$ 5.501,93</td>
              </tr>
              <tr>
                <td className="py-3 px-4">20 anos</td>
                <td className="py-3 px-4">R$ 17.000,00</td>
                <td className="py-3 px-4 font-semibold">R$ 54.462,77</td>
                <td className="py-3 px-4 text-emerald-600">+ R$ 37.462,77</td>
              </tr>
              <tr>
                <td className="py-3 px-4">30 anos</td>
                <td className="py-3 px-4">R$ 23.000,00</td>
                <td className="py-3 px-4 font-semibold">R$ 179.748,21</td>
                <td className="py-3 px-4 text-emerald-600">+ R$ 156.748,21</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default InfoSection;
