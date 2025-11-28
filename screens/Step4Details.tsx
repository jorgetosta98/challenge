import React from 'react';
import { ParticipantData } from '../types';

interface Step3DetailsProps {
  data: ParticipantData;
  onChange: (field: keyof ParticipantData, value: any) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Step4Details: React.FC<Step3DetailsProps> = ({ data, onChange, onNext, onPrev }) => {
  const [otherTech, setOtherTech] = React.useState('');
  const [showOtherInput, setShowOtherInput] = React.useState(false);

  const aiTechnologies = [
    'Lovable AI',
    'Cursor',
    'GitHub Copilot',
    'OpenAI API',
    'Claude API',
    'Gemini API',
    'LangChain',
    'n8n',
    'Bolt',
    'V0',
    'Replit AI',
    'ChatGPT',
    'Midjourney',
    'Stable Diffusion',
    'TensorFlow',
    'PyTorch',
    'Supabase',
    'IDE (VS Code, WebStorm, etc)'
  ];

  const toggleTechnology = (tech: string) => {
    const current = data.aiTechnologies || [];
    if (current.includes(tech)) {
      onChange('aiTechnologies', current.filter(t => t !== tech));
    } else {
      onChange('aiTechnologies', [...current, tech]);
    }
  };

  const addOtherTechnology = () => {
    if (otherTech.trim()) {
      const current = data.aiTechnologies || [];
      if (!current.includes(otherTech.trim())) {
        onChange('aiTechnologies', [...current, otherTech.trim()]);
      }
      setOtherTech('');
      setShowOtherInput(false);
    }
  };

  return (
    <div id="step-4" className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-4">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Etapa 4: Detalhes Técnicos</h2>
        <p className="text-text-muted mt-1 text-sm">Informações técnicas sobre seu projeto e as tecnologias de IA utilizadas.</p>
      </div>

      <form className="space-y-4">
        <div className="flex flex-col w-full">
          <p className="text-white text-sm font-medium leading-normal pb-2">Tecnologias de IA usadas</p>
          <div className="rounded-lg border border-border-dark bg-card-dark p-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {aiTechnologies.map((tech) => (
                <label 
                  key={tech}
                  className="flex items-center gap-2 cursor-pointer hover:bg-background-dark/50 p-2 rounded transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={data.aiTechnologies?.includes(tech) || false}
                    onChange={() => toggleTechnology(tech)}
                    className="checkbox-dark form-checkbox h-5 w-5 rounded border-2 border-gray-400 bg-card-dark text-white focus:ring-2 focus:ring-white/50 checked:bg-white checked:border-white cursor-pointer transition-all"
                  />
                  <span className="text-white text-xs font-normal">{tech}</span>
                </label>
              ))}
            </div>
            
            <div className="mt-3 pt-3 border-t border-border-dark">
              {!showOtherInput ? (
                <button
                  type="button"
                  onClick={() => setShowOtherInput(true)}
                  className="text-xs text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  Adicionar outra tecnologia
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={otherTech}
                    onChange={(e) => setOtherTech(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addOtherTechnology()}
                    placeholder="Nome da tecnologia"
                    className="flex-1 rounded-lg border-0 bg-background-dark py-1.5 px-3 text-white ring-1 ring-inset ring-border-dark placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary focus:outline-none text-xs"
                  />
                  <button
                    type="button"
                    onClick={addOtherTechnology}
                    className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors text-xs"
                  >
                    Adicionar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowOtherInput(false);
                      setOtherTech('');
                    }}
                    className="px-3 py-1.5 bg-card-dark text-gray-300 rounded-lg hover:bg-border-dark/80 transition-colors text-xs"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>

            {data.aiTechnologies && data.aiTechnologies.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border-dark">
                <p className="text-text-muted text-xs mb-2">Selecionadas: {data.aiTechnologies.length}</p>
                <div className="flex flex-wrap gap-1">
                  {data.aiTechnologies.map((tech) => (
                    <span 
                      key={tech}
                      className="inline-flex items-center gap-1 bg-primary/20 text-primary px-2 py-1 rounded text-xs"
                    >
                      {tech}
                      <button
                        type="button"
                        onClick={() => toggleTechnology(tech)}
                        className="hover:text-white transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <label className="flex flex-col w-full">
          <p className="text-white text-sm font-medium leading-normal pb-2">Regras de negócio principais</p>
          <textarea 
            className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-card-dark focus:border-primary min-h-24 placeholder:text-gray-500 p-3 text-sm font-normal leading-normal" 
            placeholder={`Liste as principais funcionalidades e lógicas do sistema. Ex:
- O usuário deve poder se cadastrar com email e senha.
- A IA deve analisar o texto e retornar um resumo de até 100 palavras.`}
            value={data.businessRules}
            onChange={(e) => onChange('businessRules', e.target.value)}
          ></textarea>
        </label>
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