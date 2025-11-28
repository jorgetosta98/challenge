# Configuração Realtime - Supabase

## O que é Realtime?

O Realtime do Supabase permite que o frontend receba atualizações automáticas quando dados são inseridos, atualizados ou deletados no banco de dados, sem precisar fazer polling ou recarregar a página.

## Como funciona?

Quando um novo participante se inscreve:
1. Os dados são salvos no banco de dados
2. O Supabase envia uma notificação via WebSocket
3. A tela de Participantes recebe a notificação
4. O novo participante aparece automaticamente na lista

## Configuração

### 1. Habilitar Realtime no Banco

Execute no SQL Editor do Supabase:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE participants;
```

### 2. Código já implementado

O código no `ParticipantsScreen.tsx` já está configurado para:

- ✅ **INSERT**: Adiciona novo participante no topo da lista
- ✅ **UPDATE**: Atualiza dados de participante existente
- ✅ **DELETE**: Remove participante da lista

### 3. Verificar se está funcionando

1. Abra a tela de Participantes em uma aba
2. Faça uma nova inscrição em outra aba
3. A lista de participantes deve atualizar automaticamente na primeira aba

## Eventos Monitorados

- **INSERT**: Quando um novo participante se inscreve
- **UPDATE**: Quando dados de um participante são atualizados
- **DELETE**: Quando um participante é removido

## Logs

O console do navegador mostrará:
```
Mudança detectada: { eventType: 'INSERT', new: {...}, old: null }
```

## Cleanup

O subscription é automaticamente removido quando o componente é desmontado, evitando memory leaks.

## Benefícios

- ✅ Experiência em tempo real
- ✅ Sem necessidade de recarregar a página
- ✅ Múltiplos usuários veem as mesmas atualizações
- ✅ Baixo uso de recursos (WebSocket)
