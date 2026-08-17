import logging
import os
import time
from functools import wraps
from typing import Callable, TypeVar

logger = logging.getLogger(__name__)

PERF_LOGGING = os.getenv("PERF_LOGGING", "false").lower() in {"1", "true", "yes"}

F = TypeVar("F", bound=Callable)


def timed(label: str) -> Callable[[F], F]:
    """Log lightweight timing details when PERF_LOGGING is enabled."""

    def decorator(func: F) -> F:
        @wraps(func)
        def wrapper(*args, **kwargs):
            if not PERF_LOGGING:
                return func(*args, **kwargs)

            started = time.perf_counter()
            result = func(*args, **kwargs)
            elapsed_ms = (time.perf_counter() - started) * 1000

            logger.info("%s total_ms=%.1f", label, elapsed_ms)
            return result

        return wrapper  # type: ignore[misc]

    return decorator
