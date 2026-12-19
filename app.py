import os
import sys
import importlib.util

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SERVER_DIR = os.path.join(BASE_DIR, "server")

sys.path.insert(0, SERVER_DIR)

import util
util.load_saved_artifacts()

spec = importlib.util.spec_from_file_location(
    "casa_server",
    os.path.join(SERVER_DIR, "server.py")
)

server_module = importlib.util.module_from_spec(spec)
sys.modules["casa_server"] = server_module
spec.loader.exec_module(server_module)

app = server_module.app