const root = document.querySelector("[data-mars-sunset]");
if (root) {
  const controls = root.querySelector(".ms-controls");
  const sky = root.querySelector(".ms-sky");
  const result = root.querySelector(".ms-readout");
  const buttons = [...controls.querySelectorAll("button[data-mode]")];
  const copy = {
    near: ["地平線の近くは赤みがかる", "太陽のまわりが青みがかる", "同じ夕暮れでも、地球は赤っぽく、火星は太陽のまわりに青みが見えます。"],
    away: ["赤みから離れると青みが残ることも", "青い光の輪から離れると茶や赤に寄る", "火星の空全部が青いわけではありません。太陽から離れた空には、ちりの赤茶色が見えます。"]
  };
  for (const button of buttons) button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    if (!(mode in copy)) return;
    sky.dataset.view = mode;
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    root.querySelector("#ms-earth-color").textContent = copy[mode][0];
    root.querySelector("#ms-mars-color").textContent = copy[mode][1];
    result.textContent = copy[mode][2];
  });
  controls.hidden = false;
}
