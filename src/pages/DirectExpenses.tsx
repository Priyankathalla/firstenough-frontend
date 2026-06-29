import React, { useContext, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import type { ColDef } from "ag-grid-community";
import { FaEye, FaEdit, FaDownload, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import Layout from "../Components/Layout/Layout";
import { InvoiceContext } from "../Context/InvoiceContext";
import "../styles/DirectExpenses.css";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

// Types
type InvoiceItem = {
  rate?: number | string;
  quantity?: number | string;
};

type Invoice = {
  invoiceNo?: string;
  supplierName?: string;
  buyerName?: string;
  invoiceDate?: string;
  items?: InvoiceItem[];
};

type ExpenseRow = {
  invoiceNo: string;
  from: string;
  to: string;
  date: string;
  amount: number;
};

const DirectExpenses: React.FC = () => {
  const { approvedInvoices } = useContext(InvoiceContext);

  // Map approved invoices to rowData
  const rowData: ExpenseRow[] = useMemo(() => {
    return approvedInvoices.map((inv: Invoice) => ({
      invoiceNo: inv.invoiceNo || "",
      from: inv.supplierName || "",
      to: inv.buyerName || "",
      date: inv.invoiceDate ? String(inv.invoiceDate).split("T")[0] : "",
      amount: inv.items
        ? inv.items.reduce(
            (sum, item) =>
              sum + Number(item.rate || 0) * Number(item.quantity || 0),
            0
          )
        : 0,
    }));
  }, [approvedInvoices]);

  const columnDefs: ColDef<ExpenseRow>[] = [
    { headerName: "Invoice No", field: "invoiceNo", sortable: true, filter: true },
    { headerName: "From (Supplier)", field: "from", sortable: true, filter: true },
    { headerName: "To (Buyer)", field: "to", sortable: true, filter: true },
    { headerName: "Invoice Date", field: "date", sortable: true, filter: true },
    {
      headerName: "Total Amount",
      field: "amount",
      sortable: true,
      filter: true,
      valueFormatter: (params) => Number(params.value).toLocaleString("en-IN", { style: "currency", currency: "INR" }),
    },
    {
      headerName: "Actions",
      field: "actions" as any,
      cellRenderer: (params: any) => {
        const data = params.data;
        return (
          <div className="actions-cell">
            <FaEye
              title="View"
              className="action-icon-view"
              onClick={() => alert(`Viewing Invoice ${data?.invoiceNo}`)}
            />
            <FaEdit
              title="Edit"
              className="action-icon-edit"
              onClick={() => alert(`Editing Invoice ${data?.invoiceNo}`)}
            />
            <FaDownload
              title="Download"
              className="action-icon-download"
              onClick={() => alert(`Downloading Invoice ${data?.invoiceNo}`)}
            />
          </div>
        );
      },
    },
  ];

  return (
    <Layout>
      <div className="direct-expenses-container">
        {/* Header */}
        <div className="direct-expenses-header">
          <h2>Direct Material</h2>
          <div className="direct-expenses-actions">
            <Link to="/Direct-expenses-form" className="btn-link">
              <button className="btn-add">
                <FaPlus /> Add Order
              </button>
            </Link>

            <Link to="/Edit_PO" className="btn-link">
              <button className="btn-rules">
                <FaEdit /> Add Rules
              </button>
            </Link>
          </div>
        </div>

        {/* AG Grid Table */}
        <div className="ag-theme-alpine ag-theme-custom" style={{ height: 500, width: "100%", marginTop: "20px" }}>
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            pagination
            paginationPageSize={9}
          />
        </div>
      </div>
    </Layout>
  );
};

export default DirectExpenses;
