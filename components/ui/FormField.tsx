import { fieldClass, fieldLabel } from "@/components/ui/classes";
import type { FieldData } from "@/types/templates.types";

type Props = {
  id: string;
  field: FieldData;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  options?: string[];
};

export const FormField = ({ id, field, type = "text", options = [] }: Props) => (
  <div>
    <label htmlFor={id} className={fieldLabel}>
      {field.label}
    </label>
    {type === "textarea" ? (
      <textarea
        id={id}
        name={id}
        rows={4}
        required
        placeholder={field.placeholder}
        className={`${fieldClass} resize-y`}
      />
    ) : type === "select" ? (
      <select id={id} name={id} required defaultValue="" className={fieldClass}>
        <option value="" disabled>
          {field.placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    ) : (
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={field.placeholder}
        className={fieldClass}
      />
    )}
  </div>
);
