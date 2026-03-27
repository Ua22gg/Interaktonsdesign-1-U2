const form = document.getElementById("anmalan-form");

if (form) {
  const paketRadio = document.querySelector('input[name="valtyp"][value="paket"]');
  const lektionRadio = document.querySelector('input[name="valtyp"][value="lektion"]');
  const paketBox = document.getElementById("paket-val-box");
  const lektionBox = document.getElementById("lektion-val-box");
  const paketSelect = document.getElementById("paket-val");
  const lektionSelect = document.getElementById("lektion-val");
  const valInput = document.getElementById("val");
  const meddelande = document.getElementById("form-meddelande");

  function uppdateraVal() {
    if (paketRadio.checked) {
      paketBox.classList.remove("dolt");
      lektionBox.classList.add("dolt");
      lektionSelect.value = "";
      valInput.value = paketSelect.value;
      return;
    }

    if (lektionRadio.checked) {
      lektionBox.classList.remove("dolt");
      paketBox.classList.add("dolt");
      paketSelect.value = "";
      valInput.value = lektionSelect.value;
      return;
    }

  }

  paketRadio.addEventListener("change", uppdateraVal);
  lektionRadio.addEventListener("change", uppdateraVal);
  paketSelect.addEventListener("change", uppdateraVal);
  lektionSelect.addEventListener("change", uppdateraVal);

  uppdateraVal();

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fornamn = document.getElementById("fornamn").value.trim();
    const efternamn = document.getElementById("efternamn").value.trim();
    const epost = document.getElementById("epost").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const meddelandeText = document.getElementById("meddelande").value.trim();

    uppdateraVal();

    if (
      fornamn === "" ||
      efternamn === "" ||
      epost === "" ||
      telefon === "" ||
      meddelandeText === "" ||
      valInput.value === ""
    ) {
      meddelande.textContent = "Fyll i alla fält.";
      meddelande.style.color = "#c62828";
      return;
    }

    meddelande.textContent = "Din anmälan har skickats.";
    meddelande.style.color = "#2e9b45";
    form.reset();
    uppdateraVal();
  });
}
