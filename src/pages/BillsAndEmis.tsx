import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import {
  addBill,
  updateBill,
  deleteBill,
  markAsPaid,
  type BillEntry,
} from "../app/features/billsSlice";
import type { RootState } from "../app/store";
import "../styles/bills-emis.scss";
import CustomInput from "../common/CustomInput";
import CustomSelect from "../common/CustomSelect";
import CustomDatePicker from "../common/CustomDatePicker";
import CustomButton from "../common/CustomButton";

const BillsAndEmis = () => {
  const dispatch = useDispatch();
  const bills = useSelector((state: RootState) => state.bills.entries);
  const [editingId, setEditingId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Omit<BillEntry, "id">>();

  const onSubmit = (data: Omit<BillEntry, "id">) => {
    const payload: BillEntry = {
      id: editingId || uuidv4(),
      ...data,
    };

    if (editingId) {
      dispatch(updateBill(payload));
      setEditingId(null);
    } else {
      dispatch(addBill(payload));
    }

    reset();
  };

  const handleEdit = (entry: BillEntry) => {
    setEditingId(entry.id);
    setValue("name", entry.name);
    setValue("dueDate", entry.dueDate);
    setValue("amount", entry.amount);
    setValue("recipient", entry.recipient);
    setValue("frequency", entry.frequency);
    setValue("status", entry.status);
    setValue("reminder", entry.reminder);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteBill(id));
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
  };

  return (
    <div className="bills-emis">
      <h2>Bills & EMIs</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Name"
          name="name"
          register={register}
          validation={{ required: "Name is required" }}
          error={errors.name?.message}
        />

        <CustomDatePicker
          label="Due Date"
          name="dueDate"
          register={register}
          validation={{ required: "Due date is required" }}
          error={errors.dueDate?.message}
        />

        <CustomInput
          label="Amount"
          name="amount"
          type="number"
          register={register}
          validation={{ required: "Amount is required" }}
          error={errors.amount?.message}
        />

        <CustomInput
          label="Recipient/Creditor"
          name="recipient"
          register={register}
          validation={{ required: "Recipient is required" }}
          error={errors.recipient?.message}
        />

        <CustomSelect
          label="Frequency"
          name="frequency"
          options={["Monthly", "Quarterly", "Annually"]}
          register={register}
          validation={{ required: "Frequency is required" }}
          error={errors.frequency?.message}
        />

        <CustomSelect
          label="Status"
          name="status"
          options={["Pending", "Paid", "Overdue"]}
          register={register}
          validation={{ required: "Status is required" }}
          error={errors.status?.message}
        />

        <CustomSelect
          label="Reminder"
          name="reminder"
          options={[
            "1 day before",
            "3 days before",
            "Email",
            "Push Notification",
          ]}
          register={register}
        />

        <CustomButton
          type="submit"
          label={editingId ? "Update Bill/EMI" : "Add Bill/EMI"}
          variant="success"
        />
      </form>

      <div className="bill-list">
        <h3>Upcoming Bills & EMIs</h3>
        <ul>
          {bills.map((bill) => (
            <li key={bill.id}>
              <div>
                <strong>{bill.name}</strong> - ₹{bill.amount} due on{" "}
                {bill.dueDate} ({bill.status})
                <div>Recipient: {bill.recipient}</div>
                <div>Frequency: {bill.frequency}</div>
                <div>Reminder: {bill.reminder}</div>
              </div>
              <div className="actions">
                <CustomButton
                  label="Mark as Paid"
                  onClick={() => dispatch(markAsPaid(bill.id))}
                />
                <CustomButton label="Edit" onClick={() => handleEdit(bill)} />
                <CustomButton
                  label="Delete"
                  onClick={() => handleDelete(bill.id)}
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

export default BillsAndEmis;
