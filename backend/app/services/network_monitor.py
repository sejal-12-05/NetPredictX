
import psutil
from datetime import datetime


def get_network_stats():
    """
    Collect network interface statistics from the system.
    """

    network_stats = psutil.net_io_counters(pernic=True)

    interfaces = []

    for interface_name, stats in network_stats.items():
        interfaces.append({
            "interface": interface_name,
            "bytes_sent": stats.bytes_sent,
            "bytes_received": stats.bytes_recv,
            "packets_sent": stats.packets_sent,
            "packets_received": stats.packets_recv,
            "errors_in": stats.errin,
            "errors_out": stats.errout,
            "timestamp": datetime.now().isoformat()
        })

    return {
        "status": "success",
        "interfaces": interfaces
    }
