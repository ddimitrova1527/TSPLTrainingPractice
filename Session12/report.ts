import * as fs from "fs"; // fs lets us read and write files

type Status = "Submitted" | "In Review" | "Resolved";
type ServiceRequest = {
  // the shape of one valid request
  readonly id: number; // unique number, never changed
  title: string; // short text describing the request
  category: string; // e.g. Technical, Bug
  priority: number; // 1 = highest
  status: Status; // one of the three allowed statuses
  assignee?: string | null; // optional: who works on it
}; // end of ServiceRequest

interface Report {
  // homework point 3: the shape of the report that buildReport returns
  total: number; // how many records we looked at
  valid: number; // how many passed validation
  invalid: number; // how many failed validation
  byStatus: Record<Status, number>; // count of valid requests per status
  errors: string[]; // one message per invalid record
} // end of Report

const STATUSES: Status[] = ["Submitted", "In Review", "Resolved"]; // list used to check a status value

// FUNCTION 1: read the file and return its records, never throw
function readRequests(path: string): unknown[] {
  // takes a file path, returns raw (unchecked) records
  try {
    // try, because the file may be missing or broken
    const text = fs.readFileSync(path, "utf-8"); // read the whole file as text
    const data: unknown = JSON.parse(text); // turn the text into JavaScript data
    if (!Array.isArray(data)) {
      // we expect a list of requests
      console.log(`Warning: ${path} does not contain a list`); // tell the user in plain words
      return []; // nothing usable, return an empty list
    } // end of if
    return data; // return the list of raw records
  } catch (error) {
    // runs when reading or parsing fails
    console.log(`Warning: cannot read ${path}`); // friendly message instead of a stack trace
    return []; // an empty list keeps the rest of the program working
  } // end of catch
} // end of readRequests

// FUNCTION 2: check every record and split valid from invalid
function validateAll(items: unknown[]): {
  valid: ServiceRequest[];
  errors: string[];
} {
  // returns good requests and error messages
  const valid: ServiceRequest[] = []; // will hold the good requests
  const errors: string[] = []; // will hold one message per bad record
  items.forEach((item, index) => {
    // go through every record, index tells us the position
    const r = item as Record<string, unknown>; // treat it as an object with unknown values so we can inspect it
    if (item === null || typeof item !== "object") {
      // a record must be an object
      errors.push(`Record ${index}: not an object`); // note the problem
    } else if (typeof r.id !== "number") {
      // id must be a number
      errors.push(`Record ${index}: id must be a number`); // note the problem
    } else if (typeof r.title !== "string" || r.title === "") {
      // title must be non-empty text
      errors.push(`Record ${index}: title is missing`); // note the problem
    } else if (typeof r.category !== "string") {
      // category must be text
      errors.push(`Record ${index}: category must be text`); // note the problem
    } else if (typeof r.priority !== "number") {
      // priority must be a number
      errors.push(`Record ${index}: priority must be a number`); // note the problem
    } else if (!STATUSES.includes(r.status as Status)) {
      // status must be one of the allowed values
      errors.push(
        `Record ${index}: status "${String(r.status)}" is not allowed`,
      ); // note the problem
    } else {
      // all checks passed
      valid.push(r as unknown as ServiceRequest); // keep the record as a valid request
    } // end of if/else chain
  }); // end of forEach
  return { valid, errors }; // give both lists back
} // end of validateAll

// FUNCTION 3: count things and build the report object
function buildReport(valid: ServiceRequest[], errors: string[]): Report {
  // returns the Report interface
  const byStatus: Record<Status, number> = {
    Submitted: 0,
    "In Review": 0,
    Resolved: 0,
  }; // start every counter at 0
  valid.forEach((request) => {
    // look at each valid request
    byStatus[request.status] += 1; // add 1 to the counter of its status
  }); // end of forEach
  return {
    // build the report
    total: valid.length + errors.length, // all records = good + bad
    valid: valid.length, // number of good records
    invalid: errors.length, // number of bad records
    byStatus, // counters per status
    errors, // the error messages
  }; // end of report
} // end of buildReport

// FUNCTION 4: show the report in the console
function printReport(report: Report): void {
  // uses the Report interface, returns nothing
  console.log("--- Request Report ---"); // title line
  console.log(`Total: ${report.total}`); // total records
  console.log(`Valid: ${report.valid}`); // valid records
  console.log(`Invalid: ${report.invalid}`); // invalid records
  console.log(`Submitted: ${report.byStatus["Submitted"]}`); // how many are Submitted
  console.log(`In Review: ${report.byStatus["In Review"]}`); // how many are In Review
  console.log(`Resolved: ${report.byStatus["Resolved"]}`); // how many are Resolved
  report.errors.forEach((message) => {
    // go through the error messages
    console.log(`  - ${message}`); // print each one on its own line
  }); // end of forEach
} // end of printReport

// FUNCTION 5: save a short summary to a text file
function writeSummary(report: Report, path: string): void {
  // takes the report and the output file path
  try {
    // try, because writing can fail (e.g. no permission)
    const line = `total=${report.total} valid=${report.valid} invalid=${report.invalid}`; // one-line summary
    fs.writeFileSync(path, line + "\n"); // write the line to the file
    console.log(`Summary saved to ${path}`); // confirm to the user
  } catch (error) {
    // runs when writing fails
    console.log(`Warning: cannot write ${path}`); // friendly message instead of a stack trace
  } // end of catch
} // end of writeSummary

// MAIN: run the same steps for every data file
const files = ["data/requests.json", "data/broken.json", "data/missing.json"]; // the third file does not exist, to prove no crash
files.forEach((file) => {
  // repeat for each file
  console.log(`\n=== ${file} ===`); // header so output is easy to read
  const raw = readRequests(file); // step 1: read
  const { valid, errors } = validateAll(raw); // step 2: validate
  const report = buildReport(valid, errors); // step 3: build
  printReport(report); // step 4: print
  const name = file.replace("data/", "").replace(".json", ""); // make a name like "requests" for the summary file
  writeSummary(report, `summary-${name}.txt`); // step 5: write summary
}); // end of forEach
