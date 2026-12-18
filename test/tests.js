import { getDate, hashString, setForcedDate } from "../src/index.js"

class Log {
  /** @param {string} m */
  constructor(m){
    /** @type {string} */
    this.m = m
    console.log("\n---\n")
  }

  /** @type {(...str: unknown[]) => void} */
  log = (...str)=>{
    console.log(`[${this.m}]`, ...str);
  }
}

/** @type {((...str: unknown[]) => void) | undefined} */
let log;

(async ()=>{
  await (async () => {
    log = new Log("Test 1 / Hashing").log;
    log(`Hashing "Hello, World!":"${await hashString("Hello, World!")}"`);
  })();

  await (async () => {
    log = new Log("Test 2 / Dates").log;
    // Local date
    log(`Local date: "${await getDate(false)}"`);

    // Global date
    const start1 = performance.now();
    log(`Global date: "${await getDate(true)}"`);
    const dt1 = performance.now() - start1;
    const start2 = performance.now();
    log(`Global date: "${await getDate(true)}"`);
    const dt2 = performance.now() - start2;
    log(`First request took ${dt1.toFixed(2)}ms`);
    log(`Second request took ${dt2.toFixed(2)}ms`);

    // Forced date
    setForcedDate(new Date("2024-01-01T00:00:00Z"));
    log(`Forced date: "${await getDate(false)}"`);
  })();
})()