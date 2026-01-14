
import React from 'react';
import { Button } from './components/Button';
import { Section } from './components/Section';
import { FAQ } from './components/FAQ';
import { ICONS } from './constants';

const App: React.FC = () => {
  const handleCTA = () => {
    window.open('https://chk.eduzz.com/6W485RAN0Z', '_blank');
  };

  return (
    <div className="min-h-screen pt-10 md:pt-12 bg-neutral-50">
      {/* BANNER FIXO DE ATENÇÃO */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-red-600 text-white py-2 md:py-3 px-4 text-center font-bold text-sm md:text-base shadow-lg uppercase tracking-tight">
        ✨ Hoje apenas 5 vagas por R$37, com garantia total! ✨
      </div>

      {/* DOBRA 1 – PROMESSA INICIAL E CTA */}
      <header className="relative bg-black overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516589174184-c6852661446c?auto=format&fit=crop&q=80&w=2000" 
            alt="Conceito de cura" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center pt-8">
          <div className="inline-block px-4 py-1 rounded-full bg-[#08A71E]/20 border border-[#08A71E]/30 text-[#08A71E] font-medium mb-6 animate-fade-in">
            Sessão Exclusiva Individual
          </div>
          <h1 className="font-serif text-4xl md:text-7xl text-white mb-6 leading-tight">
            Liberte-se de um Relacionamento Narcisista em <span className="text-[#08A71E]">Apenas 1 Sessão</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 mb-10 max-w-3xl mx-auto">
            Recupere sua autoestima e rompa o ciclo de sofrimento sem precisar reviver traumas ou passar anos em terapia.
          </p>
          
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 inline-block mb-10">
            <p className="text-[#08A71E] font-bold text-xl mb-4">
              ✨ Investimento Único: Apenas R$37 ✨
            </p>
            <Button onClick={handleCTA} pulse className="px-12 py-5 shadow-[#08A71E]/30">
              Quero Agendar Minha Sessão Agora
            </Button>
          </div>
          
          <div className="flex flex-col items-center justify-center gap-4 text-neutral-400 animate-fade-in">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 42}/64/64`} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black shadow-lg" alt="mulher assistida" />
                ))}
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(i => <ICONS.Star key={i} />)}
                  <span className="text-white font-bold ml-2 text-lg">4.9/5</span>
                </div>
                <p className="text-sm md:text-base font-medium">+300 mulheres atendidas com sucesso</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* DOBRA 2 – BULLETS COM BENEFÍCIOS IMEDIATOS */}
      <Section className="bg-neutral-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <ICONS.Zap />, title: "Alívio imediato", text: "Sinta o peso saindo dos seus ombros logo nos primeiros minutos." },
            { icon: <ICONS.Shield />, title: "Rompimento de Vínculo", text: "Técnicas práticas para quebrar as correntes emocionais com o narcisista." },
            { icon: <ICONS.Heart />, title: "Autoestima Restaurada", text: "Volte a se olhar no espelho com orgulho e segurança." },
            { icon: <ICONS.Check />, title: "Fim da Culpa", text: "Exercício exclusivo para eliminar a sensação de responsabilidade pelo abuso." },
            { icon: <ICONS.Clock />, title: "Foco no Agora", text: "Não passamos anos revivendo o passado; focamos na sua libertação atual." },
            { icon: <ICONS.Shield />, title: "Garantia Total", text: "Se não sentir evolução, devolvemos seu dinheiro integralmente." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-start gap-4 border border-neutral-200">
              <div className="p-3 bg-[#08A71E]/10 rounded-lg">{item.icon}</div>
              <h3 className="text-xl font-bold text-neutral-800">{item.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button onClick={handleCTA} className="bg-[#08A71E] hover:bg-[#068a18]">Agende sua Sessão por Apenas R$37</Button>
        </div>
      </Section>

      {/* DOBRA 3 – VISUALIZAÇÃO DO PRODUTO */}
      <Section dark className="bg-black">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-serif text-3xl md:text-5xl mb-8">Como funciona a sua experiência</h2>
            <ul className="space-y-6 text-white">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-[#08A71E]/20 p-1 rounded-full"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Sessão Online e Individual</h4>
                  <p className="text-neutral-300">Via videochamada (Google Meet ou Zoom), no conforto e segurança do seu lar.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-[#08A71E]/20 p-1 rounded-full"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Atendimento Humanizado</h4>
                  <p className="text-neutral-300">Ambiente acolhedor e totalmente sem julgamentos para você se sentir ouvida.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-[#08A71E]/20 p-1 rounded-full"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Material Pós-Sessão</h4>
                  <p className="text-neutral-300">Exercícios práticos enviados logo após a sessão para consolidar os resultados.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-[#08A71E]/10 blur-2xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=800" 
              alt="Sessão de Terapia Online" 
              className="relative rounded-2xl shadow-2xl border-4 border-neutral-800"
            />
          </div>
        </div>
      </Section>

      {/* DOBRA 4 – EXPLICAÇÃO DO MÉTODO */}
      <Section className="bg-neutral-100">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-black mb-6">Sessão Terapêutica de Libertação: Rápida, Profunda e Sem Trauma</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto italic">
            "Não se trata de uma terapia longa, nem de conversa superficial. Esta é uma abordagem focada no que importa."
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { num: "01", title: "Compreensão e Validação", text: "Validamos sua dor e identificamos os padrões do abuso sem precisar dissecar cada memória dolorosa." },
            { num: "02", title: "Ruptura de Vínculo", text: "Utilizamos técnicas de dessensibilização emocional para que a imagem do narcisista perca o poder sobre você." },
            { num: "03", title: "Reestruturação", text: "Construímos uma nova base de autoestima focada nas suas forças internas e talentos naturais." }
          ].map((item, idx) => (
            <div key={idx} className="relative group p-8 rounded-2xl bg-white border border-neutral-200 hover:shadow-xl transition-all">
              <span className="text-6xl font-black text-neutral-100 group-hover:text-[#08A71E]/10 absolute top-4 right-8 transition-colors">{item.num}</span>
              <h3 className="text-2xl font-bold text-black mb-4 relative z-10">{item.title}</h3>
              <p className="text-neutral-600 leading-relaxed relative z-10">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* DOBRA 5 – O QUE VOCÊ VAI RECEBER */}
      <Section className="bg-white overflow-hidden relative border-y border-neutral-100">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#08A71E]/5 rounded-full blur-3xl"></div>
        <div className="flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1 order-2 md:order-1">
             <div className="bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-2xl text-white">
               <h3 className="text-2xl font-bold mb-6 text-[#08A71E]">Pacote Completo de Libertação:</h3>
               <ul className="space-y-4">
                 <li className="flex items-center gap-3">
                   <ICONS.Check /><span className="text-lg">1 Sessão Terapêutica (Individual, 60min)</span>
                 </li>
                 <li className="flex items-center gap-3">
                   <ICONS.Check /><span className="text-lg">Bônus: Exercício "Reprogramação da Culpa"</span>
                 </li>
                 <li className="flex items-center gap-3">
                   <ICONS.Check /><span className="text-lg">PDF: Roteiro de Retomada da Autoestima</span>
                 </li>
                 <li className="flex items-center gap-3">
                   <ICONS.Check /><span className="text-lg">Guia de Manejo de Gatilhos e Recaídas</span>
                 </li>
               </ul>
               <div className="mt-8 pt-8 border-t border-neutral-800 flex flex-col items-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-neutral-400 line-through decoration-red-600 decoration-2 text-lg">De R$297</span>
                    <span className="text-5xl font-extrabold text-white tracking-tighter">R$37</span>
                  </div>
                  <Button onClick={handleCTA} className="w-full bg-[#08A71E] hover:bg-[#068a18]">Sim! Quero essa Sessão por R$37</Button>
               </div>
             </div>
           </div>
           <div className="flex-1 order-1 md:order-2">
             <h2 className="font-serif text-3xl md:text-5xl mb-6 text-black">Investimento simbólico, transformação real</h2>
             <p className="text-lg text-black mb-8 leading-relaxed font-medium">
               Eu escolhi esse valor de R$37 para que nenhuma mulher precise continuar sofrendo por falta de recursos. É menos do que um lanche para ter sua vida de volta.
             </p>
             <div className="flex items-center gap-4 bg-[#08A71E]/10 p-4 rounded-xl border border-[#08A71E]/20">
               <ICONS.Shield />
               <p className="text-sm font-bold text-black">Pagamento Seguro via Criptografia de Ponta a Ponta</p>
             </div>
           </div>
        </div>
      </Section>

      {/* DOBRA 6 & 7 – DIFERENCIAIS E MATERIAIS */}
      <Section className="bg-[#08A71E]/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-8">Um Método Exclusivo para Mulheres Reais</h2>
          <p className="text-xl text-neutral-600 mb-12">
            Baseado na combinação de <span className="font-bold text-[#08A71E]">Inteligência Emocional e Análise Comportamental</span>, focamos em gerar resultados rápidos sem o sofrimento prolongado da terapia convencional.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl border border-[#08A71E]/20 flex items-center gap-4 hover:border-[#08A71E] shadow-sm transition-all">
              <div className="text-[#08A71E] font-bold bg-[#08A71E]/10 p-2 rounded">PDF</div>
              <p className="text-left font-medium text-neutral-800">Resumo da sessão e próximos passos</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-[#08A71E]/20 flex items-center gap-4 hover:border-[#08A71E] shadow-sm transition-all">
              <div className="text-[#08A71E] font-bold bg-[#08A71E]/10 p-2 rounded">Acesso</div>
              <p className="text-left font-medium text-neutral-800">Material "Limpeza Emocional de Relacionamentos"</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-[#08A71E]/20 flex items-center gap-4 hover:border-[#08A71E] shadow-sm transition-all">
              <div className="text-[#08A71E] font-bold bg-[#08A71E]/10 p-2 rounded">Check</div>
              <p className="text-left font-medium text-neutral-800">Checklist de limites saudáveis para futuras relações</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-[#08A71E]/20 flex items-center gap-4 hover:border-[#08A71E] shadow-sm transition-all">
              <div className="text-[#08A71E] font-bold bg-[#08A71E]/10 p-2 rounded">Help</div>
              <p className="text-left font-medium text-neutral-800">Orientação emocional para momentos críticos</p>
            </div>
          </div>
        </div>
      </Section>

      {/* DOBRA 8 – DEPOIMENTOS REAIS */}
      <Section className="bg-neutral-100">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-black mb-4">O que dizem quem já passou pela sessão</h2>
          <div className="flex justify-center mb-4">
            {[1, 2, 3, 4, 5].map(i => <ICONS.Star key={i} />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm italic text-neutral-700 relative border border-neutral-200">
             <span className="text-5xl text-[#08A71E]/20 absolute -top-4 -left-2">"</span>
             "A sessão com a Daiane me libertou de anos de culpa e confusão. Em 1 hora, eu enxerguei o que nenhuma terapia anterior mostrou."
             <div className="mt-6 not-italic font-bold text-black border-t border-neutral-100 pt-4">— Carla M.</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm italic text-neutral-700 relative border border-neutral-200">
             <span className="text-5xl text-[#08A71E]/20 absolute -top-4 -left-2">"</span>
             "Saí da sessão me sentindo viva, forte, dona de mim. Recomendo a toda mulher que já amou quem não merecia."
             <div className="mt-6 not-italic font-bold text-black border-t border-neutral-100 pt-4">— Juliane R.</div>
          </div>
        </div>
      </Section>

      {/* DOBRA 9 & 10 – JORNADA E DIFERENCIAIS */}
      <Section className="bg-white">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="font-serif text-3xl md:text-5xl mb-8">Por que esse método é diferente?</h2>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors border border-neutral-200">
                <div className="text-red-500 font-bold text-xl">✕</div>
                <p className="text-neutral-600"><span className="font-bold text-black">Sem reviver traumas:</span> Não precisamos que você conte cada detalhe doloroso para te ajudar.</p>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors border border-neutral-200">
                <div className="text-red-500 font-bold text-xl">✕</div>
                <p className="text-neutral-600"><span className="font-bold text-black">Sem análises infinitas:</span> Você não precisa entender a mente do narcisista, precisa entender a SUA força.</p>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors border border-neutral-200">
                <div className="text-red-500 font-bold text-xl">✕</div>
                <p className="text-neutral-600"><span className="font-bold text-black">Sem esperas:</span> Resultados imediatos na primeira hora de conversa.</p>
              </div>
            </div>
            <Button onClick={handleCTA} className="mt-10 bg-[#08A71E] hover:bg-[#068a18]">Quero iniciar minha libertação agora</Button>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="bg-black text-white p-6 rounded-2xl flex flex-col justify-between hover:bg-[#08A71E] transition-colors group border border-neutral-800">
              <span className="text-3xl font-bold group-hover:text-white">1</span>
              <p className="font-medium">Entenda seu trauma sem sofrimento</p>
            </div>
            <div className="bg-neutral-800 text-white p-6 rounded-2xl flex flex-col justify-between hover:bg-[#08A71E] transition-colors group border border-neutral-700">
              <span className="text-3xl font-bold group-hover:text-white">2</span>
              <p className="font-medium">Recupere sua confiança em si mesma</p>
            </div>
            <div className="bg-neutral-800 text-white p-6 rounded-2xl flex flex-col justify-between hover:bg-[#08A71E] transition-colors group border border-neutral-700">
              <span className="text-3xl font-bold group-hover:text-white">3</span>
              <p className="font-medium">Diga adeus à dependência emocional</p>
            </div>
            <div className="bg-black text-white p-6 rounded-2xl flex flex-col justify-between hover:bg-[#08A71E] transition-colors group border border-neutral-800">
              <span className="text-3xl font-bold group-hover:text-white">4</span>
              <p className="font-medium">Reconstrua sua identidade real</p>
            </div>
          </div>
        </div>
      </Section>

      {/* DOBRA 11 – GARANTIA TOTAL */}
      <Section className="bg-[#08A71E]/10 border-y border-[#08A71E]/30">
        <div className="max-w-3xl mx-auto text-center">
          <img 
            src="https://i.imgur.com/tamCrmW.png" 
            alt="Selo de Satisfação Garantida" 
            className="w-48 h-48 mx-auto mb-8 object-contain"
          />
          <h2 className="font-serif text-3xl md:text-5xl text-black mb-6">Sua Satisfação é Minha Prioridade</h2>
          <p className="text-xl text-neutral-700 mb-10">
            Se a sessão não te ajudar a ver uma saída, ou se você sentir que não foi o que esperava, <span className="font-bold text-black">devolvemos 100% do seu dinheiro</span>. Simples assim.
          </p>
          <div className="p-4 bg-white rounded-xl border border-[#08A71E]/20 inline-block mb-10 shadow-md">
            <p className="text-[#08A71E] font-bold">Zero risco. 100% de confiança.</p>
          </div>
          <br />
          <Button onClick={handleCTA} className="bg-[#08A71E] hover:bg-[#068a18] border-none shadow-xl">Agendar com Garantia Total</Button>
        </div>
      </Section>

      {/* DOBRA 12 – FAQ */}
      <Section id="faq" className="bg-[#08A71E]/5">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-black mb-4">Perguntas Frequentes</h2>
          <p className="text-neutral-600 font-medium">Tudo o que você precisa saber antes de agendar</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <FAQ items={[
            { question: "Preciso ter experiência com terapia?", answer: "Não. Essa sessão é para qualquer mulher que passou por um relacionamento abusivo, mesmo que nunca tenha feito terapia na vida." },
            { question: "E se eu ainda me sentir presa ao meu ex?", answer: "Essa sessão foi criada exatamente para isso: te ajudar a romper esse vínculo emocional através de técnicas de dessensibilização." },
            { question: "O que acontece após a compra?", answer: "Após a confirmação, você será redirecionada para escolher o melhor horário na agenda e receberá todas as instruções por e-mail." },
            { question: "E se eu não gostar?", answer: "Basta pedir reembolso dentro do prazo legal e devolvemos 100% do valor, sem perguntas ou burocracia." },
            { question: "A sessão é gravada?", answer: "Apenas se você autorizar para sua própria revisão. A privacidade é 100% garantida sob sigilo profissional." }
          ]} />
        </div>
      </Section>

      {/* DOBRA 13 – SOBRE A TERAPEUTA */}
      <Section className="bg-white text-black border-t border-neutral-100">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-64 h-64 md:w-80 md:h-80 relative flex-shrink-0">
             <div className="absolute inset-0 bg-[#08A71E] rounded-3xl rotate-6 opacity-10 shadow-2xl"></div>
             <img 
              src="https://i.imgur.com/R01P9TT.png" 
              alt="Daiane Brasil" 
              className="relative inset-0 w-full h-full object-cover rounded-3xl shadow-xl border-4 border-neutral-100"
            />
          </div>
          <div className="flex-1">
            <h2 className="font-serif text-3xl md:text-5xl text-black mb-6">Quem é Daiane Brasil</h2>
            <p className="text-lg text-black mb-6 leading-relaxed">
              Terapeuta especializada em traumas relacionais, com formação em Inteligência Emocional e Análise Comportamental.
            </p>
            <p className="text-lg text-black mb-8 leading-relaxed">
              Com mais de <span className="font-bold text-[#08A71E]">300 mulheres atendidas</span>, sua abordagem é reconhecida pela profundidade, acolhimento e capacidade de gerar resultados rápidos e duradouros, focando no resgate da identidade feminina pós-abuso.
            </p>
            <div className="flex gap-4">
               <div className="bg-neutral-50 p-4 rounded-xl shadow-sm text-center border border-neutral-200">
                 <div className="text-2xl font-bold text-[#08A71E]">300+</div>
                 <div className="text-xs text-neutral-500 uppercase font-bold">Mulheres Livres</div>
               </div>
               <div className="bg-neutral-50 p-4 rounded-xl shadow-sm text-center border border-neutral-200">
                 <div className="text-2xl font-bold text-[#08A71E]">5.0</div>
                 <div className="text-xs text-neutral-500 uppercase font-bold">Avaliação</div>
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* RODAPÉ */}
      <footer className="bg-black text-neutral-400 py-12 px-4 md:px-8 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-white font-serif text-2xl mb-2">Libertação Emocional</h3>
            <p className="text-sm max-w-xs text-neutral-500">Ajudando mulheres a romperem o ciclo do narcisismo e recuperarem suas vidas.</p>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-[#08A71E] transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-[#08A71E] transition-colors">Termos de Uso</a>
            <a 
              href="https://wa.me/5541997400579" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#08A71E] transition-colors"
            >
              Contato
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-neutral-800 text-center text-xs">
          <p>© 2024 Daiane Brasil. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* STICKY CTA MOBILE */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-neutral-200 z-50 shadow-2xl">
        <Button onClick={handleCTA} className="w-full text-sm py-3 bg-[#08A71E] shadow-[#08A71E]/30">Agendar Agora por R$37</Button>
      </div>
    </div>
  );
};

export default App;
