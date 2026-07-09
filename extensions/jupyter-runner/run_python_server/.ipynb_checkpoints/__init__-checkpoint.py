from .handlers import load_jupyter_server_extension

_load_jupyter_server_extension = load_jupyter_server_extension

def _jupyter_server_extension_points():
    return [{
        "module": "run_python_server"
    }]
