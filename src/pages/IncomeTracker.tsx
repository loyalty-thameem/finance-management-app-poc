import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import type { RootState } from "../app/store";
import {
  addIncome,
  deleteIncome,
  updateIncome,
  type IncomeEntry,
} from "../app/features/incomeSlice";
import "../styles/income-tracker.scss";
import CustomDatePicker from "../common/CustomDatePicker";
import CustomSelect from "../common/CustomSelect";
import CustomInput from "../common/CustomInput";
import CustomButton from "../common/CustomButton";

const IncomeTracker = () => {
  const dispatch = useDispatch();
  const incomeList = useSelector((state: RootState) => state.income.entries);
  const [editingId, setEditingId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Omit<IncomeEntry, "id">>();

  const onSubmit = (data: Omit<IncomeEntry, "id">) => {
    if (editingId) {
      dispatch(updateIncome({ id: editingId, ...data }));
      setEditingId(null);
    } else {
      dispatch(addIncome({ id: uuidv4(), ...data }));
    }
    reset();
  };

  const handleEdit = (entry: IncomeEntry) => {
    setEditingId(entry.id);
    setValue("date", entry.date);
    setValue("source", entry.source);
    setValue("description", entry.description || "");
    setValue("amount", entry.amount);
    setValue("frequency", entry.frequency);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteIncome(id));
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
  };

  return (
    <div className="income-tracker">
      <h2>Income Tracker</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomDatePicker
          label="Date"
          name="date"
          register={register}
          validation={{ required: "Date is required" }}
          error={errors.date?.message}
        />
        <CustomSelect
          label="Source"
          name="source"
          options={["salary", "freelance", "rental"]}
          register={register}
          validation={{ required: "Source is required" }}
          error={errors.source?.message}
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
          validation={{ required: "Amount is required" }}
          error={errors.amount?.message}
        />
        <CustomSelect
          label="Frequency"
          name="frequency"
          options={["One-time", "Monthly", "Bi-weekly"]}
          register={register}
          validation={{ required: "Frequency is required" }}
          error={errors.frequency?.message}
        />
        <CustomButton
          type="submit"
          label={editingId ? "Update Income" : "Add Income"}
          variant="success"
        />
      </form>

      <div className="income-history">
        <h3>Income History</h3>
        <ul>
          {incomeList.map((entry) => (
            <li key={entry.id}>
              <div>
                <strong>{entry.source}</strong> - ₹{entry.amount} on{" "}
                {entry.date} ({entry.frequency})
                {entry.description && (
                  <div className="desc">📝 {entry.description}</div>
                )}
              </div>
              <div className="actions">
                <CustomButton label="Edit" onClick={() => handleEdit(entry)} />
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

export default IncomeTracker;
