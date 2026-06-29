import React, { useState, ChangeEvent, FormEvent, useContext } from "react";
import Layout from "../Components/Layout/Layout";
import { InvoiceContext } from "../Context/InvoiceContext";
import { useNavigate } from "react-router-dom";
import "../styles/DirectExpensesForm.css";

const indianStatesAndUTs = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const uomOptions = [
  "pcs – Pieces", "kg – Kilogram", "g – Gram", "ltr / L – Liter", "ml – Milliliter",
  "m – Meter", "cm – Centimeter", "ft / feet – Foot", "inch – Inch",
  "set – Set of items", "box / carton / pack – Bulk packaging",
  "dozen – 12 pieces", "pair – 2 items",
];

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

interface InvoiceFormData {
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
  deliveryNoteNo: string;
  buyerOrderNo: string;
  despatchDocNo: string;
  despatchMode: string;
  despatchDate: string;
  vehicleNo: string;
  shippingAddress: string;
  terms: string;
  items: InvoiceItem[];
}

const getISTDateTime = (): string => {
  const now = new Date();
  const istOffset = 5.5 * 60;
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const istTime = new Date(utc + istOffset * 60000);
  const yyyy = istTime.getFullYear();
  const mm = String(istTime.getMonth() + 1).padStart(2, "0");
  const dd = String(istTime.getDate()).padStart(2, "0");
  const hh = String(istTime.getHours()).padStart(2, "0");
  const min = String(istTime.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
};

const DirectExpensesForm: React.FC = () => {
  const { addInvoice } = useContext(InvoiceContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<InvoiceFormData>({
    invoiceNo: "",
    invoiceDate: getISTDateTime(),
    supplierName: "",
    supplierState: "",
    supplierGSTN: "",
    supplierPAN: "",
    supplierAddress: "",
    buyerName: "",
    buyerState: "",
    buyerGSTN: "",
    buyerPAN: "",
    buyerAddress: "",
    deliveryNoteNo: "",
    buyerOrderNo: "",
    despatchDocNo: "",
    despatchMode: "",
    despatchDate: "",
    vehicleNo: "",
    shippingAddress: "",
    terms: "",
    items: [
      {
        itemName: "",
        hsn: "",
        gst: "",
        uom: "",
        quantity: "",
        rate: "",
        brand: "",
        size: "",
      },
    ],
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedItems = [...formData.items];
    updatedItems[index][name as keyof InvoiceItem] = value;
    setFormData(prev => ({ ...prev, items: updatedItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [
        ...prev.items,
        { itemName: "", hsn: "", gst: "", uom: "", quantity: "", rate: "", brand: "", size: "" },
      ],
    }));
  };

  const removeItem = (index: number) => {
    const updatedItems = formData.items.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, items: updatedItems }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const firstItem = formData.items[0];

      const payload = {
        invoiceNumber: formData.invoiceNo,
        invoiceDate: formData.invoiceDate,
        supplierName: formData.supplierName,
        supplierState: formData.supplierState,
        supplierGSTN: formData.supplierGSTN,
        supplierPAN: formData.supplierPAN,
        supplierAddress: formData.supplierAddress,
        buyerName: formData.buyerName,
        buyerState: formData.buyerState,
        buyerGSTN: formData.buyerGSTN,
        buyerPAN: formData.buyerPAN,
        buyerAddress: formData.buyerAddress,
        itemName: firstItem.itemName,
        brand: firstItem.brand,
        size: firstItem.size,
        hsnCode: firstItem.hsn,
        gstPercentage: Number(firstItem.gst),
        uom: firstItem.uom,
        quantity: Number(firstItem.quantity),
        rate: Number(firstItem.rate),
      };

      const response = await fetch("http://127.0.0.1:8000/invoices/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(`Error ${response.status}\n\n${JSON.stringify(data, null, 2)}`);
        return;
      }

      addInvoice(formData);
      alert("Invoice submitted successfully!");
      navigate("/Edit_PO");
    } catch (error) {
      console.error("Error submitting invoice:", error);
      alert("Failed to submit invoice. Check console for details.");
    }
  };

  return (
    <Layout>
      <div className="directExpensesFormPage">
        <h2 className="pageHeader">Direct Expenses Form</h2>
        <form className="addOrderForm" onSubmit={handleSubmit}>
          <div className="form-fullWidth">
            <h3>Invoice Number</h3>
            <div className="form-twoColumn">
              <input
                type="text"
                name="invoiceNo"
                value={formData.invoiceNo}
                onChange={handleChange}
                className="inputField"
                placeholder="Invoice Number"
                required
              />
              <input
                type="datetime-local"
                name="invoiceDate"
                value={formData.invoiceDate}
                onChange={handleChange}
                className="inputField"
              />
            </div>
          </div>

          <h3>Supplier Details</h3>
          <div className="form-twoColumn">
            <input type="text" name="supplierName" placeholder="Name" value={formData.supplierName} onChange={handleChange} className="inputField" />
            <input list="states" name="supplierState" placeholder="State" value={formData.supplierState} onChange={handleChange} className="inputField" />
            <datalist id="states">{indianStatesAndUTs.map((state, i) => <option key={i} value={state} />)}</datalist>
            <input type="text" name="supplierGSTN" placeholder="GSTN" value={formData.supplierGSTN} onChange={handleChange} className="inputField" maxLength={15} />
            <input type="text" name="supplierPAN" placeholder="PAN" value={formData.supplierPAN} onChange={handleChange} className="inputField" maxLength={10} />
          </div>
          <div className="form-fullWidth">
            <input type="text" name="supplierAddress" placeholder="Address" value={formData.supplierAddress} onChange={handleChange} className="inputField" />
          </div>

          <h3>Buyer Details</h3>
          <div className="form-twoColumn">
            <input type="text" name="buyerName" placeholder="Name" value={formData.buyerName} onChange={handleChange} className="inputField" />
            <input list="states" name="buyerState" placeholder="State" value={formData.buyerState} onChange={handleChange} className="inputField" />
            <input type="text" name="buyerGSTN" placeholder="GSTN" value={formData.buyerGSTN} onChange={handleChange} className="inputField" maxLength={15} />
            <input type="text" name="buyerPAN" placeholder="PAN" value={formData.buyerPAN} onChange={handleChange} className="inputField" maxLength={10} />
          </div>
          <div className="form-fullWidth">
            <input type="text" name="buyerAddress" placeholder="Address" value={formData.buyerAddress} onChange={handleChange} className="inputField" />
          </div>

          <h3>Invoice Items</h3>
          {formData.items.map((item, index) => (
            <div key={index} className="invoiceItemRow">
              <input type="text" name="itemName" placeholder="Item Name" value={item.itemName} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input type="text" name="brand" placeholder="Brand" value={item.brand} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input type="text" name="size" placeholder="Size" value={item.size} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input type="text" name="hsn" placeholder="HSN Code" value={item.hsn} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input type="text" name="gst" placeholder="GST %" value={item.gst} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input list="uoms" name="uom" placeholder="UOM" value={item.uom} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <datalist id="uoms">{uomOptions.map((uom, i) => <option key={i} value={uom} />)}</datalist>
              <input type="number" name="quantity" placeholder="Quantity" value={item.quantity} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <input type="number" name="rate" placeholder="Rate" value={item.rate} onChange={(e) => handleItemChange(index, e)} className="inputField" />
              <button type="button" className="btn-remove" onClick={() => removeItem(index)}>Remove</button>
            </div>
          ))}
          <button type="button" className="addItemBtn" onClick={addItem}>+ Add Item</button>

          <div className="submitWrapper">
            <button type="submit" className="submitOrderBtn">Submit Invoice</button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default DirectExpensesForm;
