import { COLUMNS } from "./constants/columns";
import { ROWS } from "./constants/rows";

function App() {
  return (
    <div>
      <table>
        <caption>Calendar </caption>
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th scope="col" key={column.value}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            return (
              <tr>
                {COLUMNS.map((column) => {
                  return <td>{row[column.value]}</td>;
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
