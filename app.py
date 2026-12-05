from urllib.error import HTTPError
import json
from urllib.request import Request, urlopen
from base_tutorials import tutor
from flask import Flask, render_template, jsonify
import os

print("RUNNING APP FILE:", os.path.abspath(__file__))

app = Flask(__name__)

SERVER_ADDRESS = "GamingSmp-eXWa.aternos.me"
RUBIKA_URL = "https://rubika.ir/gamingsmp"

@app.get("/")
def index():
    return render_template(
        "index.html",
        server_address=SERVER_ADDRESS,
        rubika_url=RUBIKA_URL
    )


@app.get("/description")
def description():
    return render_template(
        "description.html",
        rubika_url=RUBIKA_URL
    )


@app.get("/about")
def about():
    return render_template(
        "about.html",
        rubika_url=RUBIKA_URL
    )


@app.get("/api/server")
def server_info():
    return jsonify({
        "name": "گیمینگ اس ام پی",
        "address": SERVER_ADDRESS,
        "rubika": RUBIKA_URL,
        "edition": "Minecraft Survival SMP",
        "status": "برای مشاهده وضعیت، سرور را در Aternos بررسی کنید."
    })

TUTORIALS = tutor

@app.get("/tutorials")
def tutorials():
    return render_template(
        "tutorials.html",
        rubika_url=RUBIKA_URL,
        tutorials=TUTORIALS
    )


@app.get("/tutorials/<slug>")
def tutorial_detail(slug):
    tutorial = TUTORIALS.get(slug)

    if tutorial is None:
        return "آموزش موردنظر پیدا نشد.", 404

    return render_template(
        "tutorial_detail.html",
        rubika_url=RUBIKA_URL,
        tutorial=tutorial
    )




@app.get("/api/server-status")
def server_status():
    api_url = f"https://api.mcsrvstat.us/3/{SERVER_ADDRESS.strip().lower()}"

    request = Request(
        api_url,
        headers={"User-Agent": "GamingSMP-Website/1.0"}
    )

    try:
        print("NEW STATUS FUNCTION IS RUNNING")
        print("API URL:", api_url)
        with urlopen(request, timeout=10) as response:
            data = json.loads(response.read().decode("utf-8"))

        version = str(data.get("version", ""))

        motd = data.get("motd", {}).get("clean", [])
        motd_text = " ".join(motd) if isinstance(motd, list) else str(motd)

        protocol = data.get("protocol")

        is_online = (
            data.get("online") is True
            and protocol != -1
            and "offline" not in version.lower()
            and "server is offline" not in motd_text.lower()
        )

        if not is_online:
            return jsonify({
                "status": "offline",
                "players_online": 0,
                "players_max": 0,
                "version": None
            })

        players = data.get("players", {})

        return jsonify({
            "status": "online",
            "players_online": players.get("online", 0),
            "players_max": players.get("max", 0),
            "version": version
        })

    except HTTPError as e:
        print("API URL:", api_url)
        print("HTTP STATUS:", e.code)
        print("ERROR BODY:", e.read().decode("utf-8", errors="replace"))

        return jsonify({"status": "unknown"}), 503

    except Exception as e:
        print("OTHER ERROR:", repr(e))
        return jsonify({"status": "unknown"}), 503


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)