function DataTable() {
  const data = [
    { id: 1, name: "bassem", email: "bassem@mail.com" },
    { id: 2, name: "Sarah mark", email: "sarah@mail.com" },
    { id: 3, name: "Mike mina", email: "mike@mail.com" },
    { id: 4, name: "Jane ", email: "jane@mail.com" },
    { id: 5, name: "Paul ", email: "paul@mail.com" },
  ];

  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>

      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td>{row.id}</td>
            <td>{row.name}</td>
            <td>{row.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
