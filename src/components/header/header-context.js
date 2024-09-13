import React, {createContext, useState, useContext} from 'react';
import {COLORS} from '../../assets/styles/imports/variables';

// Create a Context for the Header
const HeaderContext = createContext();

export const useHeader = () => useContext(HeaderContext);

export const HeaderProvider = ({children}) => {
  const [headerConfig, setHeaderConfig] = useState({
    headerShown: true,
    statusBg: '#fff',
    headerBottomBorderColor: COLORS.greyColor,
    barStyle: 'dark-content',
    showHomeAction: false,
    showNotifyAction: false,
    showMenu: false,
    showLogo: false,
    inSurvey: false,
    showBack: false,
    isDrawerOpen: false,
    headerTitle: '',
  });

  return (
    <HeaderContext.Provider value={{headerConfig, setHeaderConfig}}>
      {children}
    </HeaderContext.Provider>
  );
};
