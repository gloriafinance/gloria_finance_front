import React from 'react';
import { DevotionalView } from '../components/DevotionalView';
import { useGloriaStore } from '../store/useGloriaStore';

export const DevotionalPage: React.FC = () => {
  const church = useGloriaStore((s) => s.church);
  const openAssistant = useGloriaStore((s) => s.openAssistant);

  const handleOpenAssistantWithReport = (reportTitle: string, reportData: any) => {
    openAssistant(
      `Por favor realiza una auditoría y análisis pastoral de "${reportTitle}" para la iglesia ${church.name}. Datos:\n${JSON.stringify(
        reportData,
        null,
        2
      )}`
    );
  };

  return (
    <DevotionalView
      church={church}
      onOpenAssistant={handleOpenAssistantWithReport}
    />
  );
};
