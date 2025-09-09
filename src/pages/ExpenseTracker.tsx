import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import {
  addExpense,
  updateExpense,
  deleteExpense,
  type ExpenseEntry,
} from "../app/features/expenseSlice";
import type { RootState } from "../app/store";
import "../styles/expense-tracker.scss";
import CustomDatePicker from "../common/CustomDatePicker";
import CustomSelect from "../common/CustomSelect";
import CustomInput from "../common/CustomInput";
import CustomFileInput from "../common/CustomFileInput";
import CustomButton from "../common/CustomButton";

const ExpenseTracker = () => {
  const dispatch = useDispatch();
  const expenses = useSelector((state: RootState) => state.expense.entries);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<
    Omit<ExpenseEntry, "id" | "receiptUrl"> & { receipt?: FileList }
  >();

  const receipt = watch("receipt");

  useEffect(() => {
    if (receipt && receipt.length > 0) {
      const file = receipt[0];
      const url = URL.createObjectURL(file);
      setReceiptPreview(url);
    }
  }, [receipt]);

  const onSubmit = (data: any) => {
    const receiptUrl = receipt?.[0]
      ? URL.createObjectURL(receipt[0])
      : receiptPreview;
    const payload: ExpenseEntry = {
      id: editingId || uuidv4(),
      date: data.date,
      category: data.category,
      subCategory: data.subCategory,
      description: data.description,
      amount: parseFloat(data.amount),
      paymentMethod: data.paymentMethod,
      receiptUrl,
    };

    if (editingId) {
      dispatch(updateExpense(payload));
      setEditingId(null);
    } else {
      dispatch(addExpense(payload));
    }

    reset();
    setReceiptPreview(null);
  };

  const handleEdit = (entry: ExpenseEntry) => {
    setEditingId(entry.id);
    setValue("date", entry.date);
    setValue("category", entry.category);
    setValue("subCategory", entry.subCategory || "");
    setValue("description", entry.description || "");
    setValue("amount", entry.amount);
    setValue("paymentMethod", entry.paymentMethod);
    setReceiptPreview(entry.receiptUrl || null);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteExpense(id));
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
  };

  return (
    <div className="expense-tracker">
      <h2>Expense Tracker</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomDatePicker
          label="Date"
          name="date"
          register={register}
          error={errors.date?.message}
          validation={{ required: "Date is required" }}
        />

        <CustomSelect
          label="Category"
          name="category"
          options={["Groceries", "Utilities", "Transport", "Entertainment"]}
          register={register}
          error={errors.category?.message}
          validation={{ required: "Category is required" }}
        />

        <CustomInput
          label="Sub-Category"
          name="subCategory"
          register={register}
        />

        <CustomInput
          label="Description"
          name="description"
          register={register}
        />

        <CustomInput
          label="Amount"
          name="amount"
          type="number"
          step="0.01"
          register={register}
          error={errors.amount?.message}
          validation={{ required: "Amount is required" }}
        />

        <CustomSelect
          label="Payment Method"
          name="paymentMethod"
          options={["Cash", "Credit Card", "Bank Transfer"]}
          register={register}
          error={errors.paymentMethod?.message}
          validation={{ required: "Payment method is required" }}
        />

        <CustomFileInput
          label="Attach Receipt"
          name="receipt"
          register={register}
          accept="image/*"
        />

        {receiptPreview && (
          <img
            src={receiptPreview}
            alt="Receipt Preview"
            className="receipt-preview"
          />
        )}

        <CustomButton
          label={editingId ? "Update Expense" : "Add Expense"}
          type="submit"
          variant="success"
        />
      </form>

      <div className="expense-history">
        <h3>Expense History</h3>
        <ul>
          {expenses.map((entry: ExpenseEntry) => (
            <li key={entry.id}>
              <div>
                <strong>{entry.category}</strong> - ₹{entry.amount} on{" "}
                {entry.date} ({entry.paymentMethod})
                {entry.subCategory && <div>🔹 {entry.subCategory}</div>}
                {entry.description && <div>📝 {entry.description}</div>}
                {entry.receiptUrl && (
                  <div>
                    📎{" "}
                    <a
                      href={entry.receiptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Receipt
                    </a>
                  </div>
                )}
              </div>
              <div className="actions">
                <CustomButton
                  label="Edit"
                  onClick={() => handleEdit(entry)}
                  variant="primary"
                />
                <CustomButton
                  label="Delete"
                  onClick={() => handleDelete(entry.id)}
                  variant="danger"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExpenseTracker;
