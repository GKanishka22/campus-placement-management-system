const Table = ({ columns, data, keyField = 'id', emptyMessage = 'No records found.' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-16 text-center">
        <p className="text-slate-600 text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-paper overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-paper-dim/50">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left font-medium text-slate-400 text-xs uppercase tracking-wide px-4 py-3 whitespace-nowrap"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row[keyField]} className="border-b border-border last:border-0 hover:bg-paper-dim/30">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-ink whitespace-nowrap">
                  {col.render ? col.render(row) : row[col.key]}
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
