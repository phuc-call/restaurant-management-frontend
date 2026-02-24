import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(isoWeek);

export const getWeekRange = (date) => {
  const start = dayjs(date).startOf("isoWeek");
  const end = dayjs(date).endOf("isoWeek");
  return {
    from: start.format("YYYY-MM-DD"),
    to: end.format("YYYY-MM-DD"),
    days: Array.from({ length: 7 }, (_, i) =>
      start.add(i, "day")
    )
  };
};

export const mapShiftTypeToSession = (shiftType) => {
  switch (shiftType) {
    case "MORNING":
      return "Sáng";
    case "AFTERNOON":
      return "Chiều";
    case "EVENING":
      return "Tối";
    default:
      return "";
  }
};
