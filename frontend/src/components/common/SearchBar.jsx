import React from 'react';
import { Search } from 'lucide-react';
import Button from './Button';

export const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search gyms, workouts, plans...',
  className = '',
  disabled = false,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <form onSubmit={handleSubmit} className={`flex w-full rounded-[12px] border border-[#DADADA] bg-white shadow-sm overflow-hidden focus-within:border-lift-dark transition-colors ${className}`}>
      <div className="relative flex-grow">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-lift-dark/30">
          <Search className="h-4.5 w-4.5" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className="w-full bg-transparent py-3 pl-11 pr-4 text-sm text-lift-dark placeholder-gray-400 focus:outline-none"
        />
      </div>
      <Button
        type="submit"
        variant="dark"
        disabled={disabled}
        className="rounded-none border-0 px-6 font-heading tracking-widest text-sm uppercase shadow-none hover:translate-x-0 hover:translate-y-0 active:translate-y-0"
      >
        Search
      </Button>
    </form>
  );
};

export default SearchBar;
