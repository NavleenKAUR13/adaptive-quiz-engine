// Career track choice (same sessionStorage key and data as Phase 2 career.js).
const K = "quizzy_career_v1";

export const SPECIALIZATIONS = {
  engineering: {
    label: "Engineering", heading: "Choose your engineering specialization", icon: "🛠️",
    sub: "Pick the branch you're preparing for. You can change this later from your profile.",
    options: [
      { key: "cs", icon: "💻", title: "Computer Science", desc: "Programming, DSA & core CS subjects." },
      { key: "mechanical", icon: "⚙️", title: "Mechanical", desc: "Thermodynamics, mechanics & design." },
      { key: "electrical", icon: "🔌", title: "Electrical", desc: "Circuits, electronics & power systems." },
      { key: "civil", icon: "🏗️", title: "Civil", desc: "Structures, materials & construction." },
    ],
  },
  doctor: {
    label: "Doctor", heading: "Choose your medical specialization", icon: "🩺",
    sub: "Pick the track you're preparing for. You can change this later from your profile.",
    options: [
      { key: "mbbs", icon: "🩺", title: "MBBS (General Medicine)", desc: "Core pre-medical entrance prep." },
      { key: "dental", icon: "🦷", title: "Dental", desc: "Dental science entrance prep." },
      { key: "pharmacy", icon: "💊", title: "Pharmacy", desc: "Pharmaceutical sciences prep." },
      { key: "nursing", icon: "❤️‍🩹", title: "Nursing", desc: "Nursing entrance prep." },
    ],
  },
};

export function getSelection() { try { return JSON.parse(sessionStorage.getItem(K)) || null; } catch { return null; } }
export function saveCareer(career) { sessionStorage.setItem(K, JSON.stringify({ ...(getSelection() || {}), career })); }
export function saveSpecialization(specialization) { sessionStorage.setItem(K, JSON.stringify({ ...(getSelection() || {}), specialization })); }
