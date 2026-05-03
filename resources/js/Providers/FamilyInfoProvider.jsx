import React, { createContext, useState, useContext } from "react";

const FamilyInfoContext = createContext();

export const FamilyInfoProvider = ({ children, initialData = null }) => {
    const [familyInfo, setFamilyInfo] = useState(initialData);

    return (
        <FamilyInfoContext.Provider value={{ familyInfo, setFamilyInfo }}>
            {children}
        </FamilyInfoContext.Provider>
    );
};

export const useFamilyInfo = () => useContext(FamilyInfoContext);
