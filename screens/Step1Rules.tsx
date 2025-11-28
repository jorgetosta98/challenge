import React from 'react';
import { WizardStep } from '../types';

interface Step1RulesProps {
  onNext: () => void;
}

export const Step1Rules: React.FC<Step1RulesProps> = ({ onNext }) => {
  return (
    <div id="step-1" className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-4">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Etapa 1: Regras e Informações</h2>
        <p className="text-text-muted mt-1 text-sm">Leia com atenção as regras e critérios da competição.</p>
      </div>

      <div className="space-y-2">
        {[
          { 
            id: 'objetivo', 
            title: '1. Objetivo da Competição', 
            content: (
              <div className="space-y-2">
                <p>Estimular inovação, aprendizado e criatividade do time de desenvolvimento por meio da criação de um aplicativo funcional, utilizando qualquer tecnologia ou ferramenta baseada em IA, como:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Lovable AI</li>
                  <li>Cursos / plataformas de IA</li>
                  <li>Ferramentas no-code/low-code com IA</li>
                  <li>Modelos de IA para backend, geração de código, UI, banco de dados etc.</li>
                </ul>
              </div>
            )
          },
          { 
            id: 'regras', 
            title: '2. Regras Oficiais', 
            content: (
              <div className="space-y-2">
                <div>
                  <p className="font-semibold text-white mb-1">2.1 Participação</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Cada participante pode criar apenas 1 aplicação (web ou mobile)</li>
                    <li>Pode participar qualquer membro do time de desenvolvimento</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">2.2 Tecnologias Permitidas</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Qualquer ferramenta que use IA para gerar, automatizar, sugerir ou construir partes do aplicativo</li>
                    <li>Exemplos: Lovable, Bolt, Cursor, GitHub Copilot, Replit AI, V0, etc.</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">2.3 Requisitos Obrigatórios</p>
                  <p className="mb-1">O aplicativo deve obrigatoriamente conter:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li><strong>Autenticação funcional:</strong> Pode ser simples (e-mail/senha), OAuth, Magic Link, ou outro método</li>
                    <li><strong>Regras de negócio claras:</strong> O participante deve definir e documentar qual é a lógica principal do app</li>
                    <li><strong>Público-alvo definido:</strong> Para quem é o aplicativo? Qual necessidade resolve?</li>
                    <li><strong>Problema + Solução bem explicados:</strong> O participante deve detalhar qual dor o app resolve e como resolve</li>
                    <li><strong>Aplicação funcional (MVP real):</strong> Não pode ser só protótipo estático. Deve rodar e executar a funcionalidade principal</li>
                    <li><strong>Criado majoritariamente usando IA:</strong> O participante deve listar quais partes foram criadas com IA</li>
                  </ul>
                </div>
              </div>
            )
          },
          { 
            id: 'criterios', 
            title: '3. Critérios de Avaliação', 
            content: (
              <div className="space-y-2">
                <p>Cada app será avaliado nos seguintes critérios, totalizando 100 pontos:</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-border-dark">
                        <th className="text-left py-1.5 pr-2 text-white font-semibold">Critério</th>
                        <th className="text-right py-1.5 pl-2 text-white font-semibold">Pontos</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-dark">
                      <tr><td className="py-1.5 pr-2">Funcionalidade real / MVP rodando</td><td className="text-right py-1.5 pl-2">30 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Clareza das regras de negócio</td><td className="text-right py-1.5 pl-2">15 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Problema + Solução + Público Alvo</td><td className="text-right py-1.5 pl-2">15 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Uso inteligente de ferramentas IA</td><td className="text-right py-1.5 pl-2">20 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Organização do código / arquitetura</td><td className="text-right py-1.5 pl-2">10 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Design (não precisa ser perfeito, mas conta!)</td><td className="text-right py-1.5 pl-2">5 pts</td></tr>
                      <tr><td className="py-1.5 pr-2">Apresentação final / Pitch</td><td className="text-right py-1.5 pl-2">5 pts</td></tr>
                      <tr className="font-bold border-t-2 border-primary"><td className="py-1.5 pr-2 text-white">Total</td><td className="text-right py-1.5 pl-2 text-primary">100 pts</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )
          },
          { 
            id: 'premiacao', 
            title: '4. Premiação', 
            content: (
              <div className="space-y-2">
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li><strong>1º Lugar:</strong> R$ 5.000 + Troféu</li>
                  <li><strong>2º Lugar:</strong> R$ 3.000</li>
                  <li><strong>3º Lugar:</strong> R$ 1.500</li>
                </ul>
                <p className="mt-2">Todos os participantes receberão um certificado de participação e brindes exclusivos da Fracktal.</p>
              </div>
            )
          }
        ].map((item) => (
          <details key={item.id} className="flex flex-col rounded-lg border border-border-dark bg-background-dark/50 px-3 py-1 group" open={item.id === 'objetivo'}>
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-1.5 outline-none">
              <p className="text-white text-sm font-medium leading-normal">{item.title}</p>
              <span className="material-symbols-outlined text-white group-open:rotate-180 transition-transform text-lg">expand_more</span>
            </summary>
            <div className="text-text-muted text-xs font-normal leading-relaxed pb-1.5">
              {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
            </div>
          </details>
        ))}
      </div>

      <div className="flex justify-end pt-4 mt-4 border-t border-border-dark">
        <button 
          onClick={onNext}
          className="bg-white text-background-dark font-bold py-2.5 px-6 rounded-lg hover:bg-white/90 transition-colors text-sm"
          type="button"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};