import React from "react";

interface FilterProps {
    id: string;
    label: string;
    options: {
        label: string;
        value: number | string;
    }[];
    value: number | string;
    setValue: (newValue: number | string) => void;
}

const FilterDropdown = ({id, label, options, value, setValue}: FilterProps) => {
    return (
        <div>
            <label htmlFor={id} className="block mb-2 font-medium text-gray-700">
                {label}
            </label>
            <select
                id={id}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="block w-full text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
            >
                {
                    options.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))
                }
            </select>
        </div>
    );
}

export default FilterDropdown;