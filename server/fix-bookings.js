// Run from your backend folder:  node fix-bookings.js
// Adds GET /api/bookings (role-aware) without touching the existing POST / PATCH routes.
const fs = require("fs");
const path = require("path");

const routeFile = path.join("routes", "bookingRoutes.js");
const controllerFile = path.join("controllers", "getBookings.js");

const CONTROLLER = `const Booking = require("../models/Booking");

const pick = (paths, names) => names.find((n) => paths[n]);
const isObjectId = (p) => p && String(p.instance).toLowerCase() === "objectid";

const getBookings = async (req, res) => {
  try {
    const role = String(req.user.role).toLowerCase();
    const paths = Booking.schema.paths;
    const customerField = pick(paths, ["customer", "customerId", "user", "userId", "createdBy"]);
    const providerField = pick(paths, ["provider", "providerId", "assignedTo"]);

    let filter = {};
    if (role === "customer") {
      if (!customerField) return res.status(500).json({ message: "Booking model has no customer field" });
      filter = { [customerField]: req.user._id };
    } else if (role === "provider") {
      if (!providerField) return res.status(500).json({ message: "Booking model has no provider field" });
      filter = { [providerField]: isObjectId(paths[providerField]) ? req.user._id : req.user.name };
    }

    const query = Booking.find(filter).sort({ createdAt: -1 });
    [customerField, providerField].forEach((f) => {
      if (f && isObjectId(paths[f]) && paths[f].options.ref) query.populate(f, "name email");
    });

    const bookings = await query;
    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBookings };
`;

if (!fs.existsSync(routeFile)) {
  console.error("routes/bookingRoutes.js not found. Run this from the backend root folder.");
  process.exit(1);
}

const route = fs.readFileSync(routeFile, "utf8");

if (/router\.get\(\s*["']\/["']/.test(route)) {
  console.log("GET / already exists in bookingRoutes.js. Nothing to do.");
  process.exit(0);
}
if (!/\brouter\b/.test(route) || !/\bprotect\b/.test(route) || !route.includes("module.exports")) {
  console.error("bookingRoutes.js does not look as expected (needs router, protect and module.exports). Nothing changed.");
  process.exit(1);
}

const lines = route.split("\n");
let lastRequire = -1;
lines.forEach((l, i) => { if (/require\(/.test(l)) lastRequire = i; });
const exportsAt = lines.findIndex((l) => l.includes("module.exports"));

lines.splice(exportsAt, 0, 'router.get("/", protect, getBookings);', "");
lines.splice(lastRequire + 1, 0, 'const { getBookings } = require("../controllers/getBookings");');

fs.writeFileSync(routeFile + ".bak", route);
fs.writeFileSync(controllerFile, CONTROLLER);
fs.writeFileSync(routeFile, lines.join("\n"));
console.log("Done. Backup: routes/bookingRoutes.js.bak. Restart with: node server.js");
