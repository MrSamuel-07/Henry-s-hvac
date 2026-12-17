/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useRef, useState} from 'react';
import {BookingSection} from './components/BookingSection';
import {FaqAndFinalCta} from './components/FaqAndFinalCta';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {LegalModal} from './components/LegalModal';
import {MobileDock} from './components/MobileDock';
import {ServicesAndSteps} from './components/ServicesAndSteps';
import {TrustAndProblems} from './components/TrustAndProblems';
import type {LegalModalType, ServiceOption} from './types';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('AC repair');
  const [isTypingInForm, setIsTypingInForm] = useState(false);
  const [modalType, setModalType] = useState<LegalModalType>(null);
  const lastModalTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenModal = useCallback(
    (type: Exclude<LegalModalType, null>, triggerEl: HTMLButtonElement) => {
      lastModalTriggerRef.current = triggerEl;
      setModalType(type);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setModalType(null);
    lastModalTriggerRef.current?.focus();
  }, []);

  return (
    <div className="relative z-[1]">
      <Header />
      <main>
        <Hero onSelectService={setSelectedService} />
        <TrustAndProblems />
        <ServicesAndSteps onSelectService={setSelectedService} />
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onFormTypingChange={setIsTypingInForm}
        />
        <FaqAndFinalCta />
      </main>
      <Footer onOpenModal={handleOpenModal} />
      <MobileDock visible={!isTypingInForm && modalType === null} />
      <LegalModal modalType={modalType} onClose={handleCloseModal} />
    </div>
  );
}
