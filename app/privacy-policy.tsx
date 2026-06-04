import React from 'react';
import { useI18n } from '../context/I18nContext';
import { LegalArticle } from '../components/LegalArticle';

export default function PrivacyPolicy() {
  const { t } = useI18n();
  return (
    <LegalArticle
      title={t('privacy_policy')}
      updated="June 2026"
      sections={[
        { heading: 'Overview', body: 'This is a demo app built from a design handoff. It uses mock data only and does not collect, store, or transmit any real personal information.' },
        { heading: 'Information we use', body: 'Names, addresses, and order details you enter live only in the app’s local state for the duration of your session and are never sent to a server.' },
        { heading: 'Payments', body: 'No real payments are processed. Card, Mobile Money, and Cash on Delivery options are illustrative and perform no transactions.' },
        { heading: 'Location', body: 'The delivery location you pick is stored locally to personalize the demo and is not shared with anyone.' },
        { heading: 'Contact', body: 'Questions about this demo? Reach us at help@hotpot.rw.' },
      ]}
    />
  );
}
