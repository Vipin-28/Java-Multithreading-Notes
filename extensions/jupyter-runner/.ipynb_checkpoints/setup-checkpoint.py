from setuptools import setup, find_packages

setup(
    name="run_python_server",
    version="0.1.0",
    packages=find_packages(),
    include_package_data=True,
    zip_safe=False,
    data_files=[
        (
            "etc/jupyter/jupyter_server_config.d",
            ["jupyter-config/jupyter_server_config.d/run_python_server.json"],
        ),
    ],
)
