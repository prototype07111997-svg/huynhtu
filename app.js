let combos = [];
let results = new Set();

const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const pickBtn = document.getElementById('pickBtn');
const output = document.getElementById('output');

pickBtn.onclick = () => fileInput.click();

fileInput.addEventListener('change', handleFile);

uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();

  const file = e.dataTransfer.files[0];

  if (!file) return;

  fileInput.files = e.dataTransfer.files;

  handleFile();
});

function handleFile() {

  const file = fileInput.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = (e) => {

    combos = parseCombo(e.target.result);

    document.getElementById('accCount').innerText = combos.length;

    toast(`Loaded ${combos.length} combos`);
  };

  reader.readAsText(file, 'utf-8');
}

function getSelectedRules() {

  return [
    ...document.querySelectorAll('.rule-checkbox:checked')
  ].map(x => x.value);
}

async function generate() {

  results.clear();

  const selected = getSelectedRules();

  const maxResults = parseInt(
    document.getElementById('maxResults').value
  );

  for (let i = 0; i < combos.length; i++) {

    const combo = combos[i];

    for (const rule of selected) {

  .addEventListener('click', clearAll);