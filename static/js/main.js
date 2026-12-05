
const copyButton = document.getElementById("copyButton");
const addressElement = document.getElementById("serverAddress");
const copyStatus = document.getElementById("copyStatus");

if (copyButton && addressElement && copyStatus) {
    copyButton.addEventListener("click", async () => {
        const address = addressElement.textContent.trim();

        try {
            await navigator.clipboard.writeText(address);
            copyStatus.textContent = "آدرس سرور با موفقیت کپی شد! ✓";
            copyButton.innerHTML = "کپی شد! ✓";
        } catch (error) {
            const helper = document.createElement("textarea");
            helper.value = address;
            document.body.appendChild(helper);
            helper.select();

            const copied = document.execCommand("copy");
            helper.remove();

            copyStatus.textContent = copied
                ? "آدرس سرور کپی شد! ✓"
                : "کپی خودکار انجام نشد؛ آدرس را دستی کپی کنید.";
        }

        window.setTimeout(() => {
            copyButton.innerHTML = 'کپی آدرس <span>▣</span>';
            copyStatus.textContent = "";
        }, 2500);
    });
}

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("open");
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navigation?.classList.remove("open");

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

fetch("/api/server")
    .then(response => response.json())
    .then(data => console.info("Gaming SMP API:", data))
    .catch(error => console.warn("API is not available:", error));


async function updateServerStatus() {
    const statusElement = document.getElementById("server-status");
    const playersElement = document.getElementById("server-players");
    const versionElement = document.getElementById("server-version");

    if (!statusElement || !playersElement || !versionElement) return;

    statusElement.textContent = "در حال بررسی...";
    statusElement.className = "status-indicator";

    try {
        const response = await fetch("/api/server-status");

        if (!response.ok) {
            throw new Error("Status API unavailable");
        }

        const data = await response.json();

        if (data.status === "online") {
            statusElement.textContent = "سرور آنلاین است";
            statusElement.className = "status-indicator online";

            playersElement.textContent =
                `${data.players_online} / ${data.players_max}`;

            versionElement.textContent = data.version || "نامشخص";

        } else if (data.status === "offline") {
            statusElement.textContent = "سرور آفلاین است";
            statusElement.className = "status-indicator offline";

            playersElement.textContent = "0 / --";
            versionElement.textContent = "--";

        } else {
            statusElement.textContent = "وضعیت سرور نامشخص است";
            statusElement.className = "status-indicator unknown";

            playersElement.textContent = "-- / --";
            versionElement.textContent = "--";
        }

    } catch (error) {
        console.warn("Server status error:", error);

        statusElement.textContent = "امکان بررسی وضعیت سرور وجود ندارد";
        statusElement.className = "status-indicator unknown";

        playersElement.textContent = "-- / --";
        versionElement.textContent = "--";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateServerStatus();

    document.getElementById("refresh-status")
        ?.addEventListener("click", updateServerStatus);

    setInterval(updateServerStatus, 300000);
});
