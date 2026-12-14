#!/usr/bin/env python3
"""Importe un ou plusieurs .apkg dans Anki ouvert (module AnkiConnect, code 2055492159) puis synchronise avec AnkiWeb.
Usage : python3 anki_import.py paquet1.apkg [paquet2.apkg ...]"""
import json, os, sys, urllib.request

def call(action, **params):
    req = json.dumps({"action": action, "version": 6, "params": params}).encode()
    with urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:8765", req), timeout=120) as r:
        res = json.load(r)
    if res.get("error"):
        raise RuntimeError(f"{action}: {res['error']}")
    return res.get("result")

try:
    call("version")
except Exception:
    sys.exit("Anki n'est pas ouvert ou AnkiConnect n'est pas installé (Outils → Modules → code 2055492159).")
for f in sys.argv[1:]:
    call("importPackage", path=os.path.abspath(f))
    print("Importé :", f)
call("sync")
print("Synchronisé avec AnkiWeb.")
