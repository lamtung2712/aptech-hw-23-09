
function changeColorByIndex() {
  const infos = document.querySelectorAll(".info");
  infos.forEach((el, index) => {
    switch (index) {
      case 0: el.style.color = "red"; break;    
      case 1: el.style.color = "blue"; break;  
      case 2: el.style.color = "green"; break;  
      case 3: el.style.color = "purple"; break;
    }
  });
}


function changeColorByText() {
  document.querySelectorAll(".info").forEach(el => {
    if (el.innerText.includes("Họ tên")) {
      el.style.color = "red";
    } else if (el.innerText.includes("Ngày sinh")) {
      el.style.color = "blue";
    } else if (el.innerText.includes("Nghề nghiệp")) {
      el.style.color = "green";
    } else if (el.innerText.includes("Mục tiêu nghề nghiệp")) {
      el.style.color = "purple";
    }
  });
}
