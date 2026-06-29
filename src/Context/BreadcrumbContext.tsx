import React, { createContext, ReactNode, useState } from "react";

interface BreadcrumbContextType {
  breadcrumbs: string[];
  setBreadcrumbs: (crumbs: string[]) => void;
}

export const BreadcrumbContext = createContext<BreadcrumbContextType>({
  breadcrumbs: [],
  setBreadcrumbs: () => {},
});

interface Props {
  children: ReactNode;
}

export const BreadcrumbProvider: React.FC<Props> = ({ children }) => {
  const [breadcrumbs, setBreadcrumbs] = useState<string[]>([]);

  return (
    <BreadcrumbContext.Provider value={{ breadcrumbs, setBreadcrumbs }}>
      {children}
    </BreadcrumbContext.Provider>
  );
};
