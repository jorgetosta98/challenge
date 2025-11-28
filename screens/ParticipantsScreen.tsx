import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

interface Participant {
  id: string;
  name: string;
  app_name: string;
  photo_url: string | null;
}

export const ParticipantsScreen: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParticipants();

    // Configurar realtime subscription
    const channel = supabase
      .channel('participants-changes')
      .on(
        'postgres_changes',
        {
          event: '*', // Escuta INSERT, UPDATE, DELETE
          schema: 'public',
          table: 'participants'
        },
        (payload) => {
          console.log('Mudança detectada:', payload);
          
          if (payload.eventType === 'INSERT') {
            // Adicionar novo participante à lista
            const newParticipant = payload.new as Participant;
            setParticipants(prev => [newParticipant, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            // Atualizar participante existente
            const updatedParticipant = payload.new as Participant;
            setParticipants(prev => 
              prev.map(p => p.id === updatedParticipant.id ? updatedParticipant : p)
            );
          } else if (payload.eventType === 'DELETE') {
            // Remover participante deletado
            const deletedId = payload.old.id;
            setParticipants(prev => prev.filter(p => p.id !== deletedId));
          }
        }
      )
      .subscribe();

    // Cleanup: remover subscription quando componente desmontar
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchParticipants = async () => {
    console.log('Buscando participantes...');
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('participants')
        .select('id, name, app_name, photo_url')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar participantes:', error);
        alert(`Erro ao buscar participantes: ${error.message}`);
      } else {
        console.log('Participantes encontrados:', data);
        setParticipants(data || []);
      }
    } catch (error: any) {
      console.error('Erro inesperado:', error);
      alert(`Erro inesperado: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const filteredParticipants = participants.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.app_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-3 py-4 animate-in fade-in duration-500">
      <div className="flex flex-wrap justify-between gap-2 px-4">
        <div className="flex min-w-72 flex-col gap-1">
          <p className="text-white text-2xl font-black leading-tight tracking-[-0.033em]">Participantes do Desafio IA Fracktal 2025</p>
          <p className="text-text-muted text-sm font-normal leading-normal">Conheça os inovadores que estão construindo o futuro da IA.</p>
        </div>
      </div>

      <div className="px-4 py-2">
        <label className="flex flex-col min-w-40 h-10 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div className="text-text-muted flex border-none bg-card-dark items-center justify-center pl-3 rounded-l-lg border-r-0">
              <span className="material-symbols-outlined text-base">search</span>
            </div>
            <input 
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-card-dark h-full placeholder:text-gray-500 pl-2 text-sm font-normal leading-normal" 
              placeholder="Buscar participante..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="text-text-muted text-sm">Carregando participantes...</div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4">
          {filteredParticipants.map(participant => (
            <div key={participant.id} className="flex flex-col gap-2 text-center pb-2 rounded-lg bg-card-dark hover:bg-card-dark/80 transition-all p-3 cursor-pointer">
              <div className="px-2">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-full mx-auto max-w-[80px]" 
                  style={{ backgroundImage: `url("${participant.photo_url || '/Captura.png'}")` }}
                ></div>
              </div>
              <div>
                <p className="text-white text-sm font-medium leading-normal">{participant.name}</p>
                <p className="text-text-muted text-xs font-normal leading-normal">{participant.app_name}</p>
              </div>
            </div>
          ))}
          {filteredParticipants.length === 0 && !loading && (
            <div className="col-span-full text-center py-6 text-text-muted text-sm">
              Nenhum participante encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
};