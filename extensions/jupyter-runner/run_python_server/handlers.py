import sys
import subprocess
import os
import tornado.web
from jupyter_server.base.handlers import APIHandler
from jupyter_server.utils import url_path_join
CURRENT_PROCESS = None

class RunPythonHandler(APIHandler):

    def check_xsrf_cookie(self):
        pass

    def post(self):

        data = self.get_json_body()

        path = data.get("path")

        try:
            global CURRENT_PROCESS

            CURRENT_PROCESS = subprocess.Popen(
                [sys.executable, path],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            
            stdout, stderr = CURRENT_PROCESS.communicate(timeout=300)
        
            self.finish({
                "stdout": stdout,
                "stderr": stderr,
                "returnCode": CURRENT_PROCESS.returncode
            })
        
        except subprocess.TimeoutExpired:
        
            self.finish({
                "stdout": "",
                "stderr": "Execution timed out after 300 seconds.",
                "returnCode": -1
            })
        finally:
           CURRENT_PROCESS = None

class StopPythonHandler(APIHandler):

    def check_xsrf_cookie(self):
        pass

    def post(self):

        global CURRENT_PROCESS

        if CURRENT_PROCESS is None:

            self.finish({
                "success": False,
                "message": "No running process."
            })

            return

        CURRENT_PROCESS.terminate()

        CURRENT_PROCESS = None

        self.finish({
            "success": True,
            "message": "Process stopped."
        })

class SavePythonHandler(APIHandler):

    def check_xsrf_cookie(self):
        pass

    def post(self):

        data = self.get_json_body()

        notebook_path = data["path"]
        python_code = data["content"]

        py_path = os.path.splitext(notebook_path)[0] + ".py"

        with open(py_path, "w", encoding="utf-8") as f:
            f.write(python_code)

        self.finish({
            "path": py_path
        })
def load_jupyter_server_extension(serverapp):

    web_app = serverapp.web_app

    host_pattern = ".*"
    serverapp.log.info(f"BASE URL = '{web_app.settings['base_url']}'")

    route_pattern = url_path_join(
        web_app.settings["base_url"],
        "api",
        "run-python"
    )
    stop_route_pattern = url_path_join(
        web_app.settings["base_url"],
        "api",
        "stop-python"
   )
    save_route_pattern = url_path_join(
        web_app.settings["base_url"],
        "api",
        "save-python"
    )

    serverapp.log.info(f"Registering route: {route_pattern}")

    web_app.add_handlers(
        host_pattern,
        [
            (route_pattern, RunPythonHandler),
            (stop_route_pattern, StopPythonHandler),
            (save_route_pattern, SavePythonHandler)
        ]
    )

    serverapp.log.info("Run Python Extension Loaded")
