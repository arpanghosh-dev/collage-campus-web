'use client';
import { persistedStore, store } from '@/Redux/store';
import { ChildType } from '@/Types/Common/Common.types';
import { ability, AbilityContext } from '@/Utils/CAN/can';
import i18n from '@/Utils/i18Config/i18';
import { ThemeProvider } from '@/Utils/ThemeProvider/ThemeProvider';
import React from 'react';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

function MainLayout({ children }: ChildType) {
  return (
    <>
      <Provider store={store}>
        <PersistGate persistor={persistedStore}>
          <I18nextProvider i18n={i18n}>
            <AbilityContext.Provider value={ability}>
              <ThemeProvider>{children}</ThemeProvider>
            </AbilityContext.Provider>
          </I18nextProvider>
        </PersistGate>
      </Provider>
    </>
  );
}

export default MainLayout;
