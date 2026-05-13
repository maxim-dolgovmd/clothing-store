import styles from "./ToggleSwitch.module.css";

type ToggleSwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
};

export function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  return (
    <label className={styles["wrap"]}>
      {label ? <span>{label}</span> : null}
      <span className={styles["switch"]}>
        <input
          type="checkbox"
          className={styles["input"]}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className={styles["slider"]} />
      </span>
    </label>
  );
}
