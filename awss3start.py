import os
import subprocess


def make_s3():
    endpoint_url = "http://localhost:4566"
    AWS_ACCESS_KEY_ID = "dummy"
    AWS_SECRET_ACCESS_KEY = "dummy"
    AWS_DEFAULT_REGION = "us-east-1"
    env = os.environ.copy()
    env["AWS_ACCESS_KEY_ID"] = AWS_ACCESS_KEY_ID
    env["AWS_SECRET_ACCESS_KEY"] = AWS_SECRET_ACCESS_KEY
    env["AWS_DEFAULT_REGION"] = AWS_DEFAULT_REGION
    result = subprocess.run(
        ["aws", "--endpoint-url=http://localhost:4566", "s3", "mb", "s3://test-cow"],
        env=env,
        check=True,
    )


if __name__ == "__main__":
    subprocess.run(["localstack", "start", "-d"], check=True)
    make_s3()
    print("done")
