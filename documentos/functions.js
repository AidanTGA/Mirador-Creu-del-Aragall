const panel = document.querySelector("#panel");
const cerrar = document.querySelector("#cerrar");
const titulo = document.querySelector("#titulo");
const descripcion = document.querySelector("#descripcion");
const foto = document.querySelector("#foto");

cerrar.addEventListener("click", function () {
  panel.setAttribute("visible", false);
});

const collserola = document.querySelector("#collserola");
const sabadell = document.querySelector("#sabadell");
const terrassa = document.querySelector("#terrassa");
const martorell = document.querySelector("#martorell");
const collcardus = document.querySelector("#collcardus");
const olesa = document.querySelector("#olesa");
const montserrat = document.querySelector("#montserrat");
const mediterraneo = document.querySelector("#mediterraneo");
const corbera = document.querySelector("#corbera");
const llobregat = document.querySelector("#llobregat");
const prat = document.querySelector("#prat");
const hospi = document.querySelector("#lh");
const svh = document.querySelector("#svh");
const sab = document.querySelector("#sab");
const scugat = document.querySelector("#stcugat");

collserola.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Collserola");
  descripcion.setAttribute("value", collserolaDescripcion);
  foto.setAttribute("src", collserolaFoto);
  panel.setAttribute("visible", true);
});

sabadell.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Sabadell");
  descripcion.setAttribute("value", sabadellDescripcion);
  foto.setAttribute("src", sabadellFoto);
  panel.setAttribute("visible", true);
});

terrassa.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Terrassa");
  descripcion.setAttribute("value", terrassaDescripcion);
  foto.setAttribute("src", terrassaFoto);
  panel.setAttribute("visible", true);
});

martorell.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Martorell");
  descripcion.setAttribute("value", martorellDescripcion);
  foto.setAttribute("src", martorellFoto);
  panel.setAttribute("visible", true);
});

collcardus.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Collcardus");
  descripcion.setAttribute("value", collcardusDescripcion);
  foto.setAttribute("src", collcardusFoto);
  panel.setAttribute("visible", true);
});

olesa.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Olesa del montserrat");
  descripcion.setAttribute("value", olesaDescripcion);
  foto.setAttribute("src", olesaFoto);
  panel.setAttribute("visible", true);
});

montserrat.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Montserrat");
  descripcion.setAttribute("value", montserratDescripcion);
  foto.setAttribute("src", montserratFoto);
  panel.setAttribute("visible", true);
});

mediterraneo.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Mar Mediterraneo");
  descripcion.setAttribute("value", mediterraneoDescripcion);
  foto.setAttribute("src", mediterraneoFoto);
  panel.setAttribute("visible", true);
});

corbera.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Corbera de Llobregat");
  descripcion.setAttribute("value", corberaDescripcion);
  foto.setAttribute("src", corberaFoto);
  panel.setAttribute("visible", true);
});

llobregat.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Rio Llobregat");
  descripcion.setAttribute("value", llobregatDescripcion);
  foto.setAttribute("src", llobregatFoto);
  panel.setAttribute("visible", true);
});

prat.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "El Prat de Llobregat");
  descripcion.setAttribute("value", pratDescripcion);
  foto.setAttribute("src", pratFoto);
  panel.setAttribute("visible", true);
});

hospi.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Hospitalet de Llobregat");
  descripcion.setAttribute("value", hospiDescripcion);
  foto.setAttribute("src", hospiFoto);
  panel.setAttribute("visible", true);
});

svh.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Sant Vicenç dels Horts");
  descripcion.setAttribute("value", svhDescripcion);
  foto.setAttribute("src", svhFoto);
  panel.setAttribute("visible", true);
});

sab.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Sant Andreu de la Barca");
  descripcion.setAttribute("value", sabDescripcion);
  foto.setAttribute("src", sabFoto);
  panel.setAttribute("visible", true);
});

scugat.addEventListener("click", function () {
  panel.setAttribute("visible", true);
  titulo.setAttribute("value", "Sant Cugat");
  descripcion.setAttribute("value", scugatDescripcion);
  foto.setAttribute("src", scugatFoto);
  panel.setAttribute("visible", true);
});