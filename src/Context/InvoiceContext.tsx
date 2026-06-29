import React, { createContext, useState, ReactNode, useEffect } from "react";

export interface InvoiceItem {
  itemName: string;
  hsn: string;
  gst: string;
  uom: string;
  quantity: string;
  rate: string;
  brand: string;
  size: string;
}

export interface FormData {
  invoiceNo: string;
  invoiceDate: string;
  supplierName: string;
  supplierState: string;
  supplierGSTN: string;
  supplierPAN: string;
  supplierAddress: string;
  buyerName: string;
  buyerState: string;
  buyerGSTN: string;
  buyerPAN: string;
  buyerAddress: string;
  deliveryNoteNo?: string;
  buyerOrderNo?: string;
  despatchDocNo?: string;
  despatchMode?: string;
  despatchDate?: string;
  vehicleNo?: string;
  shippingAddress?: string;
  items: InvoiceItem[];
  terms?: string;
}

interface InvoiceContextType {
  pendingInvoices: FormData[];
  approvedInvoices: FormData[];
  rejectedInvoices: FormData[];
  addInvoice: (inv: FormData) => void;
  approveInvoice: (invoiceNo: string) => void;
  rejectInvoice: (invoiceNo: string) => void;
  updateInvoice: (invoiceNo: string, updates: Partial<FormData>) => void;
}

export const InvoiceContext = createContext<InvoiceContextType>({
  pendingInvoices: [],
  approvedInvoices: [],
  rejectedInvoices: [],
  addInvoice: () => {},
  approveInvoice: () => {},
  rejectInvoice: () => {},
  updateInvoice: () => {},
});

export const InvoiceProvider = ({ children }: { children: ReactNode }) => {
  const [pendingInvoices, setPendingInvoices] = useState<FormData[]>(() => {
    return JSON.parse(localStorage.getItem("pendingInvoices") || "[]");
  });

  const [approvedInvoices, setApprovedInvoices] = useState<FormData[]>(() => {
    return JSON.parse(localStorage.getItem("approvedInvoices") || "[]");
  });

  const [rejectedInvoices, setRejectedInvoices] = useState<FormData[]>(() => {
    return JSON.parse(localStorage.getItem("rejectedInvoices") || "[]");
  });

  // persist
  useEffect(() => {
    localStorage.setItem("pendingInvoices", JSON.stringify(pendingInvoices));
  }, [pendingInvoices]);

  useEffect(() => {
    localStorage.setItem("approvedInvoices", JSON.stringify(approvedInvoices));
  }, [approvedInvoices]);

  useEffect(() => {
    localStorage.setItem("rejectedInvoices", JSON.stringify(rejectedInvoices));
  }, [rejectedInvoices]);

  // actions
  const addInvoice = (inv: FormData) => {
    setPendingInvoices((prev) => [...prev, inv]);
  };

  const approveInvoice = (invoiceNo: string) => {
    const invoice = pendingInvoices.find((inv) => inv.invoiceNo === invoiceNo);
    if (invoice) {
      setApprovedInvoices((prev) => [...prev, invoice]);
      setPendingInvoices((prev) =>
        prev.filter((inv) => inv.invoiceNo !== invoiceNo)
      );
    }
  };

  const rejectInvoice = (invoiceNo: string) => {
    const invoice = pendingInvoices.find((inv) => inv.invoiceNo === invoiceNo);
    if (invoice) {
      setRejectedInvoices((prev) => [...prev, invoice]);
      setPendingInvoices((prev) =>
        prev.filter((inv) => inv.invoiceNo !== invoiceNo)
      );
    }
  };

  const updateInvoice = (invoiceNo: string, updates: Partial<FormData>) => {
    setPendingInvoices((prev) =>
      prev.map((inv) =>
        inv.invoiceNo === invoiceNo ? { ...inv, ...updates } : inv
      )
    );
  };

  return (
    <InvoiceContext.Provider
      value={{
        pendingInvoices,
        approvedInvoices,
        rejectedInvoices,
        addInvoice,
        approveInvoice,
        rejectInvoice,
        updateInvoice,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};
