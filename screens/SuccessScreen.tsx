import React, { useState, useEffect } from 'react';

interface SuccessScreenProps {
  onBackToHome: () => void;
  userName: string;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ onBackToHome, userName }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2025-12-15T00:00:00');
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
      <div className="text-center max-w-2xl px-4">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4">
            <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
          </div>
          <h1 className="text-white text-4xl font-bold leading-tight tracking-[-0.015em] mb-3">
            Inscrição Realizada com Sucesso!
          </h1>
          <p className="text-text-muted text-lg">
            Parabéns{userName ? `, ${userName}` : ''}! Sua inscrição no Desafio IA Fracktal 2025 foi concluída.
          </p>
        </div>

        <div className="bg-card-dark rounded-lg border border-border-dark p-6 mb-6">
          <p className="text-white text-sm font-medium mb-4">Tempo restante até a apresentação final:</p>
          <div className="grid grid-cols-4 gap-3">
            <div className="flex flex-col items-center">
              <div className="bg-background-dark rounded-lg p-3 w-full">
                <p className="text-primary text-3xl font-bold">{timeLeft.days}</p>
              </div>
              <p className="text-text-muted text-xs mt-2">Dias</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-background-dark rounded-lg p-3 w-full">
                <p className="text-primary text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</p>
              </div>
              <p className="text-text-muted text-xs mt-2">Horas</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-background-dark rounded-lg p-3 w-full">
                <p className="text-primary text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</p>
              </div>
              <p className="text-text-muted text-xs mt-2">Minutos</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-background-dark rounded-lg p-3 w-full">
                <p className="text-primary text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</p>
              </div>
              <p className="text-text-muted text-xs mt-2">Segundos</p>
            </div>
          </div>
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-6">
          <p className="text-white text-sm leading-relaxed">
            <strong>Próximos passos:</strong> Continue desenvolvendo seu projeto! A apresentação final será no dia <strong>15 de dezembro de 2025</strong>. Boa sorte e que vença o melhor projeto! 🚀
          </p>
        </div>

        <button
          onClick={onBackToHome}
          className="flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-8 text-base font-semibold text-background-dark transition-colors duration-200 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-background-dark mx-auto"
        >
          <span className="material-symbols-outlined">home</span>
          Voltar para Início
        </button>
      </div>
    </div>
  );
};
