import config from "../config/index.js";

export function getGreeting() {
  const now = new Date();

  const hour = Number(
    new Intl.DateTimeFormat(config.time.locale, {
      hour: "2-digit",
      hour12: false,
      timeZone: config.time.timezone,
    }).format(now)
  );

  if (hour >= 5 && hour < 12) {
    return "Buenos días";
  }

  if (hour >= 12 && hour < 19) {
    return "Buenas tardes";
  }

  return "Buenas noches";
}

export default getGreeting;