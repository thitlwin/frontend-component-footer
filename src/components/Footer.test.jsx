/* eslint-disable react/prop-types */
import React, { useMemo } from 'react';
import renderer from 'react-test-renderer';
import { IntlProvider } from '@edx/frontend-platform/i18n';
import { AppContext } from '@edx/frontend-platform/react';

import FooterSlot from '../plugin-slots/FooterSlot';
import StudioFooterHelpSectionSlot from '../plugin-slots/StudioFooterHelpSectionSlot';

const FooterWithContext = ({ locale = 'es' }) => {
  const contextValue = useMemo(() => ({
    authenticatedUser: null,
    config: {
      LOGO_TRADEMARK_URL: process.env.LOGO_TRADEMARK_URL,
      LMS_BASE_URL: process.env.LMS_BASE_URL,
    },
  }), []);

  return (
    <IntlProvider locale={locale}>
      <AppContext.Provider
        value={contextValue}
      >
        <FooterSlot />
      </AppContext.Provider>
    </IntlProvider>
  );
};

describe('<Footer />', () => {
  describe('renders correctly', () => {
    it('renders without a language selector', () => {
      const tree = renderer
        .create(<FooterWithContext locale="en" />)
        .toJSON();
      expect(tree).toMatchSnapshot();
    });
    it('renders without a language selector in es', () => {
      const tree = renderer
        .create(<FooterWithContext locale="es" />)
        .toJSON();
      expect(tree).toMatchSnapshot();
    });
  });
});

describe('<StudioFooterHelpSectionSlot />', () => {
  const SectionWithContext = ({ locale = 'es' }) => {
    const contextValue = useMemo(() => ({
      authenticatedUser: null,
      config: {
        LOGO_TRADEMARK_URL: process.env.LOGO_TRADEMARK_URL,
        LMS_BASE_URL: process.env.LMS_BASE_URL,
      },
    }), []);

    return (
      <IntlProvider locale={locale}>
        <AppContext.Provider
          value={contextValue}
        >
          <StudioFooterHelpSectionSlot />
        </AppContext.Provider>
      </IntlProvider>
    );
  };

  it('renders correctly', () => {
    const tree = renderer
      .create(<SectionWithContext />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
