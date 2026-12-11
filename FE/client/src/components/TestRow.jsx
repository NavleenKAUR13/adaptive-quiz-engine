import { TEST_SIZE } from "../utils/constants.js";

// One "Test N" row on the test-selection page. props: number, status, locked, onClick
export default function TestRow({ number, status, locked, onClick }) {
  return (
    <div
      className={"option" + (locked ? " locked-overlay" : "")}
      style={{ cursor: "pointer", justifyContent: "space-between", display: "flex", alignItems: "center" }}
      onClick={onClick}
    >
      <span>Test {number}{number >= 3 ? " · Premium" : " · Free"}</span>
      <span className="small muted">{TEST_SIZE} questions · {status}</span>
    </div>
  );
}
