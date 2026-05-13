import styles from "./RadioButton.module.css";

type RadioButtonProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  disabled?: boolean;
};

export function RadioButton({
  name,
  value,
  checked,
  onChange,
  label,
  disabled = false,
}: RadioButtonProps) {
  return (
    <label
      className={
        disabled
          ? `${styles["label"]} ${styles["label--disabled"]}`
          : styles["label"]
      }
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={styles["input"]}
      />
      <span>{label}</span>
    </label>
  );
}
