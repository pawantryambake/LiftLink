import React from 'react';

export const Table = ({ children, className = '' }) => {
  return (
    <div className="w-full overflow-x-auto rounded-[12px] border border-[#DADADA] bg-white shadow-sm">
      <table className={`w-full border-collapse text-left text-sm text-lift-dark ${className}`}>
        {children}
      </table>
    </div>
  );
};

const Header = ({ children, className = '' }) => {
  return (
    <thead className={`border-b border-[#DADADA] bg-gray-50/60 text-[10px] font-bold uppercase tracking-widest text-gray-500 ${className}`}>
      {children}
    </thead>
  );
};

const Body = ({ children, className = '' }) => {
  return (
    <tbody className={`divide-y divide-[#DADADA]/50 bg-transparent ${className}`}>
      {children}
    </tbody>
  );
};

const Row = ({ children, className = '' }) => {
  return (
    <tr className={`transition-colors hover:bg-gray-50/50 ${className}`}>
      {children}
    </tr>
  );
};

const Cell = ({ children, align = 'left', className = '' }) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <td className={`whitespace-nowrap px-6 py-4 font-normal text-lift-dark ${alignmentClasses[align]} ${className}`}>
      {children}
    </td>
  );
};

const HeaderCell = ({ children, align = 'left', className = '' }) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <th className={`px-6 py-3.5 font-bold ${alignmentClasses[align]} ${className}`}>
      {children}
    </th>
  );
};

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Cell = Cell;
Table.HeaderCell = HeaderCell;

export default Table;
