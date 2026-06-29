import React, { useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import type { ColDef } from "ag-grid-community";
import Layout from "../Components/Layout/Layout";
import "../styles/EditPO.css";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface InvoiceItem {
  itemName: string;
  hsn: string;
  gst: string;
  uom: string;
  quantity: string;
  rate: string;
  brand: string;
  size: string;
}

interface Invoice {
  invoiceNo: string;
  supplierName: string;
  buyerName: string;
  invoiceDate: string;
  items: InvoiceItem[];
  terms?: string;
  status?: string;
}

const ruleOptions = {
  itemDifference: [
    "Reject stock in total",
    "Accept partially",
    "Quarantine",
    "Get confirmation and accept",
    "Exchange goods",
    "Other action",
  ],
  specification: [
    "Reject stock in total",
    "Accept partially",
    "Quarantine",
    "Get confirmation and accept",
    "Exchange goods",
    "Other action",
  ],
  brand: [
    "Reject stock in total",
    "Accept partially",
    "Quarantine",
    "Get confirmation and accept",
    "Exchange goods",
    "Other action",
  ],
  quantity: [
    "Accept stock with terms",
    "Reject stock",
    "Get stock",
    "Allow 4% deviation",
  ],
};

const Edit_PO: React.FC = () => {
  const [pendingInvoices, setPendingInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [itemStatus, setItemStatus] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await fetch("http://localhost:9000/api/invoices");
        if (!response.ok) throw new Error("Failed to fetch invoices");
        const data: Invoice[] = await response.json();
        setPendingInvoices(data.filter((inv) => inv.status === "pending"));
      } catch (error) {
        console.error("Error fetching invoices:", error);
      }
    };
    fetchInvoices();
  }, []);

  const columnDefs: ColDef[] = [
    { headerName: "Invoice No", field: "invoiceNo", sortable: true, filter: true },
    { headerName: "Supplier", field: "supplierName", sortable: true, filter: true },
    { headerName: "Buyer", field: "buyerName", sortable: true, filter: true },
    {
      headerName: "Invoice Date",
      field: "invoiceDate",
      sortable: true,
      filter: true,
      valueGetter: (params) =>
        params.data.invoiceDate ? String(params.data.invoiceDate).split("T")[0] : "N/A",
    },
    {
      headerName: "Actions",
      field: "actions" as any,
      cellRenderer: (params: any) => {
        const data = params.data as Invoice;
        return (
          <button
            className="btn-add-rules"
            onClick={() => setSelectedInvoice(data.invoiceNo)}
          >
            Add Rules
          </button>
        );
      },
    },
  ];

  const handleItemChange = (uniqueKey: string, value: string) => {
    setItemStatus((prev) => ({ ...prev, [uniqueKey]: value }));
  };

  const handleApproveSelected = async (invoice: Invoice) => {
    const approvedItems = invoice.items.map((item, i) => {
      const itemWithSelection: any = { ...item };
      Object.keys(item).forEach((key) => {
        const uniqueKey = `${invoice.invoiceNo}-${i}-${key}`;
        if (itemStatus[uniqueKey]) {
          itemWithSelection[`${key}Rule`] = itemStatus[uniqueKey];
        }
      });
      return itemWithSelection;
    });

    try {
      await fetch(`http://localhost:9000/api/itemswithdropdownselected`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceNo: invoice.invoiceNo,
          items: approvedItems,
        }),
      });

      await fetch(`http://localhost:9000/api/invoices/${invoice.invoiceNo}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "approved" }),
      });

      setPendingInvoices((prev) =>
        prev.filter((inv) => inv.invoiceNo !== invoice.invoiceNo)
      );
      setSelectedInvoice(null);
      setItemStatus({});
    } catch (error) {
      console.error("Error approving invoice:", error);
    }
  };

  const getOptionsForField = (fieldKey: string) => {
    if (fieldKey === "itemName" || fieldKey === "size") return ruleOptions.itemDifference;
    if (fieldKey === "hsn" || fieldKey === "uom") return ruleOptions.specification;
    if (fieldKey === "brand") return ruleOptions.brand;
    if (fieldKey === "quantity") return ruleOptions.quantity;
    return ["Approve", "Reject"];
  };

  return (
    <Layout>
      <div className="edit-po-container">
        <h2>Pending Invoices Approval</h2>
        {pendingInvoices.length === 0 && <p>No pending invoices.</p>}

        <div className="ag-theme-alpine ag-grid-wrapper">
          <AgGridReact
            rowData={pendingInvoices}
            columnDefs={columnDefs}
            pagination
            paginationPageSize={5}
          />
        </div>

        {selectedInvoice &&
          pendingInvoices
            .filter((inv) => inv.invoiceNo === selectedInvoice)
            .map((inv) => (
              <div key={inv.invoiceNo} className="rules-section">
                <h3>Invoice: {inv.invoiceNo}</h3>
                <p>{inv.supplierName} → {inv.buyerName}</p>
                <p>Invoice Date: {inv.invoiceDate?.split("T")[0] || "N/A"}</p>

                {inv.items?.map((item, i) => (
                  <div key={i} className="item-rules-row">
                    {Object.entries(item).map(([key, value], j) => {
                      const uniqueKey = `${inv.invoiceNo}-${i}-${key}`;
                      const options = getOptionsForField(key);
                      return (
                        <div key={j} className="rule-field">
                          <label>{key}</label>
                          <input
                            type={key === "quantity" || key === "rate" ? "number" : "text"}
                            value={value || ""}
                            readOnly
                            className="rule-input"
                          />
                          <select
                            value={itemStatus[uniqueKey] || ""}
                            onChange={(e) => handleItemChange(uniqueKey, e.target.value)}
                            className="rule-select"
                          >
                            <option value="">Select</option>
                            {options.map((opt, k) => (
                              <option key={k}>{opt}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                ))}

                <button
                  className="btn-proceed"
                  onClick={() => handleApproveSelected(inv)}
                >
                  Proceed
                </button>
              </div>
            ))}
      </div>
    </Layout>
  );
};

export default Edit_PO;
