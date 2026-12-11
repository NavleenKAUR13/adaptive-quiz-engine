import { toast } from "react-toastify";
import Modal from "./Modal.jsx";

export default function PremiumModal({ onCancel }) {
  return (
    <Modal
      title="🔒 Premium Test"
      onClose={onCancel}
      buttons={[
        { label: "Cancel", className: "btn btn-ghost", onClick: onCancel },
        { label: "Join / Subscribe", className: "btn btn-accent", onClick: () => toast.info("Subscriptions aren't connected to real payments in this build — no charge was made.") },
      ]}
    >
      Test 3 is available with Premium.<br /><br />Unlock advanced questions, adaptive practice and more.
    </Modal>
  );
}
