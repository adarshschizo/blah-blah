import React, { createContext, useContext, useState } from 'react';

interface UIContextType {
    isLoading: boolean;
    setLoading: (loading: boolean) => void;
    showModal: boolean;
    setShowModal: (show: boolean) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isLoading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

    return (
        <UIContext.Provider value={{ isLoading, setLoading, showModal, setShowModal }}>
            {children}
        </UIContext.Provider>
    );
};

export const useUIContext = (): UIContextType => {
    const context = useContext(UIContext);
    if (!context) {
        throw new Error('useUIContext must be used within a UIProvider');
    }
    return context;
};