function StatusDropdown({ currentStatus, setStatus }) {
  const allowedTransitions = {
    ToDo: ['InProgress'],
    InProgress: ['InQA'],
    InQA: ['Done', 'ToDo'],
    Done: [],
  };

  // prevent undefined crash
  const nextStatuses = allowedTransitions[currentStatus] || [];

  return (
    <select
      className="form-select"
      value={currentStatus}
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value={currentStatus}>{currentStatus}</option>

      {nextStatuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}

export default StatusDropdown;
