import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { HeroExecutive } from '../components/sections/HeroExecutive';
import { MetricsImpact } from '../components/sections/MetricsImpact';
import { ClientProfilesSelector } from '../components/sections/ClientProfilesSelector';
import { MethodologySticky } from '../components/sections/MethodologySticky';
import { SixPillarsMatrix } from '../components/sections/SixPillarsMatrix';
import { FeaturedProjects } from '../components/sections/FeaturedProjects';
import { InteractiveDiagnostic } from '../components/sections/InteractiveDiagnostic';
import { CredentialsVault } from '../components/sections/CredentialsVault';
import { BinationalNodes } from '../components/sections/BinationalNodes';

export const Home: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Software, Digitalización e Infraestructura TI en Calama y Antofagasta"
        description="Desarrollamos software, digitalizamos procesos e implementamos infraestructura TI en Calama y Antofagasta con controles TI y cobertura regional Chile-Bolivia."
        path="/"
      />
      <HeroExecutive />
      <MetricsImpact />
      <ClientProfilesSelector />
      <MethodologySticky />
      <SixPillarsMatrix />
      <FeaturedProjects />
      <InteractiveDiagnostic />
      <CredentialsVault />
      <BinationalNodes />
    </>
  );
};
