import React, {createContext, useState, useContext} from 'react';

// Create a Context for the Header
const HeaderContext = createContext();

export const useHeader = () => useContext(HeaderContext);

export const HeaderProvider = ({children}) => {
  const [headerConfig, setHeaderConfig] = useState({
    statusBg: '#fff',
    barStyle: 'dark-content',
    showHomeAction: false,
    showNotifyAction: true,
    showMenu: true,
    showLogo: true,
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
