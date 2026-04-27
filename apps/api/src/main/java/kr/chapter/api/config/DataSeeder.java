package kr.chapter.api.config;

import kr.chapter.api.user.User;
import kr.chapter.api.user.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

/**
 * Dev 시드 — 빈 users 테이블에 admin/user 계정 1개씩 생성.
 * Flyway 로 SQL seed 도 가능하지만 BCrypt 해시는 코드에서 생성하는 것이
 * password 변경 시 SQL 수정 안 해도 되어 안전.
 *
 * Production 에선 별도 init job 또는 마이그레이션으로 분리.
 */
@Slf4j
@Configuration
@RequiredArgsConstructor
public class DataSeeder {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public ApplicationRunner seedUsers() {
        return args -> seed();
    }

    @Transactional
    public void seed() {
        if (userMapper.findByEmail("admin@chapter.kr") == null) {
            User admin = User.builder()
                    .email("admin@chapter.kr")
                    .passwordHash(passwordEncoder.encode("admin1234"))
                    .name("Chapter Admin")
                    .role("ADMIN")
                    .build();
            userMapper.insert(admin);
            log.info("[seed] admin user inserted: id={}", admin.getId());
        }

        if (userMapper.findByEmail("user@chapter.kr") == null) {
            User user = User.builder()
                    .email("user@chapter.kr")
                    .passwordHash(passwordEncoder.encode("user1234"))
                    .name("일반 사용자")
                    .role("USER")
                    .build();
            userMapper.insert(user);
            log.info("[seed] regular user inserted: id={}", user.getId());
        }
    }
}
