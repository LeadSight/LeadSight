import React from "react";

const TableBase = ({
  columns,
  data,
  rowKey = "id",
  onRowClick,
  expandedRow,
  renderExpanded,
  fit = false,
}) => {
  // compute recent-added customer ids and names from localStorage and promote them to top
  let recentIds = new Set();
  let recentNames = new Set();
  
  try {
    const raw = localStorage.getItem('lastAddedCustomers');
    const EXPIRY_MS = 1000 * 60 * 15;
    
    if (raw) {
      const arr = JSON.parse(raw) || [];
      const filtered = arr.filter((it) => (Date.now() - (it.ts || 0)) < EXPIRY_MS);
      
      if (filtered.length !== arr.length) {
        localStorage.setItem('lastAddedCustomers', JSON.stringify(filtered));
      }
      
      filtered.forEach((it) => {
        if (it.id) recentIds.add(String(it.id));
        if (it.name) recentNames.add(String((it.name || '').toLowerCase().trim()));
      });
    } else {
      const single = localStorage.getItem('lastAddedCustomer');
      if (single) {
        try {
          const obj = JSON.parse(single);
          if (obj && (Date.now() - (obj.ts || 0)) < EXPIRY_MS) {
            if (obj.id) recentIds.add(String(obj.id));
            if (obj.name) recentNames.add(String((obj.name || '').toLowerCase().trim()));
          }
        } catch {}
      }
    }
  } catch (err) {
    console.error('Failed reading recent customers', err);
  }

  const isRecentRow = (row) => {
    const rid = String(row[rowKey] ?? row.id ?? row.customerId ?? '');
    const name = String(row.customerName || row.name || row.custName || '').toLowerCase().trim();
    
    const matchId = recentIds.has(rid);
    const matchName = name && recentNames.has(name);
    
    return matchId || matchName;
  };

  // promote recent rows to the top
  let sortedData = data;
  if ((recentIds.size > 0 || recentNames.size > 0) && Array.isArray(data) && data.length > 0) {
    const recent = [];
    const others = [];
    
    data.forEach((r) => {
      if (isRecentRow(r)) {
        recent.push(r);
      } else {
        others.push(r);
      }
    });
    
    sortedData = [...recent, ...others];
  }

  return (
    <div className="w-full relative">
      {/* Badge container - positioned relative to outer div */}
      {sortedData.map((row, i) => {
        const isRecent = isRecentRow(row);
        if (!isRecent) return null;
        
        // Calculate approximate position based on row index
        // Header height ~44px, each row ~56px
        const topPosition = 44 + (i * 56) + 28; // 28px to center vertically in row
        
        return (
          <div
            key={`badge-${row[rowKey] ?? i}`}
            className="absolute left-0 z-20 pointer-events-none"
            style={{ 
              top: `${topPosition}px`,
              transform: 'translateY(-50%)'
            }}
          >
            <span className="inline-flex items-center justify-center px-3 py-1.5 rounded bg-purple-600 text-white text-xs font-bold shadow-lg whitespace-nowrap">
              New
            </span>
          </div>
        );
      })}
      
      {/* 
        Horizontal scroll wrapper with shadow indicators
        - Always allow horizontal scroll on small/medium screens (< 1024px)
        - On large screens (>= 1024px), no horizontal scroll needed
      */}
      <div className="w-full overflow-x-auto lg:overflow-x-visible shadow-sm rounded-lg border border-gray-200">
        {/* Add min-width to table to force scrolling on small screens */}
        <table
          className={`${fit ? "table-fixed" : "table-auto"} w-full`}
          style={{ minWidth: '900px' }} // Force minimum width to trigger scroll on small screens
        >
          {/* HEADER */}
          <thead className="bg-purple-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-sm font-semibold text-gray-700 select-none ${
                    col.headerClassName ?? ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="bg-white">
            {sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  No data
                </td>
              </tr>
            ) : (
              sortedData.map((row, i) => {
                const isRecent = isRecentRow(row);
                
                return (
                  <React.Fragment key={row[rowKey] ?? i}>
                    <tr
                      onClick={() => onRowClick && onRowClick(row)}
                      className={`border-b border-gray-100 hover:bg-purple-50 transition-colors ${
                        onRowClick ? "cursor-pointer" : ""
                      }`}
                    >
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={`px-4 py-4 text-sm align-middle ${fit ? "text-sm" : ""} ${col.cellClassName ?? ""}`}
                          title={col.render ? undefined : row[col.key]}
                        >
                          {col.render ? col.render(row) : row[col.key] ?? "-"}
                        </td>
                      ))}
                    </tr>

                    {expandedRow &&
                      row[rowKey] === expandedRow &&
                      renderExpanded && (
                        <tr className="bg-gray-50">
                          <td colSpan={columns.length} className="px-4 py-4">
                            {renderExpanded(row)}
                          </td>
                        </tr>
                      )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Scroll hint for mobile users */}
      <div className="lg:hidden mt-2 text-center text-xs text-gray-500">
        ← Scroll horizontally to view all columns →
      </div>
    </div>
  );
};

export default TableBase;