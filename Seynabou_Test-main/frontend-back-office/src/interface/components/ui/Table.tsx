import React from "react";

interface TableProps {
  headers: string[];
  rows: (string | number | any)[][];
}

const Table: React.FC<TableProps> = ({ headers, rows }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-black border-opacity-50 border-collapse rounded-lg shadow">
        <thead className="bg-white">
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="border border-[#EAECF0] border-opacity-50 px-4 py-2 text-left text-sm font-medium text-black hover:bg-gray-200"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-100">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className="border border-[#EAECF0] border-opacity-50 px-4 py-2 text-sm text-black hover:bg-gray-200"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
