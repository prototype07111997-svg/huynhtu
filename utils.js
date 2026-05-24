function parseCombo(content) {
  return content
    .split('\n')
    .map(x => x.trim())
    .filter(x => x.includes(':'))
    .map(line => {
      const idx = line.indexOf(':');

      return {
        user: line.substring(0, idx),
        pass: line.substring(idx + 1)
      };
    });
}

function updateProgress(current, total) {
  const percent = Math.round((current / total) * 100);

  document.getElementById('progress').style.width = percent + '%';

  document.getElementById('progressText').innerText = percent + '%';
}

function toast(msg) {
  console.log(msg);
}