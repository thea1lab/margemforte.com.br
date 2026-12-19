import { parseBR } from "@/lib/margin-math";
import { decimal } from "@/lib/tools";

type FieldProps = {
  label: string;
  value: string;
  onChange: (s: string) => void;
  unit?: string;
  placeholder?: string;
  integer?: boolean;
};
export function Field({
  label,
  value,
  onChange,
  unit = "R$",
  placeholder = "0,00",
  integer = false,
}: FieldProps) {
  const valid =
    Number.isFinite(parseBR(value)) && (!integer || /^\d*$/.test(value));
  return (
    <label className="field">
      {label}
      <span className={"control " + (!valid ? "invalid" : "")}>
        {unit === "R$" && <span>R$</span>}
        <input
          aria-label={label}
          inputMode={integer ? "numeric" : "decimal"}
          placeholder={placeholder}
          value={value}
          aria-invalid={!valid}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (
              value &&
              valid &&
              unit === "R$" &&
              value !== decimal(parseBR(value))
            )
              onChange(decimal(parseBR(value)));
          }}
        />
        {unit !== "R$" && unit && <span>{unit}</span>}
      </span>
    </label>
  );
}
