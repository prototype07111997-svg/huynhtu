function downloadResults(results) {

  const blob = new Blob([
    [...results].join('\n')
  ], {
    type: 'text/plain'
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');

  a.href = url;
  a.download = `variants_${Date.now()}.txt`;

  a.click();

  URL.revokeObjectURL(url);
}