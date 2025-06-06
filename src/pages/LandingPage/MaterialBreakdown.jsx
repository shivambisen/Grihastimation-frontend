import React, { useState } from 'react';
import { useCostingStore } from 'store/useCostingStore';
import multiplier          from '../../assets/data/multiplier.json';
import { usetempCostingStore } from 'store/usetempCostingStore';

/**
 * Map your store keys → multiplier.json keys
 */
const SECTION_MAP = {
  Material:       'Materials',
  Labour:         'Labour',
  Utility:        'Utilities',
  Other_Expanses: 'Other_Expenses',
  Miscellaneous:  'Contingency',
  Distribution:   'Distribution',
};

const Row = ({ section, itemKey, value, isFirst, rowSpan }) => {
  const [level, setLevel] = useState('Low');
  const updateCost        = usetempCostingStore((s) => s.updateCost);
  const costing = useCostingStore((state)=> state.costing)
  const setCosting = usetempCostingStore((state)=> state.setCosting)
  // map to multiplier.json key
  const mulSectionKey = SECTION_MAP[section] || section;

  // lookup coefficients, fallback to 1×
  const mSet = multiplier[mulSectionKey]?.[itemKey] || { Low: 1, Mid: 1, High: 1 };

  const handleLevelChange = (e) => {
    const newLevel = e.target.value;
    setLevel(newLevel);
    
    // Calculate new value based on multiplier
    const newValue = value * mSet[newLevel];
    
    // Update the temporary store
    updateCost(section, itemKey, newValue);
  };

  // Get current value from temp store
  const tempCosting = usetempCostingStore((s) => s.costing);
  const currentValue = tempCosting[section]?.[itemKey] || value;

  return (
    <tr>
      {isFirst && (
        <td rowSpan={rowSpan} style={{ verticalAlign: 'top' }}>
          {section.replace(/_/g, ' ')}
        </td>
      )}
      <td>{itemKey.replace(/_/g, ' ')}</td>
      <td>
        <select value={level} onChange={handleLevelChange}>
          <option value="Low">Low</option>
          <option value="Mid">Mid</option>
          <option value="High">High</option>
        </select>
      </td>
      <td>{currentValue.toLocaleString('en-IN')}</td>
    </tr>
  );
};

const MaterialBreakdown = () => {
  const costing = useCostingStore((s) => s.costing);
  if (!costing) {
    return <p>Loading costing data...</p>;
  }

  const {
    Material,
    Labour,
    Utility,
    Other_Expanses,
    Miscellaneous,
    Distribution,
  } = costing;

  const renderTableRows = (data, sectionKey) => {
    const entries = Object.entries(data).filter(([k]) => k !== 'Total');
    const rowSpan = entries.length + 1;

    const rows = entries.map(([key, val], idx) => (
      <Row
        key={key}
        section={sectionKey}
        itemKey={key}
        value={val}
        isFirst={idx === 0}
        rowSpan={rowSpan}
      />
    ));

    // compute section total: use data.Total if defined, else sum entries
    const sectionTotal =
      typeof data.Total === 'number'
        ? data.Total
        : entries.reduce((sum, [, v]) => sum + v, 0);

    rows.push(
      <tr key={`${sectionKey}-total`} className="total-row">
        <td colSpan={2}>Total</td>
        <td>{sectionTotal.toLocaleString('en-IN')} INR</td>
      </tr>
    );

    return rows;
  };

  return (
    <div className="cost-breakup">
      <h1>Cost Break-up</h1>

      {/* MATERIAL */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Material, 'Material')}
        </tbody>
      </table>

      {/* LABOUR */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Labour, 'Labour')}
        </tbody>
      </table>

      {/* UTILITY */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Utility, 'Utility')}
        </tbody>
      </table>

      {/* OTHER EXPENSES */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Other_Expanses, 'Other_Expanses')}
        </tbody>
      </table>

      {/* CONTINGENCY */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Miscellaneous, 'Miscellaneous')}
        </tbody>
      </table>

      {/* DISTRIBUTION */}
      <table className="cost-table">
        <thead>
          <tr>
            <th>Category</th><th>Item</th><th>Type</th><th>Cost (INR)</th>
          </tr>
        </thead>
        <tbody>
          {renderTableRows(Distribution, 'Distribution')}
        </tbody>
      </table>
    </div>
  );
};

export default MaterialBreakdown;