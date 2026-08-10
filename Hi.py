# firewall.py
from kivy.app import App
from kivy.uix.label import Label
from kivy.uix.button import Button
from kivy.uix.boxlayout import BoxLayout
import threading
from flask import Flask, request, jsonify
import datetime

# 1. The Rules Database
BLOCKED_IPS = ["192.168.1.100", "10.0.0.5"]
BLOCKED_URLS = ["/admin", "/wp-login"]

app_flask = Flask(__name__)
logs = []

def log_event(ip, url, status):
    logs.append({
        "time": str(datetime.datetime.now()),
        "ip": ip,
        "url": url,
        "status": status
    })
    print(f"[{status}] {ip} tried to access {url}")

@app_flask.route('/check', methods=['POST'])
def check_request():
    data = request.json
    ip = data.get('ip')
    url = data.get('url')
    
    # 2. Firewall Rules
    if ip in BLOCKED_IPS:
        log_event(ip, url, "BLOCKED")
        return jsonify({"allow": False, "reason": "IP Blocked"}), 403
    
    if any(blocked in url for blocked in BLOCKED_URLS):
        log_event(ip, url, "BLOCKED")
        return jsonify({"allow": False, "reason": "URL Blocked"}), 403
    
    log_event(ip, url, "ALLOWED")
    return jsonify({"allow": True}), 200

@app_flask.route('/logs', methods=['GET'])
def get_logs():
    return jsonify(logs)

def run_flask():
    app_flask.run(host='0.0.0.0', port=5000)

class FirewallApp(App):
    def build(self):
        layout = BoxLayout(orientation='vertical')
        layout.add_widget(Label(text="Python Bank Firewall Running"))
        layout.add_widget(Label(text="Port: 5000"))
        btn = Button(text="Start Firewall Server")
        btn.bind(on_press=lambda x: threading.Thread(target=run_flask, daemon=True).start())
        layout.add_widget(btn)
        return layout

if __name__ == '__main__':
    FirewallApp().run()
