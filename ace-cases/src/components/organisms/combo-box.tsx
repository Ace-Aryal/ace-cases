"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CitySchema,
  LocalLevelsSchema,
  ProvinceSchema,
} from "@/validators/location-validators";
type ComboboxProps = {
  itemsArray: ProvinceSchema[] | CitySchema[] | LocalLevelsSchema[];
  value: ProvinceSchema | CitySchema | LocalLevelsSchema;
  onChange: (val: ProvinceSchema | CitySchema | LocalLevelsSchema) => void;
  placeholder: string;
};
export function ComboboxRHF({
  itemsArray,
  onChange,
  value,
  placeholder,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild className="">
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[250px] justify-between h-fit"
        >
          {value.value
            ? itemsArray.find(
                (item) => item.value === value.value && value.value
              )?.label
            : placeholder}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command className="">
          <CommandInput placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>No item found.</CommandEmpty>
            <CommandGroup>
              {itemsArray.map((item) => (
                <CommandItem
                  className="h-fit"
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    console.log("curr val", currentValue);
                    onChange(
                      itemsArray.find(
                        (item) => item.value === currentValue
                      ) || { label: "", value: "" }
                    );
                    setOpen(false);
                  }}
                >
                  {item.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value.value === item.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
