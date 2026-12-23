
import re
import subprocess


def get_network_latency(target="1.1.1.1"):
    """
    Measure round-trip latency to a specified network destination.
    Uses one ping request on Windows.
    """

    try:
        result = subprocess.run(
            ["ping", "-n", "1", "-w", "1000", target],
            capture_output=True,
            text=True,
            timeout=3
        )

        output = result.stdout

        match = re.search(
            r"time[=<]\s*(\d+)\s*ms",
            output,
            re.IGNORECASE
        )

        if match:
            latency = float(match.group(1))

            return {
                "status": "success",
                "target": target,
                "latency_ms": latency
            }

        if re.search(r"time<1ms", output, re.IGNORECASE):
            return {
                "status": "success",
                "target": target,
                "latency_ms": 0.5
            }

        return {
            "status": "timeout",
            "target": target,
            "latency_ms": None
        }

    except subprocess.TimeoutExpired:
        return {
            "status": "timeout",
            "target": target,
            "latency_ms": None
        }

    except Exception as error:
        return {
            "status": "error",
            "target": target,
            "message": str(error),
            "latency_ms": None
        }
