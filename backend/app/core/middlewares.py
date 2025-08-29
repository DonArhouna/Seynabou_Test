from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from datetime import datetime
import time
import logging

logger = logging.getLogger(__name__)

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        start_time_dt = datetime.fromtimestamp(start_time)  
        logger.info(f"Start Time : {start_time_dt.strftime('%Y-%m-%d %H:%M:%S')}")
        response = await call_next(request)
        process_time = time.time() - start_time
        process_time = (time.time() - start_time) * 1000
        logger.info(
            f"Response {request.method} {request.url} completed in {process_time:.2f}ms with status {response.status_code}"
        )
        response.headers["X-Process-Time"] = str(process_time)
        return response