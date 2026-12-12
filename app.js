// ------------------------
// GLOBAL DATA
// ------------------------

let summaryData = {
  positions: {},
  totalLitres: 0,
  totalDrums: 0
};

let currentPaintResult = {
  position: "",
  coat: "",
  litres: 0,
  drums: 0,
  area: 0
};

let pdpData = [];

let vesselPhotoData = "";

let weatherLocations = [];

let weatherSummary = {};

// ------------------------
// STARTUP
// ------------------------

window.onload = function(){
  
  let today = new Date();

  let formattedDate =
    today.toLocaleDateString();

  let dateField =
    document.getElementById("reportDate");

  if(dateField){
    dateField.value = formattedDate;
    
  }
  
let autoSave =
  localStorage.getItem("autoSave");

loadSummary();

toggleCoatMode();
  
  initializePhotoUpload();

  resetStations();

  document.getElementById(
    "mainMenuTab"
  ).style.display = "block";

  if(autoSave === "false"){

  document.getElementById(
    "autoSaveToggle"
  ).checked = false;

}

let darkMode =
  localStorage.getItem(
    "darkMode"
  );

if(darkMode === "false"){

  document.getElementById(
    "darkModeToggle"
  ).checked = false;

  document.body.classList.add(
    "lightMode"
  );

}
  
};

// ------------------------
// TABS
// ------------------------

function showTab(tab){

  document.getElementById("mainMenuTab").style.display = "none";
  document.getElementById("paintTab").style.display = "none";
  document.getElementById("hullTab").style.display = "none";
  document.getElementById("jtsTab").style.display = "none";
  document.getElementById("summaryTab").style.display = "none";
  document.getElementById("settingsTab").style.display = "none";
  document.getElementById("pdpTab").style.display = "none";
  document.getElementById("calculatorTab").style.display = "none";
  document.getElementById("toolsTab").style.display = "none";
  document.getElementById("weatherTab").style.display = "none";

  document
  .querySelectorAll(".activeNav")
  .forEach(el =>
    el.classList.remove("activeNav")
  );

  if(tab==="mainMenu")
  document
    .querySelectorAll(".navDashboard")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="paint")
  document
    .querySelectorAll(".navPaint")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="hull")
  document
    .querySelectorAll(".navHull")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="jts")
  document
    .querySelectorAll(".navJts")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="calculator")
  document
    .querySelectorAll(".navCalculator")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="pdp")
  document
    .querySelectorAll(".navPdp")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="summary")
  document
    .querySelectorAll(".navSummary")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="tools")
  document
    .querySelectorAll(".navTools")
    .forEach(el =>
      el.classList.add("activeNav")
    );

if(tab==="weatherTab")
  document
    .querySelectorAll(".navWeather")
    .forEach(el =>
      el.classList.add("activeNav")
    );
  
  if(tab==="mainMenu")
    document.getElementById("mainMenuTab").style.display = "block";

  if(tab==="paint")
    document.getElementById("paintTab").style.display = "block";

  if(tab==="hull")
    document.getElementById("hullTab").style.display = "block";

if(tab==="jts"){

  document.getElementById(
    "jtsTab"
  ).style.display = "block";

  let vessel =
    document.getElementById(
      "vesselName"
    )?.value || "NO VESSEL";

  let imo =
    document.getElementById(
      "imo"
    )?.value || "NO IMO";

  let info =
    document.getElementById(
      "jtsVesselInfo"
    );

  if(info){

    info.innerText =
      vessel +
      " • IMO " +
      imo;

  }

}

  if(tab==="calculator")
    document.getElementById("calculatorTab").style.display = "block";

  if(tab==="pdp")
    document.getElementById("pdpTab").style.display = "block";

  if(tab==="settings")
    document.getElementById("settingsTab").style.display = "block";

  if(tab==="tools")
  document.getElementById("toolsTab").style.display = "block";

  if(tab==="weatherTab")
  document.getElementById("weatherTab").style.display = "block";

  if(tab==="summary"){

if(
    weatherSummary.temperature !==
    undefined
){

document.getElementById(
  "summaryWeatherCard"
).style.display =
  "block";

document.getElementById(
  "summaryWeatherCard"
).innerHTML = `

<h3>
Weather Snapshot
</h3>

<p>

${weatherSummary.icon}

${weatherSummary.temperature}°C

</p>

<p>

${weatherSummary.location}

</p>

<p>

${weatherSummary.date}

</p>

`;

}
    
    document.getElementById("summaryTab").style.display = "block";

    document.getElementById("summaryVesselTitle").innerText =
      document.getElementById("vesselName").value || "NO VESSEL";

    document.getElementById("summaryVesselIMO").innerText =
      "IMO " +
      (document.getElementById("imo").value || "-");

    document.getElementById("summaryLocation").innerText =
      document.getElementById("location").value || "NO LOCATION";

    let totalJTS =
      Number(document.getElementById("jtsFlatBottom").value || 0) +
      Number(document.getElementById("jtsVerticalSides").value || 0) +
      Number(document.getElementById("jtsBoottop").value || 0) +
      Number(document.getElementById("jtsTopside").value || 0) +
      Number(document.getElementById("jtsOther").value || 0);

   
  }

}

// ------------------------
// PAINT CALCULATOR
// ------------------------

function calculatePaint(){

  let solids =
    parseFloat(
      document.getElementById("solids").value
    ) || 0;

  let loss =
    parseFloat(
      document.getElementById("loss").value
    ) || 0;

let dft =
  toMicrons(
    parseFloat(
      document.getElementById(
        "dft"
      ).value
    ) || 1
  );

let area =
  toSquareMetres(
    parseFloat(
      document.getElementById(
        "area"
      ).value
    ) || 0
  );

  let areaPercent =
    parseFloat(
      document.getElementById("areaPercent").value
    ) || 100;

let drum =
  toLitres(
    parseFloat(
      document.getElementById(
        "drum"
      ).value
    ) || 1
  );

  let effectiveArea =
    area * areaPercent / 100;

  let result1 =
    10 * solids * loss;

  let result2 =
    result1 / dft;

  let litres =
    effectiveArea / result2;

  let drums =
    litres / drum;

  document.getElementById("r1").innerHTML =
    result1.toFixed(1);

  document.getElementById("r2").innerHTML =
    result2.toFixed(1);

  document.getElementById("litres").innerHTML =
    fromLitres(litres).toFixed(1);

  document.getElementById("drums").innerHTML =
    drums.toFixed(1);

  currentPaintResult = {
    position:
      document.getElementById("paintPosition").value,

    coat:
      document.getElementById("coatNumber").value,

    litres: litres,

    drums: drums,

    area: effectiveArea
  };

}

// ------------------------
// SEND PAINT TO SUMMARY
// ------------------------

function sendPaintToSummary(){

  let position =
    currentPaintResult.position;

  let coat =
    currentPaintResult.coat;

  if(!position){
    alert("Calculate first");
    return;
  }

  if(!summaryData.positions[position]){

    summaryData.positions[position] = {

      area:
        currentPaintResult.area,

      coats:{}

    };

  }

  summaryData.positions[position].area =
    currentPaintResult.area;

summaryData.positions[position].coats[coat] = {

  area:
    currentPaintResult.area,

  litres:
    currentPaintResult.litres,

  drums:
    Math.ceil(
      currentPaintResult.drums
    )

};

  renderSummary();

}

// ------------------------
// HULL CALCULATOR
// ------------------------

let flatBottomArea = 0;
let verticalSidesArea = 0;
let boottopArea = 0;
let topsideArea = 0;

function calculateHull(){

  let loa =
    parseFloat(
      document.getElementById("loa").value
    ) || 0;

  let lbp =
    parseFloat(
      document.getElementById("lbp").value
    ) || 0;

  let breadth =
    parseFloat(
      document.getElementById("breadth").value
    ) || 0;

  let draught =
    parseFloat(
      document.getElementById("draught").value
    ) || 0;

  let height =
    parseFloat(
      document.getElementById("height").value
    ) || 0;

  let dwt =
    parseFloat(
      document.getElementById("dwt").value
    ) || 0;

  let boottopHeight =
    parseFloat(
      document.getElementById("boottopHeight").value
    ) || 0;

  let manualFactor =
    parseFloat(
      document.getElementById("hullFactor").value
    );

  let hullFactor = 0;

  if(!manualFactor){

    if(dwt < 20000)
      hullFactor = 0.67;

    else if(dwt < 40000)
      hullFactor = 0.75;

    else if(dwt <= 100000)
      hullFactor = 0.85;

    else
      hullFactor = 0.90;

    document.getElementById("hullFactor").value =
      hullFactor;

  }
  else{

    hullFactor = manualFactor;

  }

  let topsideHeight =
    height - draught;

  let flatBottom =
    lbp * breadth * hullFactor;

  let verticalSides =
    2 * draught * loa;

  let boottop =
    2 *
    boottopHeight *
    (lbp + 0.5 * breadth);

  let topside =
    2 *
    topsideHeight *
    (loa + 0.5 * breadth) *
    1.10;

  let totalArea =
    flatBottom +
    verticalSides +
    boottop +
    topside;

flatBottomArea = flatBottom;

verticalSidesArea = verticalSides;

boottopArea = boottop;

topsideArea = topside;
  
document.getElementById("flatBottomKPI").innerHTML =
  fromSquareMetres(flatBottom).toFixed(0)
  + " "
  + getAreaLabel();

document.getElementById("verticalSidesKPI").innerHTML =
  fromSquareMetres(verticalSides).toFixed(0)
  + " "
 + getAreaLabel();

document.getElementById("boottopKPI").innerHTML =
  fromSquareMetres(boottop).toFixed(0)
  + " "
 + getAreaLabel();

document.getElementById("topsideKPI").innerHTML =
  fromSquareMetres(topside).toFixed(0)
  + " "
  + getAreaLabel();

document.getElementById("totalAreaKPIHull").innerHTML =
  fromSquareMetres(totalArea).toFixed(0)
  + " "
  + getAreaLabel();

}

// ------------------------
// SEND TO PAINT
// ------------------------

function sendAreaToPaint(area){

  document.getElementById("area").value =
    area.toFixed(0);

  showTab("paint");

}

// ------------------------
// SUMMARY
// ------------------------

function renderSummary(){
  
  let html = `

  <div class="summaryGridHeader">

    <div>AREA</div>

    <div>COAT</div>

    <div>SQM</div>

    <div>LITRES</div>

    <div>DRUMS</div>

  </div>

  `;

let totalArea = 0;
let totalLitres = 0;
let totalDrums = 0;

  for(let position in summaryData.positions){

    let item =
      summaryData.positions[position];

    for(let coat in item.coats){

      let coatData =
        item.coats[coat];

      totalArea +=
        coatData.area;
      
      totalLitres +=
        coatData.litres;

      totalDrums +=
        coatData.drums;

      html += `

      <div class="summaryGridRow">

        <div>${position}</div>

        <div>${coat}</div>

        <div>${coatData.area.toFixed(0)}</div>

       <div>${fromLitres(coatData.litres).toFixed(1)}</div>

        <div>${Math.ceil(coatData.drums)}</div>

      </div>

      `;
    }
  }

document.getElementById(
  "totalLitresKPI"
).innerText =
  fromLitres(
    totalLitres
  ).toFixed(1);

document.getElementById(
  "totalAreaKPI"
).innerText =

  Math.round(

    fromSquareMetres(
      totalArea
    )

  );

document.getElementById(
  "summaryDrumsKPI"
).innerText =
  Math.ceil(totalDrums);
  
  document.getElementById(
    "summaryContent"
  ).innerHTML = html;
}

function sendHullToSummary(position, area){

  if(!summaryData.positions[position]){

    summaryData.positions[position] = {

      area: area,
      coats: {}

    };

  }

  summaryData.positions[position].area = area;

  renderSummary();

}

function getJtsValue(position){

  if(position==="Flat Bottom")
    return parseFloat(document.getElementById("jtsFlatBottom").value) || 0;

  if(position==="Vertical Sides")
    return parseFloat(document.getElementById("jtsVerticalSides").value) || 0;

  if(position==="Boottop")
    return parseFloat(document.getElementById("jtsBoottop").value) || 0;

  if(position==="Topside")
    return parseFloat(document.getElementById("jtsTopside").value) || 0;

  if(position==="Other")
    return parseFloat(document.getElementById("jtsOther").value) || 0;

  return 0;

}

function jtsToPaint(position){

  let area =
    getJtsValue(position);

  document.getElementById("area").value =
    area;

  document.getElementById("paintPosition").value =
    position;

  showTab("paint");

}

function jtsToSummary(position){

  let area =
    getJtsValue(position);

  if(!summaryData.positions[position]){

    summaryData.positions[position] = {

      area: area,
      coats: {}

    };

  }

  summaryData.positions[position].area =
    area;

  renderSummary();

}

function saveSummary(){

  let autoSave =
    localStorage.getItem("autoSave");

  if(autoSave !== "false"){

    alert(
      "Autosave is ON. Manual save is not required."
    );

    return;
  }

let projectData = {

  vessel:
    document.getElementById("vesselName").value,

  imo:
    document.getElementById("imo").value,

  location:
    document.getElementById("location").value,

  inspector:
    document.getElementById("inspector").value,

  ownerRep:
    document.getElementById("ownerRep").value,

  jtsFlatBottom:
    document.getElementById("jtsFlatBottom").value,

  jtsVerticalSides:
    document.getElementById("jtsVerticalSides").value,

  jtsBoottop:
    document.getElementById("jtsBoottop").value,

  jtsTopside:
    document.getElementById("jtsTopside").value,

  jtsOther:
    document.getElementById("jtsOther").value,

  jtsOtherDescription:
  document.getElementById(
    "jtsOtherDescription"
  )?.value || "",

  loa:
  document.getElementById("loa")?.value || "",

lbp:
  document.getElementById("lbp")?.value || "",

breadth:
  document.getElementById("breadth")?.value || "",

draught:
  document.getElementById("draught")?.value || "",

height:
  document.getElementById("height")?.value || "",

dwt:
  document.getElementById("dwt")?.value || "",

boottopHeight:
  document.getElementById(
    "boottopHeight"
  )?.value || "",

hullFactor:
  document.getElementById(
    "hullFactor"
  )?.value || "",

  solids:
    document.getElementById("solids").value,

  loss:
    document.getElementById("loss").value,

  dft:
    document.getElementById("dft").value,

  area:
    document.getElementById("area").value,

areaPercent:
  document.getElementById(
    "areaPercent"
  )?.value || "",
  
  drum:
    document.getElementById("drum").value,

  totalSprays:
    document.getElementById("totalSprays")?.value || "",

  spraysPerStation:
    document.getElementById("spraysPerStation")?.value || "",

  paintDescription:
    document.getElementById("paintDescription")?.value || "",

  pdpComments:
    document.getElementById("pdpComments")?.value || "",

  summary:
    summaryData,

  photo:
    vesselPhotoData

};

  localStorage.setItem(
    "paintCalculatorSummary",
    JSON.stringify(projectData)
  );

  alert("Summary Saved");

}

function loadSummary(){

  let savedData =
    localStorage.getItem(
      "paintCalculatorSummary"
    );

  if(!savedData)
    return;

  let projectData =
    JSON.parse(savedData);

  document.getElementById("vesselName").value =
    projectData.vessel || "";

  document.getElementById("imo").value =
    projectData.imo || "";

  document.getElementById("location").value =
    projectData.location || "";

document.getElementById("inspector").value =
  projectData.inspector || "";

document.getElementById("ownerRep").value =
  projectData.ownerRep || "";

document.getElementById("jtsFlatBottom").value =
  projectData.jtsFlatBottom || "";

document.getElementById("jtsVerticalSides").value =
  projectData.jtsVerticalSides || "";

document.getElementById("jtsBoottop").value =
  projectData.jtsBoottop || "";

document.getElementById("jtsTopside").value =
  projectData.jtsTopside || "";

document.getElementById("jtsOther").value =
  projectData.jtsOther || "";

  if(document.getElementById(
  "jtsOtherDescription"
)){
  document.getElementById(
    "jtsOtherDescription"
  ).value =
    projectData.jtsOtherDescription || "";
}

  if(document.getElementById("loa")){
  document.getElementById("loa").value =
    projectData.loa || "";
}

if(document.getElementById("lbp")){
  document.getElementById("lbp").value =
    projectData.lbp || "";
}

if(document.getElementById("breadth")){
  document.getElementById("breadth").value =
    projectData.breadth || "";
}

if(document.getElementById("draught")){
  document.getElementById("draught").value =
    projectData.draught || "";
}

if(document.getElementById("height")){
  document.getElementById("height").value =
    projectData.height || "";
}

if(document.getElementById("dwt")){
  document.getElementById("dwt").value =
    projectData.dwt || "";
}

if(document.getElementById("boottopHeight")){
  document.getElementById(
    "boottopHeight"
  ).value =
    projectData.boottopHeight || "";
}

if(document.getElementById("hullFactor")){
  document.getElementById(
    "hullFactor"
  ).value =
    projectData.hullFactor || "";
}

  if(document.getElementById(
  "areaPercent"
)){
  document.getElementById(
    "areaPercent"
  ).value =
    projectData.areaPercent || "";
}

document.getElementById("solids").value =
  projectData.solids || "";

document.getElementById("loss").value =
  projectData.loss || "";

document.getElementById("dft").value =
  projectData.dft || "";

document.getElementById("area").value =
  projectData.area || "";

document.getElementById("drum").value =
  projectData.drum || "";

if(document.getElementById("totalSprays")){
  document.getElementById("totalSprays").value =
    projectData.totalSprays || "";
}

if(document.getElementById("spraysPerStation")){
  document.getElementById("spraysPerStation").value =
    projectData.spraysPerStation || "";
}

if(document.getElementById("paintDescription")){
  document.getElementById("paintDescription").value =
    projectData.paintDescription || "";
}

if(document.getElementById("pdpComments")){
  document.getElementById("pdpComments").value =
    projectData.pdpComments || "";
}
  
  summaryData =
    projectData.summary || {
      positions:{}
    };

vesselPhotoData =
  projectData.photo || "";

if(vesselPhotoData){

  let preview =
    document.getElementById(
      "photoPreview"
    );

  preview.src =
    vesselPhotoData;

  preview.style.display =
    "block";
}  
  
  renderSummary();

}

function clearProject(){

  if(!confirm("Clear current project?"))
    return;

  summaryData = {
    positions:{},
    totalLitres:0,
    totalDrums:0
  };

  currentPaintResult = {
    position:"",
    coat:"",
    litres:0,
    drums:0,
    area:0
  };

  // SUMMARY

  document.getElementById("vesselName").value = "";
  document.getElementById("imo").value = "";
  document.getElementById("location").value = "";

  // PAINT

  document.getElementById("solids").value = "";
  document.getElementById("loss").value = "";
  document.getElementById("dft").value = "";
  document.getElementById("area").value = "";
  document.getElementById("drum").value = "";

  document.getElementById("r1").innerHTML = "0";
  document.getElementById("r2").innerHTML = "0";
  document.getElementById("litres").innerHTML = "0";
  document.getElementById("drums").innerHTML = "0";

  // HULL

  document.getElementById("loa").value = "";
  document.getElementById("lbp").value = "";
  document.getElementById("breadth").value = "";
  document.getElementById("draught").value = "";
  document.getElementById("height").value = "";
  document.getElementById("dwt").value = "";
  document.getElementById("boottopHeight").value = "";
  document.getElementById("hullFactor").value = "";

  if(document.getElementById("hullResults")){

  document.getElementById(
    "hullResults"
  ).innerHTML = "";

}

  // JTS

  document.getElementById("jtsFlatBottom").value = "";
  document.getElementById("jtsVerticalSides").value = "";
  document.getElementById("jtsBoottop").value = "";
  document.getElementById("jtsTopside").value = "";
  document.getElementById("jtsOther").value = "";

  localStorage.removeItem(
    "paintCalculatorSummary"
  );

  renderSummary();

  alert("Project Cleared");

}

function toggleCoatMode(){

  let mode =
    document.getElementById(
      "coatMode"
    ).value;

  let coatNumber =
    document.getElementById(
      "coatNumber"
    );

  if(mode === "1 Coat"){

    coatNumber.value =
      "1st Coat";

    coatNumber.disabled =
      true;

  }
  else{

    coatNumber.disabled =
      false;

  }

}

function initializePhotoUpload(){

  let photoInput =
    document.getElementById("vesselPhoto");

  if(!photoInput)
    return;

  photoInput.addEventListener(
    "change",
    function(event){

      let file =
        event.target.files[0];

      if(!file)
        return;

      let reader =
        new FileReader();

      reader.onload =
        function(e){

          vesselPhotoData =
            e.target.result;

          let preview =
            document.getElementById(
              "photoPreview"
            );

          if(preview){

            preview.src =
              vesselPhotoData;

            preview.style.display =
              "block";

          }

        };

      reader.readAsDataURL(
        file
      );

    }
  );

}

let calcValue = "";

let lastResult = false;

let calcHistory = [];

function calcPress(value){

  if(lastResult){

    if(
      !["+", "-", "*", "/", "%"]
      .includes(value)
    ){

      calcValue = "";

    }

    lastResult = false;

  }

  if(
    document.getElementById(
      "calcDisplay"
    ).value === "0"
  ){

    calcValue = value;

  }
  else{

    calcValue += value;

  }

  document.getElementById(
    "calcDisplay"
  ).value =
    calcValue;

  document.getElementById(
    "calcExpression"
  ).innerText =
    calcValue;

}

function renderHistory(){

  let historyBox =
    document.getElementById(
      "calcHistoryList"
    );

  if(!historyBox)
    return;

  if(calcHistory.length === 0){

    historyBox.innerHTML =
      "No calculations yet";

    return;

  }

  historyBox.innerHTML =
    calcHistory
      .map(item =>

        `<div>${item}</div>`

      )
      .join("");

}

function calculateResult(){

  try{

let result =
  eval(calcValue);

    calcHistory.unshift(

  calcValue +
  " = " +
  result

);

if(
  calcHistory.length > 5
){

  calcHistory.pop();
  
}

renderHistory();
    
result =
  Number(
    result.toFixed(10)
  );

document.getElementById(
  "calcExpression"
).innerText =
  calcValue;
    
calcValue =
  result.toString();

    lastResult = true;

    document.getElementById("calcDisplay").value =
      calcValue;

  }
  catch{

    document.getElementById("calcDisplay").value =
      "Error";

document.getElementById(
  "calcExpression"
).innerText =
  "Invalid Expression";
    
  }

}

function clearCalc(){

  calcValue = "";

  document.getElementById(
    "calcDisplay"
  ).value = "0";

  document.getElementById(
    "calcExpression"
  ).innerText = "0";

lastResult = false;

calcHistory = [];

renderHistory();
  
}

function deleteLast(){

  let display =
    document.getElementById("calcDisplay");

  let currentValue =
    display.value;

  if(
    currentValue === "0" ||
    currentValue === "Error"
  ){
    return;
  }

  currentValue =
    currentValue.slice(0,-1);

  if(currentValue === ""){

    currentValue = "0";

  }

  calcValue = currentValue;

  display.value = currentValue;

}

function copyResult(){

  navigator.clipboard.writeText(
    document.getElementById("calcDisplay").value
  );

  alert("Result Copied");

}

function sendToArea(){

  document.getElementById("area").value =
    document.getElementById("calcDisplay").value;

  showTab("paint");

}


function sendPaintToPDP(){

  if(!currentPaintResult.position){
    alert("Calculate first");
    return;
  }

  let existing =
    pdpData.findIndex(item =>
      item.position === currentPaintResult.position &&
      item.coat === currentPaintResult.coat
    );

  let newItem = {

    position: currentPaintResult.position,
    coat: currentPaintResult.coat,
    litres: currentPaintResult.litres,
    drums: Math.ceil(currentPaintResult.drums)

  };

  if(existing !== -1){

    pdpData[existing] = newItem;

  }else{

    pdpData.push(newItem);

  }

document.getElementById(
  "pdpTotalDrums"
).value =
Math.ceil(currentPaintResult.drums);
  
}

function calculateStations(totalSprays){

  return Math.ceil(
    totalSprays / 3
  );

}

function generatePDP(){

let totalSprays =
  parseInt(
    document.getElementById(
      "totalSprays"
    ).value
  );

let totalDrums =
  parseInt(
    document.getElementById(
      "pdpTotalDrums"
    ).value
  ) || 0;

window.expectedDrums =
  totalDrums;
  
if(totalDrums <= 0){

  alert(
    "Enter Total Drums first"
  );

  return;

}
  
let drumsPerSpray =
  totalDrums / totalSprays;  
  
let spraysPerStation =
  parseInt(
    document.getElementById(
      "spraysPerStation"
    ).value
  ) || 3;
  
if(!totalSprays){

  alert("Enter Total Spray Guns");
  return;

}

let stations =
  Math.ceil(
    totalSprays /
    spraysPerStation
  );

  if(!stations){

    alert("Enter Spray Stations");
    return;

  }
  
let portStations =
  Math.floor(stations / 2);

let starboardStations =
  Math.floor(stations / 2);

let portFwd =
  Math.round(portStations * 0.30);

let portMid =
  Math.round(portStations * 0.40);

let portAft =
  portStations -
  portFwd -
  portMid;

let stbFwd =
  Math.round(starboardStations * 0.30);

let stbMid =
  Math.round(starboardStations * 0.40);

let stbAft =
  starboardStations -
  stbFwd -
  stbMid;
  
if(stations % 2 !== 0){

  let extraSide =
    document.querySelector(
      'input[name="extraSide"]:checked'
    ).value;

  if(extraSide === "port"){

    portStations++;

  }
  else{

    starboardStations++;

  }

}

let portFwdSprays =
  portFwd * spraysPerStation;

let portMidSprays =
  portMid * spraysPerStation;

let portAftSprays =
  portAft * spraysPerStation;

let stbFwdSprays =
  stbFwd * spraysPerStation;

let stbMidSprays =
  stbMid * spraysPerStation;

let stbAftSprays =
  stbAft * spraysPerStation;

  let totalZoneSprays =

  portFwdSprays +
  portMidSprays +
  portAftSprays +

  stbFwdSprays +
  stbMidSprays +
  stbAftSprays;
  
  let portFwdDrums =
  Math.round(
    totalDrums *
    portFwdSprays /
    totalZoneSprays
  );

let portMidDrums =
  Math.round(
    totalDrums *
    portMidSprays /
    totalZoneSprays
  );

let portAftDrums =
  Math.round(
    totalDrums *
    portAftSprays /
    totalZoneSprays
  );

let stbFwdDrums =
  Math.round(
    totalDrums *
    stbFwdSprays /
    totalZoneSprays
  );

let stbMidDrums =
  Math.round(
    totalDrums *
    stbMidSprays /
    totalZoneSprays
  );

  let stbAftDrums =

  totalDrums

  - portFwdDrums
  - portMidDrums
  - portAftDrums

  - stbFwdDrums
  - stbMidDrums;

  let totalPortDrums =

  portFwdDrums +
  portMidDrums +
  portAftDrums;

let totalStbdDrums =

  stbFwdDrums +
  stbMidDrums +
  stbAftDrums;

document.getElementById(
  "portDrumsKPI"
).innerText =
  totalPortDrums;

document.getElementById(
  "stbdDrumsKPI"
).innerText =
  totalStbdDrums;

document.getElementById(
  "totalDrumsKPI"
).innerText =
  totalDrums;

let portSprays =
  Math.ceil(totalSprays / 2);

let stbdSprays =
  totalSprays - portSprays;

let portList = [];
let stbdList = [];

  let portBase =
  Math.floor(
    totalPortDrums /
    portSprays
  );

let portRemain =
  totalPortDrums %
  portSprays;

for(
  let i = 1;
  i <= portSprays;
  i++
){

  let drums =
    portBase;

  if(portRemain > 0){

    drums++;

    portRemain--;

  }

portList.push({

  id:"SP"+i,

  drums:drums,

  area:0,

  rawDrums:0

});

}

  let stbdBase =
  Math.floor(
    totalStbdDrums /
    stbdSprays
  );

let stbdRemain =
  totalStbdDrums %
  stbdSprays;

for(
  let i = 1;
  i <= stbdSprays;
  i++
){

  let drums =
    stbdBase;

  if(stbdRemain > 0){

    drums++;

    stbdRemain--;

  }

stbdList.push({

  id:"SP"+(portSprays+i),

  drums:drums,

  area:0,

  rawDrums:0

});

}

document.getElementById(
  "pdpDetails"
).innerHTML = "";

let portCount =
  portList.length;

let stbdCount =
  stbdList.length;

let loa =
  parseFloat(
    document.getElementById(
      "pdpLoa"
    )?.value
  ) || 0;

let height =
  parseFloat(
    document.getElementById(
      "pdpHeight"
    )?.value
  ) || 0;
  
let portHtml = "";

portList.forEach((s,index) => {

  let position =
    (
      (index + 1)
      /
      (portCount + 1)
    ) * 100;

let distance = "";

let zoneLength = 0;

let zoneArea = 0;

if(loa > 0){

  let currentDistance =
    Math.round(
      loa *
      (
        (index + 1)
        /
        portCount
      )
    );

  let previousDistance =
    index === 0
      ? 0
      : Math.round(
          loa *
          (
            index /
            portCount
          )
        );

  zoneLength =
    currentDistance -
    previousDistance;

  if(height > 0){

  zoneArea =
    zoneLength *
    height;

}

if(height > 0){

  zoneArea =
    zoneLength *
    height;

}

s.area = zoneArea;
  
  distance =
    currentDistance + "m";

}

portHtml += `

  <div
    class="blueprintSpray"
    style="
      position:absolute;
      top:${position}%;
      left:0;
      transform:translateY(-50%);
    "
  >

    <div class="sprayHeader">

      <span class="sprayId">

        ${s.id}

      </span>

      ${
        distance
        ? `<span class="sprayDistance">${distance}</span>`
        : ""
      }

    </div>

${
  zoneArea > 0
  ?
  `<div class="sprayArea">
     ${Math.round(zoneArea)}m²
   </div>`
  :
  ""
}

    <input
      type="number"
      value="${s.drums}"
      class="sprayInput"
      data-side="port"
    >

  </div>

`;

});

let stbdHtml = "";
  
stbdList.forEach((s,index) => {

  let position =
    (
      (index + 1)
      /
      (stbdCount + 1)
    ) * 100;

let distance = "";

let zoneLength = 0;

let zoneArea = 0;

if(loa > 0){

  let currentDistance =
    Math.round(
      loa *
      (
        (index + 1)
        /
        stbdCount
      )
    );

  let previousDistance =
    index === 0
      ? 0
      : Math.round(
          loa *
          (
            index /
            stbdCount
          )
        );

  zoneLength =
    currentDistance -
    previousDistance;

if(height > 0){

  zoneArea =
    zoneLength *
    height;

}

s.area = zoneArea;
  
  distance =
    currentDistance + "m";

}

  stbdHtml += `

  <div
    class="blueprintSpray"
    style="
      position:absolute;
      top:${position}%;
      right:0;
      transform:translateY(-50%);
    "
  >

<div class="sprayHeader">

  <span class="sprayId">

    ${s.id}

  </span>

  ${
    distance
    ? `<span class="sprayDistance">${distance}</span>`
    : ""
  }

</div>

${
  zoneArea > 0
  ?
  `<div class="sprayArea">
     ${Math.round(zoneArea)}m²
   </div>`
  :
  ""
}

    <input
      type="number"
      value="${s.drums}"
      class="sprayInput"
      data-side="stbd"
    >

  </div>

  `;

});

if(height > 0){

  let allSprays = [
    ...portList,
    ...stbdList
  ];

  let totalArea = 0;

  allSprays.forEach(s => {

    totalArea += s.area;

  });

  let allocated = 0;

  allSprays.forEach(s => {

    s.rawDrums =
      (
        s.area /
        totalArea
      ) *
      totalDrums;

    s.drums =
      Math.floor(
        s.rawDrums
      );

    allocated +=
      s.drums;

  });

  let remaining =
    totalDrums -
    allocated;

  allSprays
    .sort(
      (a,b) =>

      (
        b.rawDrums -
        Math.floor(
          b.rawDrums
        )

      )

      -

      (
        a.rawDrums -
        Math.floor(
          a.rawDrums
        )

      )
    );

  for(
    let i = 0;
    i < remaining;
    i++
  ){

    allSprays[i].drums++;

  }

}
  
document.getElementById(
  "blueprintAllocation"
).innerHTML = `

<div class="blueprintColumn">

  <div class="sprayLane">

    ${portHtml}

  </div>

</div>

<div class="blueprintShip">

  <div class="figmaShip">

    <div class="figmaFwd">
      FWD
    </div>

    <div class="figmaMid">
      MIDSHIP
    </div>

    <div class="figmaAft">
      AFT
    </div>

  </div>

</div>

<div class="blueprintColumn">

  <div class="sprayLane">

    ${stbdHtml}

  </div>

</div>

`;

document.getElementById(
  "pdfBlueprint"
).innerHTML =
document.getElementById(
  "blueprintAllocation"
).innerHTML;

  let stationData = {};

  pdpData.forEach(item => {

    let totalDrums =
      item.drums;

    let base =
      Math.floor(
        totalDrums / stations
      );

    let remainder =
      totalDrums % stations;

    for(let i=1;i<=stations;i++){

      let drums = base;

      if(remainder > 0){

        drums++;
        remainder--;

      }

      stationData[i] =
        (stationData[i] || 0) +
        drums;

    }

  });

 for(let i=1;i<=8;i++){

  let station =
    document.getElementById(
      "st"+i
    );

  if(!station)
    continue;

  station.innerHTML = "";
}

}

function recalculateSprays(){
  
  let port = 0;
  let stbd = 0;

document
  .querySelectorAll(
    '#blueprintAllocation .sprayInput[data-side="port"]'
  )
    .forEach(el => {

      port += Number(el.value || 0);

    });

 document
  .querySelectorAll(
    '#blueprintAllocation .sprayInput[data-side="stbd"]'
  )
    .forEach(el => {

      stbd += Number(el.value || 0);

    });

  document.getElementById(
    "portDrumsKPI"
  ).innerText = port;

  document.getElementById(
    "stbdDrumsKPI"
  ).innerText = stbd;

let actualTotal =
  port + stbd;

let totalKPI =
  document.getElementById(
    "totalDrumsKPI"
  );

totalKPI.innerText =
  actualTotal +
  " / " +
  window.expectedDrums;

  if(
  actualTotal ===
  window.expectedDrums
){

  totalKPI.style.background =
    "#00a651";

}
else{

  totalKPI.style.background =
    "#d62828";

}
  
}

function getLatestPDPItem(){

  if(pdpData.length === 0)
    return null;

  return pdpData[
    pdpData.length - 1
  ];

}

async function createPDPPDF(){

  const { jsPDF } = window.jspdf;

  const doc = new jsPDF();

  let y = 20;

  let logo =
    document.getElementById(
      "pdfLogo"
    );

  if(logo){

    const canvas =
      document.createElement(
        "canvas"
      );

    canvas.width =
      logo.naturalWidth;

    canvas.height =
      logo.naturalHeight;

    const ctx =
      canvas.getContext("2d");

    ctx.drawImage(
      logo,
      0,
      0
    );

    const logoData =
      canvas.toDataURL(
        "image/png"
      );

    doc.addImage(
      logoData,
      "PNG",
      15,
      10,
      20,
      20
    );

  }

  let vesselName =
    document.getElementById("vesselName").value || "-";

  let imo =
    document.getElementById("imo").value || "-";

  let location =
    document.getElementById("location").value || "-";

  let date =
    new Date().toLocaleDateString("en-GB");

  let paintField =
    document.getElementById("paintDescription");

  let paintDescription =
    paintField ? paintField.value : "-";

  let commentsField =
    document.getElementById("pdpComments");

  let comments =
    commentsField ? commentsField.value : "-";

  doc.setFontSize(18);

  doc.text(
    "PAINT DISTRIBUTION PLAN",
    45,
    y
  );

  y += 15;

  doc.setFontSize(12);

  doc.text(
    "Vessel : " + vesselName,
    20,
    y
  );

  y += 8;

  doc.text(
    "IMO : " + imo,
    20,
    y
  );

  y += 8;

  doc.text(
    "Location : " + location,
    20,
    y
  );

  y += 8;

  doc.text(
    "Date : " + date,
    20,
    y
  );

  y += 8;

  doc.text(
    "Paint : " + paintDescription,
    20,
    y
  );

  y += 16;

  let commentLines =
    doc.splitTextToSize(
      "Comments : " + comments,
      170
    );

  doc.text(
    commentLines,
    20,
    y
  );

  y +=
    commentLines.length * 6 + 10;

doc.addPage();

y = 20;
  
  doc.setFontSize(14);

  doc.text(
    "VESSEL DISTRIBUTION",
    20,
    y
  );

  y += 10;

  let blueprint =
    document.getElementById(
      "pdfBlueprint"
    );

blueprint.classList.add(
  "pdfExportMode"
);
  
  blueprint.style.display =
    "grid";

  blueprint.style.gridTemplateColumns =
    "220px 450px 220px";

  blueprint.style.gap =
    "20px";

  let oldWidth =
    blueprint.style.width;

  // IMPORTANT:
  // Πρώτα αντιγράφουμε το live PDP

  blueprint.innerHTML =
    document.getElementById(
      "blueprintAllocation"
    ).innerHTML;

  // IMPORTANT:
  // Μεταφέρουμε τις πραγματικές τιμές
  // από το live PDP στο PDF blueprint

  const liveInputs =
    document.querySelectorAll(
      "#blueprintAllocation .sprayInput"
    );

  const pdfInputs =
    blueprint.querySelectorAll(
      ".sprayInput"
    );

  liveInputs.forEach(
    (input,index) => {

      if(pdfInputs[index]){

        pdfInputs[index].value =
          input.value;

        pdfInputs[index].setAttribute(
          "value",
          input.value
        );

      }

    }
  );

  const canvas =
    await html2canvas(
      blueprint,
      {
        scale:2
      }
    );

blueprint.classList.remove(
  "pdfExportMode"
);
  
  blueprint.style.width =
    oldWidth;

const blueprintImage =
  canvas.toDataURL(
    "image/jpeg",
    0.85
  );

  const pdfWidth = 190;

  const pdfHeight =
    canvas.height *
    pdfWidth /
    canvas.width;
  const finalHeight =
  220;

doc.addImage(
  blueprintImage,
  "JPEG",
  40,
  45,
  190,
  finalHeight
);

  doc.addPage();

  y = 20;

  doc.setFontSize(14);

  doc.text(
    "DISTRIBUTION SUMMARY",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  doc.text(
    "PORT : " +
    document.getElementById(
      "portDrumsKPI"
    ).innerText,
    20,
    y
  );

  y += 8;

  doc.text(
    "TOTAL : " +
    document.getElementById(
      "totalDrumsKPI"
    ).innerText,
    20,
    y
  );

  y += 8;

  doc.text(
    "STBD : " +
    document.getElementById(
      "stbdDrumsKPI"
    ).innerText,
    20,
    y
  );

const totalPages =
  doc.getNumberOfPages();

for(let i = 1; i <= totalPages; i++){

  doc.setPage(i);

  doc.setFontSize(8);

  doc.text(
    "Paint Calculator Pro v1.0.0",
    20,
    280
  );

  doc.text(
    "Generated by Dimitris Telkiridis",
    80,
    280
  );

  doc.text(
    "Page " + i + " / " + totalPages,
    170,
    280
  );

}
  
  return doc;

}
async function exportPDPPDF(){

  let vesselName =
    document.getElementById(
      "vesselName"
    ).value || "Vessel";

  const doc =
    await createPDPPDF();

  doc.save(
    vesselName.replaceAll(" ","_") +
    "_PDP.pdf"
  );

}

let shareInProgress = false;

async function sharePDPPDF(){

  if (shareInProgress)
    return;

  shareInProgress = true;

  try {

    let vesselName =
      document.getElementById(
        "vesselName"
      ).value || "Vessel";

document.body.style.cursor = "wait";
    
    const doc =
      await createPDPPDF();

    const pdfBlob =
      doc.output("blob");

    const file =
      new File(
        [pdfBlob],
        vesselName.replaceAll(" ","_") +
        "_PDP.pdf",
        {
          type:"application/pdf"
        }
      );

    await navigator.share({
      title:
        "Paint Distribution Plan",
      files:[file]
    });

  }
 catch(error){

  console.log(error);

  alert(
    "PDF sharing is not supported on this browser.\n\n" +
    "The PDP report will be downloaded instead."
  );

  let vesselName =
    document.getElementById(
      "vesselName"
    ).value || "Vessel";

  const doc =
    await createPDPPDF();

  doc.save(
    vesselName.replaceAll(" ","_") +
    "_PDP.pdf"
  );

}
  finally{

document.body.style.cursor = "default";
    
    shareInProgress = false;

  }

}

function resetStations(){

  [
    "portFwd",
    "portMid",
    "portAft",
    "stbFwd",
    "stbMid",
    "stbAft"
  ].forEach(id => {

    let el =
      document.getElementById(id);

    if(el){

      el.innerHTML = "";

    }

  });

}

function saveField(id){

  let autoSave =
    localStorage.getItem("autoSave");

  if(autoSave !== "false"){

    localStorage.setItem(
      id,
      document.getElementById(id).value
    );

  }

}

function loadField(id){

  const value =
    localStorage.getItem(id);

  if(value !== null){

    document.getElementById(id).value =
      value;

  }

}

window.addEventListener("load",()=>{

let autoSave =
  localStorage.getItem("autoSave");

if(autoSave !== "false"){

  loadField("vesselName");
  loadField("imo");
  loadField("location");
  loadField("inspector");
  loadField("ownerRep");

  loadField("jtsFlatBottom");
  loadField("jtsVerticalSides");
  loadField("jtsBoottop");
  loadField("jtsTopside");
  loadField("jtsOther");

  loadField("solids");
  loadField("loss");
  loadField("dft");
  loadField("area");
  loadField("drum");

}

showTab("mainMenu");

});

async function createSummaryPDF(){

  const { jsPDF } = window.jspdf;

  const doc = new jsPDF();

  let vesselName =
    document.getElementById("vesselName")?.value || "-";

  let imo =
    document.getElementById("imo")?.value || "-";

  let location =
    document.getElementById("location")?.value || "-";

  let reportDate =
    document.getElementById("reportDate")?.value ||
    new Date().toLocaleDateString("en-GB");

  let inspector =
    document.getElementById("inspector")?.value || "-";

  let ownerRep =
    document.getElementById("ownerRep")?.value || "-";

  let totalDrums =
    document.getElementById("summaryDrumsKPI")?.innerText || "0";

  let totalLitres =
    document.getElementById("totalLitresKPI")?.innerText || "0";

  let y = 20;

let logo =
  document.getElementById(
    "pdfLogo"
  );

if(logo){

  const canvas =
    document.createElement(
      "canvas"
    );

  canvas.width =
    logo.naturalWidth;

  canvas.height =
    logo.naturalHeight;

  const ctx =
    canvas.getContext("2d");

  ctx.drawImage(
    logo,
    0,
    0
  );

  const logoData =
    canvas.toDataURL(
      "image/png"
    );

  doc.addImage(
    logoData,
    "PNG",
    15,
    10,
    20,
    20
  );

}
  
  // HEADER

  doc.setFontSize(22);

  doc.text(
    "COATING ESTIMATION REPORT",
    45,
    y
  );

  doc.line(
    20,
    y + 3,
    190,
    y + 3
  );

  y += 15;

  // PHOTO

  if(vesselPhotoData){

   doc.rect(
  128,
  28,
  64,
  49
);

doc.addImage(
  vesselPhotoData,
  "JPEG",
  130,
  30,
  60,
  45
);

  }

  // PROJECT INFO

  doc.setFontSize(12);

  doc.text(
    "Date : " + reportDate,
    20,
    y
  );

  y += 10;

  doc.text(
    "Vessel : " + vesselName,
    20,
    y
  );

  y += 10;

  doc.text(
    "IMO : " + imo,
    20,
    y
  );

  y += 10;

  doc.text(
    "Location : " + location,
    20,
    y
  );

  y += 20;

  // KPI BOXES

  doc.rect(20,y,50,25);
  doc.rect(80,y,50,25);
  doc.rect(140,y,50,25);

  doc.setFontSize(10);

  doc.text(
    "TOTAL DRUMS",
    27,
    y + 8
  );

  doc.text(
    totalDrums.toString(),
    40,
    y + 18
  );

  doc.text(
    "TOTAL LITRES",
    87,
    y + 8
  );

  doc.text(
    totalLitres.toString(),
    95,
    y + 18
  );

  doc.text(
    "POSITIONS",
    147,
    y + 8
  );

  doc.text(
    Object.keys(
      summaryData.positions
    ).length.toString(),
    160,
    y + 18
  );

  y += 45;

  // TABLE HEADER

  doc.setFontSize(12);

  doc.text("POSITION",20,y);
  doc.text("AREA",80,y);
  doc.text("COAT",110,y);
  doc.text("LITRES",145,y);
  doc.text("DRUMS",175,y);

  y += 5;

  doc.line(
    15,
    y,
    195,
    y
  );

  y += 8;

  // TABLE DATA

  let calcLitres = 0;
  let calcDrums = 0;

  for(let position in summaryData.positions){

    let item =
      summaryData.positions[position];

    for(let coat in item.coats){

      let coatData =
        item.coats[coat];

      calcLitres +=
        coatData.litres;

      calcDrums +=
        coatData.drums;

      doc.text(
        position,
        20,
        y
      );

      doc.text(
        coatData.area.toFixed(0),
        80,
        y
      );

      doc.text(
        coat,
        110,
        y
      );

      doc.text(
        fromLitres(
  coatData.litres
).toFixed(1),
        145,
        y
      );

      doc.text(
        Math.ceil(
          coatData.drums
        ).toString(),
        175,
        y
      );

      y += 8;

      doc.line(
        15,
        y,
        195,
        y
      );

      y += 5;

      if(y > 270){

        doc.addPage();

        y = 20;

      }

    }

  }

  // FINAL SUMMARY PAGE

  doc.addPage();

  doc.setFontSize(22);

  doc.text(
    "PROJECT SUMMARY",
    20,
    30
  );

  doc.setFontSize(14);

doc.text(
  "TOTAL PROJECT " +
getVolumeLabel()
  + " : "
  +
  fromLitres(
    calcLitres
  ).toFixed(1),
  20,
  60
);

  doc.text(
    "TOTAL PROJECT DRUMS : " +
    Math.ceil(calcDrums),
    20,
    80
  );

  doc.text(
    "VESSEL : " +
    vesselName,
    20,
    100
  );

  doc.text(
    "IMO : " +
    imo,
    20,
    120
  );

  doc.text(
    "INSPECTING TECHNICIAN : " +
    inspector,
    20,
    140
  );

  doc.text(
    "OWNER REPRESENTATIVE : " +
    ownerRep,
    20,
    160
  );

const totalPages =
  doc.getNumberOfPages();

for(let i=1;i<=totalPages;i++){

  doc.setPage(i);

  doc.setFontSize(8);

  doc.text(
    "Paint Calculator Pro v1.0.0",
    20,
    280
  );

  doc.text(
    "Generated by Dimitris Telkiridis",
    80,
    280
  );

  doc.text(
    "Page " + i + " / " + totalPages,
    170,
    280
  );

}
  
  return doc;

}

async function exportPDF(){

  const doc =
    await createSummaryPDF();

  let vesselName =
    document.getElementById(
      "vesselName"
    )?.value || "Vessel";

  doc.save(
    vesselName.replaceAll(" ","_") +
    "_Coating_Estimation_Report.pdf"
  );

}

let summaryShareInProgress = false;

async function sharePDF(){

  if(summaryShareInProgress)
    return;

  summaryShareInProgress = true;

  try{

    const doc =
      await createSummaryPDF();

    let vesselName =
      document.getElementById(
        "vesselName"
      )?.value || "Vessel";

    const pdfBlob =
      doc.output("blob");

    const file =
      new File(
        [pdfBlob],
        vesselName.replaceAll(" ","_") +
        "_Coating_Estimation_Report.pdf",
        {
          type:"application/pdf"
        }
      );

    await navigator.share({
      title:
        "Coating Estimation Report",
      files:[file]
    });

  }
  catch(error){

    console.log(error);

    alert(
      "PDF sharing is not supported on this browser.\n\n" +
      "The report will be downloaded instead."
    );

    const doc =
      await createSummaryPDF();

    let vesselName =
      document.getElementById(
        "vesselName"
      )?.value || "Vessel";

    doc.save(
      vesselName.replaceAll(" ","_") +
      "_Coating_Estimation_Report.pdf"
    );

  }
  finally{

    summaryShareInProgress = false;

  }

}

function getWeatherText(code){

if(code === 0)
return "Clear Sky";

if(code <= 3)
return "Partly Cloudy";

if(code <= 48)
return "Cloudy";

if(code <= 67)
return "Rain";

if(code <= 82)
return "Heavy Rain";

if(code <= 99)
return "Thunderstorm";

return "Unknown";

}

async function createForecastPDF(){

const { jsPDF } =
window.jspdf;

const doc =
new jsPDF();

if(!window.lastWeatherData){

return doc;

}
  
let y = 20;

doc.setFontSize(22);

doc.text(
"FORECAST REPORT",
20,
y
);

y += 20;

doc.setFontSize(12);

doc.text(
"VESSEL : " +
(
document.getElementById(
"vesselName"
)?.value || "-"
),
20,
y
);

y += 10;

doc.text(
"IMO : " +
(
document.getElementById(
"imo"
)?.value || "-"
),
20,
y
);

y += 10;

doc.text(
"VESSEL LOCATION : " +
(
document.getElementById(
"location"
)?.value || "-"
),
20,
y
);

  y += 10;

doc.text(
"FORECAST LOCATION : " +
(
window.lastWeatherLocation
||
"-"
),
20,
y
);

y += 10;

doc.text(
"INSPECTOR : " +
(
document.getElementById(
"inspector"
)?.value || "-"
),
20,
y
);

y += 20;

if(window.lastWeatherData){

const current =
window.lastWeatherData.current;

  const hourly =
window.lastWeatherData.hourly;

const currentHour =
new Date().getHours();

doc.setFontSize(16);

doc.text(
"CURRENT WEATHER",
20,
y
);

y += 12;

doc.setFontSize(11);

doc.text(

"Condition : " +

getWeatherText(
current.weather_code
),

20,
y

);

y += 8;

doc.text(

"Temperature : " +

current.temperature_2m +

"°C",

20,
y

);

y += 8;

doc.text(

"Rain : " +

hourly.precipitation[
currentHour
]

+

" mm",

20,
y

);

y += 8;

doc.text(

"Location : " +

(
window.lastWeatherLocation
||

"-"
),

20,
y

);

y += 8;

doc.text(

"Report Time : " +

new Date()
.toLocaleString(),

20,
y

);

y += 15;
  
}

doc.addPage();

y = 20;

doc.setFontSize(18);

doc.text(
"NEXT 6 HOURS",
20,
y
);

y += 8;

doc.setFontSize(10);

doc.text(
window.lastWeatherLocation,
20,
y
);

y += 10;
  
y += 15;

  doc.setFontSize(10);

doc.text(
"TIME",
20,
y
);

doc.text(
"TEMP",
60,
y
);

doc.text(
"RAIN %",
90,
y
);

doc.text(
"MM",
120,
y
);

doc.text(
"WIND",
150,
y
);

y += 8;

const hourly =
window.lastWeatherData.hourly;

const currentHour =
new Date().getHours();

for(
let i=currentHour;
i<currentHour+6;
i++
){

const timeText =

new Date(
hourly.time[i]
)
.toLocaleTimeString(
"en-US",
{
hour:"2-digit",
minute:"2-digit",
hour12:true
}
);

doc.text(
timeText,
20,
y
);

doc.text(
hourly.temperature_2m[i]
+"°C",
60,
y
);

doc.text(
hourly.precipitation_probability[i]
+"%",
90,
y
);

doc.text(
hourly.precipitation[i]
+"",
120,
y
);

doc.text(
hourly.wind_speed_10m[i]
+"km/h",
150,
y
);

y += 8;

}

  doc.addPage();

y = 20;

  doc.setFontSize(18);

doc.text(
"REMAINING DAY & NEXT DAYS",
20,
y
);

y += 8;

doc.setFontSize(10);

doc.text(
window.lastWeatherLocation,
20,
y
);

y += 10;
  
y += 15;

  const daily =
window.lastWeatherData.daily;

  doc.setFontSize(11);

  doc.text(
"DAY",
20,
y
);

doc.text(
"WEATHER",
80,
y
);

doc.text(
"TEMP",
150,
y
);

y += 10;

for(
let d = 0;
d < daily.time.length;
d++
){

  const dayName =

new Date(
daily.time[d]
)

.toLocaleDateString(
"en-US",
{
weekday:"long"
}
);

  const minTemp =

daily.temperature_2m_min[d];

const maxTemp =

daily.temperature_2m_max[d];

  const rainChance =

daily.precipitation_probability_max[d];

const maxWind =

daily.wind_speed_10m_max[d];

const weatherText =

getWeatherText(
daily.weather_code[d]
);

doc.setFontSize(11);

doc.text(
dayName,
20,
y
);

doc.text(
weatherText,
80,
y
);

y += 8;

doc.setFontSize(10);

doc.text(
"Temp : " +
minTemp +
"° / " +
maxTemp +
"°",
30,
y
);

y += 7;

doc.text(
"Rain : " +
rainChance +
"%",
30,
y
);

y += 7;

doc.text(
"Wind : " +
maxWind +
" km/h",
30,
y
);

doc.line(
20,
y + 3,
190,
y + 3
);
  
y += 10;

  }

const totalPages =
doc.getNumberOfPages();

for(
let i = 1;
i <= totalPages;
i++
){

    doc.setPage(i);

    doc.setFontSize(8);

    doc.text(
        "Forecast source: Open-Meteo",
        10,
        290
    );

    doc.text(
        "Generated by Paint Calculator Pro",
        80,
        290
    );

    doc.text(
        "Page " +
        i +
        " / " +
        totalPages,
        170,
        290
    );

}
  
return doc;

}

async function exportForecastPDF(){

if(!window.lastWeatherData){

alert(
"Load weather data first"
);

return;

}
  
const doc =
await createForecastPDF();

let vesselName =

document.getElementById(
"vesselName"
)?.value ||

"Vessel";

doc.save(

vesselName.replaceAll(
" ",
"_"
)

+

"_Forecast_Report.pdf"

);

}

function sendHullAreaToPaint(
  position,
  area
){

  document.getElementById(
    "paintPosition"
  ).value = position;

  document.getElementById(
    "area"
  ).value = area.toFixed(0);

  showTab("paint");

}

function updateJTSTotal(){

  let total = 0;

  total += parseFloat(document.getElementById("jtsFlatBottom").value) || 0;

  total += parseFloat(document.getElementById("jtsVerticalSides").value) || 0;

  total += parseFloat(document.getElementById("jtsBoottop").value) || 0;

  total += parseFloat(document.getElementById("jtsTopside").value) || 0;

  total += parseFloat(document.getElementById("jtsOther").value) || 0;

document.getElementById(
  "jtsTotalArea"
).innerHTML =

  fromSquareMetres(total)
  .toLocaleString()

  + " "

  + (

    getAreaUnit() === "ft2"

    ? "ft²"

    : "m²"

  );

let zones = 0;

[
  "jtsFlatBottom",
  "jtsVerticalSides",
  "jtsBoottop",
  "jtsTopside",
  "jtsOther"
].forEach(id=>{

  if(
    Number(
      document.getElementById(id).value
    ) > 0
  ){
    zones++;
  }

});

document.getElementById(
  "zoneCounter"
).innerText =
"ACTIVE ZONES: " + zones
  
}

function toggleAutoSave(){

  let state =
    document.getElementById(
      "autoSaveToggle"
    ).checked;

  localStorage.setItem(
    "autoSave",
    state
  );

  if(state === false){

    localStorage.removeItem("vesselName");
    localStorage.removeItem("imo");
    localStorage.removeItem("location");
    localStorage.removeItem("inspector");
    localStorage.removeItem("ownerRep");

    localStorage.removeItem("jtsFlatBottom");
    localStorage.removeItem("jtsVerticalSides");
    localStorage.removeItem("jtsBoottop");
    localStorage.removeItem("jtsTopside");
    localStorage.removeItem("jtsOther");

    localStorage.removeItem("totalSprays");
    localStorage.removeItem("spraysPerStation");
    localStorage.removeItem("paintDescription");
    localStorage.removeItem("pdpComments");
    
    localStorage.removeItem("solids");
    localStorage.removeItem("loss");
    localStorage.removeItem("dft");
    localStorage.removeItem("area");
    localStorage.removeItem("drum");
    localStorage.removeItem(
  "paintCalculatorSummary"
);

  }

}

function toggleDarkMode(){
  
  let darkMode =
    document.getElementById(
      "darkModeToggle"
    ).checked;

  localStorage.setItem(
    "darkMode",
    darkMode
  );

  if(darkMode){

    document.body.classList.remove(
      "lightMode"
    );

  }
  else{

    document.body.classList.add(
      "lightMode"
    );

  }

}

function toggleMobileMenu(){

  document
    .querySelectorAll(".sidebar")
    .forEach(sidebar => {

      sidebar.classList.toggle(
        "mobileOpen"
      );

    });

  document
    .getElementById(
      "mobileOverlay"
    )
    .classList.toggle(
      "show"
    );

}

function closeMobileMenu(){
  
  document
    .querySelectorAll(".sidebar")
    .forEach(sidebar => {

      sidebar.classList.remove(
        "mobileOpen"
      );

    });

  document
    .getElementById(
      "mobileOverlay"
    )
    .classList.remove(
      "show"
    );

}

function exportProject(){

  const data = {

    vessel:
      document.getElementById(
        "vesselName"
      ).value,

    imo:
      document.getElementById(
        "imo"
      ).value,

    location:
      document.getElementById(
        "location"
      ).value,

    summaryData,

    pdpData,

    vesselPhotoData

  };

  const blob =
    new Blob(
      [
        JSON.stringify(
          data,
          null,
          2
        )
      ],
      {
        type:"application/json"
      }
    );

  const url =
    URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download =
    "PaintCalculatorProject.json";

  a.click();

  URL.revokeObjectURL(url);

}

function importProject(){

  document
    .getElementById(
      "importProjectFile"
    )
    .click();

}

document
.getElementById(
  "importProjectFile"
)
.addEventListener(
"change",

function(event){

const file =
  event.target.files[0];

if(!file)
  return;

const reader =
  new FileReader();

reader.onload =
function(e){

const data =
  JSON.parse(
    e.target.result
  );

document.getElementById(
  "vesselName"
).value =
  data.vessel || "";

document.getElementById(
  "imo"
).value =
  data.imo || "";

document.getElementById(
  "location"
).value =
  data.location || "";

summaryData =
  data.summaryData || {
    positions:{}
  };

pdpData =
  data.pdpData || [];

vesselPhotoData =
  data.vesselPhotoData || "";

renderSummary();

alert(
  "Project Imported"
);

};

reader.readAsText(file);

});

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      document
        .getElementById(
          "splashScreen"
        )
        .classList.add(
          "splashHide"
        );

    },1500);

  }
);

document.addEventListener(
  "input",
  function(event){

    if(
      event.target.classList.contains(
        "sprayInput"
      )
    ){

      recalculateSprays();

    }

  }
);

function toggleToolsSection(id){

  let box =
    document.getElementById(id);

  if(box.style.display === "none"){

    box.style.display = "block";

  }else{

    box.style.display = "none";

  }

}

function calculateDFT(){

  let vs =
    parseFloat(
      document.getElementById(
        "vsPercent"
      ).value
    ) || 0;

  let wft =
    parseFloat(
      document.getElementById(
        "wftValue"
      ).value
    ) || 0;

  let dft =
    wft * vs / 100;

  document.getElementById(
    "dftResult"
  ).innerText =
    dft.toFixed(1);

}

function calculateWFT(){

  let vs =
    parseFloat(
      document.getElementById(
        "vsPercent"
      ).value
    ) || 0;

  let dft =
    parseFloat(
      document.getElementById(
        "dftValue"
      ).value
    ) || 0;

  let thinning =
    parseFloat(
      document.getElementById(
        "thinningPercent"
      ).value
    ) || 0;

  let effectiveVS =
    vs *
    (100 - thinning)
    / 100;

  let wft =
    dft * 100 /
    effectiveVS;

  document.getElementById(
    "wftResult"
  ).innerText =
    wft.toFixed(1);

}

function calculateAmbient(){

  let dry =
    parseFloat(
      document.getElementById(
        "dryBulb"
      ).value
    ) || 0;

  let wet =
    parseFloat(
      document.getElementById(
        "wetBulb"
      ).value
    ) || 0;

  let Es =
    6.112 *
    Math.exp(
      (17.67 * dry) /
      (dry + 243.5)
    );

  let Ew =
    6.112 *
    Math.exp(
      (17.67 * wet) /
      (wet + 243.5)
    );

  let pressure = 1013.25;

  let E =
    Ew -
    (
      0.00066 *
      (1 + 0.00115 * wet) *
      pressure *
      (dry - wet)
    );

  let rh =
    (E / Es) * 100;

  let ln =
    Math.log(E / 6.112);

  let dewPoint =
    (
      243.5 * ln
    ) /
    (
      17.67 - ln
    );

  document.getElementById(
    "rhResult"
  ).innerText =
    rh.toFixed(2) + "%";

  document.getElementById(
    "dewPointResult"
  ).innerText =
    dewPoint.toFixed(2) + "°C";

  calculateDeltaT();

}

function calculateDeltaT(){

  let surface =
    parseFloat(
      document.getElementById(
        "surfaceTemp"
      ).value
    ) || 0;

let dewPoint =
  Number(
    document.getElementById(
      "dewPointResult"
    ).innerText.replace("°C","")
  );

  let deltaT =
    surface -
    dewPoint;

  document.getElementById(
    "deltaTResult"
  ).innerText =
    deltaT.toFixed(1) + "°C";

}

function toggleMixComponents(){

  let count =
    document.getElementById(
      "componentCount"
    ).value;

  let show =
    count === "3";

  document.getElementById(
    "ratioC"
  ).style.display =
    show ? "block" : "none";

  document.getElementById(
    "ratioCColon"
  ).style.display =
    show ? "inline" : "none";

  document.getElementById(
    "componentCCard"
  ).style.display =
    show ? "block" : "none";

}

function calculateMixRatio(){

  let ratioA =
    parseFloat(
      document.getElementById(
        "ratioA"
      ).value
    ) || 0;

  let ratioB =
    parseFloat(
      document.getElementById(
        "ratioB"
      ).value
    ) || 0;

  let ratioC =
    parseFloat(
      document.getElementById(
        "ratioC"
      ).value
    ) || 0;

  let quantity =
    parseFloat(
      document.getElementById(
        "mixQuantity"
      ).value
    ) || 0;

  let components =
    document.getElementById(
      "componentCount"
    ).value;

  if(components === "2"){

    let totalParts =
      ratioA + ratioB;

    let compA =
      quantity *
      ratioA /
      totalParts;

    let compB =
      quantity *
      ratioB /
      totalParts;

    document.getElementById(
      "mixResultA"
    ).innerText =
      compA.toFixed(2) + " L";

    document.getElementById(
      "mixResultB"
    ).innerText =
      compB.toFixed(2) + " L";

  }

  else{

    let totalParts =
      ratioA +
      ratioB +
      ratioC;

    let compA =
      quantity *
      ratioA /
      totalParts;

    let compB =
      quantity *
      ratioB /
      totalParts;

    let compC =
      quantity *
      ratioC /
      totalParts;

    document.getElementById(
      "mixResultA"
    ).innerText =
      compA.toFixed(2) + " L";

    document.getElementById(
      "mixResultB"
    ).innerText =
      compB.toFixed(2) + " L";

    document.getElementById(
      "mixResultC"
    ).innerText =
      compC.toFixed(2) + " L";

  }

}

function convertArea(){

  let value =
    parseFloat(
      document.getElementById(
        "sqmInput"
      ).value
    ) || 0;

  let result =
    value * 10.7639;

  document.getElementById(
    "areaResult"
  ).innerText =
    result.toFixed(2) +
    " ft²";

}

function convertMicrons(){

  let value =
    parseFloat(
      document.getElementById(
        "micronInput"
      ).value
    ) || 0;

  let result =
    value / 25.4;

  document.getElementById(
    "micronResult"
  ).innerText =
    result.toFixed(2) +
    " mils";

}

function convertLitres(){

  let value =
    parseFloat(
      document.getElementById(
        "litresInput"
      ).value
    ) || 0;

  let result =
    value * 0.264172;

  document.getElementById(
    "litresResult"
  ).innerText =
    result.toFixed(2) +
    " US gal";

}

function convertTemperature(){

  let value =
    parseFloat(
      document.getElementById(
        "celsiusInput"
      ).value
    ) || 0;

  let result =
    (value * 9 / 5) + 32;

  document.getElementById(
    "temperatureResult"
  ).innerText =
    result.toFixed(1) +
    " °F";

}

function saveUnits(){

  localStorage.setItem(
    "areaUnit",
    document.getElementById(
      "areaUnit"
    ).value
  );

  localStorage.setItem(
    "thicknessUnit",
    document.getElementById(
      "thicknessUnit"
    ).value
  );

  localStorage.setItem(
    "temperatureUnit",
    document.getElementById(
      "temperatureUnit"
    ).value
  );

  localStorage.setItem(
    "volumeUnit",
    document.getElementById(
      "volumeUnit"
    ).value
  );

refreshUnitLabels();
  
}

function loadUnits(){

  if(localStorage.getItem("areaUnit")){

    document.getElementById(
      "areaUnit"
    ).value =
    localStorage.getItem(
      "areaUnit"
    );

  }

  if(localStorage.getItem("thicknessUnit")){

    document.getElementById(
      "thicknessUnit"
    ).value =
    localStorage.getItem(
      "thicknessUnit"
    );

  }

  if(localStorage.getItem("temperatureUnit")){

    document.getElementById(
      "temperatureUnit"
    ).value =
    localStorage.getItem(
      "temperatureUnit"
    );

  }

  if(localStorage.getItem("volumeUnit")){

    document.getElementById(
      "volumeUnit"
    ).value =
    localStorage.getItem(
      "volumeUnit"
    );

  }

refreshUnitLabels();
  
}

function toMicrons(value){

  if(
    getThicknessUnit() === "mils"
  ){

    return value * 25.4;

  }

  return value;

}

function fromMicrons(value){

  if(
    getThicknessUnit() === "mils"
  ){

    return value / 25.4;

  }

  return value;

}

function refreshUnitLabels(){

  let areaLabel =
  getAreaUnit() === "ft2"
  ? "ft²"
  : "m²";

let temperatureLabel =
  getTemperatureUnit() === "f"
  ? "°F"
  : "°C";
  
  let thicknessLabel =
    getThicknessUnit() === "mils"
    ? "mils"
    : "μm";

  let paintDft =
    document.getElementById(
      "paintDftLabel"
    );

  if(paintDft){

    paintDft.innerText =
      "DFT (" +
      thicknessLabel +
      ")";

  }

  let wft =
    document.getElementById(
      "wftLabel"
    );

  if(wft){

    wft.innerText =
      "WFT (" +
      thicknessLabel +
      ")";

  }

  let dft =
    document.getElementById(
      "dftLabel"
    );

  if(dft){

    dft.innerText =
      "DFT (" +
      thicknessLabel +
      ")";

  }

  let paintArea =
  document.getElementById(
    "paintAreaLabel"
  );

if(paintArea){

  paintArea.innerText =
    "Area (" +
    areaLabel +
    ")";

}

let dryBulbLabel =
  document.getElementById(
    "dryBulbLabel"
  );

if(dryBulbLabel){

  dryBulbLabel.innerText =
    "Dry Bulb (" +
    temperatureLabel +
    ")";

}

  let wetBulbLabel =
  document.getElementById(
    "wetBulbLabel"
  );

if(wetBulbLabel){

  wetBulbLabel.innerText =
    "Wet Bulb (" +
    temperatureLabel +
    ")";

}

  let surfaceTempLabel =
  document.getElementById(
    "surfaceTempLabel"
  );

if(surfaceTempLabel){

  surfaceTempLabel.innerText =
    "Surface Temperature (" +
    temperatureLabel +
    ")";

}
  
}

function toSquareMetres(value){

  if(
    getAreaUnit() === "ft2"
  ){

    return value / 10.7639;

  }

  return value;

}

function fromSquareMetres(value){

  if(
    getAreaUnit() === "ft2"
  ){

    return value * 10.7639;

  }

  return value;

}

function toCelsius(value){

  if(
    getTemperatureUnit() === "f"
  ){

    return (value - 32) * 5 / 9;

  }

  return value;

}

function fromCelsius(value){

  if(
    getTemperatureUnit() === "f"
  ){

    return (value * 9 / 5) + 32;

  }

  return value;

}

function toLitres(value){

  if(
    getVolumeUnit() === "gallons"
  ){

    return value * 3.78541;

  }

  return value;

}

function fromLitres(value){

  if(
    getVolumeUnit() === "gallons"
  ){

    return value / 3.78541;

  }

  return value;

}

function getThicknessUnit(){
  return "microns";
}

function getAreaUnit(){
  return "m2";
}

function getTemperatureUnit(){
  return "c";
}

function getVolumeUnit(){
  return "litres";
}

function getThicknessLabel(){
  return "μm";
}

function getAreaLabel(){
  return "m²";
}

function getTemperatureLabel(){
  return "°C";
}

function getVolumeLabel(){
  return "Litres";
}

function toMicrons(value){
  return value;
}

function fromMicrons(value){
  return value;
}

function toSquareMetres(value){
  return value;
}

function fromSquareMetres(value){
  return value;
}

function toCelsius(value){
  return value;
}

function fromCelsius(value){
  return value;
}

function toLitres(value){
  return value;
}

function fromLitres(value){
  return value;
}

function toggleSign(){

  try{

    let display =
      document.getElementById(
        "calcDisplay"
      );

    let value =
      Number(display.value);

    value = value * -1;

    display.value = value;

    calcValue =
      value.toString();

  }

  catch{}

}

function toggleHistory(){

  let content =
    document.getElementById(
      "historyContent"
    );

  let arrow =
    document.getElementById(
      "historyArrow"
    );

  if(
    content.style.display ===
    "none"
  ){

    content.style.display =
      "block";

    arrow.innerText = "▲";

  }

  else{

    content.style.display =
      "none";

    arrow.innerText = "▼";

  }

}

function updateVesselHeaders(){

    const vessel =
        document.getElementById("vesselName")?.value.trim() ||
        "NO VESSEL";

    const imoValue =
        document.getElementById("imo")?.value.trim();

    const text =
        vessel +
        " • " +
        (imoValue
            ? "IMO " + imoValue
            : "NO IMO");

    [
      "paintVesselInfo",
      "hullVesselInfo",
      "pdpVesselInfo"
    ].forEach(id => {

        const el =
            document.getElementById(id);

        if(el){
            el.textContent = text;
        }

    });

}

async function detectLocation(){

    if(!navigator.geolocation){

        alert(
          "Geolocation is not supported."
        );

        return;
    }

    navigator.geolocation.getCurrentPosition(
        getLocationSuccess,
        getLocationError
    );

}

async function getLocationSuccess(position){

    const lat =
        position.coords.latitude;

    const lon =
        position.coords.longitude;

    try{

        const response =
        await fetch(
`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
        );

        const data =
            await response.json();

        console.log(data);

        const locationName =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.county ||
            "Current Location";

        const country =
            data.address.country || "";

        const fullLocation =
            locationName +
            (country ? ", " + country : "");

        document.getElementById(
            "weatherLocation"
        ).value =
            fullLocation;

        loadWeather(
            lat,
            lon,
            locationName,
            country
        );

    }

    catch(error){

        console.log(error);

        loadWeather(
            lat,
            lon,
            "Current Location",
            ""
        );

    }

}

function getLocationError(){

    alert(
      "Unable to get location."
    );

}

function toggleForecastDay(id){

    const box =
        document.getElementById(id);

    if(box.style.display === "block"){

        box.style.display = "none";

    }else{

        box.style.display = "block";

    }

}

async function loadWeather(
    lat,
    lon,
    locationName,
    country
){

const response =
await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max`
);

    const data =
        await response.json();

  window.lastWeatherData =
    data;

window.lastWeatherLocation =

locationName +

(country
 ? ", " + country
 : "");

const hourly =
    data.hourly;

  const daily =
    data.daily;

  let sixHourHTML = "";

  const currentHour =
    new Date().getHours();

for(
    let i = currentHour;
    i < currentHour + 6;
    i++
){

 const dateObj =
    new Date(hourly.time[i]);

const hour =
    dateObj.toLocaleTimeString(
        "en-US",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        }
    );

    const temp =
        hourly.temperature_2m[i];

    const code =
        hourly.weather_code[i];

    sixHourHTML += `

<div class="weatherHourBox">

    <div>${hour}</div>

    <div>${weatherIcon(code)}</div>

    <div>${temp}°C</div>

    <div class="rainMm">

        ☔ ${
          hourly.precipitation[i]
        } mm

    </div>

</div>

    `;

}

      document.getElementById(
    "weatherSixHours"
).innerHTML =
    sixHourHTML;

  let dailyHTML = "";

  for(let d = 0; d < daily.time.length; d++){

    const dayName =
        new Date(daily.time[d])
        .toLocaleDateString(
            "en-US",
            {
                weekday:"long"
            }
        );

    const maxTemp =
        daily.temperature_2m_max[d];

    const minTemp =
        daily.temperature_2m_min[d];

    const dayCode =
        daily.weather_code[d];

    dailyHTML += `

    <div class="forecastDayCard">

        <div
        class="forecastDayHeader"
        onclick="toggleForecastDay('forecastDay${d}')">

            <div>

                ${weatherIcon(dayCode)}

            </div>

            <div>

                ${dayName}

            </div>

            <div>

                ${minTemp}° / ${maxTemp}°

            </div>

        </div>

<div
id="forecastDay${d}"
class="forecastDayDetail"
style="display:none">

${buildDayForecast(
    d,
    daily,
    hourly
)}

</div>

    </div>

    `;

}

  document.getElementById(
    "weatherForecast"
).innerHTML =
    dailyHTML;
  
  console.log(data);

    document.getElementById(
        "weatherCurrent"
    ).innerHTML = `

<div class="weatherRainNow">

☔ ${
    hourly.precipitation[currentHour]
} mm

</div>

        <h2>

            ${data.current.temperature_2m}°C

        </h2>

        <p>

            ${locationName}

        </p>

    `;

}

async function searchWeatherLocation(){

    const query =
        document
        .getElementById(
            "weatherLocation"
        )
        .value
        .trim();

    if(query.length < 2){

        document.getElementById(
            "weatherSuggestions"
        ).innerHTML = "";

        return;
    }

    const response =
        await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
        );

    const data =
        await response.json();

    weatherLocations =
        data.results || [];

    let html = "";

    weatherLocations.forEach(
        (place,index)=>{

        html += `
        <div
        class="weatherSuggestion"
        onclick="selectWeatherLocation(${index})">

            ${place.name},
            ${place.country}

        </div>`;
    });

    document.getElementById(
        "weatherSuggestions"
    ).innerHTML = html;

}

function selectWeatherLocation(index){

    const place =
        weatherLocations[index];

    document.getElementById(
        "weatherLocation"
    ).value =
        place.name + ", " + place.country;

    document.getElementById(
        "weatherSuggestions"
    ).innerHTML = "";

    loadWeather(
        place.latitude,
        place.longitude,
        place.name,
        place.country
    );

}

function weatherSearchEnter(event){

    if(event.key !== "Enter")
        return;

    if(weatherLocations.length > 0){

        selectWeatherLocation(0);

    }

}

function sendWeatherToSummary(){

if(!window.lastWeatherData){

    alert(
      "Load weather forecast first"
    );

    return;
}

let locationText =

document.getElementById(
    "weatherLocation"
).value || "-";

weatherSummary = {

    location:
        locationText,

    temperature:
        window.lastWeatherData.current.temperature_2m,

    icon:
        weatherIcon(
          window.lastWeatherData.current.weather_code
        ),

    weatherCode:
        window.lastWeatherData.current.weather_code,

    date:
        new Date().toLocaleString()

};

alert(
  "Weather added to Summary"
);

}

function weatherIcon(code){

    if(code === 0)
        return "☀️";

    if(code <= 3)
        return "🌤";

    if(code <= 48)
        return "☁️";

    if(code <= 67)
        return "🌦";

    if(code <= 82)
        return "🌧";

    if(code <= 99)
        return "⛈";

    return "☁️";

}

function getWindDirection(degrees){

    if(degrees >= 337.5 || degrees < 22.5)
        return "N";

    if(degrees < 67.5)
        return "NE";

    if(degrees < 112.5)
        return "E";

    if(degrees < 157.5)
        return "SE";

    if(degrees < 202.5)
        return "S";

    if(degrees < 247.5)
        return "SW";

    if(degrees < 292.5)
        return "W";

    return "NW";

}


function buildDayForecast(dayIndex, daily, hourly){

    let html = "";

    const selectedDate =
        daily.time[dayIndex];

    for(let i = 0; i < hourly.time.length; i++){

        const hourlyDate =
            hourly.time[i].split("T")[0];

        if(hourlyDate !== selectedDate)
            continue;

        const timeText =
            new Date(
                hourly.time[i]
            ).toLocaleTimeString(
                "en-US",
                {
                    hour:"2-digit",
                    minute:"2-digit",
                    hour12:true
                }
            );

      html += `

<div class="forecastHourRow">

    <div class="forecastTime">
        ${timeText}
    </div>

    <div class="forecastIcon">
        ${weatherIcon(
            hourly.weather_code[i]
        )}
    </div>

    <div class="forecastTemp">
        ${hourly.temperature_2m[i]}°C
    </div>

<div class="forecastRain">

    ☔ ${hourly.precipitation_probability[i]}%

</div>

<div class="forecastMm">

    ${hourly.precipitation[i]} mm

</div>

    <div class="forecastWind">
        🌬 ${hourly.wind_speed_10m[i]} km/h
        ${getWindDirection(
            hourly.wind_direction_10m[i]
        )}
    </div>

</div>

`;
    }

    return html;

}
