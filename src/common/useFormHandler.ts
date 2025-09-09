import { useForm } from "react-hook-form";
import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

export function useFormHandler<T extends { id?: string }>(
  dispatch: any,
  actions: { add: any; update: any },
  editingId: string | null,
  setEditingId: (id: string | null) => void
) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Omit<T, "id">>();

  const onSubmit = useCallback(
    (data: Omit<T, "id">) => {
      const payload = { id: editingId || uuidv4(), ...data } as T;
      dispatch(editingId ? actions.update(payload) : actions.add(payload));
      setEditingId(null);
      reset();
    },
    [dispatch, editingId, actions, reset, setEditingId]
  );

  return { register, handleSubmit, onSubmit, reset, setValue, errors };
}
