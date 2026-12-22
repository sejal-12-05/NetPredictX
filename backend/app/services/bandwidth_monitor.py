
import time
import psutil


def get_bandwidth_usage(interval=1):
    """
    Calculate upload and download bandwidth for each network interface.
    """

    previous_stats = psutil.net_io_counters(pernic=True)

    time.sleep(interval)

    current_stats = psutil.net_io_counters(pernic=True)

    bandwidth_data = []

    for interface_name, current in current_stats.items():

        previous = previous_stats.get(interface_name)

        if previous is None:
            continue

        bytes_sent = current.bytes_sent - previous.bytes_sent
        bytes_received = current.bytes_recv - previous.bytes_recv

        upload_mbps = (bytes_sent * 8) / (interval * 1_000_000)
        download_mbps = (bytes_received * 8) / (interval * 1_000_000)

        bandwidth_data.append({
            "interface": interface_name,
            "upload_mbps": round(upload_mbps, 3),
            "download_mbps": round(download_mbps, 3),
        })

    return {
        "status": "success",
        "measurement_interval_seconds": interval,
        "interfaces": bandwidth_data,
    }
