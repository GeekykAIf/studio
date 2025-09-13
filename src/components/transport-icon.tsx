import {
  Bus,
  TrainTrack,
  CarTaxiFront,
  Bike,
  Footprints,
  Component,
  BusFront,
} from 'lucide-react';

interface TransportIconProps {
  transportType: string;
  className?: string;
}

const iconMap: { [key: string]: Component } = {
  bus: Bus,
  metro: TrainTrack,
  train: TrainTrack,
  taxi: CarTaxiFront,
  auto: CarTaxiFront,
  walking: Footprints,
  bike: Bike,
  shuttle: BusFront,
};

export function TransportIcon({
  transportType,
  className,
}: TransportIconProps) {
  const Icon = iconMap[transportType.toLowerCase()] || Bus;
  return <Icon className={className} />;
}
