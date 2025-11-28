import React, { useRef, useState, useEffect } from 'react';
import { ParticipantData } from '../types';

interface Step4SubmissionProps {
  data: ParticipantData;
  onChange: (field: keyof ParticipantData, value: any) => void;
  onSubmit: () => void;
  onPrev: () => void;
}

export const Step5Submission: React.FC<Step4SubmissionProps> = ({ data, onChange, onSubmit, onPrev }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSubmit = () => {
    if (!hasSignature) {
      alert("Por favor, assine o documento antes de finalizar.");
      return;
    }
    if (!data.agreedToTerms) {
      alert("Você deve concordar com os termos para finalizar.");
      return;
    }
    onSubmit();
  };
  return (
    <div id="step-5" className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-6">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Etapa 5: Submissão Final</h2>
        <p className="text-text-muted mt-1 text-sm">Estamos quase lá! Assine digitalmente para concluir sua inscrição no Desafio IA Fracktal 2025.</p>
      </div>

      <div className="w-full space-y-6">
        <div className="flex flex-col w-full">
          <p className="text-white text-sm font-medium leading-normal pb-3">Assinatura Digital</p>
          <div className="rounded-lg border border-border-dark bg-card-dark p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-text-muted text-xs">Desenhe sua assinatura abaixo</span>
              <button
                type="button"
                onClick={clearSignature}
                className="text-xs text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                Limpar
              </button>
            </div>
            <canvas
              ref={canvasRef}
              width={600}
              height={150}
              className="w-full border-b border-border-dark bg-background-dark/50 rounded cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
            <p className="text-text-muted text-xs mt-3 leading-relaxed">
              Ao assinar este documento com uma assinatura eletrônica, concordo que tal assinatura será tão válida quanto assinaturas manuscritas na extensão permitida pela lei local.
            </p>
          </div>
        </div>

        <div className="flex flex-col w-full">
          <div className="flex items-start gap-3 rounded-lg border border-border-dark bg-card-dark p-4">
            <input 
              className="checkbox-dark form-checkbox mt-0.5 h-5 w-5 rounded border-2 border-gray-400 bg-card-dark text-background-dark focus:ring-2 focus:ring-white/50 checked:bg-white checked:border-white cursor-pointer transition-all" 
              id="agreement" 
              type="checkbox"
              checked={data.agreedToTerms}
              onChange={(e) => onChange('agreedToTerms', e.target.checked)}
            />
            <label className="flex flex-col gap-0.5 cursor-pointer" htmlFor="agreement">
              <span className="text-white text-sm font-medium leading-normal">Eu concordo com os termos</span>
              <span className="text-text-muted text-xs font-normal leading-normal">
                Declaro que as informações fornecidas são verdadeiras e que o projeto foi desenvolvido para esta competição.
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between pt-4 border-t border-border-dark">
        <button 
          onClick={onPrev}
          className="flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-semibold text-gray-300 transition-colors duration-200 hover:bg-white/10"
          type="button"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Anterior
        </button>
        <button 
          onClick={handleSubmit}
          className="flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 text-sm font-semibold text-background-dark transition-colors duration-200 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-background-dark"
          type="button"
        >
          Finalizar Inscrição
          <span className="material-symbols-outlined text-lg">send</span>
        </button>
      </div>
    </div>
  );
};