import React from 'react';
import { ParticipantData } from '../types';

interface Step2ParticipantProps {
  data: ParticipantData;
  onChange: (field: keyof ParticipantData, value: any) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Step2Participant: React.FC<Step2ParticipantProps> = ({ data, onChange, onNext, onPrev }) => {
  const [previewUrl, setPreviewUrl] = React.useState<string>('/Captura.png');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange('photo', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div id="step-2" className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-6">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Etapa 2: Dados do Participante</h2>
        <p className="text-text-muted mt-1 text-sm">Informe seus dados e o nome do seu aplicativo inovador.</p>
      </div>

      <form className="space-y-5">
        <div className="flex flex-col items-center">
          <label className="block text-sm font-medium text-white mb-3 text-center" htmlFor="photo-upload">
            Foto do Participante
          </label>
          <div className="relative group">
            <div 
              className="w-32 h-32 rounded-full bg-center bg-cover bg-no-repeat border-4 border-border-dark hover:border-primary transition-colors cursor-pointer"
              style={{ backgroundImage: `url("${previewUrl}")` }}
            >
              <label 
                htmlFor="file-upload" 
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
              </label>
            </div>
            <input 
              className="sr-only" 
              id="file-upload" 
              type="file" 
              accept="image/png, image/jpeg, image/gif"
              onChange={handleFileChange}
            />
          </div>
          <p className="text-xs text-text-muted mt-2">Clique na foto para alterar</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2" htmlFor="participant-name">Nome do participante</label>
          <input 
            className="block w-full rounded-lg border-0 bg-card-dark py-2.5 px-4 text-white ring-1 ring-inset ring-border-dark placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary focus:outline-none text-sm" 
            id="participant-name" 
            placeholder="Seu nome completo" 
            type="text" 
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2" htmlFor="app-name">Nome do aplicativo</label>
          <input 
            className="block w-full rounded-lg border-0 bg-card-dark py-2.5 px-4 text-white ring-1 ring-inset ring-border-dark placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary focus:outline-none text-sm" 
            id="app-name" 
            placeholder="Nome criativo do seu app" 
            type="text" 
            value={data.appName}
            onChange={(e) => onChange('appName', e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2" htmlFor="participant-email">E-mail do participante</label>
          <input 
            className="block w-full rounded-lg border-0 bg-card-dark py-2.5 px-4 text-white ring-1 ring-inset ring-border-dark placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary focus:outline-none text-sm" 
            id="participant-email" 
            placeholder="seu.email@exemplo.com" 
            type="email" 
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            required
          />
        </div>
      </form>

      <div className="flex justify-between pt-6 mt-6 border-t border-border-dark">
        <button 
          onClick={onPrev}
          className="bg-card-dark text-white font-bold py-2.5 px-6 rounded-lg hover:bg-border-dark/80 transition-colors ring-1 ring-border-dark text-sm"
          type="button"
        >
          Anterior
        </button>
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