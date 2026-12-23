{
const $ = s => document.querySelector(s);

/* ---------- 디자인 시안: 목록은 js/works.js ---------- */
const works = WORKS;
const card = w => {
  const body = `${w.image
    ? `<span class="shot"><img src="${w.image}" alt="${w.name} 홈페이지 첫 화면"><b>제작 사례</b></span>`
    : `<svg viewBox="0 0 320 240" role="img" aria-label="${w.name} 홈페이지 예시 시안">${w.art}</svg>`}<h3>${w.name}</h3><p>${w.desc}</p>`;
  return `<li>${w.url ? `<a href="${w.url}" target="_blank" rel="noopener">${body}<span class="go">홈페이지 보기</span></a>` : body}</li>`;
};
const show = type => {
  $("#grid").innerHTML = works.filter(w => type === "전체" || w.type === type).map(card).join("");
  document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === type));
};
$("#filters").innerHTML = ["전체", ...new Set(works.map(w => w.type))].map(t => `<button type="button">${t}</button>`).join("");
$("#filters").onclick = e => { if (e.target.matches("button")) show(e.target.textContent); };
show("전체");

/* ---------- 업종 띠 ---------- */
const fields = [
  ["펜션", "미용실", "카페", "게스트하우스", "음식점", "네일샵", "꽃집", "글램핑장", "베이커리", "피부관리실", "공방", "세탁소"],
  ["한옥 스테이", "바버샵", "분식집", "호텔", "필라테스", "반려동물 미용", "캠핑장", "사진관", "옷가게", "모텔", "학원", "인테리어"],
];
$("#flow").innerHTML = fields.map(r => `<div class="row">${[...r, ...r].map((f, i) => `<span${i < r.length ? "" : ' aria-hidden="true"'}>${f}</span>`).join("")}</div>`).join("");

/* ---------- 하단 정보 ---------- */
for (const [k, v] of Object.entries(STUDIO)) {
  const d = document.createElement("div"), t = document.createElement("dt"), c = document.createElement("dd");
  t.textContent = k; c.textContent = v || "입력 예정"; d.append(t, c); $("#info").append(d);
}
$("#year").textContent = new Date().getFullYear();

/* ---------- 휴대전화 메뉴 ---------- */
const btn = $("#menuBtn"), nav = $("#nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
  btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
};
btn.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.matches("a")) setMenu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- 문의: 방문자의 메일 프로그램을 엽니다 ---------- */
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), to = STUDIO.이메일;
  if (!to) {
    $("#formMsg").textContent = "아직 문의를 받을 이메일이 설정되지 않아 전송되지 않았습니다.";
    return;
  }
  const body = `가게 이름 또는 성함: ${f.get("name")}\n연락처: ${f.get("reply")}\n업종: ${f.get("type")}\n\n${f.get("msg")}`;
  location.href = `mailto:${to}?subject=${encodeURIComponent("[제작 문의] " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  $("#formMsg").textContent = "메일 프로그램이 열리면 내용을 확인하고 보내기를 눌러주세요.";
};

/* ---------- 따라다니는 메뉴: 첫 화면과 문의·하단에서는 숨김 ---------- */
const seen = new Set();
const watch = new IntersectionObserver(es => {
  es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target));
  $("#quick").hidden = seen.size > 0;
});
[".hero", "#contact", "footer"].forEach(s => watch.observe($(s)));
}
