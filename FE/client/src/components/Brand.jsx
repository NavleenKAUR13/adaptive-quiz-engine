import { Link } from "react-router-dom";

export default function Brand({ style }) {
  return (
    <Link className="brand" to="/" style={style}>
      <i className="brand-mark">Q</i>Quiz<span>zy</span>
    </Link>
  );
}
