import {
  Bus,
  TrainTrack,
  CarTaxiFront,
  Bike,
  Footprints,
  Component,
  BusFront,
  Train,
} from 'lucide-react';

interface TransportIconProps {
  transportType: string;
  className?: string;
}

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  bus: Bus,
  metro: TrainTrack,
  train: Train,
  taxi: CarTaxiFront,
  auto: CarTaxiFront,
  'auto-rickshaw': CarTaxiFront,
  walking: Footprints,
  walk: Footprints,
  bike: Bike,
  'bike share': Bike,
  shuttle: BusFront,
};

export function TransportIcon({
  transportType,
  className,
}: TransportIconProps) {
  const normalizedType = transportType.toLowerCase();
  const Icon = iconMap[normalizedType] || Bus;
  return <Icon className={className} />;
}
