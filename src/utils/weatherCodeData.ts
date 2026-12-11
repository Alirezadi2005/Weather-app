export function getWeatherCodeData(code: number, isDay: number = 1) {
  if (code <= 1) {
    if (!isDay) {
      return { text: "Moonlight", icon: "☾" };
    }
    return { text: "Sunny", icon: "☀" };
  }
  if (code <= 3) {
    if (!isDay) {
      return { text: "Cloudy", icon: "☁" };
    }
    return { text: "Cloudy", icon: "🌤" };
  }
  if (code <= 48) {
    return { text: "Foggy", icon: "☁" };
  }
  if (code <= 82) {
    if (code >= 71 && code <= 77) {
      return { text: "Snowy", icon: "🌨" };
    }
    return { text: "Rainy", icon: "🌧" };
  }
  if (code <= 86) {
    return { text: "Snowy", icon: "🌨" };
  }
  if (code <= 99) {
    return { text: "Stormy", icon: "🌩" };
  }
  return { text: undefined, icon: undefined }
}