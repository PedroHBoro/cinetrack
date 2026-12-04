export default function Estrelas({ nota }) {
  return "★".repeat(nota) + "☆".repeat(5 - nota);
}
