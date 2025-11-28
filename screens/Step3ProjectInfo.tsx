import React from 'react';
import { ParticipantData } from '../types';

interface Step3ProjectInfoProps {
  data: ParticipantData;
  onChange: (field: keyof ParticipantData, value: any) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Step3ProjectInfo: React.FC<Step3ProjectInfoProps> = ({ data, onChange, onNext, onPrev }) => {
  return (
    <div id="step-3" className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-4">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Etapa 3: Informações do Projeto</h2>
        <p className="text-text-muted mt-1 text-sm">Conte-nos mais sobre seu aplicativo e o problema que ele resolve.</p>
      </div>

      <form className="space-y-5">
        {/* 1. Sobre o Aplicativo */}
        <div className="space-y-3">
          <h3 className="text-white text-base font-bold">1. Sobre o Aplicativo</h3>
          
          <div>
            <label className="block text-sm font-medium text-white mb-2">Seu aplicativo será:</label>
            <div className="flex gap-3">
              {['Web', 'Mobile', 'Ambos'].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="appType"
                    value={type}
                    checked={data.appType === type}
                    onChange={(e) => onChange('appType', e.target.value)}
                    className="w-4 h-4 text-white border-gray-400 focus:ring-white/50"
                  />
                  <span className="text-white text-sm">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {(data.appType === 'Mobile' || data.appType === 'Ambos') && (
            <div>
              <label className="block text-sm font-medium text-white mb-2">Se mobile, como pretende disponibilizar?</label>
              <div className="flex gap-3">
                {['APK/IPA', 'PWA', 'Ambos', 'Link'].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="mobileDeployment"
                      value={type}
                      checked={data.mobileDeployment === type}
                      onChange={(e) => onChange('mobileDeployment', e.target.value)}
                      className="w-4 h-4 text-white border-gray-400 focus:ring-white/50"
                    />
                    <span className="text-white text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-white mb-2">Seu app será responsivo (funcionará bem em diferentes telas)?</label>
            <div className="flex gap-3">
              {['Sim', 'Não', 'Parcialmente'].map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="isResponsive"
                    value={option}
                    checked={data.isResponsive === option}
                    onChange={(e) => onChange('isResponsive', e.target.value)}
                    className="w-4 h-4 text-white border-gray-400 focus:ring-white/50"
                  />
                  <span className="text-white text-sm">{option}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Nicho e Contexto */}
        <div className="space-y-3 pt-3 border-t border-border-dark">
          <h3 className="text-white text-base font-bold">2. Nicho e Contexto</h3>
          
          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Qual nicho seu app atende?</p>
            <input 
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary h-10 placeholder:text-gray-500 px-3 text-sm font-normal leading-normal" 
              placeholder="Ex: saúde, educação, finanças, produtividade, imobiliário, vendas, RH, marketing, logística" 
              value={data.niche}
              onChange={(e) => onChange('niche', e.target.value)}
            />
          </label>

          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Por que escolheu esse nicho?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Explique sua motivação para trabalhar nesse segmento"
              value={data.whyNiche}
              onChange={(e) => onChange('whyNiche', e.target.value)}
            ></textarea>
          </label>
        </div>

        {/* 3. Problema */}
        <div className="space-y-3 pt-3 border-t border-border-dark">
          <h3 className="text-white text-base font-bold">3. Problema</h3>
          
          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Qual dor específica seu app resolve?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Descreva claramente o problema que o aplicativo aborda"
              value={data.specificPain}
              onChange={(e) => onChange('specificPain', e.target.value)}
            ></textarea>
          </label>

          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Por que essa dor existe?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Explique a origem do problema ou o contexto que faz ele acontecer"
              value={data.whyPainExists}
              onChange={(e) => onChange('whyPainExists', e.target.value)}
            ></textarea>
          </label>

          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Como os usuários lidam com essa dor hoje?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Quais alternativas, soluções improvisadas ou apps eles usam atualmente?"
              value={data.currentSolution}
              onChange={(e) => onChange('currentSolution', e.target.value)}
            ></textarea>
          </label>
        </div>

        {/* 4. Solução */}
        <div className="space-y-3 pt-3 border-t border-border-dark">
          <h3 className="text-white text-base font-bold">4. Solução</h3>
          
          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">O que torna sua solução diferente das que já existem?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Descreva seu diferencial competitivo"
              value={data.differentiator}
              onChange={(e) => onChange('differentiator', e.target.value)}
            ></textarea>
          </label>

          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Quais funcionalidades são essenciais para resolver esse problema?</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Liste as principais funcionalidades do app"
              value={data.essentialFeatures}
              onChange={(e) => onChange('essentialFeatures', e.target.value)}
            ></textarea>
          </label>
        </div>

        {/* 5. Público-Alvo */}
        <div className="space-y-3 pt-3 border-t border-border-dark">
          <h3 className="text-white text-base font-bold">5. Público-Alvo</h3>
          
          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Quem é o público-alvo do seu aplicativo?</p>
            <input 
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary h-10 placeholder:text-gray-500 px-3 text-sm font-normal leading-normal" 
              placeholder="Ex: desenvolvedores, estudantes, profissionais de marketing, corretores, jovens empreendedores" 
              value={data.targetAudience}
              onChange={(e) => onChange('targetAudience', e.target.value)}
            />
          </label>

          <label className="flex flex-col w-full">
            <p className="text-white text-sm font-medium leading-normal pb-2">Descreva a solução proposta (resumo geral)</p>
            <textarea 
              className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-20 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
              placeholder="Como seu app resolve o problema descrito acima?"
              value={data.solution}
              onChange={(e) => onChange('solution', e.target.value)}
            ></textarea>
          </label>
        </div>
      </form>

      <div className="flex justify-between pt-4 mt-4 border-t border-border-dark">
        <button 
          onClick={onPrev}
          className="flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-semibold text-gray-300 transition-colors duration-200 hover:bg-white/10"
          type="button"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Anterior
        </button>
        <button 
          onClick={onNext}
          className="flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 text-sm font-semibold text-background-dark transition-colors duration-200 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-background-dark"
          type="button"
        >
          Próximo
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
