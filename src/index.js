import xxhash from "xxhash-wasm";

export let forcedDate = null;
let cachedGlobalDate = null;
let cachedGlobalAt = null;

function chicagoDateKey(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

export function setForcedDate(date) {
  forcedDate = date;
}

export async function hashString(str) {
  const hasher = await xxhash();
  const hash = hasher.h64ToString(str);
  return hash;
}

export async function getDate(global = true) {
  let _case = global ? 1 : 0
  if (forcedDate) _case = 2
  switch (_case) { // 0 = local, 1 = global, 2 = forced
    case 0: { // CST, local device time, date.now
      const now = new Date();
      const cst = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        dateStyle: "full",
        timeStyle: "long"
      }).format(now);
      return cst;
    }
    case 1: { // Global time, request API (cache)
      const now = Date.now();
      if (cachedGlobalDate) {
        const adjustedDate = new Date(cachedGlobalDate.getTime() + now - cachedGlobalAt);
        if (chicagoDateKey(adjustedDate) === chicagoDateKey(cachedGlobalDate)) {
          return adjustedDate;
        }
      }

      const sources = [
        "https://timeapi.io/api/time/current/zone?timeZone=America/Chicago",
        "https://worldtimeapi.org/api/timezone/America/Chicago"
      ];

      async function getSource(url) {
        try {
          const response = await fetch(url);

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const data = await response.json();
          const date = new Date(data.dateTime ?? data.datetime);

          if (Number.isNaN(date.getTime())) {
            throw new Error("Invalid date returned");
          }

          return date;
        } catch (err) {
          console.error(`Time source failed (${url}):`, err);
          return null;
        }
      }

      for (const source of sources) {
        const result = await getSource(source);
        if (result) {
          cachedGlobalDate = result;
          cachedGlobalAt = Date.now();
          return result;
        }
      }

      if (cachedGlobalDate) {
        return new Date(cachedGlobalDate.getTime() + Date.now() - cachedGlobalAt);
      }

      return getDate(false);
    }
    case 2: { // fakes a date lol
      const cst = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        dateStyle: "full",
        timeStyle: "long"
      }).format(forcedDate);
      return cst;
    }
  }
}