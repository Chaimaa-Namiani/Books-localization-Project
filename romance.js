 const languageSelector = document.getElementById("language");

languageSelector.addEventListener("change", function () {

    if (languageSelector.value === "tr") {
        window.location.href = "tr.html";
    }

    else if (languageSelector.value === "en") {
        window.location.href = "romance.html";
    }

});
