package kr.chapter.api.support;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.utility.DockerImageName;

/**
 * 통합 테스트 베이스 — Testcontainers PostgreSQL 16 자동 기동.
 *
 * 글로벌 CLAUDE.md: H2 대신 Testcontainers 사용 — 운영 DB와 동일한 환경.
 *
 * Container 는 모든 테스트 클래스에서 공유 (static, reuse:true) 하여
 * Docker spin-up 비용을 한 번만 부담. Flyway 가 매 테스트 시작 시
 * 자동으로 V1, V2 마이그레이션 적용 (clean+migrate 옵션은 default).
 */
@Testcontainers
@SpringBootTest
public abstract class AbstractIntegrationTest {

    static final PostgreSQLContainer<?> POSTGRES =
            new PostgreSQLContainer<>(DockerImageName.parse("postgres:16-alpine"))
                    .withDatabaseName("chapterdb_test")
                    .withUsername("chapter_test")
                    .withPassword("test-password")
                    .withReuse(true);

    static {
        POSTGRES.start();
    }

    @DynamicPropertySource
    static void registerDataSourceProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", POSTGRES::getJdbcUrl);
        registry.add("spring.datasource.username", POSTGRES::getUsername);
        registry.add("spring.datasource.password", POSTGRES::getPassword);
        registry.add("spring.datasource.driver-class-name", () -> "org.postgresql.Driver");
    }
}
