package kr.chapter.api;

import kr.chapter.api.support.AbstractIntegrationTest;
import org.junit.jupiter.api.Test;

class ApiApplicationTests extends AbstractIntegrationTest {

    @Test
    void contextLoads() {
        // Spring Boot context 가 Testcontainers PostgreSQL 위에서 정상 부팅되는지 검증.
    }
}
