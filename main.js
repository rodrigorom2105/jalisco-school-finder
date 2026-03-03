function loadFilters() {
  municipiosList = municipios.data
    .map((municipio) => `<option value="${municipio}">${municipio}</option>`)
    .join("")
  nivelesList = niveles.data
    .map((nivel) => `<option value="${nivel}">${nivel}</option>`)
    .join("")

  document.getElementById("municipioDropdown").innerHTML = municipiosList
  document.getElementById("nivelDropdown").innerHTML = nivelesList
}

const form = document.getElementById("filterForm")
const nombre = document.getElementById("searchText")
const municipio = document.getElementById("municipioDropdown")
const nivel = document.getElementById("nivelDropdown")
const resultsContainer = document.getElementById("results")

form.addEventListener("submit", (event) => {
  event.preventDefault()

  const searchText = nombre.value.toLowerCase().trim()
  const selectedMunicipio = municipio.value
  const selectedNivel = nivel.value

  const filtered = escuelas.data.filter((escuela) => (
    (selectedMunicipio === "" || escuela.municipio === selectedMunicipio) &&
    (selectedNivel === "" || escuela.nivel === selectedNivel) &&
    (searchText === "" || escuela.nombre.toLowerCase().includes(searchText))
  ))

  resultsContainer.innerHTML = ""

  resultsContainer.innerHTML = filtered.map((escuela) => `
    <div class="escuela-card">
      <h3>${escuela.nombre}</h3>
      <p><strong>Clave:</strong> ${escuela.clave}</p>
      <p><strong>Location:</strong> ${escuela.municipio}</p>
      <p>${escuela.control}</p>
    </div>
  `).join("")
})

loadFilters()
