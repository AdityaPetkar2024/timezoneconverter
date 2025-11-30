const tzA = document.getElementById("tzA");
const tzB = document.getElementById("tzB");
const searchA = document.getElementById("searchA");
const searchB = document.getElementById("searchB");
const result = document.getElementById("result");

const timezones = Intl.supportedValuesOf("timeZone");

// Get timezone offset for display
function getTimezoneOffset(tz) {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    timeZoneName: "shortOffset"
  });
  const parts = formatter.formatToParts(now);
  const offset = parts.find(p => p.type === "timeZoneName")?.value || "";
  return offset;
}

// Create timezone options with offsets
const timezoneData = timezones.map(tz => ({
  name: tz,
  offset: getTimezoneOffset(tz),
  display: `${tz} (${getTimezoneOffset(tz)})`
}));

// Populate dropdowns
function populateSelect(selectEl, filter = "") {
  selectEl.innerHTML = "";
  const filtered = timezoneData.filter(tz => 
    tz.display.toLowerCase().includes(filter.toLowerCase())
  );
  
  filtered.forEach(tz => {
    const opt = document.createElement("option");
    opt.value = tz.name;
    opt.textContent = tz.display;
    selectEl.appendChild(opt);
  });
}

populateSelect(tzA);
populateSelect(tzB);

// Set default selections
tzA.value = "America/New_York";
tzB.value = "Europe/London";

// Search functionality
searchA.addEventListener("input", (e) => {
  populateSelect(tzA, e.target.value);
});

searchB.addEventListener("input", (e) => {
  populateSelect(tzB, e.target.value);
});

// Quick timezone buttons
document.querySelectorAll(".quick-tz").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const target = e.target.dataset.target;
    const tz = e.target.dataset.tz;
    document.getElementById(target).value = tz;
    updateTimes();
  });
});

// Update times
function updateTimes() {
  const zoneA = tzA.value;
  const zoneB = tzB.value;

  if (!zoneA || !zoneB) return;

  const now = new Date();

  try {
    const timeA = now.toLocaleString("en-US", { 
      timeZone: zoneA,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    const timeB = now.toLocaleString("en-US", { 
      timeZone: zoneB,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    result.innerHTML = `
      <div class="time-result">
        <div class="time-zone">
          <div class="zone-name">${zoneA}</div>
          <div class="zone-time">${timeA}</div>
        </div>
        <div class="arrow">→</div>
        <div class="time-zone">
          <div class="zone-name">${zoneB}</div>
          <div class="zone-time">${timeB}</div>
        </div>
      </div>
    `;
  } catch (err) {
    result.textContent = "Invalid timezone selection.";
  }
}

// Auto-update on selection change
tzA.addEventListener("change", updateTimes);
tzB.addEventListener("change", updateTimes);

// Update every second
setInterval(updateTimes, 1000);

// Initial update
updateTimes();

