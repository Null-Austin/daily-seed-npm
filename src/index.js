import xxhash from "xxhash-wasm";

export let forcedDate = null;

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
    case 1: { // global time, request api (cache)
      const sources = ["https://timeapi.io/api/time/current/zone?timeZone=America/Chicago", "https://worldtime.timezone.io/api/timezone/America/Chicago"];
      try {
        throw new Error("example error")
      } catch (e) {
        console.error(e);
        return getDate(false);
      }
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