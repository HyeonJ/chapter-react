package kr.chapter.api.common;

import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.OffsetDateTime;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    @GetMapping
    public ApiResponse<Map<String, Object>> health() {
        log.info("[GET /api/v1/health] called");
        return ApiResponse.ok(Map.of(
                "status", "UP",
                "service", "chapter-api",
                "timestamp", OffsetDateTime.now().toString()
        ));
    }
}
