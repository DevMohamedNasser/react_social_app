export default function FormateDate(date) {
  return new Date(date).toLocaleString("en-us", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });
}
