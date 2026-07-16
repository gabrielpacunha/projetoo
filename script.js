function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")
  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/avatar-light.png")
  } else {
    img.setAttribute("src", "./assets/avatar.png")
  }

  if (html.classList.contains("light")) {
    img.setAttribute(
      "alt",
      "Foto de um cachorro poodle branco, usando óculos de sol preto, usando uma gravata azul, com uma estampa de pata branca na gravata, em frente a um sofá marrom claro e uma porta marrom escuro, no chão de uma sala de estar com um piso cinza claro, com detalhes de cinzas escuros e borda preta, olhando para a câmera.",
    )
  } else {
    img.setAttribute(
      "alt",
      "Foto de um cachorro poodle branco, com olhos marrons, usando uma gravata azul, com uma estampa de pata branca na gravata, em frente a um sofá marrom claro e uma porta marrom escuro, no chão de uma sala de estar com um piso cinza claro, com detalhes de cinzas escuros e borda preta, olhando para a câmera.",
    )
  }
}
