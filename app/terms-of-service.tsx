import React from 'react';
import { useI18n } from '../context/I18nContext';
import { LegalArticle } from '../components/LegalArticle';

export default function TermsOfService() {
  const { t } = useI18n();
  return (
    <LegalArticle
      title={t('terms_of_service')}
      updated="June 2026"
      sections={[
        { heading: 'Acceptance', body: 'By using this HotPot demo you acknowledge it is a non-commercial prototype for showcasing UI and interactions only.' },
        { heading: 'No real orders', body: 'Placing an order, applying coupons, and tracking delivery are simulated. No food is prepared and no rider is dispatched.' },
        { heading: 'Accounts', body: 'Sign-in is mocked: any valid-looking email and a 4-digit code will work. Do not use a real password you rely on elsewhere.' },
        { heading: 'Content & imagery', body: 'Food photography is used to illustrate the design and remains the property of its respective owners.' },
        { heading: 'Changes', body: 'These terms may change as the prototype evolves. Continued use means you accept the latest version.' },
      ]}
    />
  );
}
