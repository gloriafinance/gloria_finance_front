import React from 'react';
import { PatrimonyView } from '../components/PatrimonyView';
import { useGloriaStore } from '../store/useGloriaStore';

export const PatrimonyPage: React.FC = () => {
  const patrimony = useGloriaStore((s) => s.patrimony);
  const church = useGloriaStore((s) => s.church);
  const addPatrimonyItem = useGloriaStore((s) => s.addPatrimonyItem);

  return (
    <PatrimonyView
      items={patrimony}
      church={church}
      onAddItem={addPatrimonyItem}
    />
  );
};
