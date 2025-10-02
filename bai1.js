function loadDocument(isFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFail) {
        reject("Tải thất bại!");
      } else {
        resolve("Tải thành công!");
      }
    }, 2000);
  });
}


function testLoad(isFail) {
  const resultEl = document.getElementById("result");
  loadDocument(isFail)
    .then(msg => resultEl.innerText = msg)
    .catch(err => resultEl.innerText = err);
}
