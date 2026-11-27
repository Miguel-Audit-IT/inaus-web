import React from 'react';
import { HeroExecutive } from '../components/sections/HeroExecutive';
import { MetricsImpact } from '../components/sections/MetricsImpact';
import { MethodologySticky } from '../components/sections/MethodologySticky';
import { SixPillarsMatrix } from '../components/sections/SixPillarsMatrix';
import { InteractiveDiagnostic } from '../components/sections/InteractiveDiagnostic';
import { CredentialsVault } from '../components/sections/CredentialsVault';
import { EcosystemShowcase } from '../components/sections/EcosystemShowcase';
import { BinationalNodes } from '../components/sections/BinationalNodes';

export const Home: React.FC = () => {
  return (
    <>
      <HeroExecutive />
      <MetricsImpact />
      <MethodologySticky />
      <SixPillarsMatrix />
      <InteractiveDiagnostic />
      <CredentialsVault />
      <EcosystemShowcase />
      <BinationalNodes />
    </>
  );
};
