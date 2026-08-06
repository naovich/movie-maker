import type { DomainOption } from "../../data/domainOptions";
import { SelectItem } from "./Select";

interface OptionItemsProps<T extends string> {
  options: readonly DomainOption<T>[];
}

export function OptionItems<T extends string>({ options }: Readonly<OptionItemsProps<T>>) {
  return options.map(({ value, label }) => (
    <SelectItem key={value} value={value}>
      {label}
    </SelectItem>
  ));
}
