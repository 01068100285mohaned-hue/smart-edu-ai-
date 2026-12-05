
function startApp() {
    document.getElementById("uploadSection").style.display = "block";
}

function showFileName() {
    const file = document.getElementById("lessonImage").files[0];

    if (file) {
        document.getElementById("fileName").innerText =
            "تم اختيار الصورة: " + file.name;

        const imageURL = URL.createObjectURL(file);

        document.getElementById("preview").src = imageURL;
        document.getElementById("preview").style.display = "block";
    }
}


if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => console.log("SMART EDU AI جاهز"))
            .catch(error => console.log("خطأ:", error));
    });
}
